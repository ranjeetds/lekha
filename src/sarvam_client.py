"""Sarvam AI SDK wrappers for KharchaScan.

Uses 6 Sarvam AI products natively:
1. Document AI (sarvam-vision-v1) - OCR & structured parsing for Indian bills/receipts
2. Sarvam 105B (sarvam-105b) - Line-item audit & actionable rupee-savings reasoning
3. Sarvam Prism (sarvam-prism) - Fast probabilistic waste/overcharge decision scoring
4. Mayura (mayura:v1) - Translation across 10 Indian languages + English
5. Saaras (saaras:v4) - Multilingual & code-mixed voice Q&A transcription
6. Bulbul (bulbul:v4-flash) - Natural Indian-language audio summary readout
"""

from __future__ import annotations

import base64
import json
import mimetypes
import os
import tempfile
import time
from pathlib import Path
from typing import Any

from sarvamai import SarvamAI

SUPPORTED_LANGUAGES: dict[str, dict[str, str]] = {
    "English (India)": {"code": "en-IN", "speaker": "simran_en_customer"},
    "Hindi (हिन्दी)": {"code": "hi-IN", "speaker": "sanchita_hi_banking"},
    "Marathi (मराठी)": {"code": "mr-IN", "speaker": "ishita_mr_conversational"},
    "Bengali (বাংলা)": {"code": "bn-IN", "speaker": "roopa_bn_conversational"},
    "Gujarati (ગુજરાતી)": {"code": "gu-IN", "speaker": "pooja_gu_customer"},
    "Kannada (ಕನ್ನಡ)": {"code": "kn-IN", "speaker": "chaitra_kn_conversation"},
    "Malayalam (മലയാളം)": {"code": "ml-IN", "speaker": "priya"},
    "Odia (ଓଡ଼ିଆ)": {"code": "od-IN", "speaker": "priya"},
    "Punjabi (ਪੰਜਾਬੀ)": {"code": "pa-IN", "speaker": "jaspal_pa_banking"},
    "Tamil (தமிழ்)": {"code": "ta-IN", "speaker": "gokul_ta_narration"},
    "Telugu (తెలుగు)": {"code": "te-IN", "speaker": "kavitha_te_conversation"},
}


def get_client(api_key: str | None = None) -> SarvamAI:
    key = api_key or os.environ.get("SARVAM_API_KEY")
    if not key:
        raise ValueError(
            "SARVAM_API_KEY is not set. Create a key on https://indus.sarvam.ai/key-management "
            "and export SARVAM_API_KEY in your environment or .env file."
        )
    return SarvamAI(api_subscription_key=key)


def parse_bill_document(
    file_path: str,
    language_code: str = "en-IN",
    api_key: str | None = None,
    poll_timeout_s: int = 90,
) -> str:
    """Parse a PDF or image bill using Sarvam Document AI (sarvam-vision-v1)."""
    client = get_client(api_key)
    path = Path(file_path)
    mime_type, _ = mimetypes.guess_type(path.name)
    mime_type = mime_type or "application/octet-stream"

    with path.open("rb") as fh:
        job = client.doc_ai.parse(
            file=[(path.name, fh, mime_type)],
            language=language_code,
            output_format="md",
            model="sarvam-vision-v1",
        )

    deadline = time.time() + poll_timeout_s
    while time.time() < deadline:
        status_resp = client.doc_ai.get_status(job.job_id)
        status = getattr(status_resp, "status", "").lower()
        if status in {"completed", "succeeded", "done"}:
            break
        if status in {"failed", "error", "cancelled"}:
            raise RuntimeError(f"Document AI job {job.job_id} failed with status: {status}")
        time.sleep(2)

    results = client.doc_ai.get_results(job.job_id, format="json")
    if hasattr(results, "model_dump"):
        data = results.model_dump()
    elif isinstance(results, dict):
        data = results
    else:
        return str(results)

    # Extract markdown text from returned pages/items
    chunks: list[str] = []
    for key in ("markdown", "content", "text"):
        if isinstance(data.get(key), str) and data[key].strip():
            chunks.append(data[key].strip())
    for key in ("pages", "results", "items"):
        if isinstance(data.get(key), list):
            for item in data[key]:
                if isinstance(item, dict):
                    for subkey in ("markdown", "content", "text"):
                        if isinstance(item.get(subkey), str) and item[subkey].strip():
                            chunks.append(item[subkey].strip())
    return "\n\n".join(chunks) if chunks else json.dumps(data, ensure_ascii=False, indent=2)


def score_spend_risks_prism(bill_text: str, api_key: str | None = None) -> dict[str, Any]:
    """Score overcharge, subscription waste, and discretionary risk with Sarvam Prism."""
    client = get_client(api_key)
    resp = client.decisions.create(
        model="sarvam-prism",
        state={"bill_text": bill_text[:6000]},
        questions={
            "possible_overcharge_or_junk_fee": {
                "type": "choice",
                "instructions": "Evaluate whether this Indian bill has suspicious fees, duplicates, or optional service charges.",
                "criteria": {
                    "yes": "Contains service charges, convenience/packaging fees, duplicate items, or suspicious surcharges",
                    "no": "Clean bill with normal pricing and no junk fees or duplicates",
                },
            },
            "recurring_subscription_leak": {
                "type": "choice",
                "instructions": "Evaluate whether this bill represents a recurring subscription or auto-renewing fee.",
                "criteria": {
                    "yes": "Recurring membership, OTT/SaaS subscription, or auto-renewing plan",
                    "no": "One-time purchase or utility consumption bill",
                },
            },
            "discretionary_spend": {
                "type": "choice",
                "instructions": "Evaluate whether this spend is primarily discretionary vs essential household need.",
                "criteria": {
                    "yes": "Mostly dining, cafe, luxury/imported items, or non-essential shopping",
                    "no": "Primarily essential groceries, medical, electricity, or basic utilities",
                },
            },
        },
    )
    return resp.model_dump() if hasattr(resp, "model_dump") else {"raw": str(resp)}


