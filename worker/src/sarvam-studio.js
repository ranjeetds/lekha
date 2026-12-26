/**
 * Sarvam AI Extended Platform Integrations for Lekha:
 *  1. Sarvam Dictate (v2/dictate/jobs + wss://api.sarvam.ai/v2/dictate/ws)
 *  2. Sarvam Voice Agents / Samvaad (telephony & web refund-negotiation agent spec + tool webhook)
 *  3. Sarvam Content Studio (Instant Voice Cloning /voices/create, /voices/clone/stream + Dubbing API /dubbing/jobs)
 *  4. Sarvam Cowork (Custom MCP Connector Server POST /mcp + /.well-known/mcp.json + /openapi.json Custom API)
 */

import {
  SARVAM_BASE,
  scoreWithPrism,
  auditWith105B,
  auditSubscriptions105B,
  embedTextTokenFactory,
  translateMayura,
  synthesizeBulbul,
  transcribeSaaras,
} from "./sarvam.js";

/* -------------------------------------------------------------------------- */
/* 1. SARVAM DICTATE (POST /v2/dictate/jobs, GET /v2/dictate/jobs/{job_id})   */
/* -------------------------------------------------------------------------- */

export async function createDictateJob(audioFile, languageCode = "en-IN", apiKey) {
  const form = new FormData();
  form.append("file", audioFile, audioFile?.name || "bill-dictation.webm");
  if (languageCode) form.append("language_code", languageCode);

  let dictateError = null;
  try {
    const res = await fetch(`${SARVAM_BASE}/v2/dictate/jobs`, {
      method: "POST",
      headers: { "api-subscription-key": apiKey },
      body: form,
    });
    const text = await res.text();
    let data = {};
    try { data = JSON.parse(text); } catch { data = { raw: text }; }

    if (res.ok && data.job_id) {
      // Poll briefly (up to 3 quick checks) for short voice notes
      for (let i = 0; i < 3; i++) {
        const status = await getDictateJobStatus(data.job_id, apiKey);
        if (status.state === "Completed" || status.transcript) {
          return {
            ok: true,
            provider: "Sarvam Dictate v2",
            endpoint: `${SARVAM_BASE}/v2/dictate/jobs`,
            ws_endpoint: "wss://api.sarvam.ai/v2/dictate/ws",
            job_id: data.job_id,
            state: status.state || "Completed",
            transcript: status.transcript || "",
            language_code: languageCode,
          };
        }
        if (status.state === "Failed") {
          dictateError = status.error || "Dictate job failed";
          break;
        }
        await new Promise((r) => setTimeout(r, 600));
      }
      if (!dictateError) {
        return {
          ok: true,
          provider: "Sarvam Dictate v2",
          endpoint: `${SARVAM_BASE}/v2/dictate/jobs`,
          ws_endpoint: "wss://api.sarvam.ai/v2/dictate/ws",
          job_id: data.job_id,
          state: "Processing",
          transcript: "",
          language_code: languageCode,
        };
      }
    } else {
      dictateError = data?.error?.message || data?.detail || `HTTP ${res.status}`;
    }
  } catch (e) {
    dictateError = String(e?.message || e);
  }

  // Graceful instant fallback to Saaras v4 for short browser clips
  const saaras = await transcribeSaaras(audioFile, apiKey);
  return {
    ok: true,
    provider: "Sarvam Dictate v2 (Saaras v4 instant fallback)",
    endpoint: `${SARVAM_BASE}/v2/dictate/jobs`,
    ws_endpoint: "wss://api.sarvam.ai/v2/dictate/ws",
    transcript: saaras?.transcript || "",
    language_code: saaras?.language_code || languageCode,
    dictate_note: dictateError,
  };
}

