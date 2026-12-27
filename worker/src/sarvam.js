export const SARVAM_BASE = "https://api.sarvam.ai";

export const LANGUAGES = {
  "en-IN": { name: "English", native: "English", speaker: "shubh" },
  "hi-IN": { name: "Hindi", native: "हिन्दी", speaker: "shubh" },
  "mr-IN": { name: "Marathi", native: "मराठी", speaker: "shubh" },
  "ta-IN": { name: "Tamil", native: "தமிழ்", speaker: "priya" },
  "te-IN": { name: "Telugu", native: "తెలుగు", speaker: "priya" },
  "bn-IN": { name: "Bengali", native: "বাংলা", speaker: "priya" },
  "gu-IN": { name: "Gujarati", native: "ગુજરાતી", speaker: "shubh" },
  "kn-IN": { name: "Kannada", native: "ಕನ್ನಡ", speaker: "priya" },
  "ml-IN": { name: "Malayalam", native: "മലയാളം", speaker: "priya" },
  "pa-IN": { name: "Punjabi", native: "ਪੰਜਾਬੀ", speaker: "shubh" },
  "od-IN": { name: "Odia", native: "ଓଡ଼ିଆ", speaker: "priya" },
  "as-IN": { name: "Assamese", native: "অসমীয়া", speaker: "priya" },
  "ur-IN": { name: "Urdu", native: "اردو", speaker: "shubh" },
};

const MAYURA_LANGS = new Set([
  "en-IN",
  "hi-IN",
  "mr-IN",
  "ta-IN",
  "te-IN",
  "bn-IN",
  "gu-IN",
  "kn-IN",
  "ml-IN",
  "pa-IN",
  "od-IN",
]);

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

function collectDocText(obj, out = []) {
  if (!obj) return out;
  if (Array.isArray(obj)) {
    for (const item of obj) collectDocText(item, out);
  } else if (typeof obj === "object") {
    for (const k of ["markdown", "md", "text", "content"]) {
      if (typeof obj[k] === "string" && obj[k].trim()) out.push(obj[k].trim());
    }
    for (const k of ["documents", "results", "pages", "blocks", "items"]) {
      if (Array.isArray(obj[k])) collectDocText(obj[k], out);
    }
  }
  return out;
}

// 1. Sarvam Text Language Identification (LID)
export async function identifyLanguage(text, apiKey) {
  if (!text || !text.trim()) return "en-IN";
  try {
    const resp = await fetch(`${SARVAM_BASE}/text-lid`, {
      method: "POST",
      headers: {
        "api-subscription-key": apiKey,
        "content-type": "application/json",
      },
      body: JSON.stringify({ input: text.slice(0, 500) }),
    });
    if (!resp.ok) return "en-IN";
    const data = await resp.json();
    return data.language_code && LANGUAGES[data.language_code] ? data.language_code : "en-IN";
  } catch {
    return "en-IN";
  }
}

// 2. Sarvam Document AI (sarvam-vision-v1)
export async function parseBillDocAI(file, langCode, apiKey) {
  const fd = new FormData();
  fd.append("file", file, file.name || "bill.png");
  fd.append("language", langCode || "en-IN");
  fd.append("output_format", "md");
  fd.append("model", "sarvam-vision-v1");

  const startResp = await fetch(`${SARVAM_BASE}/doc-ai/v1/job/parse`, {
    method: "POST",
    headers: { "api-subscription-key": apiKey },
    body: fd,
  });
  if (!startResp.ok) {
    throw new Error(`Document AI start failed (${startResp.status}): ${await startResp.text()}`);
  }
  const job = await startResp.json();
  const jobId = job.job_id;
  if (!jobId) throw new Error("Document AI did not return a job_id");

  for (let i = 0; i < 20; i++) {
    await new Promise((r) => setTimeout(r, 1500));
    const stResp = await fetch(`${SARVAM_BASE}/doc-ai/v1/job/${jobId}/status`, {
      headers: { "api-subscription-key": apiKey },
    });
    if (!stResp.ok) continue;
    const st = await stResp.json();
    const state = String(st.status || st.job_state || "").toLowerCase();
    if (["completed", "succeeded", "done", "partially_completed", "partiallycompleted"].includes(state)) break;
    if (["failed", "error"].includes(state)) {
      throw new Error(`Document AI job failed: ${JSON.stringify(st)}`);
    }
  }

  const resResp = await fetch(`${SARVAM_BASE}/doc-ai/v1/job/${jobId}/results?format=json`, {
    headers: { "api-subscription-key": apiKey },
  });
  if (!resResp.ok) {
    throw new Error(`Document AI results failed (${resResp.status}): ${await resResp.text()}`);
  }
  const data = await resResp.json();
  const chunks = collectDocText(data, []);
  return chunks.length ? chunks.join("\n\n") : JSON.stringify(data);
}

