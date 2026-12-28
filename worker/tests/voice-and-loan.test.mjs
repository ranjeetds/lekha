import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import worker from "./fixture-worker.mjs";
import { parseVoiceUtteranceDeterministic } from "../src/voiceParser.js";
import {
  simulateLoanSchedule,
  buildLoanPayoffPreview,
  comparePrepayVsSavings,
  computeDebtFreeSunrise,
} from "../src/loanEngine.js";

function createSqliteD1Adapter() {
  const sqlite = new DatabaseSync(":memory:");
  function wrapStmt(sql, params = []) {
    return {
      bind(...args) {
        return wrapStmt(sql, args);
      },
      async first() {
        const stmt = sqlite.prepare(sql);
        const row = stmt.get(...params);
        return row === undefined ? null : row;
      },
      async all() {
        const stmt = sqlite.prepare(sql);
        return { results: stmt.all(...params) };
      },
      async run() {
        const stmt = sqlite.prepare(sql);
        const info = stmt.run(...params);
        return { success: true, meta: { changes: Number(info.changes || 0) } };
      },
      _sql: sql,
      _params: params,
    };
  }
  return {
    sqlite,
    prepare(sql) {
      return wrapStmt(sql, []);
    },
    async batch(stmts) {
      sqlite.exec("BEGIN IMMEDIATE");
      try {
        const results = [];
        for (const s of stmts) {
          results.push(await s.run());
        }
        sqlite.exec("COMMIT");
        return results;
      } catch (err) {
        sqlite.exec("ROLLBACK");
        throw err;
      }
    },
  };
}

function makeEnv(db, flags = {}) {
  return {
    DB: db,
    SET_ASIDE_V2: flags.SET_ASIDE_V2 ?? "1",
    VOICE_ENTRIES_V1: flags.VOICE_ENTRIES_V1 ?? "1",
    LOAN_PREVIEW_V1: flags.LOAN_PREVIEW_V1 ?? "1",
    ASSETS: { fetch: async () => new Response("<html>ok</html>", { status: 200 }) },
  };
}

async function reqJson(env, method, pathUrl, { body = null, buddyKey = "user-vl-1" } = {}) {
  const headers = { "x-buddy-key": buddyKey };
  if (body !== null) headers["content-type"] = "application/json";
  const resp = await worker.fetch(
    new Request("https://lekha-preview.ranjeetrdhumal.workers.dev" + pathUrl, {
      method,
      headers,
      body: body !== null ? JSON.stringify(body) : undefined,
    }),
    env
  );
  const data = await resp.json().catch(() => ({}));
  return { status: resp.status, data };
}

// =========================================================================
// VL-0: Independent Feature Flag Isolation
// =========================================================================
test("VL-0: VOICE_ENTRIES_V1 and LOAN_PREVIEW_V1 toggle independently and return 404 when OFF", async () => {
  const db = createSqliteD1Adapter();
  const envBothOff = makeEnv(db, { SET_ASIDE_V2: "0", VOICE_ENTRIES_V1: "0", LOAN_PREVIEW_V1: "0" });
  const envVoiceOnly = makeEnv(db, { SET_ASIDE_V2: "1", VOICE_ENTRIES_V1: "1", LOAN_PREVIEW_V1: "0" });
  const envLoanOnly = makeEnv(db, { SET_ASIDE_V2: "1", VOICE_ENTRIES_V1: "0", LOAN_PREVIEW_V1: "1" });

  assert.equal((await reqJson(envBothOff, "POST", "/api/voice/parse", { body: { text: "₹100 lunch" } })).status, 404);
  assert.equal((await reqJson(envBothOff, "POST", "/api/loans/preview", { body: {} })).status, 404);

  assert.equal((await reqJson(envVoiceOnly, "POST", "/api/voice/parse", { body: { text: "₹100 lunch" } })).status, 200);
  assert.equal((await reqJson(envVoiceOnly, "POST", "/api/loans/preview", { body: {} })).status, 404);

  assert.equal((await reqJson(envLoanOnly, "POST", "/api/voice/parse", { body: { text: "₹100 lunch" } })).status, 404);
  const loanOk = await reqJson(envLoanOnly, "POST", "/api/loans/preview", {
    body: { outstanding_principal_paise: 300000000, annual_rate_pct: 8.5, current_emi_paise: 3000000 },
  });
  assert.equal(loanOk.status, 200);
  assert.equal(loanOk.data.baseline.payoff_month, 175);
});