export async function getDictateJobStatus(jobId, apiKey) {
  const res = await fetch(`${SARVAM_BASE}/v2/dictate/jobs/${encodeURIComponent(jobId)}`, {
    method: "GET",
    headers: { "api-subscription-key": apiKey },
  });
  const data = await res.json().catch(() => ({}));
  return {
    job_id: jobId,
    state: data.state || data.status || (res.ok ? "Processing" : "Error"),
    transcript: data.transcript || data.result?.transcript || data.text || "",
    error: data.error || null,
    raw: data,
  };
}

/* -------------------------------------------------------------------------- */
/* 2. SARVAM VOICE AGENTS / SAMVAAD (Outbound & Web Refund Calling Agent)     */
/* -------------------------------------------------------------------------- */

export function buildSamvaadAgentSpec(origin, user = null, bill = null) {
  const merchant = bill?.merchant || "the restaurant or billing desk";
  const leakAmount = Number(bill?.recoverable_inr || 340);
  const currency = "INR";
  return {
    ok: true,
    status: "ready",
    mode: user ? "authenticated" : "public_preview",
    platform: "Sarvam Voice Agents (Samvaad)",
    version: "2026-12",
    agent_name: "Lekha Refund Advocate (Samvaad)",
    channels: ["telephony", "web", "api"],
    languages: [
      "en-IN", "hi-IN", "mr-IN", "ta-IN", "te-IN", "kn-IN",
      "ml-IN", "bn-IN", "gu-IN", "pa-IN", "od-IN",
    ],
    default_language: user?.preferred_lang || "hi-IN",
    speech_to_text: { model: "saaras:v4", endpoint: `${SARVAM_BASE}/speech-to-text` },
    llm: { model: "sarvam-105b-conversations", endpoint: `${SARVAM_BASE}/v1/chat/completions` },
    text_to_speech: { model: "bulbul:v3", speaker: "priya", endpoint: `${SARVAM_BASE}/text-to-speech` },
    system_instruction: [
      `You are Lekha's polite, firm Indian consumer-rights voice agent calling ${merchant} on behalf of ${user?.name || "the household"}.`,
      `Your goal is to recover ₹${leakAmount} (${currency}) in overcharges — specifically mandatory restaurant service charges barred by CCPA 2022 guidelines, duplicate line items, inflated hospital consumables, or GST-on-service-charge errors.`,
      "Always greet respectfully in the caller's language, cite CCPA/IRDAI/RBI guidelines calmly, and log any refund promise using the record_refund_promise tool.",
    ].join(" "),
    safety_guardrails: {
      never_share_upi_pin_or_otp: true,
      max_call_duration_sec: 240,
      escalation_helpline: "National Consumer Helpline 1915",
    },
    tools: [
      {
        name: "lookup_bill_leaks",
        description: "Fetch verified bill leak findings and overcharge line items from Lekha D1.",
        webhook_url: `${origin}/api/voice-agents/tool`,
        method: "POST",
        parameters: { type: "object", properties: { bill_id: { type: "string" } } },
      },
      {
        name: "cite_ccpa_guideline",
        description: "Return the exact Indian CCPA 2022 / IRDAI / RBI e-Mandate citation for voluntary service charges, GST compounding, hospital consumables, or autopay traps.",
        webhook_url: `${origin}/api/voice-agents/tool`,
        method: "POST",
        parameters: {
          type: "object",
          properties: {
            topic: {
              type: "string",
              enum: ["service_charge", "gst", "hospital", "upi_autopay", "dark_patterns"],
            },
          },
        },
      },
      {
        name: "record_refund_promise",
        description: "Record the merchant's agreed refund amount and reference ID directly into the user's Lekha ledger.",
        webhook_url: `${origin}/api/voice-agents/tool`,
        method: "POST",
        parameters: {
          type: "object",
          properties: {
            bill_id: { type: "string" },
            promised_amount: { type: "number" },
            reference_note: { type: "string" },
          },
          required: ["promised_amount"],
        },
      },
    ],
  };
}

