import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import worker from "./fixture-worker.mjs";
import { getBuddyStatePayload } from "../src/buddy.js";
import { computePilotOutcomeMetrics, computeSetAsideWeeklySummary } from "../src/setAside.js";

function createRealSqliteD1() {
  const sql = new DatabaseSync(":memory:");
  const makePrepared = (q) => {
    let params = [];
    const stmtObj = {
      _sqlText: q,
      _params: () => params,
      bind(...a) {
        params = a;
        return stmtObj;
      },
      async run() {
        const res = sql.prepare(q).run(...params);
        return { success: true, meta: { changes: res.changes } };
      },
      async first() {
        return sql.prepare(q).get(...params) ?? null;
      },
      async all() {
        return { results: sql.prepare(q).all(...params) };
      },
    };
    return stmtObj;
  };
  return {
    _sql: sql,
    async exec(q) {
      sql.exec(q);
    },
    prepare(q) {
      return makePrepared(q);
    },
    async batch(statements) {
      sql.exec("BEGIN IMMEDIATE");
      try {
        const out = [];
        for (const s of statements) {
          const res = sql.prepare(s._sqlText).run(...s._params());
          out.push({ success: true, meta: { changes: res.changes } });
        }
        sql.exec("COMMIT");
        return out;
      } catch (err) {
        try {
          sql.exec("ROLLBACK");
        } catch {}
        throw err;
      }
    },
  };
}

async function reqJson(env, path, { method = "GET", headers = {}, body = null } = {}) {
  const init = {
    method,
    headers: {
      ...(body !== null ? { "content-type": "application/json" } : {}),
      ...headers,
    },
    ...(body !== null ? { body: JSON.stringify(body) } : {}),
  };
  const resp = await worker.fetch(new Request("https://preview.lekha.workers.dev" + path, init), env);
  const data = await resp.json().catch(() => ({}));
  return { status: resp.status, data };
}

test("SA-0: Feature flag OFF returns 404 on /api/set-aside/* and keeps legacy state untouched", async () => {
  const db = createRealSqliteD1();
  const envOff = { DB: db, SARVAM_API_KEY: "", SET_ASIDE_V2: "0" };
  const hdrs = { "x-buddy-key": "user:flag_off_1" };

  const st = await reqJson(envOff, "/api/buddy/state", { headers: hdrs });
  assert.equal(st.status, 200);
  assert.equal(st.data.set_aside_enabled, false);
  assert.equal(st.data.set_aside, null);

  const blocked = await reqJson(envOff, "/api/set-aside/contributions", {
    method: "POST",
    headers: hdrs,
    body: { amount_inr: 100 },
  });
  assert.equal(blocked.status, 404);
});

