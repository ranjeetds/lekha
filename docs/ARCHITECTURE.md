# Lekha System Architecture

## Overview

Lekha is a full-stack edge consumer SaaS built on **Cloudflare Workers + Cloudflare D1** and deeply integrated with **all 11 Sarvam AI products** (including a live **Sarvam Cowork MCP server**).

## Core Modules

### 1. Pre-Spend Voice Pause Engine (`POST /api/intercept`, `POST /api/stt`)
- Captures audio across desktop and mobile browsers (including iOS Safari) using `MediaRecorder` and posts binary audio to `POST /api/stt` backed by **Sarvam Saaras**.
- Computes exact opportunity-cost metrics (`life_hours`, `goal_delay_days`, `sip_5yr_value` at 12% CAGR) and calls **Sarvam 105B / Prism** with strict persona + language synchronization (`Strict Marathi Aai`, `Blunt Puneri Friend`, `Calm Wealth Coach`) across 11 Indian languages.
- Synthesizes natural Indian speech via **Sarvam Bulbul v3** and returns base64 audio rendered via Blob URLs for reliable iOS playback.

### 2. 24-Hour Cool-Off Vault (`GET/POST/PATCH /api/vault`)
- Stores locked impulse cravings in Cloudflare D1 (`cooloff_vault` table) with 24-hour unlock timestamps, XP rewards (+250 XP), and one-tap conversion to verified saved rupees.

### 3. Zero-Form Daily Runway (`GET /api/runway`, `POST /api/voice-log`)
- Computes safe-to-spend daily balance dynamically from monthly budget, logged expenses, and resisted impulse skips (`daily_logs` table).
- Parses natural voice utterances via **Sarvam Dictate + Token Factory** into structured ledger entries with zero manual forms.

### 4. Bill-Leak & Subscription Auditor + Refund Advocate
- Extracts Indian restaurant, pharmacy, and UPI receipt fields using **Sarvam Document AI**, flags CCPA-violating service charges and duplicate fees, and rehearses merchant refund calls via **Sarvam Voice Agents**.

### 5. Sarvam Cowork MCP Server (`POST /mcp`, `GET /.well-known/mcp.json`, `GET /openapi.json`)
- Implements JSON-RPC 2.0 MCP protocol (`initialize`, `tools/list`, `tools/call`) alongside `cowork/lekha-cfo-agent.json` so **Sarvam Cowork** agents can invoke Lekha's pre-spend interceptor, Cool-Off Vault, Daily Runway, and bill auditor autonomously.

## Database Schema (Cloudflare D1 — 12 Tables)
`users`, `sessions`, `bills`, `budgets`, `coach_messages`, `bot_integrations`, `subscriptions`, `api_keys`, `disputes`, `family_members`, `cooloff_vault`, `daily_logs`.
