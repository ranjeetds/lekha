-- Rollback Migration 0003: Drops only Voice Entries, Loan Profiles & Weekly Story Reviews tables.
-- Preserves buddy_saves, buddy_state, and all Set Aside v2 ledger tables untouched.

DROP TABLE IF EXISTS weekly_story_reviews;
DROP INDEX IF EXISTS idx_loan_profiles_owner;
DROP TABLE IF EXISTS loan_profiles;
DROP INDEX IF EXISTS idx_voice_entries_batch;
DROP INDEX IF EXISTS idx_voice_entries_owner_date;
DROP TABLE IF EXISTS voice_entries;
DROP INDEX IF EXISTS idx_voice_batches_owner;
DROP TABLE IF EXISTS voice_commit_batches;