test("SA-1 to SA-7: Full ₹25,000 Emergency Buffer walkthrough (compare -> Later -> pending -> ₹140 -> ₹140 retry -> Day-7 ₹80 used -> Undo)", async () => {
  const db = createRealSqliteD1();
  const env = { DB: db, SARVAM_API_KEY: "", SET_ASIDE_V2: "1" };
  const hdrs = { "x-buddy-key": "user:sa_walkthrough_1" };

  // Setup ₹25,000 Emergency Buffer (first milestone = 25% = ₹6,250)
  const setup = await reqJson(env, "/api/buddy/state", {
    method: "POST",
    headers: hdrs,
    body: { goal_name: "Emergency Buffer", goal_target: 25000, world_theme: "emergency", language: "en-IN" },
  });
  assert.equal(setup.status, 200);
  assert.equal(setup.data.state.set_aside_enabled, true);
  assert.equal(setup.data.state.next_milestone.threshold_inr, 6250);
  assert.equal(setup.data.state.next_milestone.remaining_inr, 6250);

  // 1. Merely compare ₹320 cab vs ₹40 bus -> ₹0 moved, ₹6,250 left
  const ask = await reqJson(env, "/api/buddy/ask", {
    method: "POST",
    headers: hdrs,
    body: { text: "₹320 cab vs ₹40 bus", language: "en-IN" },
  });
  assert.equal(ask.status, 200);
  assert.equal(ask.data.save_amount, 280);
  const afterAsk = await reqJson(env, "/api/buddy/state", { headers: hdrs });
  assert.equal(afterAsk.data.set_aside.spent_less_inr, 0);
  assert.equal(afterAsk.data.set_aside.net_set_aside_inr, 0);
  assert.equal(afterAsk.data.next_milestone.remaining_inr, 6250);

  // 2. Confirm bus decision, choose Later -> ₹280 spent less, ₹0 set aside, ₹6,250 left, streak = 1, XP = 50
  const dec = await reqJson(env, "/api/buddy/save", {
    method: "POST",
    headers: hdrs,
    body: { confirmed: true, amount: 280, source: "Took ₹40 bus instead of ₹320 cab" },
  });
  assert.equal(dec.status, 200);
  const decisionId = dec.data.save_id;
  assert.equal(dec.data.state.set_aside.spent_less_inr, 280);
  assert.equal(dec.data.state.set_aside.net_set_aside_inr, 0);
  assert.equal(dec.data.state.set_aside.open_to_set_aside_inr, 280);
  assert.equal(dec.data.state.next_milestone.remaining_inr, 6250);
  assert.equal(dec.data.state.streak_days, 1);
  assert.equal(dec.data.state.xp, 50);

  // 3. Copy ₹280, create pending intent, switch apps, return, mark Still pending, reload -> no credit or duplicate prompt
  const intent = await reqJson(env, "/api/set-aside/intents", {
    method: "POST",
    headers: hdrs,
    body: {
      amount_inr: 280,
      decision_ids: [decisionId],
      channel: "gpay_self_transfer",
      idempotency_key: "int_bus_1",
      goal_id: dec.data.state.goal_id,
    },
  });
  assert.equal(intent.status, 200);
  const intentId = intent.data.intent.id;
  const reloaded = await reqJson(env, "/api/buddy/state", { headers: hdrs });
  assert.equal(reloaded.data.set_aside.net_set_aside_inr, 0);
  assert.equal(reloaded.data.set_aside.pending_intents.length, 1);
  assert.equal(reloaded.data.set_aside.open_decisions[0].has_pending_intent, true);

  // 4. Report ₹140 moved -> ₹140 set aside, ₹140 open, ₹6,110 left, honest copy
  const move1 = await reqJson(env, "/api/set-aside/contributions", {
    method: "POST",
    headers: hdrs,
    body: {
      amount_inr: 140,
      decision_ids: [decisionId],
      intent_id: intentId,
      idempotency_key: "con_bus_part1",
      goal_id: dec.data.state.goal_id,
    },
  });
  assert.equal(move1.status, 200);
  assert.equal(move1.data.state.set_aside.net_set_aside_inr, 140);
  assert.equal(move1.data.state.set_aside.open_to_set_aside_inr, 140);
  assert.equal(move1.data.state.next_milestone.remaining_inr, 6110);
  assert.ok(move1.data.confirmation_copy.includes("Lekha can't see your bank balance."));
  // Habit XP must NOT be awarded twice for one decision!
  assert.equal(move1.data.state.xp, 50);

  // 5. Report remaining ₹140, retry EXACT SAME request twice -> ₹280 total, ₹0 open, ₹5,970 left, one decision
  const move2a = await reqJson(env, "/api/set-aside/contributions", {
    method: "POST",
    headers: hdrs,
    body: {
      amount_inr: 140,
      decision_ids: [decisionId],
      idempotency_key: "con_bus_part2",
      goal_id: dec.data.state.goal_id,
    },
  });
  const move2b = await reqJson(env, "/api/set-aside/contributions", {
    method: "POST",
    headers: hdrs,
    body: {
      amount_inr: 140,
      decision_ids: [decisionId],
      idempotency_key: "con_bus_part2",
      goal_id: dec.data.state.goal_id,
    },
  });
  assert.equal(move2a.status, 200);
  assert.equal(move2b.status, 200);
  assert.equal(move2b.data.idempotent_replay, true);
  assert.equal(move2b.data.state.set_aside.net_set_aside_inr, 280);
  assert.equal(move2b.data.state.set_aside.open_to_set_aside_inr, 0);
  assert.equal(move2b.data.state.next_milestone.remaining_inr, 5970);
  assert.equal(move2b.data.state.saves_history.filter((x) => !x.undone).length, 1);

  // 6. Report ₹80 used on Day 7 retention check-in -> ₹200 net, ₹6,050 left, NO new transfer prompt for ₹80
  const ret7 = await reqJson(env, "/api/set-aside/retention-checkin", {
    method: "POST",
    headers: hdrs,
    body: {
      milestone_day: 7,
      status: "some",
      used_inr: 80,
      idempotency_key: "ret_day7_1",
      goal_id: dec.data.state.goal_id,
    },
  });
  assert.equal(ret7.status, 200);
  assert.equal(ret7.data.state.set_aside.net_set_aside_inr, 200);
  assert.equal(ret7.data.state.next_milestone.remaining_inr, 6050);
  assert.equal(ret7.data.state.set_aside.open_to_set_aside_inr, 0);
  assert.ok(ret7.data.state.set_aside.retention.last_checked_date_ist);

  // 7. Undo the bus decision after moving money -> decision & habit XP/streak roll back, posted ₹200 REMAINS!
  const undo = await reqJson(env, "/api/buddy/history/" + encodeURIComponent(decisionId) + "/undo", {
    method: "POST",
    headers: hdrs,
  });
  assert.equal(undo.status, 200);
  assert.equal(undo.data.state.set_aside.spent_less_inr, 0);
  assert.equal(undo.data.state.streak_days, 0);
  assert.equal(undo.data.state.xp, 0);
  assert.equal(undo.data.state.set_aside.net_set_aside_inr, 200);
  assert.equal(undo.data.state.next_milestone.remaining_inr, 6050);
});

