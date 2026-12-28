import { randomId } from "./auth.js";
import {
  isDemoUserKey,
  toIstDateString,
  getCurrentIstWeekBounds,
} from "./buddy.js";

export const MAX_SINGLE_MOVE_PAISE = 100_000_000; // ₹10,00,000 cap
export const CURRENCY_INR = "INR";

const ALLOWED_CHANNELS = new Set([
  "gpay_self_transfer",
  "bank_savings_pot",
  "demo_simulated",
  "plan_only",
]);

const ALLOWED_CONTRIBUTION_SOURCES = new Set([
  "self_transfer",
  "bank_schedule",
  "legacy_self_report",
]);

const ensuredDbs = new WeakSet();

export function isSetAsideV2Enabled(env, request = null) {
  const flag = String(env?.SET_ASIDE_V2 ?? "0").trim().toLowerCase();
  if (flag === "1" || flag === "true" || flag === "on") return true;
  // A sample-only rollout must use the same explicit scoped key as Buddy.
  if (flag === "demo") return /^demo:[a-zA-Z0-9_:-]{1,75}$/.test(request?.headers?.get("x-buddy-key") || "");
  if (flag === "preview" && request) {
    try {
      const u = new URL(request.url);
      return u.searchParams.get("set_aside_v2") === "1";
    } catch {
      return false;
    }
  }
  return false;
}

export function deriveGoalId(worldTheme) {
  const clean = String(worldTheme || "goa").toLowerCase().replace(/[^a-z0-9_-]/g, "");
  return `goal_${clean || "goa"}`;
}

export function serverProvenanceForUser(userKey) {
  return isDemoUserKey(userKey) ? "simulated" : "user_reported";
}

export function paiseToInr(paise) {
  return Math.round(Number(paise || 0) / 100);
}

export function parsePositivePaise(body) {
  if (body?.amount_paise !== undefined && body?.amount_paise !== null && body?.amount_paise !== "") {
    const raw = Number(body.amount_paise);
    if (!Number.isFinite(raw) || !Number.isInteger(raw) || raw <= 0) {
      return { ok: false, status: 400, error: "Amount must be a positive integer in paise." };
    }
    if (raw > MAX_SINGLE_MOVE_PAISE) {
      return { ok: false, status: 400, error: "Amount exceeds the ₹10,00,000 single-entry cap." };
    }
    return { ok: true, paise: raw };
  }
  const inrRaw = body?.amount_inr ?? body?.amount;
  if (inrRaw === undefined || inrRaw === null || inrRaw === "") {
    return { ok: false, status: 400, error: "Amount is required." };
  }
  const inr = Number(inrRaw);
  if (!Number.isFinite(inr) || inr <= 0) {
    return { ok: false, status: 400, error: "Amount must be greater than ₹0." };
  }
  const paise = Math.round(inr * 100);
  if (paise <= 0) {
    return { ok: false, status: 400, error: "Amount must be greater than ₹0." };
  }
  if (paise > MAX_SINGLE_MOVE_PAISE) {
    return { ok: false, status: 400, error: "Amount exceeds the ₹10,00,000 single-entry cap." };
  }
  return { ok: true, paise };
}

export function rejectForgedClientFlags(body) {
  if (!body || typeof body !== "object") return null;
  if (body.provenance !== undefined) {
    return { ok: false, status: 403, error: "Client cannot specify provenance; it is assigned by the server." };
  }
  if (body.verified !== undefined || body.bank_verified !== undefined) {
    return { ok: false, status: 403, error: "Client cannot forge bank verification status." };
  }
  if (body.is_seed !== undefined) {
    return { ok: false, status: 403, error: "Client cannot set seed flags." };
  }
  return null;
}

export function checkOwnerAndGoalAuth(body, userKey, expectedGoalId) {
  if (body?.user_key && String(body.user_key) !== String(userKey)) {
    return { ok: false, status: 403, error: "Cross-user write rejected." };
  }
  if (body?.owner_key && String(body.owner_key) !== String(userKey)) {
    return { ok: false, status: 403, error: "Cross-user write rejected." };
  }
  if (body?.goal_id && String(body.goal_id) !== String(expectedGoalId)) {
    return { ok: false, status: 403, error: "Cross-goal write rejected." };
  }
  return null;
}

export async function ensureSetAsideTables(db) {
  if (!db) return;
  if (ensuredDbs.has(db)) return;
  const stmts = [
    `CREATE TABLE IF NOT EXISTS set_aside_intents (
      id TEXT PRIMARY KEY,
      user_key TEXT NOT NULL,
      goal_id TEXT NOT NULL,
      amount_paise INTEGER NOT NULL CHECK(amount_paise > 0),
      currency TEXT NOT NULL DEFAULT 'INR',
      decision_ids_json TEXT NOT NULL DEFAULT '[]',
      channel TEXT NOT NULL DEFAULT 'gpay_self_transfer',
      status TEXT NOT NULL DEFAULT 'pending',
      idempotency_key TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`,
    `CREATE INDEX IF NOT EXISTS idx_set_aside_intents_owner ON set_aside_intents(user_key, goal_id, status)`,
    `CREATE TABLE IF NOT EXISTS set_aside_ledger (
      id TEXT PRIMARY KEY,
      user_key TEXT NOT NULL,
      goal_id TEXT NOT NULL,
      entry_type TEXT NOT NULL CHECK(entry_type IN ('contribution', 'withdrawal', 'correction')),
      amount_paise INTEGER NOT NULL,
      currency TEXT NOT NULL DEFAULT 'INR',
      provenance TEXT NOT NULL CHECK(provenance IN ('user_reported', 'simulated')),
      source TEXT NOT NULL,
      idempotency_key TEXT NOT NULL UNIQUE,
      parent_entry_id TEXT DEFAULT NULL,
      intent_id TEXT DEFAULT NULL,
      note TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`,
    `CREATE INDEX IF NOT EXISTS idx_set_aside_ledger_owner ON set_aside_ledger(user_key, goal_id, created_at)`,
    `CREATE TABLE IF NOT EXISTS set_aside_allocations (
      id TEXT PRIMARY KEY,
      user_key TEXT NOT NULL,
      goal_id TEXT NOT NULL,
      ledger_entry_id TEXT NOT NULL,
      decision_id TEXT NOT NULL,
      amount_paise INTEGER NOT NULL CHECK(amount_paise > 0),
      status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active', 'released')),
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      released_at TEXT DEFAULT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS idx_set_aside_alloc_decision ON set_aside_allocations(user_key, decision_id, status)`,
    `CREATE INDEX IF NOT EXISTS idx_set_aside_alloc_ledger ON set_aside_allocations(user_key, ledger_entry_id, status)`,
    `CREATE TABLE IF NOT EXISTS retention_checkins (
      id TEXT PRIMARY KEY,
      user_key TEXT NOT NULL,
      goal_id TEXT NOT NULL,
      milestone_day INTEGER NOT NULL CHECK(milestone_day IN (7, 30)),
      status TEXT NOT NULL CHECK(status IN ('all', 'some', 'none', 'skip')),
      eligible_paise INTEGER NOT NULL DEFAULT 0,
      reported_remaining_paise INTEGER DEFAULT NULL,
      linked_withdrawal_id TEXT DEFAULT NULL,
      idempotency_key TEXT NOT NULL UNIQUE,
      checked_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`,
    `CREATE INDEX IF NOT EXISTS idx_retention_checkins_owner ON retention_checkins(user_key, goal_id, checked_at)`,
    `CREATE TABLE IF NOT EXISTS set_aside_pilot_metrics (
      user_key TEXT PRIMARY KEY,
      cohort TEXT NOT NULL DEFAULT 'guided_self_transfer' CHECK(cohort IN ('reminder_only', 'guided_self_transfer')),
      first_decision_at TEXT DEFAULT NULL,
      first_set_aside_at TEXT DEFAULT NULL,
      voluntary_total_savings_start_paise INTEGER DEFAULT NULL,
      voluntary_total_savings_followup_paise INTEGER DEFAULT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`,
  ];
  for (const s of stmts) {
    await db.prepare(s).run().catch(() => {});
  }
  ensuredDbs.add(db);
}

