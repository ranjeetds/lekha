const SARVAM_BASE = "https://api.sarvam.ai";

const LANGUAGES = {
  "en-IN": { name: "English", speaker: "shubh" },
  "hi-IN": { name: "Hindi (हिन्दी)", speaker: "shubh" },
  "mr-IN": { name: "Marathi (मराठी)", speaker: "shubh" },
  "ta-IN": { name: "Tamil (தமிழ்)", speaker: "priya" },
  "te-IN": { name: "Telugu (తెలుగు)", speaker: "priya" },
  "bn-IN": { name: "Bengali (বাংলা)", speaker: "priya" },
  "gu-IN": { name: "Gujarati (ગુજરાતી)", speaker: "shubh" },
  "kn-IN": { name: "Kannada (ಕನ್ನಡ)", speaker: "priya" },
  "ml-IN": { name: "Malayalam (മലയാളം)", speaker: "priya" },
  "pa-IN": { name: "Punjabi (ਪੰਜਾਬੀ)", speaker: "shubh" },
  "od-IN": { name: "Odia (ଓଡ଼ିଆ)", speaker: "priya" },
};

const SAMPLE_BILL = `SHARMA SUPERMARKET & CAFE, PUNE
Bill No: SSC-9921  Date: 24-12-2026
---------------------------------------
1. Artisanal Cold Brew x 2       540.00
2. Imported Olive Oil 500ml      899.00
3. Organic Chia Seeds 250g       380.00
4. Staff Welfare / Service Chg   182.00  (10% optional)
5. Convenience Packaging Fee      65.00
6. Duplicate: Organic Chia Seeds 380.00
---------------------------------------
Subtotal:                       2446.00
GST 18%:                         440.28
GRAND TOTAL:                    2886.28 INR`;

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "access-control-allow-origin": "*",
    },
  });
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

async function parseBillDocAI(file, langCode, apiKey) {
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

async function scoreWithPrism(billText, apiKey) {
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
      },
    }),
  });
  if (!resp.ok) return { warning: `Prism ${resp.status}: ${await resp.text()}` };
  return resp.json();
}