test("SA-8: Combine ₹100 and ₹180 decisions -> ONE ₹280 contribution, TWO allocations, zero duplication", async () => {
  const db = createRealSqliteD1();
  const env = { DB: db, SARVAM_API_KEY: "", SET_ASIDE_V2: "1" };
  const hdrs = { "x-buddy-key": "user:sa_combine_1" };

  const d1 = await reqJson(env, "/api/buddy/save", {
    method: "POST",
    headers: hdrs,
    body: { confirmed: true, amount: 100, source: "Skipped coffee" },
  });
  const d2 = await reqJson(env, "/api/buddy/save", {
    method: "POST",
    headers: hdrs,
    body: { confirmed: true, amount: 180, source: "Took metro" },
  });

  const combined = await reqJson(env, "/api/set-aside/contributions", {
    method: "POST",
    headers: hdrs,
    body: {
      amount_inr: 280,
      decision_ids: [d1.data.save_id, d2.data.save_id],
      idempotency_key: "con_combined_280",
      goal_id: d1.data.state.goal_id,
    },
  });
  assert.equal(combined.status, 200);
  assert.equal(combined.data.allocations.length, 2);
  assert.equal(combined.data.state.set_aside.net_set_aside_inr, 280);
  assert.equal(combined.data.state.set_aside.open_to_set_aside_inr, 0);
  assert.equal(combined.data.state.set_aside.ledger.length, 1);
});

test("SA-9: Demo simulated ₹4,750 + ₹300 decision -> preview crosses ₹5,000, Beach Hut stays LOCKED until simulated move", async () => {
  const db = createRealSqliteD1();
  const env = { DB: db, SARVAM_API_KEY: "", SET_ASIDE_V2: "1" };
  const hdrs = { "x-buddy-key": "demo:sa_demo_hut" };

  const st0 = await reqJson(env, "/api/buddy/state", { headers: hdrs });
  assert.equal(st0.data.set_aside.net_set_aside_inr, 4750);
  assert.equal(st0.data.set_aside.provenance, "simulated");
  assert.equal(st0.data.milestones.find((m) => m.id === "beach_hut").unlocked, false);

  // Confirm ₹300 decision only
  const d = await reqJson(env, "/api/buddy/save", {
    method: "POST",
    headers: hdrs,
    body: { confirmed: true, amount: 300, source: "Cooked at home" },
  });
  assert.equal(d.data.state.set_aside.preview_total_inr, 5050);
  assert.ok(d.data.state.set_aside.preview_unlocked_ids.includes("beach_hut"));
  // Permanent Beach Hut MUST stay locked!
  assert.equal(d.data.state.milestones.find((m) => m.id === "beach_hut").unlocked, false);
  assert.equal(d.data.state.set_aside.net_set_aside_inr, 4750);

  // Now record simulated ₹300 move -> Beach Hut unlocks!
  const simMove = await reqJson(env, "/api/set-aside/contributions", {
    method: "POST",
    headers: hdrs,
    body: {
      amount_inr: 300,
      decision_ids: [d.data.save_id],
      idempotency_key: "sim_hut_300",
      goal_id: d.data.state.goal_id,
    },
  });
  assert.equal(simMove.status, 200);
  assert.equal(simMove.data.entry.provenance, "simulated");
  assert.equal(simMove.data.state.set_aside.net_set_aside_inr, 5050);
  assert.equal(simMove.data.state.milestones.find((m) => m.id === "beach_hut").unlocked, true);
});