async function runAtomicBatch(db, statements) {
  if (typeof db.batch === "function") {
    return await db.batch(statements);
  }
  const results = [];
  for (const stmt of statements) {
    results.push(await stmt.run());
  }
  return results;
}

export async function ensureDemoSetAsideSeed(db, userKey, goalId) {
  if (!isDemoUserKey(userKey)) return;
  await ensureSetAsideTables(db);
  const seedKey = `demo_seed:${userKey}:${goalId}`;
  const existing = await db
    .prepare("SELECT id FROM set_aside_ledger WHERE idempotency_key = ?")
    .bind(seedKey)
    .first()
    .catch(() => null);
  if (existing) return;

  const entryId = randomId("sal");
  const seedCreatedAt = new Date(Date.now() - 8 * 24 * 3600 * 1000)
    .toISOString()
    .slice(0, 19)
    .replace("T", " ");
  await db
    .prepare(
      `INSERT OR IGNORE INTO set_aside_ledger
        (id, user_key, goal_id, entry_type, amount_paise, currency, provenance, source, idempotency_key, note, created_at)
       VALUES (?, ?, ?, 'contribution', 475000, 'INR', 'simulated', 'demo_seed', ?, 'Simulated Goa demo starting balance', ?)`,
    )
    .bind(entryId, userKey, goalId, seedKey, seedCreatedAt)
    .run()
    .catch(() => {});

  // Allocate demo seed against demo seed decisions so seeded decisions are not shown as open to move
  const seedDecisionsRes = await db
    .prepare("SELECT id, amount_inr FROM buddy_saves WHERE user_key = ? AND undone = 0 AND is_seed = 1")
    .bind(userKey)
    .all()
    .catch(() => ({ results: [] }));
  const allocStmts = [];
  for (const d of seedDecisionsRes?.results || []) {
    const dp = Math.max(0, Math.round(Number(d.amount_inr || 0) * 100));
    if (dp > 0) {
      allocStmts.push(
        db
          .prepare(
            `INSERT INTO set_aside_allocations
              (id, user_key, goal_id, ledger_entry_id, decision_id, amount_paise, status, created_at)
             VALUES (?, ?, ?, ?, ?, ?, 'active', ?)`,
          )
          .bind(randomId("saa"), userKey, goalId, entryId, d.id, dp, seedCreatedAt),
      );
    }
  }
  if (allocStmts.length > 0) {
    await runAtomicBatch(db, allocStmts).catch(() => {});
  }
}

export async function recordPilotFirstDecision(db, userKey) {
  if (isDemoUserKey(userKey)) return;
  await ensureSetAsideTables(db);
  await db
    .prepare(
      `INSERT INTO set_aside_pilot_metrics (user_key, cohort, first_decision_at, updated_at)
       VALUES (?, 'guided_self_transfer', datetime('now'), datetime('now'))
       ON CONFLICT(user_key) DO UPDATE SET
         first_decision_at = COALESCE(set_aside_pilot_metrics.first_decision_at, datetime('now')),
         updated_at = datetime('now')`,
    )
    .bind(userKey)
    .run()
    .catch(() => {});
}

export async function recordPilotFirstSetAside(db, userKey) {
  if (isDemoUserKey(userKey)) return;
  await ensureSetAsideTables(db);
  await db
    .prepare(
      `INSERT INTO set_aside_pilot_metrics (user_key, cohort, first_set_aside_at, updated_at)
       VALUES (?, 'guided_self_transfer', datetime('now'), datetime('now'))
       ON CONFLICT(user_key) DO UPDATE SET
         first_set_aside_at = COALESCE(set_aside_pilot_metrics.first_set_aside_at, datetime('now')),
         updated_at = datetime('now')`,
    )
    .bind(userKey)
    .run()
    .catch(() => {});
}

export function computeNetLedgerPaise(ledgerRows) {
  let net = 0;
  for (const r of ledgerRows || []) {
    const amt = Math.round(Number(r.amount_paise || 0));
    if (r.entry_type === "contribution") net += amt;
    else if (r.entry_type === "withdrawal") net -= amt;
    else if (r.entry_type === "correction") net += amt;
  }
  return Math.max(0, net);
}

export function computeSetAsideWeeklySummary({
  activeDecisions,
  ledgerRows,
  netSetAsidePaise,
  nowMs = Date.now(),
}) {
  const bounds = getCurrentIstWeekBounds(nowMs);
  const inWeek = (ts) => {
    const d = toIstDateString(ts, nowMs);
    return d >= bounds.week_start_date && d <= bounds.week_end_date;
  };

  let spentLessPaise = 0;
  let decisionsThisWeek = 0;
  const weekDecisions = [];
  for (const d of activeDecisions || []) {
    if (Number(d.undone || 0) === 1) continue;
    if (inWeek(d.created_at)) {
      spentLessPaise += Math.max(0, Math.round(Number(d.amount_inr || 0) * 100));
      decisionsThisWeek++;
      weekDecisions.push(d);
    }
  }

  let movedPaise = 0;
  let takenBackPaise = 0;
  let correctionsPaise = 0;
  for (const r of ledgerRows || []) {
    if (r.source === "demo_seed") continue;
    if (!inWeek(r.created_at)) continue;
    const amt = Math.round(Number(r.amount_paise || 0));
    if (r.entry_type === "contribution") movedPaise += amt;
    else if (r.entry_type === "withdrawal") takenBackPaise += amt;
    else if (r.entry_type === "correction") correctionsPaise += amt;
  }

  const netChangePaise = movedPaise - takenBackPaise + correctionsPaise;

  return {
    week_start_date: bounds.week_start_date,
    week_end_date: bounds.week_end_date,
    week_range_label: bounds.week_range_label,
    spent_less_paise: spentLessPaise,
    spent_less_inr: paiseToInr(spentLessPaise),
    moved_paise: movedPaise,
    moved_inr: paiseToInr(movedPaise),
    taken_back_paise: takenBackPaise,
    taken_back_inr: paiseToInr(takenBackPaise),
    corrections_paise: correctionsPaise,
    corrections_inr: paiseToInr(correctionsPaise),
    net_change_paise: netChangePaise,
    net_change_inr: paiseToInr(netChangePaise),
    all_time_set_aside_paise: netSetAsidePaise,
    all_time_set_aside_inr: paiseToInr(netSetAsidePaise),
    decisions_this_week: decisionsThisWeek,
    week_decisions: weekDecisions,
  };
}

