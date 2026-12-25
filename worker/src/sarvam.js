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
};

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
    if (["completed", "succeeded", "done", "partially_completed"].includes(state)) break;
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

// 3. Sarvam Prism (4 calibrated probabilistic decisions)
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

// 4. Sarvam 105B (deep structured audit + CCPA consumer-law flags + savings plan)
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

// 5. Sarvam Mayura (modern-colloquial translation across 10 Indian languages)
export async function translateMayura(text, targetLang, apiKey) {
  if (!text || !text.trim() || targetLang === "en-IN") return text;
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
      model: "mayura:v1",
      mode: "modern-colloquial",
    }),
  });
  if (!resp.ok) return text;
  const data = await resp.json();
  return data.translated_text || text;
}

// 6. Sarvam Bulbul v3 (multilingual voice synthesis)
export async function synthesizeBulbul(text, targetLang, apiKey) {
  if (!text || !text.trim()) return null;
  const speaker = LANGUAGES[targetLang]?.speaker || "shubh";
  const resp = await fetch(`${SARVAM_BASE}/text-to-speech`, {
    method: "POST",
    headers: {
      "api-subscription-key": apiKey,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      text: text.slice(0, 500),
      target_language_code: targetLang,
      speaker,
      model: "bulbul:v3",
      output_audio_codec: "wav",
    }),
  });
  if (!resp.ok) return null;
  const data = await resp.json();
  return data?.audios?.[0] || null;
}

// 7. Sarvam Saaras v4 (codemix STT for Voice Coach & Voice Expense Dictation)
export async function transcribeSaaras(audioFile, apiKey) {
  const fd = new FormData();
  fd.append("file", audioFile, audioFile.name || "audio.webm");
  fd.append("model", "saaras:v4");
  fd.append("mode", "codemix");
  fd.append("language_code", "unknown");
  const resp = await fetch(`${SARVAM_BASE}/speech-to-text`, {
    method: "POST",
    headers: { "api-subscription-key": apiKey },
    body: fd,
  });
  if (!resp.ok) throw new Error(`Saaras failed (${resp.status}): ${await resp.text()}`);
  const data = await resp.json();
  return data.transcript || "";
}

// 8. Sarvam 105B Ledger + Budget Coach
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