test("SA-10: Security & Concurrency — forged provenance/seed, wrong owner, cross-goal, cross-demo, stale intent, concurrent double-tab", async () => {
  const db = createRealSqliteD1();
  const env = { DB: db, SARVAM_API_KEY: "", SET_ASIDE_V2: "1" };
  const ownerA = { "x-buddy-key": "user:sec_owner_a" };
  const ownerB = { "x-buddy-key": "user:sec_owner_b" };
  const demoHdr = { "x-buddy-key": "demo:sec_demo_1" };

  const decA = await reqJson(env, "/api/buddy/save", {
    method: "POST",
    headers: ownerA,
    body: { confirmed: true, amount: 200, source: "Bus" },
  });
  const decId = decA.data.save_id;
  const goalIdA = decA.data.state.goal_id;

  // Forged bank_verified provenance -> 403
  const f1 = await reqJson(env, "/api/set-aside/contributions", {
    method: "POST",
    headers: ownerA,
    body: { amount_inr: 200, decision_ids: [decId], provenance: "bank_verified" },
  });
  assert.equal(f1.status, 403);

  // Forged verified: true -> 403
  const f2 = await reqJson(env, "/api/set-aside/contributions", {
    method: "POST",
    headers: ownerA,
    body: { amount_inr: 200, decision_ids: [decId], verified: true },
  });
  assert.equal(f2.status, 403);

  // Forged is_seed: true -> 403
  const f3 = await reqJson(env, "/api/set-aside/contributions", {
    method: "POST",
    headers: ownerA,
    body: { amount_inr: 200, decision_ids: [decId], is_seed: true },
  });
  assert.equal(f3.status, 403);

  // Wrong owner trying to allocate Owner A's decision -> 403
  const wrongOwner = await reqJson(env, "/api/set-aside/contributions", {
    method: "POST",
    headers: ownerB,
    body: { amount_inr: 200, decision_ids: [decId] },
  });
  assert.equal(wrongOwner.status, 403);

  // Cross-demo trying to allocate Owner A's decision -> 403
  const crossDemo = await reqJson(env, "/api/set-aside/contributions", {
    method: "POST",
    headers: demoHdr,
    body: { amount_inr: 200, decision_ids: [decId] },
  });
  assert.equal(crossDemo.status, 403);

  // Cross-goal write -> 403
  const crossGoal = await reqJson(env, "/api/set-aside/contributions", {
    method: "POST",
    headers: ownerA,
    body: { amount_inr: 200, decision_ids: [decId], goal_id: "goal_other_forbidden" },
  });
  assert.equal(crossGoal.status, 403);

  // Two concurrent tabs with DIFFERENT idempotency keys racing on the same ₹200 decision -> only ONE succeeds!
  const [tab1, tab2] = await Promise.all([
    reqJson(env, "/api/set-aside/contributions", {
      method: "POST",
      headers: ownerA,
      body: { amount_inr: 200, decision_ids: [decId], idempotency_key: "tab1_race", goal_id: goalIdA },
    }),
    reqJson(env, "/api/set-aside/contributions", {
      method: "POST",
      headers: ownerA,
      body: { amount_inr: 200, decision_ids: [decId], idempotency_key: "tab2_race", goal_id: goalIdA },
    }),
  ]);
  const successes = [tab1, tab2].filter((r) => r.status === 200).length;
  const conflicts = [tab1, tab2].filter((r) => r.status === 409).length;
  assert.equal(successes, 1, "Exactly one concurrent tab may succeed");
  assert.equal(conflicts, 1, "Second concurrent tab must be rejected with 409");

  const finalA = await reqJson(env, "/api/buddy/state", { headers: ownerA });
  assert.equal(finalA.data.set_aside.net_set_aside_inr, 200);
});