export async function getSetAsideSummary(db, userKey, goalId, activeDecisions = [], nowMs = Date.now()) {
  await ensureSetAsideTables(db);
  if (isDemoUserKey(userKey)) {
    await ensureDemoSetAsideSeed(db, userKey, goalId);
  }

  const [ledgerRes, allocRes, intentsRes, checkinsRes] = await Promise.all([
    db
      .prepare("SELECT * FROM set_aside_ledger WHERE user_key = ? AND goal_id = ? ORDER BY created_at DESC, id DESC")
      .bind(userKey, goalId)
      .all()
      .catch(() => ({ results: [] })),
    db
      .prepare("SELECT * FROM set_aside_allocations WHERE user_key = ? AND goal_id = ? AND status = 'active'")
      .bind(userKey, goalId)
      .all()
      .catch(() => ({ results: [] })),
    db
      .prepare("SELECT * FROM set_aside_intents WHERE user_key = ? AND goal_id = ? AND status = 'pending' ORDER BY created_at DESC")
      .bind(userKey, goalId)
      .all()
      .catch(() => ({ results: [] })),
    db
      .prepare("SELECT * FROM retention_checkins WHERE user_key = ? AND goal_id = ? ORDER BY checked_at DESC, rowid DESC")
      .bind(userKey, goalId)
      .all()
      .catch(() => ({ results: [] })),
  ]);

  const ledgerRows = ledgerRes?.results || [];
  const activeAllocations = allocRes?.results || [];
  const pendingIntents = (intentsRes?.results || []).map((it) => {
    let decisionIds = [];
    try {
      decisionIds = JSON.parse(it.decision_ids_json || "[]");
    } catch {
      decisionIds = [];
    }
    return {
      id: it.id,
      goal_id: it.goal_id,
      amount_paise: Math.round(Number(it.amount_paise || 0)),
      amount_inr: paiseToInr(it.amount_paise),
      currency: it.currency || CURRENCY_INR,
      decision_ids: decisionIds,
      channel: it.channel,
      status: it.status,
      idempotency_key: it.idempotency_key,
      created_at: it.created_at,
    };
  });
  const checkins = checkinsRes?.results || [];

  const allocatedByDecision = new Map();
  const allocatedByLedger = new Map();
  for (const a of activeAllocations) {
    const ap = Math.round(Number(a.amount_paise || 0));
    allocatedByDecision.set(a.decision_id, (allocatedByDecision.get(a.decision_id) || 0) + ap);
    allocatedByLedger.set(a.ledger_entry_id, (allocatedByLedger.get(a.ledger_entry_id) || 0) + ap);
  }

  const pendingDecisionIds = new Set();
  for (const it of pendingIntents) {
    for (const did of it.decision_ids) pendingDecisionIds.add(did);
  }

  let spentLessPaise = 0;
  let openToSetAsidePaise = 0;
  const openDecisions = [];

  for (const d of activeDecisions || []) {
    if (Number(d.undone || 0) === 1) continue;
    const dp = Math.max(0, Math.round(Number(d.amount_inr || 0) * 100));
    spentLessPaise += dp;
    const allocated = allocatedByDecision.get(d.id) || 0;
    const openPaise = Math.max(0, dp - allocated);
    if (openPaise > 0) {
      openToSetAsidePaise += openPaise;
      openDecisions.push({
        id: d.id,
        source: d.source,
        amount_paise: dp,
        amount_inr: paiseToInr(dp),
        allocated_paise: allocated,
        allocated_inr: paiseToInr(allocated),
        open_paise: openPaise,
        open_inr: paiseToInr(openPaise),
        has_pending_intent: pendingDecisionIds.has(d.id),
        created_at: d.created_at,
      });
    }
  }

  const netSetAsidePaise = computeNetLedgerPaise(ledgerRows);
  const previewTotalPaise = netSetAsidePaise + openToSetAsidePaise;

  // Unassigned contributions available to link to open decisions (e.g. bank-scheduled moves or released allocations)
  const unassignedContributions = [];
  for (const r of ledgerRows) {
    if (r.entry_type !== "contribution" || r.source === "demo_seed") continue;
    const used = allocatedByLedger.get(r.id) || 0;
    const avail = Math.max(0, Math.round(Number(r.amount_paise || 0)) - used);
    if (avail > 0) {
      unassignedContributions.push({
        id: r.id,
        source: r.source,
        amount_paise: Math.round(Number(r.amount_paise || 0)),
        available_paise: avail,
        available_inr: paiseToInr(avail),
        note: r.note || "",
        created_at: r.created_at,
      });
    }
  }

  // Retention check-in eligibility (7-day and 30-day)
  const nonSeedContribs = ledgerRows.filter((r) => r.entry_type === "contribution" && r.source !== "demo_seed");
  const oldestContribMs =
    nonSeedContribs.length > 0
      ? Math.min(
          ...nonSeedContribs.map((r) => {
            const s = String(r.created_at || "");
            const dt = new Date(s.includes("T") ? s : s.replace(" ", "T") + "Z");
            return Number.isNaN(dt.getTime()) ? nowMs : dt.getTime();
          }),
        )
      : null;

  const daysSinceFirstMove = oldestContribMs !== null ? Math.floor((nowMs - oldestContribMs) / 86_400_000) : 0;
  const hasDay7 = checkins.some((c) => Number(c.milestone_day) === 7);
  const hasDay30 = checkins.some((c) => Number(c.milestone_day) === 30);
  let dueRetentionMilestone = null;
  if (netSetAsidePaise > 0) {
    if (daysSinceFirstMove >= 30 && !hasDay30) dueRetentionMilestone = 30;
    else if (daysSinceFirstMove >= 7 && !hasDay7) dueRetentionMilestone = 7;
  }

  const lastCheckin = checkins[0] || null;
  const weekly = computeSetAsideWeeklySummary({
    activeDecisions,
    ledgerRows,
    netSetAsidePaise,
    nowMs,
  });

  const isDemo = isDemoUserKey(userKey);
  const legacyMigrationNotice =
    !isDemo && activeDecisions.length > 0 && ledgerRows.length === 0;

  return {
    goal_id: goalId,
    currency: CURRENCY_INR,
    provenance: serverProvenanceForUser(userKey),
    is_demo: isDemo,
    spent_less_paise: spentLessPaise,
    spent_less_inr: paiseToInr(spentLessPaise),
    net_set_aside_paise: netSetAsidePaise,
    net_set_aside_inr: paiseToInr(netSetAsidePaise),
    open_to_set_aside_paise: openToSetAsidePaise,
    open_to_set_aside_inr: paiseToInr(openToSetAsidePaise),
    preview_total_paise: previewTotalPaise,
    preview_total_inr: paiseToInr(previewTotalPaise),
    open_decisions: openDecisions,
    pending_intents: pendingIntents,
    unassigned_contributions: unassignedContributions,
    ledger: ledgerRows.slice(0, 60).map((r) => ({
      id: r.id,
      entry_type: r.entry_type,
      amount_paise: Math.round(Number(r.amount_paise || 0)),
      amount_inr: paiseToInr(r.amount_paise),
      currency: r.currency || CURRENCY_INR,
      provenance: r.provenance,
      source: r.source,
      parent_entry_id: r.parent_entry_id || null,
      intent_id: r.intent_id || null,
      note: r.note || "",
      created_at: r.created_at,
    })),
    retention: {
      due_milestone_day: dueRetentionMilestone,
      last_checked_at: lastCheckin?.checked_at || null,
      last_checked_date_ist: lastCheckin ? toIstDateString(lastCheckin.checked_at, nowMs) : null,
      last_status: lastCheckin?.status || null,
      checkins: checkins.slice(0, 20).map((c) => ({
        id: c.id,
        milestone_day: Number(c.milestone_day),
        status: c.status,
        eligible_paise: Math.round(Number(c.eligible_paise || 0)),
        reported_remaining_paise:
          c.reported_remaining_paise === null || c.reported_remaining_paise === undefined
            ? null
            : Math.round(Number(c.reported_remaining_paise)),
        linked_withdrawal_id: c.linked_withdrawal_id || null,
        checked_at: c.checked_at,
        checked_date_ist: toIstDateString(c.checked_at, nowMs),
      })),
    },
    weekly,
    legacy_migration_notice: legacyMigrationNotice,
    has_bank_schedule_this_week: ledgerRows.some(
      (r) =>
        r.entry_type === "contribution" &&
        r.source === "bank_schedule" &&
        toIstDateString(r.created_at, nowMs) >= weekly.week_start_date &&
        toIstDateString(r.created_at, nowMs) <= weekly.week_end_date,
    ),
  };
}

async function resolveAndValidateDecisions(db, userKey, decisionIds) {
  const uniqueIds = Array.from(new Set((decisionIds || []).map((x) => String(x || "").trim()).filter(Boolean)));
  if (uniqueIds.length === 0) return { ok: true, decisions: [] };

  const decisions = [];
  for (const did of uniqueIds) {
    const row = await db
      .prepare("SELECT id, user_key, amount_inr, source, undone FROM buddy_saves WHERE id = ?")
      .bind(did)
      .first()
      .catch(() => null);
    if (!row) {
      return { ok: false, status: 404, error: `Decision ${did} not found.` };
    }
    if (String(row.user_key) !== String(userKey)) {
      return { ok: false, status: 403, error: "Cross-user or cross-demo decision allocation rejected." };
    }
    if (Number(row.undone || 0) === 1) {
      return { ok: false, status: 409, error: `Decision ${did} was undone and cannot be allocated.` };
    }
    const allocRow = await db
      .prepare(
        "SELECT COALESCE(SUM(amount_paise), 0) AS total FROM set_aside_allocations WHERE user_key = ? AND decision_id = ? AND status = 'active'",
      )
      .bind(userKey, did)
      .first()
      .catch(() => ({ total: 0 }));
    const totalPaise = Math.max(0, Math.round(Number(row.amount_inr || 0) * 100));
    const allocatedPaise = Math.max(0, Math.round(Number(allocRow?.total || 0)));
    const openPaise = Math.max(0, totalPaise - allocatedPaise);
    decisions.push({
      id: row.id,
      amount_paise: totalPaise,
      allocated_paise: allocatedPaise,
      open_paise: openPaise,
    });
  }
  return { ok: true, decisions };
}