// 3. Token Factory Vision (Gemma 4) — Fast multimodal receipt photo cross-check & fallback
export async function scanBillVisionGemma4(file, apiKey) {
  const b64 = arrayBufferToBase64(await file.arrayBuffer());
  const mime = file.type || "image/jpeg";
  const resp = await fetch(`${SARVAM_BASE}/v2/chat/completions`, {
    method: "POST",
    headers: {
      "api-subscription-key": apiKey,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      model: "gemma4",
      temperature: 0.1,
      max_tokens: 1000,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: "Extract all details from this Indian receipt, bill, or invoice photo: merchant name, date, every line item with INR price, subtotal, CGST/SGST/GST, service charge, packaging/platform/convenience fees, any duplicate charges, and grand total. Output clean structured plain text.",
            },
            {
              type: "image_url",
              image_url: { url: `data:${mime};base64,${b64}` },
            },
          ],
        },
      ],
    }),
  });
  if (!resp.ok) {
    throw new Error(`Token Factory Vision (gemma4) failed (${resp.status}): ${await resp.text()}`);
  }
  const data = await resp.json();
  return (data?.choices?.[0]?.message?.content || "").trim();
}

// 4. Token Factory Embeddings (EmbeddingGemma 2) — Semantic search across bills
export async function embedTextTokenFactory(text, apiKey) {
  try {
    const resp = await fetch(`${SARVAM_BASE}/v2/embeddings`, {
      method: "POST",
      headers: {
        "api-subscription-key": apiKey,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: "embeddinggemma-2",
        input: (text || "").slice(0, 1500),
      }),
    });
    if (!resp.ok) return null;
    const data = await resp.json();
    return data?.data?.[0]?.embedding || null;
  } catch {
    return null;
  }
}

// 5. Sarvam Prism (4 calibrated probabilistic decisions)
export async function scoreWithPrism(billText, apiKey) {
  const resp = await fetch(`${SARVAM_BASE}/v2/systemone`, {
    method: "POST",
    headers: {
      "api-subscription-key": apiKey,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      model: "sarvam-prism",
      state: { bill_text: billText.slice(0, 6000) },
      questions: {
        possible_overcharge_or_junk_fee: {
          type: "choice",
          instructions: "Evaluate whether this Indian bill has suspicious fees, duplicates, or optional service charges.",
          criteria: {
            yes: "Contains service charges, convenience/packaging fees, duplicate items, or suspicious surcharges",
            no: "Clean bill with normal pricing and no junk fees or duplicates",
          },
        },
        recurring_subscription_leak: {
          type: "choice",
          instructions: "Evaluate whether this bill represents a recurring subscription or auto-renewing fee.",
          criteria: {
            yes: "Recurring membership, OTT/SaaS subscription, or auto-renewing plan",
            no: "One-time purchase or utility consumption bill",
          },
        },
        discretionary_spend: {
          type: "choice",
          instructions: "Evaluate whether this spend is primarily discretionary vs essential household need.",
          criteria: {
            yes: "Mostly dining, cafe, luxury/imported items, or non-essential shopping",
            no: "Primarily essential groceries, medical, electricity, or basic utilities",
          },
        },
        tax_deductible_business_expense: {
          type: "choice",
          instructions: "Evaluate whether this bill could be tax-deductible under Indian Section 80D, HRA, or business expense rules.",
          criteria: {
            yes: "Medical checkup/insurance (80D), broadband/software/travel for work, or GST business invoice",
            no: "Personal dining, entertainment, or non-deductible retail spend",
          },
        },
      },
    }),
  });
  if (!resp.ok) return { warning: `Prism ${resp.status}: ${await resp.text()}` };
  return resp.json();
}