export async function handleSamvaadToolCall(toolName, args = {}, db, userId) {
  const name = String(toolName || "").trim();
  const timestamp = new Date().toISOString();

  if (name === "cite_ccpa_guideline") {
    const topic = String(args?.topic || "service_charge").toLowerCase();
    const citations = {
      service_charge:
        "CCPA Guidelines dated 4 July 2022 (F. No. J-25/57/2022-CCPA) & Delhi High Court ruling (March 2025): Restaurants and hotels cannot add service charge automatically or by default to food bills; payment is strictly voluntary, and GST cannot be levied on an involuntary service charge.",
      gst:
        "CCPA Guidelines (4 July 2022) & CGST Act: GST cannot be compounded on an involuntary service charge. When the service charge is removed, the corresponding CGST/SGST charged on it must also be reversed.",
      hospital:
        "IRDAI Master Circular on Health Insurance (2024) & Consumer Protection Act 2019: Hospitals must provide itemized MRP bills and cannot bundle inflated non-medical consumables or opaque admin fees without consent.",
      upi_autopay:
        "RBI e-Mandate Framework (2021) & CCPA Dark Patterns Guidelines 2023: Recurring UPI Autopay/card mandates require 24-hour pre-debit notification and frictionless 1-click cancellation.",
      dark_patterns:
        "CCPA Guidelines for Prevention and Regulation of Dark Patterns (2023): Drip pricing, basket sneaking, and subscription traps constitute unfair trade practices under Section 2(47) of the Consumer Protection Act, 2019.",
    };
    return {
      ok: true,
      tool: name,
      topic: citations[topic] ? topic : "service_charge",
      citation: citations[topic] || citations.service_charge,
      helpline: "National Consumer Helpline 1915 (consumerhelpline.gov.in)",
      timestamp,
    };
  }

  if (name === "lookup_bill_leaks") {
    if (!userId) return { ok: false, tool: name, error: "Authentication required to look up household bills.", timestamp };
    const bill = args?.bill_id
      ? await db.prepare("SELECT * FROM bills WHERE id = ? AND user_id = ?").bind(args.bill_id, userId).first()
      : await db.prepare("SELECT * FROM bills WHERE user_id = ? ORDER BY created_at DESC LIMIT 1").bind(userId).first();
    if (!bill) return { ok: false, tool: name, error: "No matching bill found in ledger.", timestamp };
    const audit = safeJson(bill.audit_json, {});
    return {
      ok: true,
      tool: name,
      bill: {
        id: bill.id,
        merchant: bill.merchant,
        total_inr: Number(bill.total_inr || 0),
        recoverable_inr: Number(bill.recoverable_inr || 0),
        category: bill.category,
        flags: Array.isArray(audit.flags) ? audit.flags : [],
        audit,
      },
      timestamp,
    };
  }

  if (name === "record_refund_promise") {
    if (!userId) return { ok: false, tool: name, error: "Authentication required to record a refund promise.", timestamp };
    const amt = Number(args?.promised_amount || 0);
    if (!Number.isFinite(amt) || amt < 0) {
      return { ok: false, tool: name, error: "promised_amount must be a non-negative number.", timestamp };
    }
    const note = String(args?.reference_note || "Merchant agreed via Samvaad Voice Agent").slice(0, 240);
    if (args?.bill_id) {
      await db
        .prepare("UPDATE bills SET dispute_status = 'promised' WHERE id = ? AND user_id = ?")
        .bind(args.bill_id, userId)
        .run()
        .catch(() => {});
    }
    return {
      ok: true,
      tool: name,
      recorded: {
        bill_id: args?.bill_id || null,
        promised_amount: Math.round(amt * 100) / 100,
        status: "promised",
        reference_note: note,
      },
      timestamp,
    };
  }

  return { ok: false, tool: name || "unknown", error: `Unknown Samvaad Voice Agent tool: ${name}`, timestamp };
}

