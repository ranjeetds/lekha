-- Migration 0003: Voice Entries (VOICE_ENTRIES_V1), Loan Payoff Preview (LOAN_PREVIEW_V1) & Weekly Story Reviews
-- Reversible via 0003_voice_and_loan_v1_down.sql (does not alter buddy_saves, buddy_state, or set_aside_* tables)
-- Privacy invariant: NEVER stores raw audio bytes, full transcripts, PINs, OTPs, account numbers, or VPAs.

CREATE TABLE IF NOT EXISTS voice_commit_batches (
  batch_id TEXT PRIMARY KEY,
  user_key TEXT NOT NULL,
  goal_id TEXT NOT NULL,
  provenance TEXT NOT NULL CHECK(provenance IN ('user_reported', 'simulated')),
  entry_count INTEGER NOT NULL DEFAULT 0,
  total_spent_paise INTEGER NOT NULL DEFAULT 0,
  avoided_spend_paise INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_voice_batches_owner
  ON voice_commit_batches(user_key, created_at);

CREATE TABLE IF NOT EXISTS voice_entries (
  id TEXT PRIMARY KEY,
  batch_id TEXT NOT NULL,
  user_key TEXT NOT NULL,
  goal_id TEXT NOT NULL,
  entry_type TEXT NOT NULL CHECK(entry_type IN (
    'expense', 'income', 'refund', 'own_account_transfer',
    'goal_contribution', 'goal_withdrawal', 'emi_payment',
    'extra_principal_payment', 'avoided_spend'
  )),
  amount_paise INTEGER NOT NULL CHECK(amount_paise >= 0),
  currency TEXT NOT NULL DEFAULT 'INR',
  entry_date TEXT NOT NULL,
  date_certainty TEXT NOT NULL DEFAULT 'exact',
  category TEXT NOT NULL DEFAULT 'General',
  cash_flow_effect TEXT NOT NULL CHECK(cash_flow_effect IN ('outflow', 'inflow', 'transfer', 'none')),
  factual_status TEXT NOT NULL DEFAULT 'completed' CHECK(factual_status IN ('completed', 'planned', 'hypothetical', 'negated', 'unclear')),
  provenance TEXT NOT NULL CHECK(provenance IN ('user_reported', 'simulated')),
  linked_ledger_id TEXT DEFAULT NULL,
  linked_decision_id TEXT DEFAULT NULL,
  linked_loan_id TEXT DEFAULT NULL,
  lender_confirmed INTEGER NOT NULL DEFAULT 0,
  note TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active', 'corrected', 'removed')),
  parent_entry_id TEXT DEFAULT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_voice_entries_owner_date
  ON voice_entries(user_key, entry_date, status);

CREATE INDEX IF NOT EXISTS idx_voice_entries_batch
  ON voice_entries(batch_id);

CREATE TABLE IF NOT EXISTS loan_profiles (
  id TEXT PRIMARY KEY,
  user_key TEXT NOT NULL,
  loan_name TEXT NOT NULL DEFAULT 'Home / Term Loan',
  structure_type TEXT NOT NULL DEFAULT 'reducing_balance_term',
  outstanding_principal_paise INTEGER NOT NULL CHECK(outstanding_principal_paise >= 0),
  initial_recorded_principal_paise INTEGER NOT NULL CHECK(initial_recorded_principal_paise >= 0),
  recorded_principal_paid_paise INTEGER NOT NULL DEFAULT 0 CHECK(recorded_principal_paid_paise >= 0),
  annual_rate_bps INTEGER NOT NULL CHECK(annual_rate_bps >= 0),
  current_emi_paise INTEGER NOT NULL CHECK(current_emi_paise >= 0),
  next_payment_date TEXT NOT NULL DEFAULT '',
  rate_type TEXT NOT NULL DEFAULT 'floating' CHECK(rate_type IN ('fixed', 'floating', 'unknown')),
  borrower_category TEXT NOT NULL DEFAULT 'individual_non_business' CHECK(borrower_category IN ('individual_non_business', 'business', 'unknown')),
  prepayment_fee_bps INTEGER DEFAULT NULL,
  prepayment_flat_fee_paise INTEGER NOT NULL DEFAULT 0,
  min_prepayment_paise INTEGER NOT NULL DEFAULT 0,
  prepayment_restrictions TEXT NOT NULL DEFAULT '',
  lender_statement_date TEXT DEFAULT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_loan_profiles_owner
  ON loan_profiles(user_key, updated_at);

CREATE TABLE IF NOT EXISTS weekly_story_reviews (
  id TEXT PRIMARY KEY,
  user_key TEXT NOT NULL,
  week_start_ist TEXT NOT NULL,
  xp_awarded INTEGER NOT NULL DEFAULT 25,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(user_key, week_start_ist)
);