// =========================================================================
// VL-1: Labelled Multilingual Voice Parser Fixture Set (Amount & Event-Type Accuracy)
// =========================================================================
test("VL-1: Labelled multilingual voice parser fixture set achieves 100% exact amount & event-type accuracy", () => {
  const fixtures = [
    {
      name: "Marathi demo (bus ₹40 + lunch ₹150, hypothetical cab ₹320 -> diff ₹280)",
      text: "आज बसला चाळीस रुपये आणि जेवणाला दीडशे रुपये खर्च केले. कॅब घेतली असती तर तीनशे वीस रुपये लागले असते.",
      check(r) {
        assert.equal(r.needs_clarification, false);
        assert.equal(r.can_commit, true);
        assert.deepEqual(r.entries.map((e) => [e.type, e.amount_paise]), [["expense", 4000], ["expense", 15000]]);
        assert.equal(r.hypothetical_alternatives.length, 1);
        assert.equal(r.hypothetical_alternatives[0].amount_paise, 32000);
        assert.equal(r.summary.total_spent_paise, 19000);
        assert.equal(r.summary.amount_moved_paise, 0);
        assert.equal(r.summary.avoided_spend_paise, 28000);
        assert.equal(r.summary.set_aside_cta_label, "Set aside up to ₹280");
      },
    },
    {
      name: "Marathi fractional: साडेतीन हजार = ₹3,500",
      text: "साडेतीन हजार रुपये खर्च केले",
      check(r) {
        assert.equal(r.entries[0].type, "expense");
        assert.equal(r.entries[0].amount_paise, 350000);
      },
    },
    {
      name: "Hindi fractional: डेढ़ सौ = ₹150",
      text: "डेढ़ सौ रुपये चाय",
      check(r) {
        assert.equal(r.entries[0].type, "expense");
        assert.equal(r.entries[0].amount_paise, 15000);
      },
    },
    {
      name: "Hindi ambiguous कल with missing tense -> clarify, zero commit",
      text: "कल ₹200 चाय",
      check(r) {
        assert.equal(r.needs_clarification, true);
        assert.equal(r.clarification_reason, "ambiguous_date");
        assert.equal(r.can_commit, false);
      },
    },
    {
      name: "Hypothetical impulse: I almost spent ₹900 -> avoided_spend, NEVER expense",
      text: "I almost spent ₹900",
      check(r) {
        assert.equal(r.entries[0].type, "avoided_spend");
        assert.equal(r.entries[0].factual_status, "hypothetical");
        assert.equal(r.entries[0].amount_paise, 90000);
        assert.equal(r.summary.total_spent_paise, 0);
      },
    },
    {
      name: "Multi-event: salary ₹50,000, EMI ₹15,000 -> income + emi_payment (no fabricated P/I split)",
      text: "salary ₹50,000, EMI ₹15,000",
      check(r) {
        assert.deepEqual(r.entries.map((e) => [e.type, e.amount_paise, e.cash_flow_effect]), [
          ["income", 5000000, "inflow"],
          ["emi_payment", 1500000, "outflow"],
        ]);
        assert.equal(r.entries[1].principal_interest_split, null);
      },
    },
    {
      name: "Refund: ₹250 refund -> inflow",
      text: "₹250 refund",
      check(r) {
        assert.equal(r.entries[0].type, "refund");
        assert.equal(r.entries[0].amount_paise, 25000);
        assert.equal(r.entries[0].cash_flow_effect, "inflow");
      },
    },
    {
      name: "Goal contribution: I moved ₹280 to Goa -> transfer, NOT expense",
      text: "I moved ₹280 to Goa",
      check(r) {
        assert.equal(r.entries[0].type, "goal_contribution");
        assert.equal(r.entries[0].amount_paise, 28000);
        assert.equal(r.entries[0].cash_flow_effect, "transfer");
        assert.equal(r.entries[0].goal_ref, "goal_goa");
        assert.equal(r.summary.total_spent_paise, 0);
      },
    },
    {
      name: "Negated: I didn't transfer it -> negated, zero move, cannot commit",
      text: "I didn't transfer it",
      check(r) {
        assert.equal(r.entries[0].factual_status, "negated");
        assert.equal(r.can_commit, false);
        assert.equal(r.summary.amount_moved_paise, 0);
      },
    },
    {
      name: "Self-correction: paid ₹300, sorry ₹350 -> single ₹350 expense (NOT ₹650)",
      text: "paid ₹300, sorry ₹350",
      check(r) {
        assert.equal(r.entries.length, 1);
        assert.equal(r.entries[0].type, "expense");
        assert.equal(r.entries[0].amount_paise, 35000);
      },
    },
    {
      name: "Scenario question: What if I pay ₹5,000 more? -> scenario_question, zero balance change",
      text: "What if I pay ₹5,000 more?",
      check(r) {
        assert.equal(r.entries[0].type, "scenario_question");
        assert.equal(r.entries[0].amount_paise, 500000);
        assert.equal(r.can_commit, false);
        assert.equal(r.suggested_tool, "loan_payoff_preview");
      },
    },
    {
      name: "Per-trip regression: 2 trips this week, cab ₹320 vs bus ₹40 -> ₹280 per trip",
      text: "2 trips this week, cab ₹320 vs bus ₹40",
      check(r) {
        assert.equal(r.entries[0].type, "avoided_spend");
        assert.equal(r.entries[0].amount_paise, 28000);
        assert.equal(r.entries[0].per_trip, true);
      },
    },
    {
      name: "₹0 tie regression: ₹50 bus vs ₹50 metro -> ₹0",
      text: "₹50 bus vs ₹50 metro",
      check(r) {
        assert.equal(r.entries[0].amount_paise, 0);
        assert.equal(r.can_commit, false);
      },
    },
    {
      name: "₹0 alternative regression: ₹0 walk vs ₹280 cab -> ₹280",
      text: "₹0 walk vs ₹280 cab",
      check(r) {
        assert.equal(r.entries[0].type, "avoided_spend");
        assert.equal(r.entries[0].amount_paise, 28000);
      },
    },
    {
      name: "Unsupported currency ($50) & sensitive PIN/OTP rejected for clarification",
      text: "paid $50 for lunch",
      check(r) {
        assert.equal(r.needs_clarification, true);
        assert.equal(r.clarification_reason, "unsupported_currency");
        assert.equal(r.can_commit, false);
      },
    },
  ];

  let passed = 0;
  for (const fx of fixtures) {
    const res = parseVoiceUtteranceDeterministic(fx.text);
    fx.check(res);
    passed++;
  }
  assert.equal(passed, fixtures.length);

  // Also check sensitive OTP/PIN rejection
  const otpRes = parseVoiceUtteranceDeterministic("my OTP is 4829 and paid ₹200");
  assert.equal(otpRes.needs_clarification, true);
  assert.equal(otpRes.clarification_reason, "sensitive_identifier");
  assert.equal(otpRes.can_commit, false);
});

