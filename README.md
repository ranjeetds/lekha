# Lekha

**Live Demo:** https://lekha.ranjeetrdhumal.workers.dev — Multilingual Bill & Spend Auditor

**Track:** Resolution 03 — Save More Money (Sarvam Year-End Hackathon 2026)

Lekha helps Indian households catch hidden fees, duplicate charges, optional service charges, and recurring subscription leaks on everyday bills — in **10 Indian languages + English**, with full voice Q&A.

## Sarvam AI Products Used (6)
1. **Document AI (`sarvam-vision-v1`)** — Parses scanned/photo Indian receipts, grocery bills, utility statements, and medical invoices.
2. **Sarvam Prism (`sarvam-prism`)** — Scores each bill for overcharge/junk-fee, subscription-leak, and discretionary-spend probabilities via the Decisions API.
3. **Sarvam 105B (`sarvam-105b`)** — Extracts structured line items, flags GST/service-charge issues, and recommends concrete India-specific ₹ savings actions.
4. **Mayura (`mayura:v1`)** — Translates audit summaries and Q&A replies across 10 Indian languages (`hi-IN`, `mr-IN`, `bn-IN`, `gu-IN`, `kn-IN`, `ml-IN`, `od-IN`, `pa-IN`, `ta-IN`, `te-IN`) plus `en-IN`.
5. **Saaras (`saaras:v4`)** — Transcribes multilingual and Hinglish/code-mixed voice questions about your bills.
6. **Bulbul (`bulbul:v4-flash`)** — Speaks the savings audit and follow-up answers back in natural regional voices.

## Quickstart
```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
# Add your Indus API key to .env as SARVAM_API_KEY=...
python app.py
```