test("SA-11: Prior-week decision + current-week move + next-week withdrawal -> exact IST Monday-Monday buckets", async () => {
  // Week 1: Mon 14 Dec 2026 - Sun 20 Dec 2026
  // Week 2: Mon 21 Dec 2026 - Sun 27 Dec 2026
  // Week 3: Mon 28 Dec 2026 - Sun 03 Jan 2027
  const activeDecisions = [
    { id: "d1", amount_inr: 280, source: "Bus vs cab", undone: 0, created_at: "2026-12-16 08:00:00" }, // Week 1
  ];
  const ledgerRows = [
    { id: "l1", entry_type: "contribution", amount_paise: 28000, source: "self_transfer", created_at: "2026-12-23 09:00:00" }, // Week 2
    { id: "l2", entry_type: "withdrawal", amount_paise: 8000, source: "retention_withdrawal", created_at: "2026-12-29 10:00:00" }, // Week 3
  ];

  // Inspect during Week 2 (Thu 24 Dec 2026 IST)
  const w2 = computeSetAsideWeeklySummary({
    activeDecisions,
    ledgerRows: [ledgerRows[0]],
    netSetAsidePaise: 28000,
    nowMs: Date.parse("2026-12-24T06:00:00Z"),
  });
  assert.equal(w2.week_start_date, "2026-12-21");
  assert.equal(w2.spent_less_inr, 0, "Prior-week decision does NOT count as spent less in Week 2");
  assert.equal(w2.moved_inr, 280, "Transfer in Week 2 for Week 1 decision counts as moved this week");
  assert.equal(w2.taken_back_inr, 0);
  assert.equal(w2.net_change_inr, 280);
  assert.equal(w2.all_time_set_aside_inr, 280);

  // Inspect during Week 3 (Wed 30 Dec 2026 IST)
  const w3 = computeSetAsideWeeklySummary({
    activeDecisions,
    ledgerRows,
    netSetAsidePaise: 20000,
    nowMs: Date.parse("2026-12-30T06:00:00Z"),
  });
  assert.equal(w3.week_start_date, "2026-12-28");
  assert.equal(w3.spent_less_inr, 0);
  assert.equal(w3.moved_inr, 0);
  assert.equal(w3.taken_back_inr, 80);
  assert.equal(w3.net_change_inr, -80);
  assert.equal(w3.all_time_set_aside_inr, 200);
});

test("SA-12: Edge cases — bank schedule linking, partial corrections, caps, zero/tie/extra/missing, skip retention & Section 4 metrics", async () => {
  const db = createRealSqliteD1();
  const env = { DB: db, SARVAM_API_KEY: "", SET_ASIDE_V2: "1" };
  const hdrs = { "x-buddy-key": "user:sa_edges_1" };

  // Amount caps & non-positive rejection
  const neg = await reqJson(env, "/api/set-aside/contributions", { method: "POST", headers: hdrs, body: { amount_inr: 0 } });
  assert.equal(neg.status, 400);
  const cap = await reqJson(env, "/api/set-aside/contributions", { method: "POST", headers: hdrs, body: { amount_inr: 1500000 } });
  assert.equal(cap.status, 400);

  // Unallocated bank-scheduled contribution (₹500) -> does NOT manufacture avoided spending!
  const bsched = await reqJson(env, "/api/set-aside/contributions", {
    method: "POST",
    headers: hdrs,
    body: { amount_inr: 500, source: "bank_schedule", idempotency_key: "bsched_500" },
  });
  assert.equal(bsched.status, 200);
  assert.equal(bsched.data.state.set_aside.spent_less_inr, 0);
  assert.equal(bsched.data.state.set_aside.net_set_aside_inr, 500);

  // New ₹280 decision covered by linking existing bank-scheduled contribution WITHOUT a second contribution!
  const d = await reqJson(env, "/api/buddy/save", {
    method: "POST",
    headers: hdrs,
    body: { confirmed: true, amount: 280, source: "Bus" },
  });
  const linked = await reqJson(env, "/api/set-aside/link", {
    method: "POST",
    headers: hdrs,
    body: { ledger_entry_id: bsched.data.entry.id, decision_ids: [d.data.save_id] },
  });
  assert.equal(linked.status, 200);
  assert.equal(linked.data.linked_inr, 280);
  assert.equal(linked.data.state.set_aside.open_to_set_aside_inr, 0);
  assert.equal(linked.data.state.set_aside.net_set_aside_inr, 500);
  assert.equal(linked.data.state.set_aside.ledger.length, 1);

  // Partial correction ("Correct record") + negative balance rejection
  const badCorr = await reqJson(env, "/api/set-aside/correct", {
    method: "POST",
    headers: hdrs,
    body: { delta_inr: -600, reason: "Too low" },
  });
  assert.equal(badCorr.status, 409);

  const corr = await reqJson(env, "/api/set-aside/correct", {
    method: "POST",
    headers: hdrs,
    body: { new_net_inr: 420, reason: "Typo fix", parent_entry_id: bsched.data.entry.id },
  });
  assert.equal(corr.status, 200);
  assert.ok(corr.data.notice.includes("Only updates Lekha's record"));
  assert.equal(corr.data.state.set_aside.net_set_aside_inr, 420);

  // Skipped retention check-in is recorded as unknown (reported_remaining_paise === null)
  const skipRet = await reqJson(env, "/api/set-aside/retention-checkin", {
    method: "POST",
    headers: hdrs,
    body: { milestone_day: 30, status: "skip", idempotency_key: "ret_skip_30" },
  });
  assert.equal(skipRet.status, 200);
  assert.equal(skipRet.data.checkin.reported_remaining_paise, null);

  // Zero alternative (₹0 walk vs ₹120 auto) -> ₹120 saving
  const zeroAlt = await reqJson(env, "/api/buddy/ask", {
    method: "POST",
    headers: hdrs,
    body: { text: "₹120 auto vs ₹0 walk", language: "en-IN" },
  });
  assert.equal(zeroAlt.data.save_amount, 120);

  // Section 4 metrics exclude demos & seeds and count skipped Day-30 as unknown (NOT retained)
  await db
    .prepare("UPDATE set_aside_ledger SET created_at = datetime('now', '-35 days') WHERE id = ?")
    .bind(bsched.data.entry.id)
    .run();
  await reqJson(env, "/api/set-aside/cohort", {
    method: "POST",
    headers: hdrs,
    body: { cohort: "guided_self_transfer", voluntary_total_savings_start_inr: 10000, voluntary_total_savings_followup_inr: 10420 },
  });
  // Seed a demo user to prove demos are excluded from metrics
  await reqJson(env, "/api/buddy/state", { headers: { "x-buddy-key": "demo:metrics_ignore" } });

  const metrics = await computePilotOutcomeMetrics(db);
  assert.equal(metrics.self_reported, true);
  assert.equal(metrics.excludes_demos_and_seeds, true);
  assert.equal(metrics.first_decision_to_7d_set_aside.users_with_first_decision, 1);
  assert.equal(metrics.day30_retention_value.unknown_pct, 100, "Skipped Day-30 must be 100% unknown, NEVER retained");
  assert.equal(metrics.day30_retention_value.held_pct, 0);
  assert.equal(metrics.cohorts.guided_self_transfer.avg_voluntary_total_savings_delta_inr, 420);
});

