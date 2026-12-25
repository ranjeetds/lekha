"""End-to-end KharchaScan pipeline tying all 6 Sarvam AI products together."""

from __future__ import annotations

from typing import Any

from src.sarvam_client import (
    SUPPORTED_LANGUAGES,
    answer_bill_question_105b,
    audit_bill_with_105b,
    parse_bill_document,
    score_spend_risks_prism,
    synthesize_speech_bulbul,
    transcribe_voice_saaras,
    translate_text_mayura,
)

SAMPLE_INDIAN_BILL = """SHARMA SUPERMARKET & CAFE, PUNE
Date: 24-Dec-2026 | GSTIN: 27AAACS1234F1Z5
------------------------------------------
1. Artisanal Cold Brew x 2          ₹540.00
2. Imported Olive Oil 500ml         ₹899.00
3. Organic Chia Seeds 250g          ₹380.00
4. Staff Welfare / Service Charge   ₹182.00 (10%)
5. Convenience Packaging Fee         ₹65.00
6. Duplicate: Organic Chia Seeds    ₹380.00
------------------------------------------
Subtotal:                          ₹2,446.00
CGST 9% + SGST 9% (on all items):   ₹440.28
GRAND TOTAL:                       ₹2,886.28
"""


def run_full_audit(
    file_path: str | None,
    pasted_text: str,
    language_label: str,
    generate_audio: bool = True,
    api_key: str | None = None,
) -> dict[str, Any]:
    lang_cfg = SUPPORTED_LANGUAGES[language_label]
    lang_code = lang_cfg["code"]
    speaker = lang_cfg["speaker"]

    if file_path:
        bill_text = parse_bill_document(file_path, language_code=lang_code, api_key=api_key)
    elif pasted_text and pasted_text.strip():
        bill_text = pasted_text.strip()
    else:
        raise ValueError("Upload a bill/receipt file or paste bill text first.")

    prism_scores: dict[str, Any] | None = None
    try:
        prism_scores = score_spend_risks_prism(bill_text, api_key=api_key)
    except Exception as exc:
        prism_scores = {"warning": f"Prism unavailable: {exc}"}

    audit = audit_bill_with_105b(bill_text, prism_scores=prism_scores, api_key=api_key)
    summary_en = audit.get("spoken_summary") or "Audit complete. Check the savings actions."
    localized_summary = translate_text_mayura(
        summary_en, target_language_code=lang_code, source_language_code="en-IN", api_key=api_key
    )

    audio_path = None
    if generate_audio and localized_summary:
        try:
            audio_path = synthesize_speech_bulbul(
                localized_summary, language_code=lang_code, speaker=speaker, api_key=api_key
            )
        except Exception:
            audio_path = None

    return {
        "bill_text": bill_text,
        "prism_scores": prism_scores,
        "audit": audit,
        "localized_summary": localized_summary,
        "audio_path": audio_path,
        "language_code": lang_code,
    }


def run_voice_qa(
    audio_path: str | None,
    typed_question: str,
    bill_text: str,
    audit_json: dict[str, Any],
    language_label: str,
    api_key: str | None = None,
) -> tuple[str, str, str | None]:
    lang_cfg = SUPPORTED_LANGUAGES[language_label]
    lang_code = lang_cfg["code"]
    speaker = lang_cfg["speaker"]

    if audio_path:
        question = transcribe_voice_saaras(audio_path, language_code=lang_code, api_key=api_key)
    elif typed_question and typed_question.strip():
        question = typed_question.strip()
    else:
        raise ValueError("Record a voice question or type one.")

    answer_en = answer_bill_question_105b(bill_text, audit_json, question, api_key=api_key)
    answer_local = translate_text_mayura(
        answer_en, target_language_code=lang_code, source_language_code="en-IN", api_key=api_key
    )
    reply_audio = None
    try:
        reply_audio = synthesize_speech_bulbul(
            answer_local, language_code=lang_code, speaker=speaker, api_key=api_key
        )
    except Exception:
        reply_audio = None
    return question, answer_local, reply_audio