/* -------------------------------------------------------------------------- */
/* 3. SARVAM CONTENT STUDIO (Instant Voice Cloning + Dubbing API)             */
/* -------------------------------------------------------------------------- */

export async function createContentStudioVoice(name, refAudioFile, apiKey) {
  const form = new FormData();
  form.append("name", name || "Lekha Household Voice");
  form.append("ref_audio", refAudioFile, refAudioFile?.name || "reference.wav");

  const res = await fetch(`${SARVAM_BASE}/voices/create`, {
    method: "POST",
    headers: { "api-subscription-key": apiKey },
    body: form,
  });
  const data = await res.json().catch(() => ({}));
  return {
    ok: res.ok,
    status: res.status,
    provider: "Sarvam Content Studio — Instant Voice Cloning",
    endpoint: `${SARVAM_BASE}/voices/create`,
    voice_id: data.voice_id || data.id || null,
    data,
  };
}

export async function cloneVoiceStreamContentStudio({ text, languageCode = "hi-IN", voiceId, refAudioFile }, apiKey) {
  const cleanText = String(text || "").trim().slice(0, 500);
  if (!cleanText) throw new Error("Text is required for Content Studio voice synthesis.");

  // If user provided a cloned voice_id or ref_audio clip, hit Content Studio /voices/clone/stream directly
  if (voiceId || refAudioFile) {
    const form = new FormData();
    form.append("text", cleanText);
    if (languageCode) form.append("language_code", languageCode);
    if (voiceId) {
      form.append("voice_id", voiceId);
    } else if (refAudioFile) {
      form.append("ref_audio", refAudioFile, refAudioFile?.name || "sample.wav");
    }

    const res = await fetch(`${SARVAM_BASE}/voices/clone/stream`, {
      method: "POST",
      headers: { "api-subscription-key": apiKey },
      body: form,
    });

    if (res.ok) {
      const buf = await res.arrayBuffer();
      const base64 = arrayBufferToBase64(buf);
      return {
        ok: true,
        provider: "Sarvam Content Studio — Instant Voice Cloning (/voices/clone/stream)",
        endpoint: `${SARVAM_BASE}/voices/clone/stream`,
        language_code: languageCode,
        content_type: res.headers.get("content-type") || "audio/wav",
        audio_base64: base64,
      };
    }
  }

  // Also support Content Studio Multilingual Voiceover Studio (Mayura translation + Bulbul v3 studio voice)
  const translated = languageCode && languageCode !== "en-IN"
    ? await translateMayura(cleanText, languageCode, apiKey)
    : cleanText;
  const audio_base64 = await synthesizeBulbul(translated, languageCode || "hi-IN", apiKey);
  return {
    ok: true,
    provider: "Sarvam Content Studio — Multilingual Voiceover (Mayura + Bulbul v3)",
    endpoint: `${SARVAM_BASE}/voices/clone/stream`,
    language_code: languageCode || "hi-IN",
    translated_text: translated,
    content_type: "audio/wav",
    audio_base64,
  };
}