export async function createSetAsideIntent(db, userKey, goalId, body = {}) {
  await ensureSetAsideTables(db);
  const forged = rejectForgedClientFlags(body);
  if (forged) return forged;
  const authErr = checkOwnerAndGoalAuth(body, userKey, goalId);
  if (authErr) return authErr;

  const parsedAmt = parsePositivePaise(body);
  if (!parsedAmt.ok) return parsedAmt;

  const idemKey = String(body.idempotency_key || "").trim() || randomId("idem_int");
  const existing = await db
    .prepare("SELECT * FROM set_aside_intents WHERE idempotency_key = ?")
    .bind(idemKey)
    .first()
    .catch(() => null);
  if (existing) {
    if (String(existing.user_key) !== String(userKey)) {
      return { ok: false, status: 403, error: "Idempotency key belongs to another owner." };
    }
    return {
      ok: true,
      idempotent_replay: true,
      intent: {
        id: existing.id,
        goal_id: existing.goal_id,
        amount_paise: Math.round(Number(existing.amount_paise || 0)),
        amount_inr: paiseToInr(existing.amount_paise),
        status: existing.status,
        channel: existing.channel,
        decision_ids: JSON.parse(existing.decision_ids_json || "[]"),
      },
    };
  }

  const decisionIds = Array.isArray(body.decision_ids) ? body.decision_ids : [];
  const resolved = await resolveAndValidateDecisions(db, userKey, decisionIds);
  if (!resolved.ok) return resolved;

  if (resolved.decisions.length > 0) {
    const totalOpen = resolved.decisions.reduce((acc, d) => acc + d.open_paise, 0);
    if (parsedAmt.paise > totalOpen) {
      return {
        ok: false,
        status: 409,
        error: "Intent amount exceeds remaining open amount across selected decisions.",
      };
    }
  }

  const isDemo = isDemoUserKey(userKey);
  const requestedChannel = String(body.channel || (isDemo ? "demo_simulated" : "gpay_self_transfer"));
  const channel = isDemo
    ? "demo_simulated"
    : ALLOWED_CHANNELS.has(requestedChannel) && requestedChannel !== "demo_simulated"
      ? requestedChannel
      : "gpay_self_transfer";

  const id = randomId("sai");
  const cleanIds = resolved.decisions.map((d) => d.id);
  await db
    .prepare(
      `INSERT INTO set_aside_intents
        (id, user_key, goal_id, amount_paise, currency, decision_ids_json, channel, status, idempotency_key)
       VALUES (?, ?, ?, ?, 'INR', ?, ?, 'pending', ?)`,
    )
    .bind(id, userKey, goalId, parsedAmt.paise, JSON.stringify(cleanIds), channel, idemKey)
    .run();

  return {
    ok: true,
    idempotent_replay: false,
    intent: {
      id,
      goal_id: goalId,
      amount_paise: parsedAmt.paise,
      amount_inr: paiseToInr(parsedAmt.paise),
      currency: CURRENCY_INR,
      decision_ids: cleanIds,
      channel,
      status: "pending",
      idempotency_key: idemKey,
    },
  };
}

export async function updateSetAsideIntent(db, userKey, goalId, intentId, body = {}) {
  await ensureSetAsideTables(db);
  const forged = rejectForgedClientFlags(body);
  if (forged) return forged;
  const authErr = checkOwnerAndGoalAuth(body, userKey, goalId);
  if (authErr) return authErr;

  const existing = await db
    .prepare("SELECT * FROM set_aside_intents WHERE id = ?")
    .bind(intentId)
    .first()
    .catch(() => null);
  if (!existing) return { ok: false, status: 404, error: "Pending intent not found." };
  if (String(existing.user_key) !== String(userKey) || String(existing.goal_id) !== String(goalId)) {
    return { ok: false, status: 403, error: "Unauthorised intent update rejected." };
  }

  const nextStatus = String(body.status || "").toLowerCase();
  if (!["pending", "cancelled"].includes(nextStatus)) {
    return {
      ok: false,
      status: 400,
      error: "Intent status can only be set to 'pending' or 'cancelled'. Use /contributions to post moved money.",
    };
  }
  if (existing.status === "completed") {
    return { ok: false, status: 409, error: "Completed intent cannot be modified." };
  }

  await db
    .prepare("UPDATE set_aside_intents SET status = ?, updated_at = datetime('now') WHERE id = ? AND user_key = ?")
    .bind(nextStatus, intentId, userKey)
    .run();

  return { ok: true, id: intentId, status: nextStatus };
}