def audit_bill_with_105b(
    bill_text: str,
    prism_scores: dict[str, Any] | None = None,
    api_key: str | None = None,
) -> dict[str, Any]:
    """Run deep line-item savings audit using Sarvam 105B on Token Factory."""
    client = get_client(api_key)
    system_prompt = (
        "You are KharchaScan, a sharp Indian personal finance and bill auditor. "
        "Analyze the user's bill/receipt text and return STRICT JSON with keys:\n"
        "- merchant (string)\n"
        "- total_inr (number or null)\n"
        "- category (string: Groceries, Dining, Utilities, Medical, Telecom, Subscriptions, Shopping, Travel, Other)\n"
        "- line_items (array of {item, amount_inr, flag: 'ok'|'high'|'junk_fee'|'duplicate'})\n"
        "- flags (array of short concrete issues: GST/service-charge errors, hidden fees, duplicates, high unit prices)\n"
        "- savings_actions (array of 3 concrete, India-specific actions with estimated monthly ₹ savings)\n"
        "- estimated_monthly_savings_inr (number)\n"
        "- spoken_summary (string, 2-3 clear sentences suitable for voice readout, under 400 chars)."
    )
    user_content = f"Bill text:\n{bill_text[:8000]}"
    if prism_scores:
        user_content += f"\n\nSarvam Prism risk signals:\n{json.dumps(prism_scores, ensure_ascii=False)}"

    resp = client.chat.completions_v2(
        model="sarvam-105b",
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_content},
        ],
        temperature=0.2,
        reasoning_effort="low",
        max_tokens=2048,
        response_format={"type": "json_object"},
    )
    raw = resp.choices[0].message.content or "{}"
    try:
        return json.loads(raw)
    except json.JSONDecodeError:
        return {"raw_response": raw, "spoken_summary": raw[:400]}


def translate_text_mayura(
    text: str,
    target_language_code: str,
    source_language_code: str = "en-IN",
    api_key: str | None = None,
) -> str:
    """Translate text into any of the 10 supported Indian languages via Mayura."""
    if not text.strip() or target_language_code == source_language_code:
        return text
    client = get_client(api_key)
    resp = client.text.translate(
        input=text[:1900],
        source_language_code=source_language_code,
        target_language_code=target_language_code,
        model="mayura:v1",
        mode="modern-colloquial",
    )
    return getattr(resp, "translated_text", str(resp))


def transcribe_voice_saaras(
    audio_path: str,
    language_code: str = "unknown",
    api_key: str | None = None,
) -> str:
    """Transcribe a voice question in any Indian language or Hinglish using Saaras v4."""
    client = get_client(api_key)
    path = Path(audio_path)
    mime_type, _ = mimetypes.guess_type(path.name)
    mime_type = mime_type or "audio/wav"
    with path.open("rb") as fh:
        resp = client.speech_to_text.transcribe(
            file=(path.name, fh, mime_type),
            model="saaras:v4",
            mode="codemix",
            language_code=language_code,
        )
    return getattr(resp, "transcript", str(resp))


def synthesize_speech_bulbul(
    text: str,
    language_code: str,
    speaker: str,
    api_key: str | None = None,
) -> str:
    """Convert text summary to natural Indian-language speech via Bulbul v4 Flash."""
    client = get_client(api_key)
    model = "bulbul:v4-flash" if "_" in speaker else "bulbul:v3"
    resp = client.text_to_speech.convert(
        text=text[:2400],
        language_code=language_code,
        speaker=speaker,
        model=model,
        output_audio_codec="wav",
    )
    audio_b64 = resp.audios[0]
    audio_bytes = base64.b64decode(audio_b64)
    tmp = tempfile.NamedTemporaryFile(delete=False, suffix=".wav")
    tmp.write(audio_bytes)
    tmp.close()
    return tmp.name


def answer_bill_question_105b(
    bill_text: str,
    audit_json: dict[str, Any],
    question: str,
    api_key: str | None = None,
) -> str:
    """Answer a follow-up user question about the audited bill using Sarvam 105B."""
    client = get_client(api_key)
    resp = client.chat.completions_v2(
        model="sarvam-105b",
        messages=[
            {
                "role": "system",
                "content": (
                    "You are KharchaScan, a helpful Indian personal finance assistant. "
                    "Answer the user's question concisely in plain English (under 350 characters) "
                    "based strictly on the bill and audit below."
                ),
            },
            {
                "role": "user",
                "content": (
                    f"Bill:\n{bill_text[:4000]}\n\n"
                    f"Audit:\n{json.dumps(audit_json, ensure_ascii=False)[:3000]}\n\n"
                    f"User question: {question}"
                ),
            },
        ],
        temperature=0.2,
        reasoning_effort="none",
        max_tokens=400,
    )
    return resp.choices[0].message.content or ""