// =========================================================================
// VL-2: Draft-Only Parser, Atomic Batch Commit, Idempotency, Duplicates, Single Movement ID & Corrections
// =========================================================================
test("VL-2: Voice parse never mutates state; atomic commit handles replay, duplicates, single ID & corrections", async () => {
  const db = createSqliteD1Adapter();
  const env = makeEnv(db);
  const key = "user-voice-atomic";

  // 1. Parse Marathi demo utterance — MUST NOT mutate any balance!
  const before = (await reqJson(env, "GET", "/api/buddy/state", { buddyKey: key })).data;
  const parsed = await reqJson(env, "POST", "/api/voice/parse", {
    buddyKey: key,
    body: {
      text: "आज बसला चाळीस रुपये आणि जेवणाला दीडशे रुपये खर्च केले. कॅब घेतली असती तर तीनशे वीस रुपये लागले असते.",
      skip_llm: true,
    },
  });
  assert.equal(parsed.status, 200);
  assert.equal(parsed.data.draft_only, true);
  assert.equal(parsed.data.balance_changed, false);
  const afterParse = (await reqJson(env, "GET", "/api/buddy/state", { buddyKey: key })).data;
  assert.equal(afterParse.saved_amount, before.saved_amount);
  assert.equal(afterParse.voice_entries.length, 0);

  // 2. Atomic batch commit with unique batch_id
  const commit1 = await reqJson(env, "POST", "/api/voice/commit", {
    buddyKey: key,
    body: {
      batch_id: "batch_marathi_001",
      entries: parsed.data.entries,
      avoided_spend_paise: parsed.data.avoided_spend_summary.amount_paise,
    },
  });
  assert.equal(commit1.status, 200);
  assert.equal(commit1.data.replayed, false);
  assert.equal(commit1.data.committed_entries.length, 2);
  assert.equal(commit1.data.set_aside_cta_label, "Set aside up to ₹280");

  // 3. Network retry / replay with same batch_id returns replayed:true without duplicating!
  const replay = await reqJson(env, "POST", "/api/voice/commit", {
    buddyKey: key,
    body: {
      batch_id: "batch_marathi_001",
      entries: parsed.data.entries,
    },
  });
  assert.equal(replay.status, 200);
  assert.equal(replay.data.replayed, true);

  // 4. New batch with identical entry triggers duplicate_warning (409), overridable with allow_duplicate:true
  const dupWarn = await reqJson(env, "POST", "/api/voice/commit", {
    buddyKey: key,
    body: {
      batch_id: "batch_marathi_002",
      entries: [parsed.data.entries[0]],
    },
  });
  assert.equal(dupWarn.status, 409);
  assert.equal(dupWarn.data.duplicate_warning, true);

  const dupIntentional = await reqJson(env, "POST", "/api/voice/commit", {
    buddyKey: key,
    body: {
      batch_id: "batch_marathi_002",
      entries: [parsed.data.entries[0]],
      allow_duplicate: true,
    },
  });
  assert.equal(dupIntentional.status, 200);

  // 5. Correction without entry_id when multiple entries exist asks WHICH event to update!
  const disambig = await reqJson(env, "POST", "/api/voice/correct", {
    buddyKey: key,
    body: { new_amount_paise: 5000 },
  });
  assert.equal(disambig.status, 409);
  assert.equal(disambig.data.needs_disambiguation, true);
  assert.ok(disambig.data.candidates.length >= 2);

  // Correct specific entry_id -> audit trail preserved!
  const targetId = commit1.data.committed_entries[0].id;
  const corrected = await reqJson(env, "POST", "/api/voice/correct", {
    buddyKey: key,
    body: { entry_id: targetId, new_amount_paise: 4500 },
  });
  assert.equal(corrected.status, 200);
  assert.equal(corrected.data.new_amount_paise, 4500);

  // 6. Goal contribution via voice creates ONE shared movement ID across voice_entries & set_aside_ledger!
  const moveDraft = parseVoiceUtteranceDeterministic("I moved ₹280 to Goa");
  const moveCommit = await reqJson(env, "POST", "/api/voice/commit", {
    buddyKey: key,
    body: { batch_id: "batch_move_goa_1", entries: moveDraft.entries },
  });
  assert.equal(moveCommit.status, 200);
  const committedMove = moveCommit.data.committed_entries[0];
  assert.ok(committedMove.linked_ledger_id);
  assert.equal(committedMove.id, committedMove.linked_ledger_id, "Single movement must share ONE ID across views");
  assert.equal(moveCommit.data.state.saved_amount, 280);

  // 7. Privacy check: ZERO raw audio or full transcript columns exist in voice_entries!
  const cols = db.sqlite.prepare("PRAGMA table_info(voice_entries)").all().map((c) => c.name);
  assert.equal(cols.includes("transcript"), false);
  assert.equal(cols.includes("raw_audio"), false);
});