export async function recordSetAsideContribution(db, userKey, goalId, body = {}) {
  await ensureSetAsideTables(db);
  const forged = rejectForgedClientFlags(body);
  if (forged) return forged;
  const authErr = checkOwnerAndGoalAuth(body, userKey, goalId);
  if (authErr) return authErr;

  const parsedAmt = parsePositivePaise(body);
  if (!parsedAmt.ok) return parsedAmt;

  const idemKey = String(body.idempotency_key || "").trim() || randomId("idem_con");
  const existing = await db
    .prepare("SELECT * FROM set_aside_ledger WHERE idempotency_key = ?")
    .bind(idemKey)
    .first()
    .catch(() => null);
  if (existing) {
    if (String(existing.user_key) !== String(userKey)) {
      return { ok: false, status: 403, error: "Idempotency key belongs to another owner." };
    }
    const existingAllocs = await db
      .prepare("SELECT * FROM set_aside_allocations WHERE ledger_entry_id = ?")
      .bind(existing.id)
      .all()
      .catch(() => ({ results: [] }));
    return {
      ok: true,
      idempotent_replay: true,
      entry: {
        id: existing.id,
        amount_paise: Math.round(Number(existing.amount_paise || 0)),
        amount_inr: paiseToInr(existing.amount_paise),
        provenance: existing.provenance,
        source: existing.source,
        created_at: existing.created_at,
      },
      allocations: existingAllocs?.results || [],
    };
  }

  const intentId = body.intent_id ? String(body.intent_id).trim() : null;
  let intentRow = null;
  if (intentId) {
    intentRow = await db
      .prepare("SELECT * FROM set_aside_intents WHERE id = ?")
      .bind(intentId)
      .first()
      .catch(() => null);
    if (!intentRow) {
      return { ok: false, status: 404, error: "Referenced intent not found." };
    }
    if (String(intentRow.user_key) !== String(userKey) || String(intentRow.goal_id) !== String(goalId)) {
      return { ok: false, status: 403, error: "Cross-user or cross-goal intent rejected." };
    }
    if (intentRow.status === "completed") {
      return { ok: false, status: 409, error: "This pending transfer was already recorded." };
    }
  }

  // Build explicit allocations list
  const explicitAllocs = Array.isArray(body.allocations) ? body.allocations : null;
  let decisionIds = Array.isArray(body.decision_ids) ? body.decision_ids : [];
  if (explicitAllocs && explicitAllocs.length > 0) {
    decisionIds = explicitAllocs.map((a) => a.decision_id);
  } else if (decisionIds.length === 0 && intentRow) {
    try {
      decisionIds = JSON.parse(intentRow.decision_ids_json || "[]");
    } catch {
      decisionIds = [];
    }
  }

  const resolved = await resolveAndValidateDecisions(db, userKey, decisionIds);
  if (!resolved.ok) return resolved;

  const plannedAllocations = [];
  if (explicitAllocs && explicitAllocs.length > 0) {
    const byId = new Map(resolved.decisions.map((d) => [d.id, d]));
    let sumAlloc = 0;
    const seen = new Set();
    for (const a of explicitAllocs) {
      const did = String(a.decision_id || "").trim();
      if (seen.has(did)) {
        return { ok: false, status: 400, error: "Duplicate decision in allocations." };
      }
      seen.add(did);
      const ap = a.amount_paise !== undefined ? Math.round(Number(a.amount_paise)) : Math.round(Number(a.amount_inr || 0) * 100);
      if (!Number.isFinite(ap) || ap <= 0) {
        return { ok: false, status: 400, error: "Each allocation must be positive." };
      }
      const d = byId.get(did);
      if (!d || ap > d.open_paise) {
        return { ok: false, status: 409, error: "Over-allocation rejected: exceeds remaining open amount." };
      }
      sumAlloc += ap;
      plannedAllocations.push({ decision_id: did, amount_paise: ap, max_decision_paise: d.amount_paise });
    }
    if (sumAlloc > parsedAmt.paise) {
      return { ok: false, status: 400, error: "Sum of allocations cannot exceed contribution amount." };
    }
  } else if (resolved.decisions.length > 0) {
    const totalOpen = resolved.decisions.reduce((acc, d) => acc + d.open_paise, 0);
    if (parsedAmt.paise > totalOpen) {
      return {
        ok: false,
        status: 409,
        error: "Over-allocation rejected: contribution exceeds remaining open amount across selected decisions.",
      };
    }
    let remaining = parsedAmt.paise;
    for (const d of resolved.decisions) {
      if (remaining <= 0) break;
      const take = Math.min(remaining, d.open_paise);
      if (take > 0) {
        plannedAllocations.push({ decision_id: d.id, amount_paise: take, max_decision_paise: d.amount_paise });
        remaining -= take;
      }
    }
  }

  const provenance = serverProvenanceForUser(userKey);
  const requestedSource = String(body.source || "self_transfer");
  const source = ALLOWED_CONTRIBUTION_SOURCES.has(requestedSource) ? requestedSource : "self_transfer";
  const note = String(body.note || "").trim().slice(0, 160);
  const entryId = randomId("sal");

  // Optional custom created_at ONLY ignored from untrusted clients; always use server time
  const stmts = [
    db
      .prepare(
        `INSERT INTO set_aside_ledger
          (id, user_key, goal_id, entry_type, amount_paise, currency, provenance, source, idempotency_key, intent_id, note)
         VALUES (?, ?, ?, 'contribution', ?, 'INR', ?, ?, ?, ?, ?)`,
      )
      .bind(entryId, userKey, goalId, parsedAmt.paise, provenance, source, idemKey, intentId, note),
  ];

  const createdAllocs = [];
  for (const al of plannedAllocations) {
    const allocId = randomId("saa");
    createdAllocs.push({ id: allocId, decision_id: al.decision_id, amount_paise: al.amount_paise });
    stmts.push(
      db
        .prepare(
          `INSERT INTO set_aside_allocations
            (id, user_key, goal_id, ledger_entry_id, decision_id, amount_paise, status)
           SELECT ?, ?, ?, ?, ?, ?, 'active'
           WHERE (SELECT COALESCE(SUM(amount_paise), 0) FROM set_aside_allocations WHERE user_key = ? AND decision_id = ? AND status = 'active') + ? <= ?`,
        )
        .bind(
          allocId,
          userKey,
          goalId,
          entryId,
          al.decision_id,
          al.amount_paise,
          userKey,
          al.decision_id,
          al.amount_paise,
          al.max_decision_paise,
        ),
    );
  }

  if (intentId) {
    stmts.push(
      db
        .prepare("UPDATE set_aside_intents SET status = 'completed', updated_at = datetime('now') WHERE id = ? AND user_key = ?")
        .bind(intentId, userKey),
    );
  }

  let batchResults = [];
  try {
    batchResults = await runAtomicBatch(db, stmts);
  } catch (err) {
    // Handle race on unique idempotency_key gracefully
    const raced = await db
      .prepare("SELECT * FROM set_aside_ledger WHERE idempotency_key = ? AND user_key = ?")
      .bind(idemKey, userKey)
      .first()
      .catch(() => null);
    if (raced) {
      return {
        ok: true,
        idempotent_replay: true,
        entry: {
          id: raced.id,
          amount_paise: Math.round(Number(raced.amount_paise || 0)),
          amount_inr: paiseToInr(raced.amount_paise),
          provenance: raced.provenance,
          source: raced.source,
          created_at: raced.created_at,
        },
      };
    }
    return { ok: false, status: 409, error: err?.message || "Contribution conflict." };
  }

  // Verify every conditional allocation actually inserted (changes === 1); if any lost a race, roll back ONLY this losing entry!
  if (plannedAllocations.length > 0) {
    let allInserted = true;
    for (let i = 0; i < plannedAllocations.length; i++) {
      const r = batchResults[1 + i];
      if (!r || Number(r.meta?.changes ?? 1) === 0) {
        allInserted = false;
        break;
      }
    }
    if (!allInserted) {
      await runAtomicBatch(db, [
        db.prepare("DELETE FROM set_aside_allocations WHERE ledger_entry_id = ? AND user_key = ?").bind(entryId, userKey),
        db.prepare("DELETE FROM set_aside_ledger WHERE id = ? AND user_key = ?").bind(entryId, userKey),
      ]).catch(() => {});
      return {
        ok: false,
        status: 409,
        error: "Concurrent over-allocation prevented: decision is already covered.",
      };
    }
  }

  await recordPilotFirstSetAside(db, userKey);

  return {
    ok: true,
    idempotent_replay: false,
    entry: {
      id: entryId,
      amount_paise: parsedAmt.paise,
      amount_inr: paiseToInr(parsedAmt.paise),
      currency: CURRENCY_INR,
      provenance,
      source,
      intent_id: intentId,
      note,
    },
    allocations: createdAllocs,
    confirmation_copy: isDemoUserKey(userKey)
      ? `₹${paiseToInr(parsedAmt.paise).toLocaleString("en-IN")} marked as simulated demo progress.`
      : `₹${paiseToInr(parsedAmt.paise).toLocaleString("en-IN")} marked as set aside by you. Lekha can't see your bank balance.`,
  };
}

export async function linkExistingContributionToDecisions(db, userKey, goalId, body = {}) {
  await ensureSetAsideTables(db);
  const forged = rejectForgedClientFlags(body);
  if (forged) return forged;
  const authErr = checkOwnerAndGoalAuth(body, userKey, goalId);
  if (authErr) return authErr;

  const ledgerEntryId = String(body.ledger_entry_id || "").trim();
  if (!ledgerEntryId) {
    return { ok: false, status: 400, error: "ledger_entry_id is required." };
  }

  const entry = await db
    .prepare("SELECT * FROM set_aside_ledger WHERE id = ?")
    .bind(ledgerEntryId)
    .first()
    .catch(() => null);
  if (!entry) return { ok: false, status: 404, error: "Contribution entry not found." };
  if (String(entry.user_key) !== String(userKey) || String(entry.goal_id) !== String(goalId)) {
    return { ok: false, status: 403, error: "Cross-user or cross-goal link rejected." };
  }
  if (entry.entry_type !== "contribution") {
    return { ok: false, status: 400, error: "Only contribution entries can be linked to decisions." };
  }

  const usedRow = await db
    .prepare(
      "SELECT COALESCE(SUM(amount_paise), 0) AS used FROM set_aside_allocations WHERE ledger_entry_id = ? AND user_key = ? AND status = 'active'",
    )
    .bind(ledgerEntryId, userKey)
    .first()
    .catch(() => ({ used: 0 }));
  const availablePaise = Math.max(0, Math.round(Number(entry.amount_paise || 0)) - Math.round(Number(usedRow?.used || 0)));
  if (availablePaise <= 0) {
    return { ok: false, status: 409, error: "This contribution is already fully allocated." };
  }

  const decisionIds = Array.isArray(body.decision_ids) ? body.decision_ids : [];
  const resolved = await resolveAndValidateDecisions(db, userKey, decisionIds);
  if (!resolved.ok) return resolved;
  if (resolved.decisions.length === 0) {
    return { ok: false, status: 400, error: "At least one open decision is required." };
  }

  let remaining = availablePaise;
  const stmts = [];
  const createdAllocs = [];
  for (const d of resolved.decisions) {
    if (remaining <= 0 || d.open_paise <= 0) continue;
    const take = Math.min(remaining, d.open_paise);
    const allocId = randomId("saa");
    createdAllocs.push({ id: allocId, decision_id: d.id, amount_paise: take });
    stmts.push(
      db
        .prepare(
          `INSERT INTO set_aside_allocations
            (id, user_key, goal_id, ledger_entry_id, decision_id, amount_paise, status)
           VALUES (?, ?, ?, ?, ?, ?, 'active')`,
        )
        .bind(allocId, userKey, goalId, ledgerEntryId, d.id, take),
    );
    remaining -= take;
  }

  if (stmts.length === 0) {
    return { ok: false, status: 409, error: "Selected decisions have no remaining open amount." };
  }

  await runAtomicBatch(db, stmts);
  return {
    ok: true,
    ledger_entry_id: ledgerEntryId,
    linked_paise: availablePaise - remaining,
    linked_inr: paiseToInr(availablePaise - remaining),
    allocations: createdAllocs,
  };
}