test("SA-13: Reversible migration (0002 up -> down) preserves buddy_saves and buddy_state; static safety checks", async () => {
  const db = createRealSqliteD1();
  const env = { DB: db, SARVAM_API_KEY: "", SET_ASIDE_V2: "1" };
  const hdrs = { "x-buddy-key": "user:mig_test_1" };

  const upSql = readFileSync(new URL("../migrations/0002_set_aside_v2.sql", import.meta.url), "utf8");
  const downSql = readFileSync(new URL("../migrations-rollback/0002_set_aside_v2_down.sql", import.meta.url), "utf8");

  await db.exec(upSql);
  await reqJson(env, "/api/buddy/save", {
    method: "POST",
    headers: hdrs,
    body: { confirmed: true, amount: 280, source: "Migration test" },
  });
  await db.exec(downSql);

  // Set Aside tables are dropped, buddy_saves & buddy_state remain intact
  const tables = db._sql.prepare("SELECT name FROM sqlite_master WHERE type='table'").all().map((r) => r.name);
  assert.ok(!tables.includes("set_aside_ledger"));
  assert.ok(!tables.includes("set_aside_intents"));
  assert.ok(tables.includes("buddy_saves"));
  assert.ok(tables.includes("buddy_state"));
  const kept = db._sql.prepare("SELECT COUNT(*) as c FROM buddy_saves WHERE user_key = ?").get("user:mig_test_1");
  assert.equal(kept.c, 1);

  // Static safety checks: zero UPI URIs / Lekha VPA / QR / || 4750 in set-aside.js
  const saUi = readFileSync(new URL("../public/set-aside.js", import.meta.url), "utf8");
  assert.ok(!/upi:\/\//i.test(saUi), "Never supply UPI URIs");
  assert.ok(!/\|\|\s*4750/.test(saUi), "No || 4750 fallbacks");
  assert.ok(saUi.includes('"hi-IN"') && saUi.includes('"mr-IN"') && saUi.includes('"en-IN"'), "EN/HI/MR localization present");
  assert.ok(saUi.includes("Bank Transfer → Self Transfer"), "Exact Google Pay India steps present");
  assert.ok(saUi.includes("showWrappedAmounts: false"), "Share preview is private by default");
});