// =========================================================================
// VL-3: Exact Loan Numeric Acceptance Tests (All 4 Rows to the EXACT Paise!)
// =========================================================================
test("VL-3: Loan engine matches all 4 numeric acceptance benchmarks to the EXACT paise", () => {
  const base = {
    outstanding_principal_paise: 300000000, // ₹30,00,000
    annual_rate_pct: 8.5,
    current_emi_paise: 3000000, // ₹30,000
    next_payment_date: "2027-01-05",
  };

  const none = simulateLoanSchedule(base);
  const once280 = simulateLoanSchedule({ ...base, extra_once_paise: 28000 });
  const monthly3000 = simulateLoanSchedule({ ...base, extra_monthly_paise: 300000 });
  const monthly5000 = simulateLoanSchedule({ ...base, extra_monthly_paise: 500000 });

  assert.equal(none.payoff_month, 175);
  assert.equal(none.total_interest_paise, 223697726); // ₹22,36,977.26

  assert.equal(once280.payoff_month, 175);
  assert.equal(once280.total_interest_paise, 223630111); // ₹22,36,301.11
  assert.equal(none.total_interest_paise - once280.total_interest_paise, 67615); // ₹676.15

  assert.equal(monthly3000.payoff_month, 147);
  assert.equal(monthly3000.total_interest_paise, 182799761); // ₹18,27,997.61
  assert.equal(none.total_interest_paise - monthly3000.total_interest_paise, 40897965); // ₹4,08,979.65

  assert.equal(monthly5000.payoff_month, 133);
  assert.equal(monthly5000.total_interest_paise, 163294680); // ₹16,32,946.80
  assert.equal(none.total_interest_paise - monthly5000.total_interest_paise, 60403046); // ₹6,04,030.46
});