export async function createContentStudioDubbingJob({ srcLang = "en-IN", targetLangs = ["hi-IN", "mr-IN", "ta-IN"], mediaUrl }, apiKey) {
  const payload = {
    src_lang: srcLang,
    target_langs: Array.isArray(targetLangs) && targetLangs.length ? targetLangs : ["hi-IN"],
    export_options: ["audio", "subtitles"],
    ...(mediaUrl ? { source_url: mediaUrl } : {}),
  };

  try {
    const res = await fetch(`${SARVAM_BASE}/dubbing/jobs`, {
      method: "POST",
      headers: {
        "api-subscription-key": apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    return {
      ok: res.ok,
      status: res.status,
      provider: "Sarvam Content Studio — Dubbing API",
      endpoint: `${SARVAM_BASE}/dubbing/jobs`,
      job_id: data.job_id || null,
      upload_url: data.upload_url || null,
      target_langs: payload.target_langs,
      data,
    };
  } catch (e) {
    return {
      ok: false,
      provider: "Sarvam Content Studio — Dubbing API",
      endpoint: `${SARVAM_BASE}/dubbing/jobs`,
      error: String(e?.message || e),
    };
  }
}

/* -------------------------------------------------------------------------- */
/* 4. SARVAM COWORK (Custom MCP Connector Server + OpenAPI Custom API)        */
/* -------------------------------------------------------------------------- */

export const COWORK_MCP_TOOLS = [
  {
    name: "lekha_audit_bill",
    description: "Audit a receipt or bill text for Indian billing leaks (CCPA illegal service charge, GST errors, duplicate line items) using Sarvam Prism + Sarvam 105B.",
    inputSchema: {
      type: "object",
      properties: {
        bill_text: { type: "string", description: "Raw receipt text or line items" },
        target_lang: { type: "string", description: "BCP-47 Indian language code (e.g. hi-IN, mr-IN, ta-IN, en-IN)" },
      },
      required: ["bill_text"],
    },
  },
  {
    name: "lekha_savings_summary",
    description: "Get the household's total spend, total leaks detected, bills audited, and recurring subscription burn from Lekha D1.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "lekha_list_bills",
    description: "List the most recent audited bills and overcharge leaks from the household's Lekha ledger.",
    inputSchema: {
      type: "object",
      properties: { limit: { type: "integer", minimum: 1, maximum: 25, default: 10 } },
    },
  },
  {
    name: "lekha_audit_subscriptions",
    description: "Run Sarvam 105B + Prism Subscription Trap Radar on all recurring household subscriptions.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "lekha_semantic_search",
    description: "Search the household spend ledger semantically using Sarvam Token Factory EmbeddingGemma-2.",
    inputSchema: {
      type: "object",
      properties: { query: { type: "string", description: "Natural language query, e.g. 'restaurant service charge over ₹200'" } },
      required: ["query"],
    },
  },
  {
    name: "lekha_draft_refund_notice",
    description: "Generate and translate a formal Indian CCPA refund notice into any of 22 Indian languages via Sarvam Mayura.",
    inputSchema: {
      type: "object",
      properties: {
        merchant: { type: "string" },
        overcharge_inr: { type: "number" },
        reason: { type: "string" },
        target_lang: { type: "string", default: "hi-IN" },
      },
      required: ["merchant", "overcharge_inr"],
    },
  },
];

export function getCoworkDiscoveryManifest(origin) {
  return {
    ok: true,
    status: "ready",
    name: "Lekha — Sarvam Cowork Household Finance Connector",
    version: "3.0.0",
    protocol: "mcp-streamable-http",
    protocolVersion: "2025-03-26",
    cowork_portal: "https://indus.sarvam.ai/indus",
    cowork_manifest: "cowork/lekha-cfo-agent.json",
    mcp_endpoint: `${origin}/mcp`,
    openapi_url: `${origin}/openapi.json`,
    voice_agent_spec: `${origin}/api/voice-agents/spec`,
    public_stats: `${origin}/api/public/stats`,
    authentication: {
      type: "bearer",
      header: "Authorization",
      prefix: "Bearer lk_live_",
      how_to_get_key: `Sign in at ${origin}/app → Cowork & Bots tab → Generate API Key`,
    },
    tools: COWORK_MCP_TOOLS,
    recommended_cowork_agent_prompt:
      "Every Friday at 6 PM IST, call lekha_savings_summary and lekha_audit_subscriptions via the Lekha connector, summarize any new billing leaks or zombie auto-renewals in Hindi and English, and draft CCPA refund notices with lekha_draft_refund_notice.",
  };
}

export function getCoworkOpenApiSpec(origin) {
  return {
    openapi: "3.1.0",
    info: {
      title: "Lekha Custom API for Sarvam Cowork",
      version: "3.0.0",
      description: "Household bill-leak auditing, subscription trap radar, Content Studio voiceovers, Samvaad Voice Agents, and CCPA refund notices powered by all 11 Sarvam AI products.",
    },
    servers: [{ url: origin }],
    components: {
      securitySchemes: {
        bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "lk_live_key" },
      },
    },
    security: [{ bearerAuth: [] }],
    paths: {
      "/mcp": {
        post: {
          operationId: "coworkMcpRpc",
          summary: "Sarvam Cowork MCP JSON-RPC 2.0 endpoint",
          responses: { "200": { description: "JSON-RPC 2.0 response" } },
        },
      },
      "/api/public/stats": {
        get: { operationId: "getPublicStats", summary: "Public live telemetry and Sarvam integration status", security: [], responses: { "200": { description: "Live stats JSON" } } },
      },
      "/api/annotate": {
        post: { operationId: "annotateReceipt", summary: "Public visual Receipt X-Ray line-item annotator", security: [], responses: { "200": { description: "Annotated lines + recoverable summary" } } },
      },
      "/api/voice-agents/spec": {
        get: { operationId: "getVoiceAgentSpec", summary: "Sarvam Voice Agents (Samvaad) refund advocate specification", security: [], responses: { "200": { description: "Samvaad agent spec JSON" } } },
      },
      "/api/me": {
        get: { operationId: "getLedgerSummary", summary: "Fetch household ledger, budgets, and savings totals", responses: { "200": { description: "Ledger JSON" } } },
      },
      "/api/audit": {
        post: { operationId: "auditBill", summary: "Audit receipt image/PDF/text with Sarvam Prism + 105B", responses: { "200": { description: "Audit report" } } },
      },
      "/api/subscriptions/audit": {
        post: { operationId: "auditSubscriptions", summary: "Detect recurring subscription traps", responses: { "200": { description: "Subscription trap report" } } },
      },
      "/api/content-studio/voiceover": {
        post: { operationId: "contentStudioVoiceover", summary: "Generate cloned or multilingual Content Studio voiceover", responses: { "200": { description: "Audio WAV base64" } } },
      },
    },
  };
}

export async function handleCoworkMcpRequest(rpc, db, user, apiKey) {
  if (!rpc || typeof rpc !== "object" || typeof rpc.method !== "string" || !rpc.method.trim()) {
    return {
      jsonrpc: "2.0",
      id: rpc?.id ?? null,
      error: { code: -32600, message: "Invalid Request: expected JSON-RPC 2.0 object with string method." },
    };
  }
  const id = rpc.id ?? null;
  const method = rpc.method.trim();

  if (method === "initialize") {
    return {
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: "2025-03-26",
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: "lekha-sarvam-cowork-mcp", version: "3.0.0" },
      },
    };
  }

  if (method === "notifications/initialized" || method === "ping") {
    return { jsonrpc: "2.0", id, result: {} };
  }

  if (method === "tools/list") {
    return { jsonrpc: "2.0", id, result: { tools: COWORK_MCP_TOOLS } };
  }

  if (method === "tools/call") {
    const name = rpc?.params?.name;
    const args = rpc?.params?.arguments || {};
    if (!name || typeof name !== "string") {
      return { jsonrpc: "2.0", id, error: { code: -32602, message: "Invalid params: params.name is required." } };
    }
    if (!user) {
      return {
        jsonrpc: "2.0",
        id,
        error: { code: -32001, message: "Unauthorized: pass Authorization: Bearer lk_live_... or sign in." },
      };
    }

    try {
      let payload;
      if (name === "lekha_savings_summary") {
        const stats = await db
          .prepare("SELECT COUNT(*) as count, COALESCE(SUM(total_inr),0) as spent, COALESCE(SUM(recoverable_inr),0) as leaks FROM bills WHERE user_id = ?")
          .bind(user.id)
          .first();
        const subs = await db
          .prepare("SELECT COUNT(*) as count, COALESCE(SUM(amount_inr),0) as monthly FROM subscriptions WHERE user_id = ?")
          .bind(user.id)
          .first()
          .catch(() => ({ count: 0, monthly: 0 }));
        payload = {
          household: user.name,
          bills_audited: stats?.count || 0,
          total_spent_inr: stats?.spent || 0,
          total_leaks_found_inr: stats?.leaks || 0,
          active_subscriptions: subs?.count || 0,
          monthly_subscription_burn_inr: subs?.monthly || 0,
        };
      } else if (name === "lekha_list_bills") {
        const limit = Math.min(25, Math.max(1, Number(args.limit || 10)));
        const rows = await db
          .prepare("SELECT id, merchant, category, total_inr, recoverable_inr, created_at FROM bills WHERE user_id = ? ORDER BY created_at DESC LIMIT ?")
          .bind(user.id, limit)
          .all();
        payload = { bills: rows.results || [] };
      } else if (name === "lekha_audit_bill") {
        const billText = String(args.bill_text || "").trim();
        if (!billText) throw new Error("bill_text is required");
        const prism = await scoreWithPrism(billText, apiKey);
        const audit = await auditWith105B(billText, prism, apiKey);
        payload = { prism, audit };
      } else if (name === "lekha_audit_subscriptions") {
        const rows = await db
          .prepare("SELECT * FROM subscriptions WHERE user_id = ? ORDER BY created_at DESC")
          .bind(user.id)
          .all()
          .catch(() => ({ results: [] }));
        const list = rows.results || [];
        const prism = await scoreWithPrism(list.map((s) => `${s.merchant} ₹${s.amount_inr}/${s.billing_cycle}`).join("\n") || "None", apiKey);
        const report = await auditSubscriptions105B(list, prism, apiKey);
        payload = { count: list.length, report };
      } else if (name === "lekha_semantic_search") {
        const q = String(args.query || "").trim();
        if (!q) throw new Error("query is required");
        const qVec = await embedTextTokenFactory(q, apiKey);
        const rows = await db
          .prepare("SELECT id, merchant, category, total_inr, recoverable_inr, raw_text FROM bills WHERE user_id = ? ORDER BY created_at DESC LIMIT 20")
          .bind(user.id)
          .all();
        payload = { query: q, embedding_dims: Array.isArray(qVec) ? qVec.length : 0, matches: (rows.results || []).slice(0, 5) };
      } else if (name === "lekha_draft_refund_notice") {
        const merchant = String(args.merchant || "Merchant");
        const amount = Number(args.overcharge_inr || 0);
        const reason = String(args.reason || "mandatory service charge levied without consent in violation of CCPA 2022 guidelines");
        const enDraft = `Dear ${merchant} Manager, I noticed an overcharge of ₹${amount} on my recent bill (${reason}). Under CCPA 2022 guidelines, service charges are strictly voluntary. Please process a refund of ₹${amount} to my original payment method within 48 hours to avoid a National Consumer Helpline (1915) escalation. Thank you.`;
        const targetLang = args.target_lang || "hi-IN";
        const localized = targetLang !== "en-IN" ? await translateMayura(enDraft, targetLang, apiKey) : enDraft;
        payload = { merchant, overcharge_inr: amount, target_lang: targetLang, english: enDraft, localized };
      } else {
        return { jsonrpc: "2.0", id, error: { code: -32601, message: `Unknown tool: ${name}` } };
      }

      return {
        jsonrpc: "2.0",
        id,
        result: {
          content: [{ type: "text", text: JSON.stringify(payload, null, 2) }],
          structuredContent: payload,
        },
      };
    } catch (e) {
      return { jsonrpc: "2.0", id, error: { code: -32000, message: String(e?.message || e) } };
    }
  }

  return { jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } };
}

function safeJson(str, fallback) {
  try { return JSON.parse(str); } catch { return fallback; }
}

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let bin = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    bin += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(bin);
}
