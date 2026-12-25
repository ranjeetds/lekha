"""KharchaScan — Multilingual Bill & Spend Auditor (Sarvam Year-End Hackathon 2026)."""

from __future__ import annotations

import json
import gradio as gr
from dotenv import load_dotenv

from src.auditor import SAMPLE_INDIAN_BILL, run_full_audit, run_voice_qa
from src.sarvam_client import SUPPORTED_LANGUAGES

load_dotenv()


def format_audit_markdown(result: dict) -> str:
    audit = result.get("audit", {})
    lines = [
        f"### {audit.get('merchant', 'Bill Audit')} · {audit.get('category', 'Expense')}",
        f"**Total:** ₹{audit.get('total_inr', 'N/A')} | "
        f"**Est. Monthly Savings:** ₹{audit.get('estimated_monthly_savings_inr', 0)}",
        "",
        "#### Localized Summary",
        result.get("localized_summary", ""),
        "",
        "#### Issues & Overcharge Flags",
    ]
    for flag in audit.get("flags", []) or ["No suspicious fees detected."]:
        lines.append(f"- {flag}")
    lines.append("")
    lines.append("#### Concrete Savings Actions")
    for act in audit.get("savings_actions", []) or []:
        lines.append(f"- {act}")
    return "\n".join(lines)


def handle_audit(file_obj, pasted_text, language_label, gen_audio):
    file_path = file_obj if isinstance(file_obj, str) else (file_obj.name if file_obj else None)
    res = run_full_audit(
        file_path=file_path,
        pasted_text=pasted_text,
        language_label=language_label,
        generate_audio=gen_audio,
    )
    md = format_audit_markdown(res)
    prism_pretty = json.dumps(res.get("prism_scores", {}), ensure_ascii=False, indent=2)
    return md, prism_pretty, res.get("audio_path"), res.get("bill_text", ""), res.get("audit", {})


def handle_qa(audio_path, typed_q, bill_text, audit_state, language_label):
    q, ans, ans_audio = run_voice_qa(
        audio_path=audio_path,
        typed_question=typed_q,
        bill_text=bill_text,
        audit_json=audit_state or {},
        language_label=language_label,
    )
    return q, ans, ans_audio


with gr.Blocks(title="KharchaScan — Save More Money with Sarvam AI") as demo:
    gr.Markdown(
        "# KharchaScan — Multilingual Bill & Spend Auditor\n"
        "Built for **Sarvam Year-End Hackathon 2026 (Save More Money track)** using "
        "**Document AI, Sarvam 105B, Sarvam Prism, Mayura, Saaras v4, and Bulbul v4 Flash** "
        "across **10 Indian languages + English**."
    )

    bill_state = gr.State("")
    audit_state = gr.State({})

    with gr.Row():
        with gr.Column(scale=1):
            file_in = gr.File(
                label="Upload Indian Receipt / Bill (PDF, PNG, JPG)",
                file_types=[".pdf", ".png", ".jpg", ".jpeg", ".webp"],
            )
            text_in = gr.Textbox(
                label="Or paste bill text",
                value=SAMPLE_INDIAN_BILL,
                lines=10,
            )
            lang_dd = gr.Dropdown(
                choices=list(SUPPORTED_LANGUAGES.keys()),
                value="Hindi (हिन्दी)",
                label="Output & Voice Language (10 Indian languages + English)",
            )
            audio_chk = gr.Checkbox(value=True, label="Generate Bulbul voice readout")
            audit_btn = gr.Button("Audit Bill & Find Savings", variant="primary")

        with gr.Column(scale=1):
            audit_md = gr.Markdown(label="Audit Report")
            audio_out = gr.Audio(label="Voice Savings Readout (Bulbul v4 Flash)", type="filepath")
            prism_out = gr.Code(label="Sarvam Prism Risk Signals", language="json")

    gr.Markdown("---\n### Ask About Your Bill by Voice (Saaras v4 → Sarvam 105B → Mayura → Bulbul)")
    with gr.Row():
        voice_in = gr.Audio(sources=["microphone", "upload"], type="filepath", label="Ask in Hindi, Marathi, or any Indian language")
        typed_q = gr.Textbox(label="Or type a follow-up question", placeholder="e.g. Is the service charge optional?")
        qa_btn = gr.Button("Ask KharchaScan")
    with gr.Row():
        transcript_out = gr.Textbox(label="Transcribed Question (Saaras v4)")
        answer_out = gr.Textbox(label="Answer")
        answer_audio = gr.Audio(label="Spoken Reply", type="filepath")

    audit_btn.click(
        handle_audit,
        inputs=[file_in, text_in, lang_dd, audio_chk],
        outputs=[audit_md, prism_out, audio_out, bill_state, audit_state],
    )
    qa_btn.click(
        handle_qa,
        inputs=[voice_in, typed_q, bill_state, audit_state, lang_dd],
        outputs=[transcript_out, answer_out, answer_audio],
    )

if __name__ == "__main__":
    demo.launch()