// =========================================================================
// VL-4: Loan Edge Cases, RBI Directions, Prepay vs Build Savings & Read-Only Invariant
// =========================================================================
test("VL-4: Loan edge cases (0%, negative amortisation, min prepayment, unsupported structures, RBI, prepay vs savings) & zero balance mutation", async () => {
  // 0% interest
  const zeroRate = simulateLoanSchedule({ outstanding_principal_paise: 100000, annual_rate_pct: 0, current_emi_paise: 30000 });
  assert.equal(zeroRate.ok, true);
  assert.equal(zeroRate.payoff_month, 4);
  assert.equal(zeroRate.total_interest_paise, 0);
  assert.equal(zeroRate.final_payment_paise, 10000);

  // Zero balance
  const zeroBal = simulateLoanSchedule({ outstanding_principal_paise: 0, annual_rate_pct: 8.5, current_emi_paise: 3000000 });
  assert.equal(zeroBal.ok, true);
  assert.equal(zeroBal.payoff_month, 0);

  // Negative amortisation (EMI ₹10,000 < Month 1 interest ₹21,250)
  const negAmort = simulateLoanSchedule({ outstanding_principal_paise: 300000000, annual_rate_pct: 8.5, current_emi_paise: 1000000 });
  assert.equal(negAmort.ok, false);
  assert.equal(negAmort.reason, "negative_amortisation");

  // Lender minimum prepayment threshold
  const minFail = simulateLoanSchedule({
    outstanding_principal_paise: 300000000,
    annual_rate_pct: 8.5,
    current_emi_paise: 3000000,
    extra_once_paise: 28000,
    min_prepayment_paise: 1000000,
  });
  assert.equal(minFail.ok, false);
  assert.equal(minFail.reason, "below_lender_minimum");
  assert.equal(minFail.suggestion, "accumulate_prepayment_fund");

  // Unsupported structures
  assert.equal(simulateLoanSchedule({ structure_type: "revolving_credit", outstanding_principal_paise: 100000, annual_rate_pct: 36, current_emi_paise: 5000 }).unsupported_structure, true);
  assert.equal(simulateLoanSchedule({ structure_type: "moratorium", outstanding_principal_paise: 100000, annual_rate_pct: 8.5, current_emi_paise: 5000 }).unsupported_structure, true);

  // Date rollover (Jan 31 + 1 month -> Feb 28)
  const rollover = simulateLoanSchedule({
    outstanding_principal_paise: 50000,
    annual_rate_pct: 0,
    current_emi_paise: 25000,
    next_payment_date: "2027-01-31",
    include_schedule: true,
  });
  assert.equal(rollover.schedule[0].payment_date, "2027-01-31");
  assert.equal(rollover.schedule[1].payment_date, "2027-02-28");

  // RBI unknown contract -> shows interest BEFORE fees (fee_known: false), never hard-codes universal zero!
  const previewUnknown = buildLoanPayoffPreview({
    outstanding_principal_paise: 300000000,
    annual_rate_pct: 8.5,
    current_emi_paise: 3000000,
    rate_type: "fixed",
    borrower_category: "unknown",
    one_off_extra_paise: 28000,
    from_spending_decision: true,
  });
  assert.equal(previewUnknown.default_mode, "one_off");
  assert.equal(previewUnknown.one_off.fee_known, false);
  assert.match(previewUnknown.one_off.net_interest_benefit_label, /BEFORE fees/i);

  // Floating-rate rise scenario
  const previewFloat = buildLoanPayoffPreview({
    outstanding_principal_paise: 300000000,
    annual_rate_pct: 8.5,
    current_emi_paise: 3000000,
    rate_type: "floating",
    borrower_category: "individual_non_business",
  });
  assert.ok(previewFloat.rate_rise);
  assert.equal(previewFloat.rate_rise.visible_rate_assumption_pct, 9.5);
  assert.ok(previewFloat.rate_rise.extra_months_added > 0);

  // Prepay vs Build Savings: identical budget, ending net worth = assets - liabilities (NO double counting), emergency reserve protected!
  const cmp = comparePrepayVsSavings({
    outstanding_principal_paise: 300000000,
    annual_rate_pct: 8.5,
    current_emi_paise: 3000000,
    extra_monthly_paise: 300000,
    user_return_pct: 6.0,
    emergency_reserve_target_paise: 5000000, // ₹50,000 reserve target
    current_liquid_savings_paise: 1000000,   // ₹10,000 current -> ₹40,000 gap protected!
  });
  assert.equal(cmp.ok, true);
  assert.equal(cmp.educational_only, true);
  assert.equal(cmp.emergency_reserve_protection.protected_before_prepay, true);
  assert.equal(cmp.emergency_reserve_protection.gap_paise, 4000000);
  // Check exact net worth = liquid_assets - remaining_loan_balance (NEVER double-counting interest avoided!)
  for (const k of ["adverse", "zero", "user_assumed"]) {
    const s = cmp.scenarios[k];
    assert.equal(s.prepay.ending_net_worth_paise, s.prepay.ending_liquid_assets_paise - s.prepay.remaining_loan_balance_paise);
    assert.equal(s.build_savings.ending_net_worth_paise, s.build_savings.ending_liquid_assets_paise - s.build_savings.remaining_loan_balance_paise);
  }
  // At 6% after-tax return vs 8.5% loan rate, prepaying yields strictly higher ending net worth!
  assert.ok(cmp.scenarios.user_assumed.net_worth_advantage_prepay_paise > 0);

  // API read-only invariant: calling /api/loans/preview & /api/loans/compare-savings NEVER changes buddy balances or XP!
  const db = createSqliteD1Adapter();
  const env = makeEnv(db);
  const key = "user-loan-readonly";
  const stBefore = (await reqJson(env, "GET", "/api/buddy/state", { buddyKey: key })).data;
  await reqJson(env, "POST", "/api/loans/preview", {
    buddyKey: key,
    body: { outstanding_principal_paise: 300000000, annual_rate_pct: 8.5, current_emi_paise: 3000000, recurring_extra_paise: 500000 },
  });
  await reqJson(env, "POST", "/api/loans/compare-savings", {
    buddyKey: key,
    body: { outstanding_principal_paise: 300000000, annual_rate_pct: 8.5, current_emi_paise: 3000000, extra_monthly_paise: 500000, user_return_pct: 6 },
  });
  const stAfter = (await reqJson(env, "GET", "/api/buddy/state", { buddyKey: key })).data;
  assert.equal(stAfter.saved_amount, stBefore.saved_amount);
  assert.equal(stAfter.xp, stBefore.xp);
});