export async function recordSetAsideWithdrawal(db, userKey, goalId, body = {}) {
  await ensureSetAsideTables(db);
  const forged = rejectForgedClientFlags(body);
  if (forged) return forged;
  const authErr = checkOwnerAndGoalAuth(body, userKey, goalId);
  if (authErr) return authErr;

  const parsedAmt = parsePositivePaise(body);
  if (!parsedAmt.ok) return parsedAmt;

  const idemKey = String(body.idempotency_key || "").trim() || randomId("idem_wdr");
  const existing = await db
    .prepare("SELECT * FROM set_aside_ledger WHERE idempotency_key = ?")
    .bind(idemKey)
    .first()
    .catch(() => null);
  if (existing) {
    if (String(existing.user_key) !== String(userKey)) {
      return { ok: false, status: 403, error: "Idempotency key belongs to another owner." };
    }
    return {
      ok: true,
      idempotent_replay: true,
      entry: {
        id: existing.id,
        amount_paise: Math.round(Number(existing.amount_paise || 0)),
        amount_inr: paiseToInr(existing.amount_paise),
      },
    };
  }

  const ledgerRes = await db
    .prepare("SELECT entry_type, amount_paise FROM set_aside_ledger WHERE user_key = ? AND goal_id = ?")
    .bind(userKey, goalId)
    .all()
    .catch(() => ({ results: [] }));
  const currentNet = computeNetLedgerPaise(ledgerRes?.results || []);
  if (parsedAmt.paise > currentNet) {
    return {
      ok: false,
      status: 409,
      error: "Withdrawal cannot exceed current net set-aside balance (negative balance prevented).",
    };
  }

  const provenance = serverProvenanceForUser(userKey);
  const source = body.source === "retention_withdrawal" ? "retention_withdrawal" : "self_transfer";
  const note = String(body.note || "Funds needed back").trim().slice(0, 160);
  const entryId = randomId("sal");

  await db
    .prepare(
      `INSERT INTO set_aside_ledger
        (id, user_key, goal_id, entry_type, amount_paise, currency, provenance, source, idempotency_key, note)
       VALUES (?, ?, ?, 'withdrawal', ?, 'INR', ?, ?, ?, ?)`,
    )
    .bind(entryId, userKey, goalId, parsedAmt.paise, provenance, source, idemKey, note)
    .run();

  return {
    ok: true,
    idempotent_replay: false,
    entry: {
      id: entryId,
      entry_type: "withdrawal",
      amount_paise: parsedAmt.paise,
      amount_inr: paiseToInr(parsedAmt.paise),
      provenance,
      source,
      note,
    },
  };
}

export async function recordSetAsideCorrection(db, userKey, goalId, body = {}) {
  await ensureSetAsideTables(db);
  const forged = rejectForgedClientFlags(body);
  if (forged) return forged;
  const authErr = checkOwnerAndGoalAuth(body, userKey, goalId);
  if (authErr) return authErr;

  const idemKey = String(body.idempotency_key || "").trim() || randomId("idem_cor");
  const existing = await db
    .prepare("SELECT * FROM set_aside_ledger WHERE idempotency_key = ?")
    .bind(idemKey)
    .first()
    .catch(() => null);
  if (existing) {
    if (String(existing.user_key) !== String(userKey)) {
      return { ok: false, status: 403, error: "Idempotency key belongs to another owner." };
    }
    return {
      ok: true,
      idempotent_replay: true,
      entry: {
        id: existing.id,
        entry_type: "correction",
        amount_paise: Math.round(Number(existing.amount_paise || 0)),
        amount_inr: paiseToInr(existing.amount_paise),
      },
      notice: "Only updates Lekha's record — does not move money at your bank.",
    };
  }

  const ledgerRes = await db
    .prepare("SELECT * FROM set_aside_ledger WHERE user_key = ? AND goal_id = ?")
    .bind(userKey, goalId)
    .all()
    .catch(() => ({ results: [] }));
  const currentNet = computeNetLedgerPaise(ledgerRes?.results || []);

  let deltaPaise;
  if (body.delta_paise !== undefined && body.delta_paise !== null) {
    deltaPaise = Math.round(Number(body.delta_paise));
  } else if (body.delta_inr !== undefined && body.delta_inr !== null) {
    deltaPaise = Math.round(Number(body.delta_inr) * 100);
  } else if (body.new_net_inr !== undefined && body.new_net_inr !== null) {
    const targetNet = Math.round(Number(body.new_net_inr) * 100);
    if (!Number.isFinite(targetNet) || targetNet < 0) {
      return { ok: false, status: 400, error: "Corrected balance cannot be negative." };
    }
    deltaPaise = targetNet - currentNet;
  } else {
    return { ok: false, status: 400, error: "Provide delta_inr, delta_paise, or new_net_inr." };
  }

  if (!Number.isFinite(deltaPaise) || deltaPaise === 0) {
    return { ok: false, status: 400, error: "Correction delta must be non-zero." };
  }
  if (Math.abs(deltaPaise) > MAX_SINGLE_MOVE_PAISE) {
    return { ok: false, status: 400, error: "Correction exceeds single-entry cap." };
  }
  const nextNet = currentNet + deltaPaise;
  if (nextNet < 0) {
    return { ok: false, status: 409, error: "Correction would result in a negative net set-aside balance." };
  }

  const parentEntryId = body.parent_entry_id ? String(body.parent_entry_id).trim() : null;
  if (parentEntryId) {
    const parent = (ledgerRes?.results || []).find((r) => r.id === parentEntryId);
    if (!parent) {
      return { ok: false, status: 404, error: "Target ledger entry not found for this goal." };
    }
  }

  const provenance = serverProvenanceForUser(userKey);
  const note = String(body.reason || body.note || "Manual record correction").trim().slice(0, 160);
  const entryId = randomId("sal");
  const stmts = [
    db
      .prepare(
        `INSERT INTO set_aside_ledger
          (id, user_key, goal_id, entry_type, amount_paise, currency, provenance, source, idempotency_key, parent_entry_id, note)
         VALUES (?, ?, ?, 'correction', ?, 'INR', ?, 'manual_correction', ?, ?, ?)`,
      )
      .bind(entryId, userKey, goalId, deltaPaise, provenance, idemKey, parentEntryId, note),
  ];

  // Re-evaluate allocations if downward correction makes active allocations exceed parent entry or net balance
  let releasedCount = 0;
  if (deltaPaise < 0) {
    const allocRes = await db
      .prepare(
        "SELECT * FROM set_aside_allocations WHERE user_key = ? AND goal_id = ? AND status = 'active' ORDER BY created_at DESC",
      )
      .bind(userKey, goalId)
      .all()
      .catch(() => ({ results: [] }));
    const allocs = allocRes?.results || [];
    let activeAllocSum = allocs.reduce((acc, a) => acc + Math.round(Number(a.amount_paise || 0)), 0);
    for (const a of allocs) {
      if (activeAllocSum <= nextNet) break;
      const ap = Math.round(Number(a.amount_paise || 0));
      const excess = activeAllocSum - nextNet;
      if (ap <= excess) {
        stmts.push(
          db
            .prepare("UPDATE set_aside_allocations SET status = 'released', released_at = datetime('now') WHERE id = ? AND user_key = ?")
            .bind(a.id, userKey),
        );
        activeAllocSum -= ap;
        releasedCount++;
      } else {
        // Partial trim: release old row and insert trimmed active row
        stmts.push(
          db
            .prepare("UPDATE set_aside_allocations SET status = 'released', released_at = datetime('now') WHERE id = ? AND user_key = ?")
            .bind(a.id, userKey),
        );
        stmts.push(
          db
            .prepare(
              `INSERT INTO set_aside_allocations
                (id, user_key, goal_id, ledger_entry_id, decision_id, amount_paise, status)
               VALUES (?, ?, ?, ?, ?, ?, 'active')`,
            )
            .bind(randomId("saa"), userKey, goalId, a.ledger_entry_id, a.decision_id, ap - excess),
        );
        activeAllocSum -= excess;
        releasedCount++;
      }
    }
  }

  await runAtomicBatch(db, stmts);

  return {
    ok: true,
    idempotent_replay: false,
    entry: {
      id: entryId,
      entry_type: "correction",
      amount_paise: deltaPaise,
      amount_inr: paiseToInr(deltaPaise),
      parent_entry_id: parentEntryId,
      note,
    },
    released_allocations: releasedCount,
    notice: "Only updates Lekha's record — does not move money at your bank.",
  };
}

