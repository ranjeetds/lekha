# Lekha — Household Spend, Receipt Leak Auditor & Merchant Negotiation SaaS

**Live SaaS:** https://lekha.ranjeetrdhumal.workers.dev  
**Track:** Save More Money (Resolution 03) — Sarvam Year-End Hackathon 2026

Lekha is a full-stack Indian household finance SaaS built on **Cloudflare Workers + Cloudflare D1** and powered by **10 live Sarvam AI services** chained end-to-end.

## 10 Live Sarvam AI Services Integrated

| # | Sarvam AI Service | Model / Endpoint | Role in Lekha |
|---|---|---|---|
| 1 | **Document AI** | `sarvam-vision-v1` (`/doc-ai/v1/job/parse`) | Full OCR & structured extraction from PDFs, electricity/broadband bills, and receipts |
| 2 | **Token Factory Vision** | `gemma4` (`/v2/chat/completions` image_url) | Fast multimodal receipt photo cross-check & blurry phone-photo fallback |
| 3 | **Token Factory Embeddings** | `embeddinggemma-2` (`/v2/embeddings`) | Semantic spend-ledger search across all D1 bills (`POST /api/search`) |
| 4 | **Sarvam Prism** | `sarvam-prism` (`/v2/systemone`) | Calibrated probabilities for 4 billing leaks (illegal service charge, GST error, duplicate item, junk fee) |
| 5 | **Sarvam 105B** | `sarvam-105b` (`/v2/chat/completions`) | Line-item leak audit, UPI/WhatsApp dispute drafting, and household financial coaching |
| 6 | **Voice Agent** | `sarvam-105b-conversations` (`/v2/chat/completions`) | Live Merchant Negotiation Roleplay simulator with tactical coaching & refund likelihood (`POST /api/negotiate`) |
| 7 | **Saaras v4 + Dictate** | `saaras:v4` (`/speech-to-text`, `codemix`) | Hands-free Hinglish/Marathi/Tamil expense dictation & voice negotiation |
| 8 | **Mayura + Sarvam Translate** | `mayura:v1` & `sarvam-translate:v1` (`/translate`) | Automatic colloquial (11 languages) & formal (22 languages incl. Assamese & Urdu) localization |
| 9 | **Bulbul v3** | `bulbul:v3` (`/text-to-speech`) | Spoken audit summaries, voice coach answers, and live spoken merchant replies |
| 10 | **Text LID** | `/text-lid` | Automatic receipt & voice transcript script/language detection |

## Features
- **Full SaaS Auth & Persistence:** PBKDF2-SHA256 signup/login (`/signup`, `/login`), HTTP-only cookie sessions, Cloudflare D1 (`users`, `sessions`, `bills`, `budgets`, `coach_messages`), and one-click Demo Household login.
- **Receipt & Bill Leak Auditor + Voice Dictation:** Upload PDF/photo bills or speak expenses in Indian languages; persists to D1 and updates monthly category budgets.
- **Semantic Spend Ledger (`embeddinggemma-2`):** Search past bills by natural language (e.g., `"service charge restaurant bill"`).
- **Dispute Center + Live Merchant Negotiation Roleplay (`sarvam-105b-conversations`):** Copy CCPA-backed refund drafts and rehearse negotiating refunds by voice or text with live spoken merchant pushback and refund-likelihood scoring.
- **Shareable 1080×1080 Savings Flex Card:** One-click HTML5 `<canvas>` PNG export showing Total Leaks Caught (₹) and Projected Annual Savings (₹).
