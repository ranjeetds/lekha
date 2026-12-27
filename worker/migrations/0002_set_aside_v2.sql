-- Migration 0002: Independent Set Aside v2 Ledger & Retention Check-ins
-- Reversible via 0002_set_aside_v2_down.sql (does not alter buddy_saves or buddy_state)

CREATE TABLE IF NOT EXISTS set_aside_intents (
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
);

CREATE INDEX IF NOT EXISTS idx_set_aside_intents_owner
  ON set_aside_intents(user_key, goal_id, status);

CREATE TABLE IF NOT EXISTS set_aside_ledger (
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
);

CREATE INDEX IF NOT EXISTS idx_set_aside_ledger_owner
  ON set_aside_ledger(user_key, goal_id, created_at);

CREATE TABLE IF NOT EXISTS set_aside_allocations (
  id TEXT PRIMARY KEY,
  user_key TEXT NOT NULL,
  goal_id TEXT NOT NULL,
  ledger_entry_id TEXT NOT NULL,
  decision_id TEXT NOT NULL,
  amount_paise INTEGER NOT NULL CHECK(amount_paise > 0),
  status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active', 'released')),
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  released_at TEXT DEFAULT NULL
);

CREATE INDEX IF NOT EXISTS idx_set_aside_alloc_decision
  ON set_aside_allocations(user_key, decision_id, status);

CREATE INDEX IF NOT EXISTS idx_set_aside_alloc_ledger
  ON set_aside_allocations(user_key, ledger_entry_id, status);

CREATE TABLE IF NOT EXISTS retention_checkins (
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
);

CREATE INDEX IF NOT EXISTS idx_retention_checkins_owner
  ON retention_checkins(user_key, goal_id, checked_at);

CREATE TABLE IF NOT EXISTS set_aside_pilot_metrics (
  user_key TEXT PRIMARY KEY,
  cohort TEXT NOT NULL DEFAULT 'guided_self_transfer' CHECK(cohort IN ('reminder_only', 'guided_self_transfer')),
  first_decision_at TEXT DEFAULT NULL,
  first_set_aside_at TEXT DEFAULT NULL,
  voluntary_total_savings_start_paise INTEGER DEFAULT NULL,
  voluntary_total_savings_followup_paise INTEGER DEFAULT NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