// 6. Sarvam 105B (deep structured audit + CCPA consumer-law flags + savings plan)
export async function auditWith105B(billText, prismScores, apiKey) {
  const prompt = `You are Lekha, an expert Indian household personal finance & bill auditor.
Analyze the following bill/receipt or spoken expense text and return STRICT JSON with these exact keys:
- "merchant": string
- "date": string (YYYY-MM-DD if present, else "${new Date().toISOString().slice(0, 10)}")
- "total_inr": number (best estimate in INR, 0 if unknown)
- "recoverable_inr": number (sum of illegal service charges, duplicate charges, or junk fees that can be disputed/refunded right now)
- "category": string (one of: Groceries, Dining, Utilities, Telecom, Subscriptions, Medical, Transport, Shopping, Other)
- "line_items": list of {"item": string, "amount_inr": number, "flag": "ok"|"high"|"junk_fee"|"duplicate"}
- "flags": list of short strings describing overcharges, duplicates, optional service charges, or hidden fees
- "savings_actions": list of 3 concrete, India-specific actions to save money on this spend
- "estimated_monthly_savings_inr": number
- "dispute_message": short polite WhatsApp/email message to merchant requesting waiver/refund if any junk fee or duplicate exists, else ""
- "short_spoken_summary_en": 2 crisp sentences summarizing total spend, top leak, and how much can be saved.

Prism pre-audit signals: ${JSON.stringify(prismScores)}

Input text:
${billText.slice(0, 8000)}`;

  const resp = await fetch(`${SARVAM_BASE}/v2/chat/completions`, {
    method: "POST",
    headers: {
      "api-subscription-key": apiKey,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      model: "sarvam-105b",
      messages: [
        { role: "system", content: "You are a precise financial auditor. Output valid JSON only." },
        { role: "user", content: prompt },
      ],
      temperature: 0.2,
      reasoning_effort: "low",
      max_tokens: 2048,
      response_format: { type: "json_object" },
    }),
  });
  if (!resp.ok) {
    throw new Error(`Sarvam 105B failed (${resp.status}): ${await resp.text()}`);
  }
  const data = await resp.json();
  const content = data?.choices?.[0]?.message?.content || "{}";
  try {
    return JSON.parse(content);
  } catch {
    const m = content.match(/\{[\s\S]*\}/);
    return m ? JSON.parse(m[0]) : { raw: content };
  }
}

// 7. Sarvam Mayura + Sarvam-Translate (11 Mayura colloquial + 22 extended Indian languages)
export async function translateMayura(text, targetLang, apiKey) {
  if (!text || !text.trim() || !targetLang || targetLang === "en-IN") return text;
  const useMayura = MAYURA_LANGS.has(targetLang);
  const resp = await fetch(`${SARVAM_BASE}/translate`, {
    method: "POST",
    headers: {
      "api-subscription-key": apiKey,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      input: text.slice(0, 950),
      source_language_code: "en-IN",
      target_language_code: targetLang,
      model: useMayura ? "mayura:v1" : "sarvam-translate:v1",
      mode: useMayura ? "modern-colloquial" : "formal",
    }),
  });
  if (!resp.ok) return text;
  const data = await resp.json();
  return data.translated_text || text;
}