export async function recordRetentionCheckin(db, userKey, goalId, body = {}) {
  await ensureSetAsideTables(db);
  const forged = rejectForgedClientFlags(body);
  if (forged) return forged;
  const authErr = checkOwnerAndGoalAuth(body, userKey, goalId);
  if (authErr) return authErr;

  const milestoneDay = Number(body.milestone_day) === 30 ? 30 : 7;
  const status = String(body.status || "").toLowerCase();
  if (!["all", "some", "none", "skip"].includes(status)) {
    return { ok: false, status: 400, error: "Retention status must be 'all', 'some', 'none', or 'skip'." };
  }

  const idemKey = String(body.idempotency_key || "").trim() || randomId("idem_ret");
  const existing = await db
    .prepare("SELECT * FROM retention_checkins WHERE idempotency_key = ?")
    .bind(idemKey)
    .first()
    .catch(() => null);
  if (existing) {
    if (String(existing.user_key) !== String(userKey)) {
      return { ok: false, status: 403, error: "Idempotency key belongs to another owner." };
    }
    return { ok: true, idempotent_replay: true, checkin: existing };
  }

  const ledgerRes = await db
    .prepare("SELECT entry_type, amount_paise FROM set_aside_ledger WHERE user_key = ? AND goal_id = ?")
    .bind(userKey, goalId)
    .all()
    .catch(() => ({ results: [] }));
  const eligiblePaise = computeNetLedgerPaise(ledgerRes?.results || []);

  let reportedRemainingPaise = null;
  let usedPaise = 0;

  if (status === "all") {
    reportedRemainingPaise = eligiblePaise;
    usedPaise = 0;
  } else if (status === "none") {
    reportedRemainingPaise = 0;
    usedPaise = eligiblePaise;
  } else if (status === "some") {
    if (body.used_inr !== undefined && body.used_inr !== null) {
      usedPaise = Math.round(Number(body.used_inr) * 100);
      if (!Number.isFinite(usedPaise) || usedPaise < 0 || usedPaise > eligiblePaise) {
        return { ok: false, status: 400, error: "Used amount must be between ₹0 and current net set-aside balance." };
      }
      reportedRemainingPaise = eligiblePaise - usedPaise;
    } else if (body.remaining_inr !== undefined && body.remaining_inr !== null) {
      reportedRemainingPaise = Math.round(Number(body.remaining_inr) * 100);
      if (!Number.isFinite(reportedRemainingPaise) || reportedRemainingPaise < 0 || reportedRemainingPaise > eligiblePaise) {
        return { ok: false, status: 400, error: "Remaining amount must be between ₹0 and current net set-aside balance." };
      }
      usedPaise = eligiblePaise - reportedRemainingPaise;
    } else {
      return { ok: false, status: 400, error: "For 'some', provide remaining_inr or used_inr." };
    }
  } else {
    // status === 'skip': unknown — NEVER assume funds remained!
    reportedRemainingPaise = null;
    usedPaise = 0;
  }

  const checkinId = randomId("ret");
  let linkedWithdrawalId = null;
  const stmts = [];

  if (usedPaise > 0) {
    linkedWithdrawalId = randomId("sal");
    const provenance = serverProvenanceForUser(userKey);
    stmts.push(
      db
        .prepare(
          `INSERT INTO set_aside_ledger
            (id, user_key, goal_id, entry_type, amount_paise, currency, provenance, source, idempotency_key, note)
           VALUES (?, ?, ?, 'withdrawal', ?, 'INR', ?, 'retention_withdrawal', ?, ?)`,
        )
        .bind(
          linkedWithdrawalId,
          userKey,
          goalId,
          usedPaise,
          provenance,
          `ret_wdr:${idemKey}`,
          `Day-${milestoneDay} check-in: funds needed`,
        ),
    );
  }

  stmts.push(
    db
      .prepare(
        `INSERT INTO retention_checkins
          (id, user_key, goal_id, milestone_day, status, eligible_paise, reported_remaining_paise, linked_withdrawal_id, idempotency_key)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .bind(
        checkinId,
        userKey,
        goalId,
        milestoneDay,
        status,
        eligiblePaise,
        reportedRemainingPaise,
        linkedWithdrawalId,
        idemKey,
      ),
  );

  await runAtomicBatch(db, stmts);

  return {
    ok: true,
    idempotent_replay: false,
    checkin: {
      id: checkinId,
      milestone_day: milestoneDay,
      status,
      eligible_paise: eligiblePaise,
      reported_remaining_paise: reportedRemainingPaise,
      used_paise: usedPaise,
      linked_withdrawal_id: linkedWithdrawalId,
    },
  };
}

export async function handleDecisionChangedInSetAside(db, userKey, decisionId, newAmountInr = 0, isUndo = false) {
  await ensureSetAsideTables(db);
  const stmts = [];

  // 1. Cancel any stale pending intents referencing this decision
  const pendingRes = await db
    .prepare("SELECT id, decision_ids_json FROM set_aside_intents WHERE user_key = ? AND status = 'pending'")
    .bind(userKey)
    .all()
    .catch(() => ({ results: [] }));
  for (const it of pendingRes?.results || []) {
    let ids = [];
    try {
      ids = JSON.parse(it.decision_ids_json || "[]");
    } catch {
      ids = [];
    }
    if (ids.includes(decisionId)) {
      stmts.push(
        db
          .prepare("UPDATE set_aside_intents SET status = 'cancelled', updated_at = datetime('now') WHERE id = ? AND user_key = ?")
          .bind(it.id, userKey),
      );
    }
  }

  // 2. Release excess allocations ONLY — NEVER reverse or delete posted set_aside_ledger funds!
  const allocRes = await db
    .prepare(
      "SELECT * FROM set_aside_allocations WHERE user_key = ? AND decision_id = ? AND status = 'active' ORDER BY created_at DESC",
    )
    .bind(userKey, decisionId)
    .all()
    .catch(() => ({ results: [] }));
  const allocs = allocRes?.results || [];
  const capPaise = isUndo ? 0 : Math.max(0, Math.round(Number(newAmountInr || 0) * 100));
  let totalAlloc = allocs.reduce((acc, a) => acc + Math.round(Number(a.amount_paise || 0)), 0);

  for (const a of allocs) {
    if (totalAlloc <= capPaise) break;
    const ap = Math.round(Number(a.amount_paise || 0));
    const excess = totalAlloc - capPaise;
    if (ap <= excess) {
      stmts.push(
        db
          .prepare("UPDATE set_aside_allocations SET status = 'released', released_at = datetime('now') WHERE id = ? AND user_key = ?")
          .bind(a.id, userKey),
      );
      totalAlloc -= ap;
    } else {
      stmts.push(
        db
          .prepare("UPDATE set_aside_allocations SET status = 'released', released_at = datetime('now') WHERE id = ? AND user_key = ?")
          .bind(a.id, userKey),
      );
      stmts.push(
        db
          .prepare(
            `INSERT INTO set_aside_allocations
              (id, user_key, goal_id, ledger_entry_id, decision_id, amount_paise, status)
             VALUES (?, ?, ?, ?, ?, ?, 'active')`,
          )
          .bind(randomId("saa"), userKey, a.goal_id, a.ledger_entry_id, a.decision_id, ap - excess),
      );
      totalAlloc -= excess;
    }
  }

  if (stmts.length > 0) {
    await runAtomicBatch(db, stmts);
  }
}

export async function updatePilotCohort(db, userKey, body = {}) {
  if (isDemoUserKey(userKey)) {
    return { ok: false, status: 400, error: "Demo accounts are excluded from pilot outcome metrics." };
  }
  await ensureSetAsideTables(db);
  const cohort = body.cohort === "reminder_only" ? "reminder_only" : "guided_self_transfer";
  const startPaise =
    body.voluntary_total_savings_start_inr !== undefined
      ? Math.max(0, Math.round(Number(body.voluntary_total_savings_start_inr) * 100))
      : null;
  const followupPaise =
    body.voluntary_total_savings_followup_inr !== undefined
      ? Math.max(0, Math.round(Number(body.voluntary_total_savings_followup_inr) * 100))
      : null;

  await db
    .prepare(
      `INSERT INTO set_aside_pilot_metrics
        (user_key, cohort, voluntary_total_savings_start_paise, voluntary_total_savings_followup_paise, updated_at)
       VALUES (?, ?, ?, ?, datetime('now'))
       ON CONFLICT(user_key) DO UPDATE SET
         cohort = excluded.cohort,
         voluntary_total_savings_start_paise = COALESCE(excluded.voluntary_total_savings_start_paise, set_aside_pilot_metrics.voluntary_total_savings_start_paise),
         voluntary_total_savings_followup_paise = COALESCE(excluded.voluntary_total_savings_followup_paise, set_aside_pilot_metrics.voluntary_total_savings_followup_paise),
         updated_at = datetime('now')`,
    )
    .bind(userKey, cohort, startPaise, followupPaise)
    .run();

  return { ok: true, cohort };
}

export async function computePilotOutcomeMetrics(db, nowMs = Date.now()) {
  await ensureSetAsideTables(db);
  const [pilotRes, ledgerRes, checkinsRes] = await Promise.all([
    db.prepare("SELECT * FROM set_aside_pilot_metrics WHERE user_key NOT LIKE 'demo:%'").all().catch(() => ({ results: [] })),
    db
      .prepare("SELECT * FROM set_aside_ledger WHERE user_key NOT LIKE 'demo:%' AND provenance = 'user_reported' AND source != 'demo_seed'")
      .all()
      .catch(() => ({ results: [] })),
    db
      .prepare("SELECT * FROM retention_checkins WHERE user_key NOT LIKE 'demo:%' AND milestone_day = 30 ORDER BY checked_at DESC")
      .all()
      .catch(() => ({ results: [] })),
  ]);

  const pilots = pilotRes?.results || [];
  const ledger = ledgerRes?.results || [];
  const day30Checkins = checkinsRes?.results || [];

  const toMs = (ts) => {
    if (!ts) return null;
    const s = String(ts);
    const dt = new Date(s.includes("T") ? s : s.replace(" ", "T") + "Z");
    return Number.isNaN(dt.getTime()) ? null : dt.getTime();
  };

  let usersWithFirstDecision = 0;
  let usersSetAsideWithin7d = 0;

  const cohortStats = {
    reminder_only: { users: 0, converted_7d: 0, voluntary_deltas_paise: [] },
    guided_self_transfer: { users: 0, converted_7d: 0, voluntary_deltas_paise: [] },
  };

  for (const p of pilots) {
    const c = cohortStats[p.cohort] || cohortStats.guided_self_transfer;
    const decMs = toMs(p.first_decision_at);
    const setMs = toMs(p.first_set_aside_at);
    if (decMs !== null) {
      usersWithFirstDecision++;
      c.users++;
      if (setMs !== null && setMs - decMs <= 7 * 86_400_000) {
        usersSetAsideWithin7d++;
        c.converted_7d++;
      }
    }
    if (
      p.voluntary_total_savings_start_paise !== null &&
      p.voluntary_total_savings_followup_paise !== null
    ) {
      c.voluntary_deltas_paise.push(
        Number(p.voluntary_total_savings_followup_paise) - Number(p.voluntary_total_savings_start_paise),
      );
    }
  }

  // Eligible Day-30 contribution value: contributions posted >= 30 days ago
  const eligibleByUser = new Map();
  for (const r of ledger) {
    if (r.entry_type !== "contribution") continue;
    const ms = toMs(r.created_at);
    if (ms !== null && nowMs - ms >= 30 * 86_400_000) {
      eligibleByUser.set(r.user_key, (eligibleByUser.get(r.user_key) || 0) + Math.round(Number(r.amount_paise || 0)));
    }
  }

  const latestDay30ByUser = new Map();
  for (const c of day30Checkins) {
    if (!latestDay30ByUser.has(c.user_key)) latestDay30ByUser.set(c.user_key, c);
  }

  let eligiblePaise = 0;
  let heldPaise = 0;
  let usedPaise = 0;
  let unknownPaise = 0;

  for (const [uk, elig] of eligibleByUser.entries()) {
    eligiblePaise += elig;
    const chk = latestDay30ByUser.get(uk);
    if (!chk || chk.status === "skip" || chk.reported_remaining_paise === null) {
      // Missing or skipped responses are UNKNOWN, NEVER treated as retained!
      unknownPaise += elig;
    } else {
      const rem = Math.max(0, Math.min(elig, Math.round(Number(chk.reported_remaining_paise))));
      heldPaise += rem;
      usedPaise += Math.max(0, elig - rem);
    }
  }

  const pct = (part, whole) => (whole > 0 ? Number(((part / whole) * 100).toFixed(2)) : 0);

  return {
    ok: true,
    self_reported: true,
    excludes_demos_and_seeds: true,
    first_decision_to_7d_set_aside: {
      users_with_first_decision: usersWithFirstDecision,
      users_set_aside_within_7d: usersSetAsideWithin7d,
      rate: usersWithFirstDecision > 0 ? Number((usersSetAsideWithin7d / usersWithFirstDecision).toFixed(4)) : 0,
    },
    day30_retention_value: {
      eligible_paise: eligiblePaise,
      held_paise: heldPaise,
      used_paise: usedPaise,
      unknown_paise: unknownPaise,
      held_pct: pct(heldPaise, eligiblePaise),
      used_pct: pct(usedPaise, eligiblePaise),
      unknown_pct: pct(unknownPaise, eligiblePaise),
    },
    cohorts: Object.fromEntries(
      Object.entries(cohortStats).map(([k, v]) => [
        k,
        {
          self_reported: true,
          users: v.users,
          converted_7d: v.converted_7d,
          conversion_rate_7d: v.users > 0 ? Number((v.converted_7d / v.users).toFixed(4)) : 0,
          voluntary_total_savings_sample_size: v.voluntary_deltas_paise.length,
          avg_voluntary_total_savings_delta_inr:
            v.voluntary_deltas_paise.length > 0
              ? paiseToInr(v.voluntary_deltas_paise.reduce((a, b) => a + b, 0) / v.voluntary_deltas_paise.length)
              : null,
        },
      ]),
    ),
  };
}
