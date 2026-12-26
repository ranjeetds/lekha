# Lekha — Household Bill-Leak Auditor & Indian Refund Advocate

[![Live App](https://img.shields.io/badge/Live%20App-lekha.ranjeetrdhumal.workers.dev-059669?style=flat-square)](https://lekha.ranjeetrdhumal.workers.dev)
[![Demo Video](https://img.shields.io/badge/21s%20Live%20Demo-MP4-0f766e?style=flat-square)](https://lekha.ranjeetrdhumal.workers.dev/assets/demo.mp4)
[![Sarvam AI](https://img.shields.io/badge/Sarvam%20AI-11%2F11%20Products-111827?style=flat-square)](https://docs.sarvam.ai)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE)

> **Resolution 03 — Save More Money** · Built for the **Sarvam Year-End Hackathon 2026** by [Ranjeet Dhumal](https://github.com/ranjeetds).

Indian households quietly lose **₹15,000–₹25,000/year** to illegal mandatory restaurant service charges (barred by **CCPA 2022 guidelines**), GST-on-service-charge arithmetic errors, duplicate line items, and forgotten recurring auto-renewals.

**Lekha** is a full-stack, database-backed SaaS platform on **Cloudflare Workers + D1** that audits bills across photos, PDFs, voice notes, and Telegram/WhatsApp bots, scores leak probability, rehearses merchant refund negotiations by voice, clones & dubs multilingual refund notices, and exposes a live **Sarvam Cowork MCP Server** — powered by **all 11 Sarvam AI products**.

- **Live SaaS App:** https://lekha.ranjeetrdhumal.workers.dev (includes 1-click **Demo Household** login)
- **21-Second Live Demo Video:** https://lekha.ranjeetrdhumal.workers.dev/assets/demo.mp4
- **Sarvam Cowork MCP Endpoint:** `https://lekha.ranjeetrdhumal.workers.dev/mcp` ([Discovery Manifest](https://lekha.ranjeetrdhumal.workers.dev/.well-known/mcp.json) · [OpenAPI 3.1](https://lekha.ranjeetrdhumal.workers.dev/openapi.json))
- **Architecture Deep Dive:** [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)

---

## All 11 Sarvam AI Products Integrated

| # | Sarvam AI Product | Real Role in Lekha | Endpoint / Integration | Source File |
| :-: | --- | --- | --- | --- |
| 1 | **Sarvam 105B** | Indian receipt leak auditing, CCPA refund notice drafting, Subscription Trap Radar, and Household Money Coach | `POST /v1/chat/completions` (`sarvam-105b`) | `worker/src/sarvam.js` |
| 2 | **Token Factory** | Receipt photo vision OCR (`gemma4` Vision) + Semantic Spend Ledger vector search (`embeddinggemma-2`) | `POST /v1/chat/completions`, `POST /v1/embeddings` | `worker/src/sarvam.js` |
| 3 | **Sarvam Prism** | Calibrated leak probability & severity scoring for receipts and recurring subscriptions | `POST /v2/systemone` | `worker/src/sarvam.js` |
| 4 | **Saaras** | Instant multilingual speech-to-text for voice expense queries and coach turns (10+ Indian languages) | `POST /speech-to-text` (`saaras:v4`) | `worker/src/sarvam.js` |
| 5 | **Bulbul** | Natural spoken audio explanations, negotiation replies, and bot voice summaries in 10+ Indian languages | `POST /text-to-speech` (`bulbul:v3`) | `worker/src/sarvam.js` |
| 6 | **Dictate** | Asynchronous long-form voice-note expense & bill dictation with job polling + WebSocket streaming spec | `POST /v2/dictate/jobs`, `GET /v2/dictate/jobs/{job_id}`, `wss://api.sarvam.ai/v2/dictate/ws` | `worker/src/sarvam-studio.js` |
| 7 | **Mayura / Sarvam Translate** | Automatic language detection (`text-lid`) and translation of audit reports & CCPA notices across 22 Indian languages | `POST /translate`, `POST /text-lid` | `worker/src/sarvam.js` |
| 8 | **Document AI** | Multi-page PDF & scanned invoice parsing across Indian languages | `POST /doc-ai/v1/job/parse` | `worker/src/sarvam.js` |
| 9 | **Voice Agents (Samvaad)** | Outbound & web Merchant Refund Advocate calling agent (`sarvam-105b-conversations` + `saaras:v4` + `bulbul:v3`) with live D1 tool webhooks | `GET /api/voice-agents/spec`, `POST /api/voice-agents/tool` (`lookup_bill_leaks`, `cite_ccpa_guideline`, `record_refund_promise`) | `worker/src/sarvam-studio.js`, `worker/src/sarvam.js` |
| 10 | **Content Studio** | Instant Voice Cloning (`/voices/create`, `/voices/clone/stream`) + Multilingual Dubbing API (`/dubbing/jobs`) for household Savings Flex & Refund audio | `POST /api/content-studio/voices`, `/voiceover`, `/dub` | `worker/src/sarvam-studio.js` |
| 11 | **Cowork** | Live Streamable HTTP **MCP Connector Server** (`POST /mcp`) + OpenAPI 3.1 Custom API so any Sarvam Cowork agent (`indus.sarvam.ai`) audits household finances autonomously | `POST /mcp`, `GET /.well-known/mcp.json`, `GET /openapi.json` | `worker/src/sarvam-studio.js` |

---

## Core Product Features

- **Minimal Light SaaS Experience:** Editorial light interface (`#FFFFFF` / `#FAFAFA`, emerald `#059669` accent, zero dark themes), full signup/login with PBKDF2-SHA256 + `HttpOnly` sessions, and 1-click Demo Household onboarding.
- **Multi-Modal Bill Leak Auditor:** Upload receipt photos (Gemma 4 Vision), PDFs (Document AI), pasted text, or dictated voice notes (Sarvam Dictate v2 + Saaras v4). Detects illegal 10% service charges, GST-on-service-charge errors, and duplicate items.
- **Live Merchant Negotiation Roleplay & Samvaad Voice Agent:** Rehearse asking a restaurant manager for a CCPA refund by voice (`sarvam-105b-conversations` + `Bulbul v3`) or export the Samvaad Voice Agent spec wired to Lekha's live D1 tool webhook.
- **Recurring Subscription Trap Radar:** Tracks recurring household OTT, gym, and SaaS renewals in D1 and flags zombie subscriptions or overlapping bundles with Sarvam 105B + Prism.
- **Telegram & WhatsApp Bot Hub + Live Sandbox:** Real Telegram Bot API webhook (`/api/webhook/telegram/:secret`) plus an interactive in-app Bot Sandbox that audits messages, persists bills to D1, and speaks Hindi/regional replies via Bulbul v3.
- **Content Studio Voice Cloning & Dubbing:** Clone a household voice (`POST /voices/create` & `/voices/clone/stream`) or launch a multilingual Dubbing API job (`POST /dubbing/jobs`) for Savings Flex updates and refund notices.
- **Sarvam Cowork MCP Server & Developer API:** Generate SHA-256 hashed Bearer API keys (`lk_live_...`), connect `https://lekha.ranjeetrdhumal.workers.dev/mcp` directly in **Sarvam Cowork → Connectors → Add Connector**, or export the household ledger to CSV.

---

## Connecting Lekha to Sarvam Cowork

1. Open [Lekha](https://lekha.ranjeetrdhumal.workers.dev/app) (or click **Demo Household**) and generate a Bearer API key (`lk_live_...`).
2. In **Sarvam Cowork** (`https://indus.sarvam.ai/indus`), open **Connectors → Add Connector**.
3. Enter Server URL: `https://lekha.ranjeetrdhumal.workers.dev/mcp` and choose **Your Own Key** (`Authorization: Bearer lk_live_...`).
4. Available MCP tools: `lekha_audit_bill`, `lekha_savings_summary`, `lekha_list_bills`, `lekha_audit_subscriptions`, `lekha_semantic_search`, `lekha_draft_refund_notice`.

---

## Project Structure

```text
lekha/
├── worker/
│   ├── src/
│   │   ├── index.js          # Cloudflare Worker router, D1 queries, Telegram webhooks, MCP & API routes
│   │   ├── sarvam.js         # Core 7 Sarvam AI integrations (105B, Token Factory, Prism, Saaras, Bulbul, Mayura, Doc AI)
│   │   ├── sarvam-studio.js  # Extended 4 Sarvam AI integrations (Dictate v2, Samvaad Voice Agents, Content Studio, Cowork MCP)
│   │   ├── auth.js           # PBKDF2-SHA256 auth, HttpOnly sessions, starter data seeding
│   │   ├── landing.js        # Minimal light editorial landing & auth pages
│   │   └── ui.js             # Full SaaS dashboard (Auditor, Ledger, Negotiate, Subscriptions, Bots, Flex Card)
│   ├── public/assets/        # Static assets (lekha-hero.jpg, demo.mp4)
│   ├── tests/lekha.test.mjs  # Automated Node test suite (auth, languages, Cowork MCP, Samvaad tools)
│   ├── package.json
│   └── wrangler.toml
├── docs/ARCHITECTURE.md      # System architecture, Mermaid diagram, D1 schema & security model
├── .github/workflows/ci.yml  # GitHub Actions CI (syntax check + automated test suite)
└── LICENSE                   # MIT License
```

---

## Local Development, Testing & Deployment

```bash
cd worker

# 1. Run syntax checks and automated tests
npm run check
npm test

# 2. Run locally with Cloudflare Wrangler
npx wrangler secret put SARVAM_API_KEY
npm run dev

# 3. Deploy to Cloudflare Workers
npm run deploy
```

## License

MIT © 2026 [Ranjeet Dhumal](https://github.com/ranjeetds)