// 8. Sarvam Bulbul v3 (multilingual voice synthesis)
export async function synthesizeBulbul(text, targetLang, apiKey) {
  if (!text || !text.trim()) return null;
  const lang = MAYURA_LANGS.has(targetLang) ? targetLang : "hi-IN";
  const speaker = LANGUAGES[lang]?.speaker || "shubh";
  const resp = await fetch(`${SARVAM_BASE}/text-to-speech`, {
    method: "POST",
    headers: {
      "api-subscription-key": apiKey,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      text: text.slice(0, 500),
      target_language_code: lang,
      speaker,
      model: "bulbul:v3",
      output_audio_codec: "wav",
    }),
  });
  if (!resp.ok) return null;
  const data = await resp.json();
  return data?.audios?.[0] || null;
}

// 9. Sarvam Saaras v4 (codemix STT for Voice Coach & Voice Expense Dictation)
export async function transcribeSaarasDetailed(audioFile, apiKey, languageCode = "unknown") {
  const fd = new FormData();
  fd.append("file", audioFile, audioFile.name || "audio.webm");
  fd.append("model", "saaras:v4");
  fd.append("mode", "codemix");
  const lang = String(languageCode || "unknown");
  fd.append("language_code", lang === "auto" || lang === "mixed" ? "unknown" : lang);
  const resp = await fetch(`${SARVAM_BASE}/speech-to-text`, {
    method: "POST",
    headers: { "api-subscription-key": apiKey },
    body: fd,
  });
  if (!resp.ok) throw new Error(`Saaras failed (${resp.status})`);
  const data = await resp.json();
  return {
    transcript: data.transcript || "",
    language_code: data.language_code || null,
    language_probability: data.language_probability ?? null,
    model: "saaras:v4",
    mode: "codemix",
  };
}

export async function transcribeSaaras(audioFile, apiKey) {
  const detailed = await transcribeSaarasDetailed(audioFile, apiKey, "unknown");
  return detailed.transcript || "";
}

// 10. Sarvam 105B Ledger + Budget Coach
export async function answerCoach105B(question, ledgerSummary, budgets, apiKey) {
  const resp = await fetch(`${SARVAM_BASE}/v2/chat/completions`, {
    method: "POST",
    headers: {
      "api-subscription-key": apiKey,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      model: "sarvam-105b",
      messages: [
        {
          role: "system",
          content:
            "You are Lekha, a sharp, warm Indian personal finance coach. Answer in 2-4 crisp sentences citing exact merchants, budget limits, and INR amounts from the user's database ledger.",
        },
        {
          role: "user",
          content: `User's monthly budgets:\n${JSON.stringify(budgets)}\n\nUser's audited bills:\n${JSON.stringify(ledgerSummary).slice(0, 6500)}\n\nQuestion: ${question}`,
        },
      ],
      temperature: 0.2,
      reasoning_effort: "none",
      max_tokens: 450,
    }),
  });
  if (!resp.ok) throw new Error(`Sarvam 105B coach failed (${resp.status}): ${await resp.text()}`);
  const data = await resp.json();
  return (data?.choices?.[0]?.message?.content || "").trim();
}