async function auditWith105B(billText, prismScores, apiKey) {
  const prompt = `You are Lekha, an expert Indian household personal finance & bill auditor.
Analyze the following bill/receipt text and return STRICT JSON with these exact keys:
- "merchant": string
- "total_inr": number (best estimate in INR, 0 if unknown)
- "category": string (one of: Groceries, Dining, Utilities, Telecom, Subscriptions, Medical, Transport, Shopping, Other)
- "line_items": list of {"item": string, "amount_inr": number, "flag": "ok"|"high"|"junk_fee"|"duplicate"}
- "flags": list of short strings describing overcharges, duplicates, optional service charges, or hidden fees
- "savings_actions": list of 3 concrete, India-specific actions to save money on this spend
- "estimated_monthly_savings_inr": number
- "dispute_message": short polite WhatsApp/email message to merchant if any junk fee or duplicate exists, else ""
- "short_spoken_summary_en": 2 crisp sentences summarizing total spend, top leak, and how much can be saved.

Prism pre-audit signals: ${JSON.stringify(prismScores)}

Bill text:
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

async function translateMayura(text, targetLang, apiKey) {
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

async function synthesizeBulbul(text, targetLang, apiKey) {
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
      model: "bulbul:v4-flash",
      output_audio_codec: "wav",
    }),
  });
  if (!resp.ok) return null;
  const data = await resp.json();
  return data?.audios?.[0] || null;
}

async function transcribeSaaras(audioFile, apiKey) {
  const fd = new FormData();
  fd.append("file", audioFile, audioFile.name || "question.webm");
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

async function answerQA105B(question, billText, auditJson, apiKey) {
  const resp = await fetch(`${SARVAM_BASE}/v2/chat/completions`, {
    method: "POST",
    headers: {
      "api-subscription-key": apiKey,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      model: "sarvam-105b",
      messages: [
        { role: "system", content: "You are Lekha, a warm, concise Indian personal finance coach. Answer in 2-3 crisp sentences with exact INR amounts." },
        { role: "user", content: `Bill text:\n${billText.slice(0, 3500)}\n\nAudit:\n${JSON.stringify(auditJson).slice(0, 2500)}\n\nUser question: ${question}` },
      ],
      temperature: 0.2,
      reasoning_effort: "none",
      max_tokens: 400,
    }),
  });
  if (!resp.ok) throw new Error(`Sarvam 105B QA failed (${resp.status}): ${await resp.text()}`);
  const data = await resp.json();
  return (data?.choices?.[0]?.message?.content || "").trim();
}

const HTML_PAGE = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Lekha — Multilingual Bill & Spend Auditor</title>
<script src="https://cdn.tailwindcss.com"></script>
<style>
  body { font-family: ui-sans-serif, system-ui, -apple-system, sans-serif; }
</style>
</head>
<body class="bg-stone-50 text-stone-900 min-h-screen">
  <div class="max-w-5xl mx-auto px-4 py-8">
    <header class="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 pb-6 mb-8">
      <div>
        <div class="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full mb-2">
          Sarvam Year-End Hackathon 2026 · Save More Money
        </div>
        <h1 class="text-3xl md:text-4xl font-bold tracking-tight text-stone-900">Lekha <span class="text-stone-400 font-normal text-2xl">लेखा</span></h1>
        <p class="text-stone-600 mt-1">Multilingual Indian Bill &amp; Spend Auditor — catch junk fees, duplicates, and leaks in 10 Indian languages.</p>
      </div>
      <div class="flex flex-wrap gap-1.5 text-xs">
        <span class="px-2 py-1 rounded bg-white border border-stone-200 font-medium">Document AI</span>
        <span class="px-2 py-1 rounded bg-white border border-stone-200 font-medium">Sarvam Prism</span>
        <span class="px-2 py-1 rounded bg-white border border-stone-200 font-medium">Sarvam 105B</span>
        <span class="px-2 py-1 rounded bg-white border border-stone-200 font-medium">Mayura</span>
        <span class="px-2 py-1 rounded bg-white border border-stone-200 font-medium">Saaras v4</span>
        <span class="px-2 py-1 rounded bg-white border border-stone-200 font-medium">Bulbul v4</span>
      </div>
    </header>

    <div class="grid md:grid-cols-12 gap-6">
      <section class="md:col-span-5 bg-white rounded-2xl border border-stone-200 p-5 shadow-sm space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="font-semibold text-stone-900">1. Upload or Paste Bill</h2>
          <button id="loadSampleBtn" type="button" class="text-xs font-medium text-indigo-700 hover:text-indigo-900 underline">Load sample Indian bill</button>
        </div>

        <div>
          <label class="block text-xs font-medium text-stone-600 mb-1">Receipt Photo or PDF (Document AI)</label>
          <input id="fileInput" type="file" accept="image/*,.pdf" class="block w-full text-sm text-stone-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100" />
        </div>

        <div>
          <label class="block text-xs font-medium text-stone-600 mb-1">Or paste receipt / UPI / statement text</label>
          <textarea id="billText" rows="7" placeholder="Paste any Indian restaurant bill, supermarket receipt, or SMS spend..." class="w-full rounded-xl border border-stone-300 p-3 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500"></textarea>
        </div>

        <div>
          <label class="block text-xs font-medium text-stone-600 mb-1">Output &amp; Voice Language (Mayura + Bulbul)</label>
          <select id="langSelect" class="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
            <option value="hi-IN">Hindi (हिन्दी)</option>
            <option value="mr-IN">Marathi (मराठी)</option>
            <option value="ta-IN">Tamil (தமிழ்)</option>
            <option value="te-IN">Telugu (తెలుగు)</option>
            <option value="bn-IN">Bengali (বাংলা)</option>
            <option value="gu-IN">Gujarati (ગુજરાતી)</option>
            <option value="kn-IN">Kannada (ಕನ್ನಡ)</option>
            <option value="ml-IN">Malayalam (മലയാളം)</option>
            <option value="pa-IN">Punjabi (ਪੰਜਾਬੀ)</option>
            <option value="od-IN">Odia (ଓଡ଼ିଆ)</option>
            <option value="en-IN">English</option>
          </select>
        </div>

        <label class="flex items-center gap-2 text-xs text-stone-700">
          <input id="audioCheck" type="checkbox" checked class="rounded text-indigo-600" />
          Generate spoken savings brief with Bulbul v4 Flash
        </label>

        <button id="auditBtn" type="button" class="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition disabled:opacity-50">
          Audit Bill with Lekha
        </button>
        <p id="statusMsg" class="text-xs text-stone-500 min-h-[1rem]"></p>
      </section>

      <section class="md:col-span-7 space-y-5">
        <div id="emptyState" class="bg-white rounded-2xl border border-dashed border-stone-300 p-10 text-center text-stone-500 text-sm">
          Upload a bill or click <strong>Load sample Indian bill</strong> and run <strong>Audit Bill with Lekha</strong> to see calibrated Prism risk scores, itemized flags, localized advice, and voice playback.
        </div>

        <div id="resultsWrap" class="hidden space-y-5">
          <div class="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm">
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div id="resCategory" class="text-xs font-semibold uppercase tracking-wider text-indigo-600"></div>
                <h2 id="resMerchant" class="text-xl font-bold text-stone-900"></h2>
              </div>
              <div class="text-right">
                <div class="text-xs text-stone-500">Total Bill</div>
                <div id="resTotal" class="text-2xl font-bold text-stone-900"></div>
                <div id="resSavings" class="text-xs font-semibold text-emerald-700"></div>
              </div>
            </div>

            <div id="prismBars" class="grid grid-cols-3 gap-2 mt-4"></div>

            <div class="mt-4 p-4 rounded-xl bg-indigo-50/70 border border-indigo-100">
              <div class="text-xs font-semibold text-indigo-800 mb-1">Localized Summary (Mayura)</div>
              <p id="resSummary" class="text-sm text-stone-800 leading-relaxed"></p>
              <audio id="resAudio" controls class="w-full mt-3 hidden"></audio>
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm space-y-4">
            <div>
              <h3 class="font-semibold text-stone-900 text-sm mb-2">Flags &amp; Leaks Caught</h3>
              <ul id="resFlags" class="space-y-1.5 text-sm text-rose-800"></ul>
            </div>
            <div>
              <h3 class="font-semibold text-stone-900 text-sm mb-2">Line Items</h3>
              <div id="resItems" class="divide-y divide-stone-100 text-xs"></div>
            </div>
            <div>
              <h3 class="font-semibold text-stone-900 text-sm mb-2">Actionable Savings Plan</h3>
              <ul id="resActions" class="list-disc pl-5 space-y-1 text-sm text-stone-700"></ul>
            </div>
            <div id="disputeWrap" class="hidden">
              <div class="flex items-center justify-between mb-1">
                <h3 class="font-semibold text-stone-900 text-sm">Ready-to-Send Merchant Dispute</h3>
                <button id="copyDisputeBtn" type="button" class="text-xs text-indigo-700 hover:underline">Copy</button>
              </div>
              <p id="resDispute" class="p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-700 whitespace-pre-wrap"></p>
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm space-y-3">
            <h3 class="font-semibold text-stone-900 text-sm">2. Ask a Follow-up Question (Saaras v4 + Sarvam 105B)</h3>
            <div class="flex flex-col sm:flex-row gap-2">
              <input id="qaInput" type="text" placeholder="Ask in English, Hinglish, Marathi, Hindi... e.g. Which charge is illegal?" class="flex-1 rounded-xl border border-stone-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              <button id="recordBtn" type="button" class="px-3 py-2 rounded-xl border border-stone-300 text-xs font-semibold hover:bg-stone-100">Mic</button>
              <button id="qaBtn" type="button" class="px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold">Ask</button>
            </div>
            <p id="qaTranscript" class="text-xs text-stone-500 hidden"></p>
            <div id="qaAnswerWrap" class="hidden p-3 rounded-xl bg-emerald-50 border border-emerald-100">
              <p id="qaAnswer" class="text-sm text-stone-800"></p>
              <audio id="qaAudio" controls class="w-full mt-2 hidden"></audio>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>

<script>
const SAMPLE_BILL = ${JSON.stringify(SAMPLE_BILL)};
let lastAudit = null;
let lastBillText = "";
let mediaRecorder = null;
let recordedChunks = [];

document.getElementById("loadSampleBtn").onclick = () => {
  document.getElementById("billText").value = SAMPLE_BILL;
};

document.getElementById("auditBtn").onclick = async () => {
  const btn = document.getElementById("auditBtn");
  const status = document.getElementById("statusMsg");
  const file = document.getElementById("fileInput").files[0];
  const text = document.getElementById("billText").value.trim();
  const lang = document.getElementById("langSelect").value;
  const audio = document.getElementById("audioCheck").checked;

  if (!file && !text) {
    status.textContent = "Please upload a bill or load/paste receipt text first.";
    return;
  }

  btn.disabled = true;
  status.textContent = file ? "Parsing bill with Document AI & auditing with Prism + Sarvam 105B..." : "Auditing with Sarvam Prism, Sarvam 105B, Mayura & Bulbul...";

  try {
    const fd = new FormData();
    if (file) fd.append("file", file);
    fd.append("bill_text", text);
    fd.append("language", lang);
    fd.append("generate_audio", audio ? "1" : "0");

    const resp = await fetch("/api/audit", { method: "POST", body: fd });
    const data = await resp.json();
    if (!resp.ok) throw new Error(data.error || "Audit failed");

    lastAudit = data.audit;
    lastBillText = data.bill_text;
    renderResults(data);
    status.textContent = "Audit complete.";
  } catch (err) {
    status.textContent = "Error: " + err.message;
  } finally {
    btn.disabled = false;
  }
};

function renderResults(data) {
  document.getElementById("emptyState").classList.add("hidden");
  document.getElementById("resultsWrap").classList.remove("hidden");

  const a = data.audit || {};
  document.getElementById("resCategory").textContent = a.category || "Spend Audit";
  document.getElementById("resMerchant").textContent = a.merchant || "Bill Audit";
  document.getElementById("resTotal").textContent = "₹" + Number(a.total_inr || 0).toLocaleString("en-IN");
  document.getElementById("resSavings").textContent = a.estimated_monthly_savings_inr
    ? "Est. monthly savings: ₹" + Number(a.estimated_monthly_savings_inr).toLocaleString("en-IN")
    : "";

  const prismEl = document.getElementById("prismBars");
  prismEl.innerHTML = "";
  const answers = data.prism_scores?.answers || {};
  const labels = {
    possible_overcharge_or_junk_fee: "Overcharge / Junk Fee",
    recurring_subscription_leak: "Subscription Leak",
    discretionary_spend: "Discretionary Spend",
  };
  for (const [key, label] of Object.entries(labels)) {
    const ans = answers[key];
    const yesProb = ans?.probabilities?.yes != null ? Math.round(ans.probabilities.yes * 100) : null;
    const isYes = ans?.choice === "yes";
    prismEl.innerHTML += \`
      <div class="p-2.5 rounded-xl border \${isYes ? "bg-amber-50 border-amber-200" : "bg-stone-50 border-stone-200"}">
        <div class="text-[11px] text-stone-600">\${label}</div>
        <div class="text-sm font-bold \${isYes ? "text-amber-900" : "text-stone-800"}">\${ans?.choice ? ans.choice.toUpperCase() : "—"} \${yesProb != null ? "(" + yesProb + "%)" : ""}</div>
      </div>\`;
  }

  document.getElementById("resSummary").textContent = data.localized_summary || a.short_spoken_summary_en || "";
  const audioEl = document.getElementById("resAudio");
  if (data.audio_b64) {
    audioEl.src = "data:audio/wav;base64," + data.audio_b64;
    audioEl.classList.remove("hidden");
  } else {
    audioEl.classList.add("hidden");
  }

  const flagsEl = document.getElementById("resFlags");
  flagsEl.innerHTML = (a.flags && a.flags.length)
    ? a.flags.map((f) => \`<li class="p-2 rounded-lg bg-rose-50 border border-rose-100">• \${f}</li>\`).join("")
    : '<li class="text-stone-500">No suspicious charges detected.</li>';

  const itemsEl = document.getElementById("resItems");
  itemsEl.innerHTML = (a.line_items || []).map((it) => {
    const badge = it.flag && it.flag !== "ok"
      ? \`<span class="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-rose-100 text-rose-800">\${it.flag}</span>\`
      : \`<span class="px-1.5 py-0.5 rounded text-[10px] bg-stone-100 text-stone-600">ok</span>\`;
    return \`<div class="py-2 flex items-center justify-between gap-2"><span>\${it.item}</span><div class="flex items-center gap-2">\${badge}<span class="font-mono font-semibold">₹\${it.amount_inr}</span></div></div>\`;
  }).join("");

  document.getElementById("resActions").innerHTML = (a.savings_actions || []).map((s) => \`<li>\${s}</li>\`).join("");

  if (a.dispute_message) {
    document.getElementById("disputeWrap").classList.remove("hidden");
    document.getElementById("resDispute").textContent = a.dispute_message;
    document.getElementById("copyDisputeBtn").onclick = () => navigator.clipboard.writeText(a.dispute_message);
  } else {
    document.getElementById("disputeWrap").classList.add("hidden");
  }
}

async function submitQA(audioBlob = null) {
  const qText = document.getElementById("qaInput").value.trim();
  if (!audioBlob && !qText) return;
  const lang = document.getElementById("langSelect").value;
  const fd = new FormData();
  if (audioBlob) fd.append("audio", audioBlob, "question.webm");
  fd.append("question", qText);
  fd.append("bill_text", lastBillText);
  fd.append("audit_json", JSON.stringify(lastAudit || {}));
  fd.append("language", lang);

  const btn = document.getElementById("qaBtn");
  btn.disabled = true;
  try {
    const resp = await fetch("/api/qa", { method: "POST", body: fd });
    const data = await resp.json();
    if (!resp.ok) throw new Error(data.error || "QA failed");
    if (data.transcript) {
      const t = document.getElementById("qaTranscript");
      t.textContent = "Heard (Saaras v4): " + data.transcript;
      t.classList.remove("hidden");
    }
    document.getElementById("qaAnswerWrap").classList.remove("hidden");
    document.getElementById("qaAnswer").textContent = data.answer || "";
    const qaAudio = document.getElementById("qaAudio");
    if (data.audio_b64) {
      qaAudio.src = "data:audio/wav;base64," + data.audio_b64;
      qaAudio.classList.remove("hidden");
    } else {
      qaAudio.classList.add("hidden");
    }
  } catch (err) {
    alert("Q&A error: " + err.message);
  } finally {
    btn.disabled = false;
  }
}

document.getElementById("qaBtn").onclick = () => submitQA(null);

document.getElementById("recordBtn").onclick = async () => {
  const btn = document.getElementById("recordBtn");
  if (mediaRecorder && mediaRecorder.state === "recording") {
    mediaRecorder.stop();
    btn.textContent = "Mic";
    return;
  }
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  recordedChunks = [];
  mediaRecorder = new MediaRecorder(stream);
  mediaRecorder.ondataavailable = (e) => { if (e.data.size > 0) recordedChunks.push(e.data); };
  mediaRecorder.onstop = () => {
    stream.getTracks().forEach((t) => t.stop());
    const blob = new Blob(recordedChunks, { type: "audio/webm" });
    submitQA(blob);
  };
  mediaRecorder.start();
  btn.textContent = "Stop";
};
</script>
</body>
</html>`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "access-control-allow-origin": "*",
          "access-control-allow-methods": "GET, POST, OPTIONS",
          "access-control-allow-headers": "content-type",
        },
      });
    }

    if (request.method === "GET" && url.pathname === "/") {
      return new Response(HTML_PAGE, {
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }

    const apiKey = env.SARVAM_API_KEY;
    if (!apiKey) {
      return jsonResponse({ error: "SARVAM_API_KEY secret is not configured on Worker" }, 500);
    }

    try {
      if (request.method === "POST" && url.pathname === "/api/audit") {
        const fd = await request.formData();
        const file = fd.get("file");
        let billText = String(fd.get("bill_text") || "").trim();
        const lang = String(fd.get("language") || "hi-IN");
        const genAudio = String(fd.get("generate_audio") || "1") === "1";

        if (file && typeof file === "object" && file.size > 0) {
          billText = await parseBillDocAI(file, lang, apiKey);
        }
        if (!billText) return jsonResponse({ error: "No bill file or text provided" }, 400);

        const prismScores = await scoreWithPrism(billText, apiKey);
        const audit = await auditWith105B(billText, prismScores, apiKey);
        const summaryEn = audit.short_spoken_summary_en || "Audit complete. Check the flagged savings actions.";
        const localizedSummary = await translateMayura(summaryEn, lang, apiKey);
        const audioB64 = genAudio ? await synthesizeBulbul(localizedSummary, lang, apiKey) : null;

        return jsonResponse({
          bill_text: billText,
          prism_scores: prismScores,
          audit,
          localized_summary: localizedSummary,
          audio_b64: audioB64,
        });
      }

      if (request.method === "POST" && url.pathname === "/api/qa") {
        const fd = await request.formData();
        const audioFile = fd.get("audio");
        let question = String(fd.get("question") || "").trim();
        const billText = String(fd.get("bill_text") || "");
        const auditJson = JSON.parse(String(fd.get("audit_json") || "{}"));
        const lang = String(fd.get("language") || "hi-IN");

        let transcript = "";
        if (audioFile && typeof audioFile === "object" && audioFile.size > 0) {
          transcript = await transcribeSaaras(audioFile, apiKey);
          question = transcript || question;
        }
        if (!question) return jsonResponse({ error: "Please ask a question by voice or text" }, 400);

        const ansEn = await answerQA105B(question, billText, auditJson, apiKey);
        const ansLocal = await translateMayura(ansEn, lang, apiKey);
        const audioB64 = await synthesizeBulbul(ansLocal, lang, apiKey);

        return jsonResponse({
          transcript,
          answer: ansLocal,
          audio_b64: audioB64,
        });
      }

      return jsonResponse({ error: "Not found" }, 404);
    } catch (err) {
      return jsonResponse({ error: err?.message || String(err) }, 500);
    }
  },
};
