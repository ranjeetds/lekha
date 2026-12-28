-- Rollback for Migration 0002: Drops Set Aside v2 tables cleanly without touching buddy_saves or buddy_state

DROP TABLE IF EXISTS set_aside_pilot_metrics;
DROP TABLE IF EXISTS retention_checkins;
DROP TABLE IF EXISTS set_aside_allocations;
DROP TABLE IF EXISTS set_aside_ledger;
DROP TABLE IF EXISTS set_aside_intents;