// =========================================================================
// VL-5: Small Game Changes (Bus-Stop Sapling, Debt-Free Sunrise, Weekly Story) & Migration 0003 Rollback
// =========================================================================
test("VL-5: Bus-stop sapling, Debt-free sunrise, Weekly story (max 1/week) & reversible migration 0003", async () => {
  const db = createSqliteD1Adapter();
  const env = makeEnv(db);
  const key = "user-game-rules";

  // Stage 0: fresh user -> sapling Seed, weekly story retention Unknown
  const s0 = (await reqJson(env, "GET", "/api/buddy/state", { buddyKey: key })).data;
  assert.equal(s0.bus_stop_sapling.stage, 0);
  assert.equal(s0.weekly_story.retention_status, "unknown");
  assert.equal(s0.weekly_story.public_debt_balances_shown, false);

  // Stage 1: confirm lower-cost choice -> plants sapling
  const saveRes = await reqJson(env, "POST", "/api/buddy/save", {
    buddyKey: key,
    body: { amount: 280, source: "Bus instead of cab", confirmed: true },
  });
  assert.equal(saveRes.status, 200);
  const s1 = (await reqJson(env, "GET", "/api/buddy/state", { buddyKey: key })).data;
  assert.equal(s1.bus_stop_sapling.stage, 1);
  const decisionId = saveRes.data.save_id || s1.saves_history[0]?.id;

  // Stage 2: report ₹140 contribution -> waters sapling
  const contrib = await reqJson(env, "POST", "/api/set-aside/contributions", {
    buddyKey: key,
    body: { amount_inr: 140, idempotency_key: "vl5_c1", decision_ids: [decisionId] },
  });
  assert.equal(contrib.data.state.bus_stop_sapling.stage, 2);

  // Stage 3: Day-7 retention check with ₹100 retained (₹40 used) -> leaf grown ONLY for retained amount
  const ret = await reqJson(env, "POST", "/api/set-aside/retention-checkin", {
    buddyKey: key,
    body: { milestone_day: 7, status: "some", used_inr: 40, idempotency_key: "vl5_r1" },
  });
  assert.equal(ret.data.state.bus_stop_sapling.stage, 3);
  assert.equal(ret.data.state.bus_stop_sapling.day7_retained_inr, 100);

  // Weekly story review habit rewarded AT MOST ONCE per week (even after user needed ₹40 back!)
  const claim1 = await reqJson(env, "POST", "/api/buddy/weekly-review-claim", { buddyKey: key });
  assert.equal(claim1.data.already_rewarded, false);
  assert.equal(claim1.data.xp_awarded, 25);
  const claim2 = await reqJson(env, "POST", "/api/buddy/weekly-review-claim", { buddyKey: key });
  assert.equal(claim2.data.already_rewarded, true);
  assert.equal(claim2.data.xp_awarded, 0);

  // Debt-free sunrise: preview shows months closer, permanent reflects ONLY actual recorded principal progress!
  const loanSave = await reqJson(env, "POST", "/api/loans", {
    buddyKey: key,
    body: { loan_name: "Home Loan", outstanding_principal_paise: 300000000, annual_rate_pct: 8.5, current_emi_paise: 3000000 },
  });
  assert.equal(loanSave.data.loan.debt_free_sunrise.permanent_stage, 0);
  const sunrisePreview = computeDebtFreeSunrise(loanSave.data.loan, { recurring: { months_saved: 28 } });
  assert.equal(sunrisePreview.permanent_stage, 0, "Hypothetical preview MUST NOT advance permanent sunrise");
  assert.equal(sunrisePreview.preview_months_closer, 28);

  // Editing/undoing a comparison NEVER reverses posted real/reported funds!
  const undoRes = await reqJson(env, "POST", "/api/buddy/history/" + decisionId + "/undo", { buddyKey: key });
  assert.equal(undoRes.data.state.saved_amount, 100, "Posted net set-aside ₹100 remains untouched after undoing decision");

  // Reversible migration 0003 up -> down preserves buddy_saves, buddy_state & set_aside_ledger!
  const migUp = fs.readFileSync(path.resolve("migrations/0003_voice_and_loan_v1.sql"), "utf8");
  const migDown = fs.readFileSync(path.resolve("migrations-rollback/0003_voice_and_loan_v1_down.sql"), "utf8");
  db.sqlite.exec(migUp);
  db.sqlite.exec(migDown);
  const buddyStillThere = db.sqlite.prepare("SELECT COUNT(*) as c FROM buddy_state").get();
  const ledgerStillThere = db.sqlite.prepare("SELECT COUNT(*) as c FROM set_aside_ledger").get();
  assert.ok(buddyStillThere.c >= 1);
  assert.ok(ledgerStillThere.c >= 1);

  // Static invariant: no real payment API endpoints in voiceParser.js, loanEngine.js, or voice-loan.js
  for (const rel of ["src/voiceParser.js", "src/loanEngine.js", "public/voice-loan.js"]) {
    const src = fs.readFileSync(path.resolve(rel), "utf8");
    assert.equal(/razorpay|stripe|cashfree|payu|upi:\/\/pay/i.test(src), false, rel + " must not reference payment APIs");
  }
});

