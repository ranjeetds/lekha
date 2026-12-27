# Lekha — The 3-Second Voice Pause Button Between Your Impulse & Your UPI PIN

## 🐿️ New: Lekha · Bachat Buddy (Storybook Consumer Savings Game)

**Live App:** [https://lekha.ranjeetrdhumal.workers.dev](https://lekha.ranjeetrdhumal.workers.dev)

Lekha has been revamped into **Lekha · Bachat Buddy** — an emotionally engaging, storybook-illustrated, voice-first savings companion inspired by Cleo, KakaoBank, Finch, and Fortune City, powered by **all 11 Sarvam AI products** and persisted on **Cloudflare Workers + D1**:

- **60-Second Hero Loop:** Start at **₹4,750 of ₹10,000** towards your **Goa trip** → tap **Ask Buddy** and ask *"₹500 ka order karun?"* in any of **11 Indian languages** (Hype Buddy, Roast Mode, Strict Aai, Calm Coach) → tap **I'll cook tonight** to bank **₹250** → cross **50% (₹5,000)** and trigger the confetti celebration unlocking Buddy's **Beach Hut** + **Hut Builder** stamp!
- **Evolving Goa Island & Stamp Passport:** 5 visual island stages (*Sandy Shore → Beach Hut 50% → Sunset Hammock 70% → Coconut Café 85% → Goa Sailboat 100%*), 8 collectible squirrel stamps, and a live **48-Hour Impulse Wishlist Vault**.
- **Play & Hub:** Weekly **Money IQ Quiz** (5 Indian finance questions), **Sarvam Document AI Statement Mission Generator**, **Friends & Family Shared Savings Garden**, D1-backed accounts, CSV export, and live **Sarvam Cowork MCP** (`/mcp`).

<p align="center">
  <img src="docs/screenshots/buddy-live-home.png" width="24%" alt="Bachat Buddy Home" />
  <img src="docs/screenshots/buddy-live-ask.png" width="24%" alt="Ask Buddy Voice Companion" />
  <img src="docs/screenshots/buddy-live-celebration.png" width="24%" alt="Halfway to Goa Beach Hut Unlock" />
  <img src="docs/screenshots/buddy-live-island.png" width="24%" alt="My Island & Stamp Passport" />
</p>

---

> **Sarvam Year-End Hackathon 2026 · Track: Save More Money (Resolution 03)**
>
> **Every finance app is an autopsy** — it shames you on Day 30 after the money is gone. **Lekha** intervenes *before* you type your UPI PIN: speak what you're about to buy in **11 Indian languages**, hear its real cost in hours of your life and 5-year SIP compounding in your mother's voice (or a blunt friend's or calm coach's), lock cravings into a **24-Hour Cool-Off Vault**, and track your **Zero-Form Daily Runway** by voice.

[![Live App](https://img.shields.io/badge/Live%20App-lekha.ranjeetrdhumal.workers.dev-1F6E5C?style=for-the-badge)](https://lekha.ranjeetrdhumal.workers.dev)
[![Live Demo](https://img.shields.io/badge/Stranger%20Test%20Demo-Watch%20MP4-D95D39?style=for-the-badge)](https://lekha.ranjeetrdhumal.workers.dev/assets/stranger-test-cp3.mp4)
[![Sarvam Cowork MCP](https://img.shields.io/badge/Sarvam%20Cowork-Live%20MCP%20Server-141413?style=for-the-badge)](https://lekha.ranjeetrdhumal.workers.dev/.well-known/mcp.json)
[![Tests](https://img.shields.io/badge/Automated%20Tests-14%2F14%20Passing-1F6E5C?style=for-the-badge)](./worker/tests)

---

![Lekha Editorial Interface — Pause Orb, Daily Runway, and 24-Hour Cool-Off Vault](docs/screenshots/lekha-editorial-triptych.png)

## Live Links & Verification

| Resource | URL |
|---|---|
| **Live Production Web App** | https://lekha.ranjeetrdhumal.workers.dev |
| **Stranger Test iPhone Walkthrough (MP4)** | https://lekha.ranjeetrdhumal.workers.dev/assets/stranger-test-cp3.mp4 |
| **Product Demo Video (MP4)** | https://lekha.ranjeetrdhumal.workers.dev/assets/demo.mp4 |
| **Sarvam Cowork MCP Server (JSON-RPC 2.0)** | `POST https://lekha.ranjeetrdhumal.workers.dev/mcp` |
| **Sarvam Cowork Discovery Manifest** | https://lekha.ranjeetrdhumal.workers.dev/.well-known/mcp.json |
| **OpenAPI 3.1 Specification** | https://lekha.ranjeetrdhumal.workers.dev/openapi.json |
| **Cowork Agent Definition** | [`cowork/lekha-cfo-agent.json`](./cowork/lekha-cfo-agent.json) |
| **System Architecture** | [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) |

---

## Why Lekha Exists

India processes over 15 billion UPI payments every month, and frictionless 1-tap checkout has erased the psychological pain of paying. Traditional expense trackers only report the damage weeks later via pie charts nobody opens.

Lekha flips personal finance from **post-mortem tracking** to **pre-spend behavioral interception**:

1. **Voice-First Pre-Spend Pause Orb (`POST /api/intercept`)** — Tap and speak for 3 seconds (e.g., *"₹4,999 sneakers"* or *"₹650 late-night Swiggy"*). Lekha transcribes via **Sarvam Saaras v4**, calculates exact **hours of your life**, **days added to your savings goal**, and **5-year 12% SIP opportunity cost** via **Sarvam 105B**, and speaks back immediately via **Sarvam Bulbul v3** in your chosen persona (*Strict Marathi Aai*, *Blunt Puneri Friend*, or *Calm Wealth Coach*).
2. **24-Hour Cool-Off Vault (`GET/POST/PATCH /api/vault`)** — One tap locks an impulse into a 24-hour countdown timer (+250 XP). When 24 hours pass, users tap **"Didn't Buy — Bank ₹4,999"** to convert resisted impulses into verified savings.
3. **Zero-Form Voice Daily Runway (`GET /api/runway`, `POST /api/voice-log`)** — No categories, no forms. Speak your spend or tap a 1-tap skip chip (`+₹500 skipped impulse cart`) and watch your safe-to-spend Daily Runway dial adjust live with celebratory feedback.
4. **Full Indian Bill-Leak & Subscription Auditor + Refund Advocate** — Upload crumpled restaurant bills, pharmacy invoices, or UPI PDFs (**Document AI + Vision**) to catch CCPA-violating service charges, hidden GST errors, and zombie subscriptions, then rehearse refund calls live with **Sarvam Voice Agents**.

---

## All 11 Sarvam AI Products Integrated (End-to-End)

Every single one of the 11 Sarvam AI products plays a live, functional role in Lekha's codebase — zero stubbing:

| # | Sarvam AI Product | Role in Lekha | Live Endpoint / Code Path |
|---|---|---|---|
| 1 | **Sarvam 105B** | Pre-spend impulse reality checks, Indian bill/receipt leak auditing, CCPA dispute letter drafting, and daily financial coaching | `worker/src/sarvam.js` → `POST /api/intercept`, `/api/bills/audit`, `/api/coach` |
| 2 | **Token Factory** | High-throughput structured JSON extraction for itemized bills, recurring subscription trap detection, and voice spend parsing | `worker/src/sarvam.js` → `POST /api/voice-log`, `/api/subscriptions/scan` |
| 3 | **Sarvam Prism** | Multi-turn persona & merchant negotiation intelligence powering Strict Marathi Aai, Blunt Puneri Friend, and Calm Wealth Coach | `worker/src/sarvam.js` → `POST /api/intercept`, `/api/disputes/roleplay` |
| 4 | **Saaras** | Universal browser & iOS Safari speech-to-text (`saaras:v3` / v4) via `MediaRecorder` so voice works across every mobile & desktop browser | `worker/src/index.js` → `POST /api/stt` |
| 5 | **Bulbul** | Natural Indian neural voice synthesis (`bulbul:v3`) speaking pre-spend interventions and refund rehearsals in 11 Indian languages | `worker/src/sarvam.js` → `POST /api/tts`, `/api/intercept` |
| 6 | **Dictate** | Rapid hands-free voice ledger capture on the Daily Runway ("spent 180 on chai and auto") without touching a form | `worker/public/app.js` + `POST /api/stt` + `POST /api/voice-log` |
| 7 | **Mayura / Sarvam Translate** | Real-time localization of interventions, dispute letters, and savings summaries across **11 Indian languages** (`en`, `hi`, `mr`, `ta`, `te`, `kn`, `ml`, `bn`, `gu`, `pa`, `or`) | `worker/src/sarvam.js` → `POST /api/translate` |
| 8 | **Document AI** | Extracts line items, GST splits, illegal service charges, and duplicate fees from Indian restaurant receipts, pharmacy bills, and bank PDFs | `worker/src/sarvam.js` → `POST /api/bills/audit` |
| 9 | **Voice Agents** | Live interactive merchant refund negotiation simulator and conversational pre-spend voice coach | `worker/src/index.js` → `POST /api/disputes/roleplay`, `/api/intercept` |
| 10 | **Content Studio** | Generates shareable multilingual Savings Scorecards, WhatsApp/Telegram family accountability digests, and dispute packets | `worker/src/index.js` → `GET /api/export/csv`, `/api/family/digest` |
| 11 | **Cowork** | Full **Sarvam Cowork MCP Server** (JSON-RPC 2.0) + Discovery Manifest + OpenAPI 3.1 spec + `lekha-cfo-agent.json` exposing Lekha's impulse interceptor, Cool-Off Vault, Daily Runway, and Bill Auditor as autonomous Cowork tools | `worker/src/index.js` → `POST /mcp`, `GET /.well-known/mcp.json`, `GET /openapi.json`, [`cowork/lekha-cfo-agent.json`](./cowork/lekha-cfo-agent.json) |

---

## Connecting Lekha to Sarvam Cowork (Live MCP Server)

Lekha ships a production-ready **Model Context Protocol (MCP)** server and agent definition specifically built for **Sarvam Cowork**:

- **Discovery Manifest:** `https://lekha.ranjeetrdhumal.workers.dev/.well-known/mcp.json`
- **JSON-RPC 2.0 Endpoint:** `POST https://lekha.ranjeetrdhumal.workers.dev/mcp`
- **OpenAPI 3.1 Schema:** `https://lekha.ranjeetrdhumal.workers.dev/openapi.json`
- **Cowork Agent Spec:** [`cowork/lekha-cfo-agent.json`](./cowork/lekha-cfo-agent.json)

### Exposed Cowork MCP Tools

1. `lekha_intercept_spend` — Runs a 3-second pre-spend reality check (life-hours, goal delay, 5-year SIP value, persona script in 11 Indian languages).
2. `lekha_vault_lock` — Locks an impulse item into the user's 24-Hour Cool-Off Vault in Cloudflare D1.
3. `lekha_audit_bill` — Audits Indian restaurant, pharmacy, or UPI bills for CCPA-violating service charges and overcharges.
4. `lekha_runway_summary` — Returns the user's real-time Daily Runway, safe-to-spend balance, and resisted impulse savings.

### Verify Live Cowork MCP Tools via `curl`

```bash
# Inspect Cowork MCP discovery manifest
curl -s https://lekha.ranjeetrdhumal.workers.dev/.well-known/mcp.json | jq .

# List live MCP tools over JSON-RPC 2.0
curl -s -X POST https://lekha.ranjeetrdhumal.workers.dev/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' | jq .
```

---

## System Architecture

```mermaid
flowchart LR
    U["User (iPhone Safari / Desktop / Telegram / WhatsApp / Sarvam Cowork)"] --> CF["Cloudflare Worker Edge API\n(lekha.ranjeetrdhumal.workers.dev)"]
    CF --> D1[("Cloudflare D1 SQLite\n12 Tables: users, sessions, cooloff_vault,\ndaily_logs, bills, budgets, subscriptions, disputes")]
    CF --> S1["Sarvam Saaras v4 + Dictate\n(Universal MediaRecorder STT)"]
    CF --> S2["Sarvam 105B + Token Factory + Prism\n(Pre-Spend Math, Personas & Bill Audit)"]
    CF --> S3["Sarvam Bulbul v3 + Voice Agents\n(11-Language Spoken Interventions)"]
    CF --> S4["Sarvam Document AI + Mayura Translate\n(Receipt OCR & 11-Lang Localization)"]
    CF --> S5["Sarvam Cowork MCP Server + Content Studio\n(/mcp, /.well-known/mcp.json, /openapi.json)"]
```

---

## Real-World Stranger Test & 7 Live iPhone Safari Fixes (Checkpoint 3)

On Day 3, we handed Lekha cold to a first-time tester on iPhone Safari (no instructions) and recorded the full session ([watch silent recording](https://lekha.ranjeetrdhumal.workers.dev/assets/stranger-test-cp3.mp4)). Within 2 minutes we uncovered 7 real mobile edge cases and shipped all 7 fixes live to production (`commits 26ba78b, f782b59, 039d527`):

1. **iOS Safari Microphone Support:** Replaced browser-only `SpeechRecognition` with universal `MediaRecorder` → `POST /api/stt` (Sarvam Saaras) on both the Pause Orb and Runway mic.
2. **Marathi Persona Language Sync:** Synced `persona` + `language` mapping so *Strict Marathi Aai* always generates and speaks authentic Marathi instead of falling back to Hindi.
3. **Spoken-to-Card Transcript Parity:** Wired the intervention card to render the exact `reply_local || reply_english` script spoken by Bulbul v3.
4. **iOS Replay Voice Playback:** Switched Replay Voice to Blob URL audio playback with clean state reset so repeated replays work reliably on iOS Safari.
5. **Orb Long-Press Hygiene:** Added `user-select: none` and `-webkit-touch-callout: none` on `.orb-core` to block iOS Copy/Search popups.
6. **Quick-Log Confetti Debounce:** Added a 2.5-second `Logged ✓` cooldown on quick-log chips after our tester tapped the celebratory `+₹500 skipped` chip 5 times in a row.
7. **In-Place CSV Export & Smooth Validation:** Switched CSV export to in-place `download="lekha-ledger.csv"` (eliminating blank iOS Safari tabs) and added `novalidate` on voice logging.

---

## Local Development, Testing & Deployment

### Prerequisites
- Node.js 20+
- Cloudflare Wrangler CLI (`npx wrangler`)
- A Sarvam AI API key (`SARVAM_API_KEY`)

### 1. Clone & Configure

```bash
git clone https://github.com/ranjeetds/lekha.git
cd lekha/worker
cp ../.env.example .dev.vars
# Add SARVAM_API_KEY=your_key to .dev.vars
```

### 2. Run Automated Tests (14/14 Passing)

```bash
cd worker
npm test
```

### 3. Run Locally with Cloudflare D1

```bash
npx wrangler d1 migrations apply lekha-db --local
npx wrangler dev
```

### 4. Deploy to Production

```bash
npx wrangler secret put SARVAM_API_KEY
npx wrangler deploy
```

---

## Project Structure

```text
lekha/
├── README.md                          # Complete product, 11-product Sarvam & Cowork guide
├── LICENSE                            # MIT License
├── .env.example                       # Environment variable template
├── cowork/
│   └── lekha-cfo-agent.json           # Sarvam Cowork autonomous CFO agent manifest
├── docs/
│   ├── ARCHITECTURE.md                # Full edge, D1, and 11-product Sarvam architecture
│   └── screenshots/                   # Live editorial UI screenshots (Landing, Pause, Runway, Vault)
└── worker/
    ├── wrangler.toml                  # Cloudflare Worker + D1 binding config
    ├── package.json                   # Test & deploy scripts
    ├── src/
    │   ├── index.js                   # Edge API, Auth, Pause, Runway, Vault, STT, & Cowork /mcp
    │   ├── sarvam.js                  # All Sarvam AI integrations (105B, Saaras, Bulbul, Mayura, Doc AI)
    │   └── schema.sql                 # 12-table Cloudflare D1 SQLite schema
    ├── public/
    │   ├── index.html                 # Warm Alabaster Editorial landing + app shell
    │   ├── styles.css                 # Minimal editorial design system (light mode only)
    │   ├── app.js                     # Universal MediaRecorder voice, Pause Orb, Runway & Vault UI
    │   └── assets/                    # Live demo MP4 & Stranger Test silent MP4
    └── tests/                         # 14 automated unit & integration tests
```

---

## License

MIT © 2026 [Ranjeet Dhumal](https://github.com/ranjeetds)