// 11. Voice Agent (Sarvam 105B Conversations) — Live Indian Merchant Refund Negotiation Roleplay
export async function negotiateMerchant105B(bill, userMessage, apiKey) {
  const billContext = {
    merchant: bill.merchant,
    category: bill.category,
    date: bill.date,
    total_inr: bill.total_inr,
    recoverable_inr: bill.recoverable_inr,
    flags: bill.flags || [],
    line_items: bill.line_items || [],
  };

  const resp = await fetch(`${SARVAM_BASE}/v2/chat/completions`, {
    method: "POST",
    headers: {
      "api-subscription-key": apiKey,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      model: "sarvam-105b-conversations",
      temperature: 0.3,
      max_tokens: 550,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: `You are a dual-mode simulator for Lekha, an Indian consumer refund-negotiation trainer.
1. Roleplay a realistic Indian merchant / customer-care representative for the given bill (polite, slightly defensive at first, willing to waive illegal service charges or duplicate fees when the customer cites CCPA guidelines, invoice numbers, or asks for a supervisor/NCRP escalation).
2. Provide a sharp tactical coaching tip for the customer's next move and an honest refund likelihood percentage (0-100).

Return STRICT JSON with exact keys:
{
  "reply": string (merchant rep's spoken reply in crisp English, max 55 words, natural for TTS),
  "coach_tip": string (1-2 concrete sentences of Indian consumer-rights negotiation advice),
  "refund_likelihood_pct": integer (0 to 100)
}
Output ONLY valid JSON.`,
        },
        {
          role: "user",
          content: `Bill details: ${JSON.stringify(billContext)}\n\nCustomer says: ${userMessage}`,
        },
      ],
    }),
  });
  if (!resp.ok) {
    throw new Error(`Voice Agent (105B Conversations) negotiate failed (${resp.status}): ${await resp.text()}`);
  }
  const data = await resp.json();
  const content = (data?.choices?.[0]?.message?.content || "{}").trim();
  const cleaned = content.replace(/^```json\s*/i, "").replace(/```$/, "").trim();
  let parsed = {};
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    const m = cleaned.match(/\{[\s\S]*\}/);
    parsed = m ? JSON.parse(m[0]) : { reply: content };
  }
  const pct = Number(parsed.refund_likelihood_pct);
  return {
    reply: String(parsed.reply || "Sir, let me check your invoice and escalate this charge with my manager.").trim(),
    coach_tip: String(
      parsed.coach_tip ||
        "Politely cite CCPA guidelines (service charges are voluntary) and ask for a written confirmation or supervisor escalation."
    ).trim(),
    refund_likelihood_pct: Number.isFinite(pct) ? Math.max(0, Math.min(100, Math.round(pct))) : 65,
  };
}

// 12. Sarvam 105B Subscription & Recurring Trap Radar Audit
export async function auditSubscriptions105B(subscriptions, prismScores, apiKey) {
  const resp = await fetch(`${SARVAM_BASE}/v2/chat/completions`, {
    method: "POST",
    headers: {
      "api-subscription-key": apiKey,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      model: "sarvam-105b",
      temperature: 0.2,
      reasoning_effort: "low",
      max_tokens: 1400,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: `You are Lekha's Subscription & Recurring Trap Auditor for Indian households.
Analyze the user's recurring subscriptions and return STRICT JSON with exact keys:
{
  "total_monthly_inr": number,
  "total_annual_inr": number,
  "estimated_annual_savings_inr": number,
  "flagged_traps": [
    {
      "id": string,
      "merchant": string,
      "leak_flag": string (short punchy flag like "Unused 28d — pause or downgrade" or "Duplicate delivery fee overlap"),
      "monthly_savings_inr": number,
      "action": string (concrete 1-sentence India-specific cancellation/downgrade/bundle step)
    }
  ],
  "summary_en": string (2 crisp sentences summarizing total recurring burn and top annual savings)
}
Output ONLY valid JSON.`,
        },
        {
          role: "user",
          content: `Prism signals: ${JSON.stringify(prismScores)}\n\nSubscriptions:\n${JSON.stringify(subscriptions)}`,
        },
      ],
    }),
  });
  if (!resp.ok) {
    throw new Error(`Sarvam 105B subscription audit failed (${resp.status}): ${await resp.text()}`);
  }
  const data = await resp.json();
  const content = (data?.choices?.[0]?.message?.content || "{}").trim();
  const cleaned = content.replace(/^```json\s*/i, "").replace(/```$/, "").trim();
  let parsed = {};
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    const m = cleaned.match(/\{[\s\S]*\}/);
    parsed = m ? JSON.parse(m[0]) : {};
  }
  return {
    total_monthly_inr: Number(parsed.total_monthly_inr || 0),
    total_annual_inr: Number(parsed.total_annual_inr || 0),
    estimated_annual_savings_inr: Number(parsed.estimated_annual_savings_inr || 0),
    flagged_traps: Array.isArray(parsed.flagged_traps) ? parsed.flagged_traps : [],
    summary_en: String(parsed.summary_en || "Subscription audit complete. Review the flagged recurring traps.").trim(),
  };
}