// =========================================================================
// VL-6: Preview DB Isolation & Forward-Only Migration Safety
// =========================================================================
test("VL-6: wrangler.toml and wrangler.preview.toml have distinct D1 database_ids and migrations/ has zero DROP TABLE or _down.sql", () => {
  const prodToml = fs.readFileSync(path.resolve("wrangler.toml"), "utf8");
  const prevToml = fs.readFileSync(path.resolve("wrangler.preview.toml"), "utf8");
  const prodDbId = prodToml.match(/database_id\s*=\s*"([^"]+)"/)?.[1];
  const prevDbId = prevToml.match(/database_id\s*=\s*"([^"]+)"/)?.[1];
  assert.ok(prodDbId && prevDbId, "Both wrangler configs must declare database_id");
  assert.notEqual(prodDbId, prevDbId, "Preview and production must never share the same D1 database_id");

  const migDir = path.resolve("migrations");
  const files = fs.readdirSync(migDir).filter((f) => f.endsWith(".sql")).sort();
  assert.ok(files.length >= 2, "Forward migrations must exist in worker/migrations/");
  for (const f of files) {
    assert.equal(/_down\.sql$/i.test(f), false, `Rollback script must not live in migrations/: ${f}`);
    const sql = fs.readFileSync(path.join(migDir, f), "utf8");
    assert.equal(/\bDROP\s+TABLE\b/i.test(sql), false, `Forward migration must not contain DROP TABLE: ${f}`);
  }

  // Forward-only migration idempotency check (apply twice on disposable SQLite)
  const disposable = new DatabaseSync(":memory:");
  for (const f of files) {
    const sql = fs.readFileSync(path.join(migDir, f), "utf8");
    disposable.exec(sql);
  }
  for (const f of files) {
    const sql = fs.readFileSync(path.join(migDir, f), "utf8");
    disposable.exec(sql); // Second run must be a clean no-op
  }
  const tables = disposable
    .prepare("SELECT name FROM sqlite_master WHERE type='table'")
    .all()
    .map((r) => r.name);
  assert.ok(tables.includes("set_aside_ledger"));
  assert.ok(tables.includes("voice_commit_batches"));
  assert.ok(tables.includes("voice_entries"));
  assert.ok(tables.includes("loan_profiles"));
});

