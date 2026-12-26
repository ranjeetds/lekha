# Lekha — System Architecture

Lekha is a serverless, database-backed Indian household finance & bill-leak auditing SaaS built on **Cloudflare Workers + D1** and powered by **all 11 Sarvam AI products**.

## End-to-End Request & Model Pipeline

```mermaid
flowchart TB
    subgraph Clients
        Web[Minimal Light SaaS Web App]
        Bots[Telegram / WhatsApp Webhooks]
        Cowork[Sarvam Cowork MCP Agent]
        Samvaad[Sarvam Voice Agents / Samvaad]
    end

    subgraph Edge[Cloudflare Worker — worker/src/]
        Router[index.js API & Auth Router]
        Auth[auth.js PBKDF2-SHA256 + HttpOnly Sessions + Bearer Keys]
        Core[sarvam.js Core 7 Products]
        Studio[sarvam-studio.js Dictate, Samvaad, Content Studio, Cowork MCP]
        D1[(Cloudflare D1 SQLite — 8 Tables)]
    end

    subgraph Sarvam[Sarvam AI Platform — api.sarvam.ai]
        S1[Sarvam 105B & 105B-Conversations]
        S2[Token Factory — Gemma 4 Vision & EmbeddingGemma-2]
        S3[Sarvam Prism — /v2/systemone]
        S4[Document AI — /doc-ai/v1/job/parse]
        S5[Saaras v4 — /speech-to-text]
        S6[Dictate v2 — /v2/dictate/jobs & /v2/dictate/ws]
        S7[Mayura / Sarvam Translate — /translate & /text-lid]
        S8[Bulbul v3 — /text-to-speech]
        S9[Voice Agents / Samvaad — Telephony + Tool Webhooks]
        S10[Content Studio — /voices/create, /voices/clone/stream, /dubbing/jobs]
        S11[Cowork — Custom MCP Connector POST /mcp + OpenAPI 3.1]
    end

    Web --> Router
    Bots --> Router
    Cowork --> Router
    Samvaad --> Router
    Router --> Auth
    Router --> Core
    Router --> Studio
    Router --> D1
    Core --> S1 & S2 & S3 & S4 & S5 & S7 & S8
    Studio --> S6 & S9 & S10 & S11
```

## Database Schema (Cloudflare D1)

| Table | Purpose |
| --- | --- |
| `users` | Household accounts (`PBKDF2-SHA256` password hash + salt, preferred Indian language, monthly savings goal) |
| `sessions` | Secure `HttpOnly; SameSite=Lax` session tokens |
| `bills` | Audited receipts (`merchant`, `category`, `total_inr`, `recoverable_inr`, `audit_json`, `prism_json`, `embedding_json`, `raw_text`) |
| `budgets` | Monthly household category budgets |
| `coach_messages` | Multilingual voice & text advisor conversation history |
| `bot_integrations` | Telegram & WhatsApp webhook configs, secrets, and live event counters |
| `subscriptions` | Recurring household subscriptions monitored by Subscription Trap Radar |
| `api_keys` | SHA-256 hashed Bearer API keys (`lk_live_...`) for Sarvam Cowork MCP and Custom APIs |

## Security Model
- Passwords hashed with Web Crypto `PBKDF2-SHA256` (100,000 iterations, 16-byte random salt).
- API keys (`lk_live_...`) are shown once on creation and stored only as SHA-256 digests in D1.
- `SARVAM_API_KEY` lives exclusively in Cloudflare Worker Secrets and is never exposed to clients.