// =========================================================================
// VL-7: Multilingual Paraphrases, Linked-Ledger Guard & UI Payload Guards
// =========================================================================
test("VL-7: Multilingual planned/unit-price/instead-of paraphrases & loan repeat/reserve UI payload guards", async () => {
  // Marathi & Hindi future/planned expenses
  const mrPlan = parseVoiceUtteranceDeterministic("उद्या ₹500 भाडे देईन");
  assert.equal(mrPlan.can_commit, false);
  assert.equal(mrPlan.entries[0]?.factual_status, "planned");

  const hiPlan = parseVoiceUtteranceDeterministic("मैं कल ₹800 बिजली का बिल भरूंगा");
  assert.equal(hiPlan.can_commit, false);
  assert.equal(hiPlan.entries[0]?.factual_status, "planned");

  // Unit-price paraphrases (English & Marathi)
  const enUnit = parseVoiceUtteranceDeterministic("I bought 3 teas at ₹30 apiece");
  assert.equal(enUnit.summary.total_spent_paise, 9000);

  const mrUnit = parseVoiceUtteranceDeterministic("2 कप कॉफी ₹120 प्रत्येकी");
  assert.equal(mrUnit.summary.total_spent_paise, 24000);

  // Paraphrase of multi-expense + hypothetical alternative
  const enAlt = parseVoiceUtteranceDeterministic("I paid ₹50 for metro and ₹180 for thali rather than a ₹350 cab");
  assert.equal(enAlt.summary.total_spent_paise, 23000);
  assert.equal(enAlt.summary.avoided_spend_paise, 30000);

  // Server-side respect for repeat_monthly_enabled: false
  const cmpOff = comparePrepayVsSavings({
    outstanding_principal_inr: 3000000,
    annual_rate_pct: 8.5,
    current_emi_inr: 30000,
    extra_monthly_inr: 5000,
    extra_once_inr: 0,
    repeat_monthly_enabled: false,
    horizon_months: 12,
  });
  assert.equal(cmpOff.ok, true);
  assert.equal(
    cmpOff.scenarios.zero.prepay.remaining_loan_balance_paise,
    cmpOff.scenarios.zero.build_savings.remaining_loan_balance_paise,
    "repeat_monthly_enabled: false must force extra_monthly_paise to 0 server-side"
  );

  // Static check on public/voice-loan.js: never auto-classify Goa saved_amount as emergency cash & zero extra_monthly when repeat off
  const uiJs = fs.readFileSync(path.resolve("public/voice-loan.js"), "utf8");
  assert.equal(
    uiJs.includes("current_liquid_savings_paise: Math.round(Number(currentState?.saved_amount"),
    false,
    "public/voice-loan.js must not automatically classify active goal saved_amount as emergency cash"
  );
  assert.ok(
    uiJs.includes("extra_monthly_paise: repeatOn ? base.recurring_extra_paise : 0"),
    "public/voice-loan.js must send extra_monthly_paise: 0 when repeat toggle is off"
  );
});
