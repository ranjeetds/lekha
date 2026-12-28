import {voiceSample} from "./voiceSample.js";
import {storyVoice,practiceVoice} from "./story.js";
import {
  identifyLanguage,
  parseBillDocAI,
  scanBillVisionGemma4,
  embedTextTokenFactory,
  scoreWithPrism,
  auditWith105B,
  translateMayura,
  synthesizeBulbul,
  transcribeSaaras,
  answerCoach105B,
  negotiateMerchant105B,
  auditSubscriptions105B,
} from "./sarvam.js";
import {
  randomId,
  hashPassword,
  verifyPassword,
  createSession,
  getSessionUser,
  parseCookie,
  sessionCookieHeader,
  clearSessionCookieHeader,

} from "./auth.js";
import {
  createDictateJob,
  getDictateJobStatus,
  buildSamvaadAgentSpec,
  handleSamvaadToolCall,
  createContentStudioVoice,
  cloneVoiceStreamContentStudio,
  createContentStudioDubbingJob,
  getCoworkDiscoveryManifest,
  getCoworkOpenApiSpec,
  handleCoworkMcpRequest,
} from "./sarvam-studio.js";
import {
  ensureV3Tables,
  seedV3StarterData,
  annotateReceiptLines,
  buildNchComplaintPacket,
  generateFamilyGuardAlert,
  generateWeeklyCfoBrief,
  runSmsBillXray,
  runVoiceNegotiator,
  runElderScamShield,
  ensureVaultAndRunwayTables,
  seedVaultAndRunwayData,
  computeVaultSummary,
  runImpulseInterceptor,
  computeRunwayStats,
  runVoiceLog,
} from "./v3-recovery.js";
import {accountPage,companionIdentity,limitAccountAttempts,writeFromOtherSite} from "./access.js";
import { LANDING_HTML } from "./landing.js";
import { SAAS_HTML } from "./ui.js";
import {
  ensureBuddyTables,

  getBuddyStatePayload,
  updateBuddyGoal,
  createPendingCommitment,
  recordBuddySave,
  updateBuddySaveHistory,
  undoBuddySaveHistory,
  recordWaitlistSignup,
  rerollBuddyMission,
  runAskBuddy,
  generateStatementMissions,
  MONEY_IQ_QUESTIONS,
  STAMP_CATALOG,
  claimWeeklyStoryReview,
} from "./buddy.js";
import {
  isSetAsideV2Enabled,
  createSetAsideIntent,
  updateSetAsideIntent,
  recordSetAsideContribution,
  linkExistingContributionToDecisions,
  recordSetAsideWithdrawal,
  recordSetAsideCorrection,
  recordRetentionCheckin,
  updatePilotCohort,
  computePilotOutcomeMetrics,
} from "./setAside.js";
import {
  isVoiceEntriesEnabled,
  parseVoiceDraft,
  commitVoiceDraftBatch,
  correctVoiceEntry,
  listVoiceEntries,
  MAX_VOICE_AUDIO_BYTES,
} from "./voiceParser.js";
import {
  isLoanPreviewEnabled,
  buildLoanPayoffPreview,
  comparePrepayVsSavings,
  listUserLoans,
  saveUserLoan,
} from "./loanEngine.js";

const WEBHOOK_ORIGIN = "https://lekha.ranjeetrdhumal.workers.dev";
let extraTablesReady = false;

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control":"no-store", ...extraHeaders },
  });
}

function safeJsonParse(raw, fallback) {
  if (!raw || typeof raw !== "string") return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function isFileLike(v) {
  return Boolean(v && typeof v === "object" && typeof v.arrayBuffer === "function" && v.size > 0);
}

function isImageFile(file) {
  if (!isFileLike(file)) return false;
  const mime = String(file.type || "").toLowerCase();
  if (mime.startsWith("image/")) return true;
  const name = String(file.name || "").toLowerCase();
  return /\.(png|jpe?g|webp|gif|bmp|heic|heif)$/.test(name);
}

function toHex(buf) {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function sha256Hex(str) {
  const bytes = new TextEncoder().encode(String(str));
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return toHex(digest);
}

function generateApiKey() {
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);
  return `lk_live_${toHex(bytes)}`;
}

function csvCell(val) {
  const s = String(val ?? "");
  if (/[",\r\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

function cosineSimilarity(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length === 0 || a.length !== b.length) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    const x = Number(a[i]) || 0;
    const y = Number(b[i]) || 0;
    dot += x * y;
    normA += x * x;
    normB += y * y;
  }
  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

function keywordScore(query, haystack) {
  const q = String(query || "").toLowerCase().trim();
  const h = String(haystack || "").toLowerCase();
  if (!q || !h) return 0;
  if (h.includes(q)) return 0.95;
  const tokens = q.split(/[\s,.;:!?/+-]+/).filter((t) => t.length >= 2);
  if (tokens.length === 0) return 0;
  let matched = 0;
  for (const tok of tokens) {
    if (h.includes(tok)) matched++;
  }
  return matched > 0 ? Number((0.25 + 0.65 * (matched / tokens.length)).toFixed(4)) : 0;
}

async function readFormOrJson(request) {
  const ct = (request.headers.get("content-type") || "").toLowerCase();
  if (ct.includes("application/json")) {
    const obj = await request.json();
    return {
      get(key) {
        return obj && Object.prototype.hasOwnProperty.call(obj, key) ? obj[key] : null;
      },
    };
  }
  return await request.formData();
}

function hydrateBillRow(r) {
  const audit = safeJsonParse(r.audit_json, {});
  const prism = safeJsonParse(r.prism_json, {});
  return {
    id: r.id,
    date: r.date,
    merchant: r.merchant,
    category: r.category,
    total_inr: r.total_inr,
    recoverable_inr: r.recoverable_inr,
    estimated_monthly_savings_inr: r.estimated_monthly_savings_inr,
    dispute_status: r.dispute_status,
    dispute_message: r.dispute_message,
    localized_summary: r.localized_summary,
    detected_lang: r.detected_lang,
    prism_scores: prism,
    flags: audit.flags || [],
    line_items: audit.line_items || [],
    savings_actions: audit.savings_actions || [],
  };
}

function formatBotRow(r) {
  const platform = String(r.platform || "telegram").toLowerCase();
  return {
    id: r.id,
    platform,
    webhook_secret: r.webhook_secret,
    webhook_url: `${WEBHOOK_ORIGIN}/api/webhook/${platform}/${r.webhook_secret}`,
    bot_token: r.bot_token ? `••••${String(r.bot_token).slice(-4)}` : "",
    has_bot_token: Boolean(r.bot_token),
    chat_id: r.chat_id || "",
    enabled: Boolean(r.enabled),
    events_count: Number(r.events_count || 0),
    last_event_at: r.last_event_at || "",
    created_at: r.created_at,
  };
}

async function ensureExtraTables(db) {
  if (extraTablesReady) return;
  try {
    await db
      .prepare(
        `CREATE TABLE IF NOT EXISTS bot_integrations (
           id TEXT PRIMARY KEY,
           user_id TEXT,
           platform TEXT,
           webhook_secret TEXT,
           bot_token TEXT DEFAULT '',
           chat_id TEXT DEFAULT '',
           enabled INTEGER DEFAULT 1,
           events_count INTEGER DEFAULT 0,
           last_event_at TEXT DEFAULT '',
           created_at TEXT DEFAULT CURRENT_TIMESTAMP
         )`
      )
      .run();
    await db
      .prepare(
        `CREATE TABLE IF NOT EXISTS subscriptions (
           id TEXT PRIMARY KEY,
           user_id TEXT,
           merchant TEXT,
           category TEXT DEFAULT 'Subscriptions',
           amount_inr REAL,
           billing_cycle TEXT DEFAULT 'monthly',
           next_renewal TEXT DEFAULT '',
           status TEXT DEFAULT 'active',
           leak_flag TEXT DEFAULT '',
           created_at TEXT DEFAULT CURRENT_TIMESTAMP
         )`
      )
      .run();
    await db
      .prepare(
        `CREATE TABLE IF NOT EXISTS api_keys (
           id TEXT PRIMARY KEY,
           user_id TEXT,
           name TEXT,
           key_prefix TEXT,
           key_hash TEXT,
           created_at TEXT DEFAULT CURRENT_TIMESTAMP
         )`
      )
      .run();
    extraTablesReady = true;
  } catch (err) {
    extraTablesReady = false;
    throw err;
  }
}

async function ensureUserDefaults(db, user) {
  await ensureExtraTables(db);

  // Ensure every user has at least 1 default Telegram Bot integration
  const botCountRow = await db
    .prepare("SELECT COUNT(*) AS cnt FROM bot_integrations WHERE user_id = ?")
    .bind(user.id)
    .first();
  if (!botCountRow || Number(botCountRow.cnt) === 0) {
    await db
      .prepare(
        `INSERT INTO bot_integrations (id, user_id, platform, webhook_secret, bot_token, chat_id, enabled, events_count, last_event_at)
         VALUES (?, ?, 'telegram', ?, '', '', 1, 0, '')`
      )
      .bind(randomId("bot"), user.id, randomId("whsec"))
      .run();
  }

  // Auto-seed 4 realistic Indian household subscriptions for the Demo Household if empty
  if (user.email === "demo@lekha.app") {
    const subCountRow = await db
      .prepare("SELECT COUNT(*) AS cnt FROM subscriptions WHERE user_id = ?")
      .bind(user.id)
      .first();
    if (!subCountRow || Number(subCountRow.cnt) === 0) {
      const demoSubs = [
        {
          merchant: "JioFiber Broadband",
          category: "Telecom",
          amount_inr: 1178,
          billing_cycle: "monthly",
          next_renewal: "2027-01-05",
          status: "active",
          leak_flag: "",
        },
        {
          merchant: "Hotstar + Prime Bundle",
          category: "Subscriptions",
          amount_inr: 299,
          billing_cycle: "monthly",
          next_renewal: "2027-01-12",
          status: "active",
          leak_flag: "",
        },
        {
          merchant: "Cult.fit Elite",
          category: "Subscriptions",
          amount_inr: 1499,
          billing_cycle: "monthly",
          next_renewal: "2027-01-02",
          status: "active",
          leak_flag: "Unused 28d — pause or cancel before auto-debit",
        },
        {
          merchant: "Swiggy One Auto-Renew",
          category: "Subscriptions",
          amount_inr: 149,
          billing_cycle: "monthly",
          next_renewal: "2027-01-08",
          status: "active",
          leak_flag: "Duplicate fee — overlapping Zomato Gold / platform fees",
        },
      ];
      for (const s of demoSubs) {
        await db
          .prepare(
            `INSERT INTO subscriptions (id, user_id, merchant, category, amount_inr, billing_cycle, next_renewal, status, leak_flag)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
          )
          .bind(
            randomId("sub"),
            user.id,
            s.merchant,
            s.category,
            s.amount_inr,
            s.billing_cycle,
            s.next_renewal,
            s.status,
            s.leak_flag
          )
          .run();
      }
    }
  }
}

async function getApiKeyUser(request, db) {
  const auth = request.headers.get("authorization") || "";
  if (!auth.startsWith("Bearer ")) return null;
  const rawKey = auth.slice("Bearer ".length).trim();
  if (!rawKey.startsWith("lk_live_")) return null;
  await ensureExtraTables(db);
  const keyHash = await sha256Hex(rawKey);
  return await db
    .prepare(
      `SELECT u.id, u.name, u.email, u.preferred_lang, u.monthly_savings_goal, u.plan
       FROM api_keys k JOIN users u ON u.id = k.user_id
       WHERE k.key_hash = ?`
    )
    .bind(keyHash)
    .first();
}

async function getAuthenticatedUser(request, db) {
  const sessionUser = await getSessionUser(request, db);
  if (sessionUser) return sessionUser;
  return await getApiKeyUser(request, db);
}

async function runAuditAndSave(db, user, billText, targetLang, genAudio, apiKey) {
  const detectedLang = await identifyLanguage(billText, apiKey);
  const prismScores = await scoreWithPrism(billText, apiKey);
  const audit = await auditWith105B(billText, prismScores, apiKey);
  const summaryEn = audit.short_spoken_summary_en || "Audit complete. Check the flagged savings actions.";
  const localizedSummary = await translateMayura(summaryEn, targetLang, apiKey);
  const audioB64 = genAudio ? await synthesizeBulbul(localizedSummary, targetLang, apiKey) : null;

  const id = randomId("bill");
  const date = audit.date || new Date().toISOString().slice(0, 10);
  const merchant = audit.merchant || "Audited Merchant";
  const category = audit.category || "Other";
  const totalInr = Number(audit.total_inr || 0);
  const recInr = Number(audit.recoverable_inr || 0);
  const monthlySave = Number(audit.estimated_monthly_savings_inr || 0);
  const disputeMsg = audit.dispute_message || "";

  await db
    .prepare(
      `INSERT INTO bills (
        id, user_id, date, merchant, category, total_inr, recoverable_inr,
        estimated_monthly_savings_inr, dispute_status, dispute_message,
        localized_summary, detected_lang, prism_json, audit_json, raw_text
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'Draft', ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      id,
      user.id,
      date,
      merchant,
      category,
      totalInr,
      recInr,
      monthlySave,
      disputeMsg,
      localizedSummary,
      detectedLang,
      JSON.stringify(prismScores),
      JSON.stringify({
        flags: audit.flags || [],
        line_items: audit.line_items || [],
        savings_actions: audit.savings_actions || [],
      }),
      billText.slice(0, 8000)
    )
    .run();

  const savedBill = {
    id,
    date,
    merchant,
    category,
    total_inr: totalInr,
    recoverable_inr: recInr,
    estimated_monthly_savings_inr: monthlySave,
    dispute_status: "Draft",
    dispute_message: disputeMsg,
    localized_summary: localizedSummary,
    detected_lang: detectedLang,
    prism_scores: prismScores,
    flags: audit.flags || [],
    line_items: audit.line_items || [],
    savings_actions: audit.savings_actions || [],
  };

  return {
    saved_bill: savedBill,
    audit: savedBill,
    prism_scores: prismScores,
    localized_summary: localizedSummary,
    detected_lang: detectedLang,
    audio_b64: audioB64,
  };
}

function isExpenseMessage(text) {
  const s = String(text || "").trim();
  if (!s) return false;
  const looksLikeQuestion =
    s.endsWith("?") ||
    /\b(how much|kitna|kitne|total spend|summary|budget|can i save|what did i|which bill|show my)\b/i.test(s);
  const hasMoneyOrBill =
    /(?:₹|\brs\.?|\binr\b|\bpaid\b|\bspent\b|\bbill\b|\bcharge|\bfee\b|\bgst\b|\breceipt\b|\binvoice\b|\border\b)/i.test(
      s
    ) && /\d/.test(s);
  if (hasMoneyOrBill && !looksLikeQuestion) return true;
  if (!looksLikeQuestion && /\b\d{2,6}\b/.test(s)) return true;
  return false;
}

async function handleBotMessage(db, user, bot, messageText, targetLang, genAudio, apiKey, incomingChatId = "") {
  const nowIso = new Date().toISOString();
  let reply = "";
  let parsedBill = null;
  let audioB64 = null;

  if (isExpenseMessage(messageText)) {
    const auditRes = await runAuditAndSave(
      db,
      user,
      `${bot.platform} bot expense message: ${messageText}`,
      targetLang,
      genAudio,
      apiKey
    );
    parsedBill = auditRes.saved_bill;
    reply = auditRes.localized_summary;
    audioB64 = auditRes.audio_b64;
  } else {
    const detectedLang = await identifyLanguage(messageText, apiKey);
    const [billsRes, budgetsRes] = await Promise.all([
      db
        .prepare(
          "SELECT date, merchant, category, total_inr, recoverable_inr, audit_json FROM bills WHERE user_id = ? ORDER BY created_at DESC LIMIT 30"
        )
        .bind(user.id)
        .all(),
      db.prepare("SELECT category, monthly_limit_inr FROM budgets WHERE user_id = ?").bind(user.id).all(),
    ]);
    const ledgerSummary = (billsRes.results || []).map((b) => ({
      date: b.date,
      merchant: b.merchant,
      category: b.category,
      total_inr: b.total_inr,
      recoverable_inr: b.recoverable_inr,
      flags: safeJsonParse(b.audit_json, {}).flags || [],
    }));
    const ansEn = await answerCoach105B(messageText, ledgerSummary, budgetsRes.results || [], apiKey);
    reply = await translateMayura(ansEn, targetLang, apiKey);
    audioB64 = genAudio ? await synthesizeBulbul(reply, targetLang, apiKey) : null;

    await db
      .prepare("INSERT INTO coach_messages (id, user_id, role, content, detected_lang) VALUES (?, ?, 'user', ?, ?)")
      .bind(randomId("msg"), user.id, messageText, detectedLang)
      .run();
    await db
      .prepare("INSERT INTO coach_messages (id, user_id, role, content, detected_lang) VALUES (?, ?, 'assistant', ?, ?)")
      .bind(randomId("msg"), user.id, reply, targetLang)
      .run();
  }

  const nextCount = Number(bot.events_count || 0) + 1;
  const chatIdToSave = bot.chat_id || String(incomingChatId || "");
  await db
    .prepare("UPDATE bot_integrations SET events_count = ?, last_event_at = ?, chat_id = ? WHERE id = ?")
    .bind(nextCount, nowIso, chatIdToSave, bot.id)
    .run();

  return {
    reply,
    parsed_bill: parsedBill,
    audio_b64: audioB64,
    events_count: nextCount,
  };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    if(path==="/listen"||path==="/sample-studio")return voiceSample(request,env);
    const db = env.DB;
    if ((path.startsWith("/api/")||path==="/mcp") && writeFromOtherSite(request,url))
      return json({error:"Use Lekha on the same site."},403);
    let identity;
    if(request.method!=="OPTIONS" && /^\/api\/(?:voice|loans|buddy|set-aside)(?:\/|$)/.test(path)){
      identity=await companionIdentity(request,db).catch(()=>null);
      if(!identity)return json({ok:false,error:"Sign in to access your personal goal."},401,{"cache-control":"no-store"});
    }
    if(path==="/api/auth/status"){
      const u=await getSessionUser(request,db).catch(()=>null);
      return json({signedIn:Boolean(u?.id&&u.email!=="demo@lekha.app")},200,{"cache-control":"no-store"});
    }
    if(path==="/api/auth/demo")return json({error:"Use the isolated sample at /demo."},410);

    // Sarvam Cowork MCP Discovery & OpenAPI 3.1 Custom API Spec
    if (request.method === "GET" && path === "/.well-known/mcp.json") {
      return json(getCoworkDiscoveryManifest(url.origin), 200, { "access-control-allow-origin": "*" });
    }
    if (request.method === "GET" && path === "/openapi.json") {
      return json(getCoworkOpenApiSpec(url.origin), 200, { "access-control-allow-origin": "*" });
    }
    if (request.method === "OPTIONS" && path === "/mcp") {
      return new Response(null, {
        status: 204,
        headers: {
          "access-control-allow-origin": "*",
          "access-control-allow-methods": "POST, OPTIONS",
          "access-control-allow-headers": "Content-Type, Authorization",
        },
      });
    }
    if (request.method === "POST" && path === "/mcp") {
      try {
        await ensureExtraTables(db);
        const rpc = await request.json().catch(() => ({}));
        const mcpUser = (await getSessionUser(request, db)) || (await getAuthenticatedUser(request, db).catch(() => null));
        const resBody = await handleCoworkMcpRequest(rpc, db, mcpUser, env.SARVAM_API_KEY);
        return json(resBody, 200, { "access-control-allow-origin": "*" });
      } catch (e) {
        return json({ jsonrpc: "2.0", id: null, error: { code: -32603, message: String(e?.message || e) } }, 200, { "access-control-allow-origin": "*" });
      }
    }
    if (request.method === "GET" && path === "/mcp") {
      return json(getCoworkDiscoveryManifest(url.origin), 200, { "access-control-allow-origin": "*" });
    }

    // Public live telemetry & health endpoint (no auth required)
    if (request.method === "GET" && path === "/api/public/stats") {
      const [billAgg, dispAgg] = await Promise.all([
        db
          .prepare("SELECT COUNT(*) as bills_count, COALESCE(SUM(recoverable_inr),0) as leaks_inr FROM bills")
          .first()
          .catch(() => null),
        db
          .prepare("SELECT COUNT(*) as disputes_count, COALESCE(SUM(recovered_inr),0) as recovered_inr FROM disputes")
          .first()
          .catch(() => null),
      ]);
      return json(
        {
          ok: true,
          service: "lekha-v3",
          status: "operational",
          products_integrated: 11,
          languages_supported: 11,
          mcp_endpoint: "/mcp",
          mcp_discovery: "/.well-known/mcp.json",
          openapi_url: "/openapi.json",
          voice_agent_spec: "/api/voice-agents/spec",
          cowork_manifest: "cowork/lekha-cfo-agent.json",
          live_telemetry: {
            total_bills_audited: Number(billAgg?.bills_count || 0),
            total_leaks_detected_inr: Math.round(Number(billAgg?.leaks_inr || 0)),
            total_disputes_tracked: Number(dispAgg?.disputes_count || 0),
            total_recovered_inr: Math.round(Number(dispAgg?.recovered_inr || 0)),
          },
          timestamp: new Date().toISOString(),
        },
        200,
        { "access-control-allow-origin": "*", "cache-control": "no-store" }
      );
    }

    // Public Receipt X-Ray Annotator (accessible without auth cookie for landing page & judges)
    if (request.method === "OPTIONS" && path === "/api/annotate") {
      return new Response(null, {
        status: 204,
        headers: {
          "access-control-allow-origin": "*",
          "access-control-allow-methods": "POST, OPTIONS",
          "access-control-allow-headers": "Content-Type, Authorization",
        },
      });
    }
    if (request.method === "POST" && path === "/api/annotate") {
      const body = await request.json().catch(() => ({}));
      const result = annotateReceiptLines(body.text || "");
      return json({ ok: true, ...result }, 200, { "access-control-allow-origin": "*" });
    }

    // Unified 3-Pillar Public + Authenticated APIs (with CORS for landing page live simulator & /app)
    if (
      request.method === "OPTIONS" &&
      (path === "/api/xray" || path === "/api/negotiate" || path === "/api/scam-shield")
    ) {
      return new Response(null, {
        status: 204,
        headers: {
          "access-control-allow-origin": "*",
          "access-control-allow-methods": "POST, OPTIONS",
          "access-control-allow-headers": "Content-Type, Authorization",
        },
      });
    }

    if (request.method === "POST" && path === "/api/xray") {
      const body = await request.json().catch(() => ({}));
      const result = runSmsBillXray(body.text || "");
      return json(result, 200, { "access-control-allow-origin": "*" });
    }

    if (request.method === "POST" && path === "/api/negotiate") {
      const fd = await readFormOrJson(request);
      const billId = String(fd.get("bill_id") || "").trim();
      const maybeUser = await getAuthenticatedUser(request, db).catch(() => null);

      let merchant = fd.get("merchant") ? String(fd.get("merchant")).trim() : "";
      let amountInr = fd.get("amount_inr") ? Number(fd.get("amount_inr")) : 0;
      let scenario = String(fd.get("scenario") || "").trim();
      const language = String(fd.get("language") || maybeUser?.preferred_lang || "hi-IN");
      const turn = Number(fd.get("turn") || 1);
      const merchantPushback = String(fd.get("merchant_pushback") || fd.get("message") || "").trim();

      if (billId && maybeUser) {
        const billRow = await db
          .prepare("SELECT * FROM bills WHERE id = ? AND user_id = ?")
          .bind(billId, maybeUser.id)
          .first()
          .catch(() => null);
        if (billRow) {
          merchant = merchant || billRow.merchant;
          amountInr = amountInr || Number(billRow.recoverable_inr || 295);
          scenario = scenario || "restaurant_service_charge";
        }
      }

      const result = await runVoiceNegotiator(
        {
          scenario: scenario || "credit_card_fee",
          merchant: merchant || undefined,
          amount_inr: amountInr || undefined,
          language,
          turn,
          merchant_pushback: merchantPushback,
        },
        env.SARVAM_API_KEY || ""
      );
      return json(
        {
          ...result,
          reply: result.lekha_reply_local,
          audio_b64: result.audio_base64,
        },
        200,
        { "access-control-allow-origin": "*" }
      );
    }

    if (request.method === "POST" && path === "/api/scam-shield") {
      const body = await request.json().catch(() => ({}));
      const result = await runElderScamShield(
        {
          text: body.text || "",
          language: body.language || "mr-IN",
          member_name: body.member_name || "Aai",
        },
        env.SARVAM_API_KEY || ""
      );
      return json(result, 200, { "access-control-allow-origin": "*" });
    }

    // Voice-First Pre-Spend Impulse Interceptor, Voice Log & Live Daily Runway (Public + Auth with CORS)
    if (
      request.method === "OPTIONS" &&
      (path === "/api/intercept" ||
        path === "/api/voice-log" ||
        path === "/api/runway" ||
        path === "/api/vault" ||
        path.startsWith("/api/vault/"))
    ) {
      return new Response(null, {
        status: 204,
        headers: {
          "access-control-allow-origin": "*",
          "access-control-allow-methods": "GET, POST, PATCH, DELETE, OPTIONS",
          "access-control-allow-headers": "Content-Type, Authorization",
        },
      });
    }

    if (request.method === "POST" && path === "/api/stt") {
        try {
          const fd = await request.formData();
          const audio = fd.get("audio") || fd.get("file");
          if (!audio || typeof audio !== "object" || audio.size === 0) {
            return json({ ok: false, error: "No audio received", transcript: "" }, 400);
          }
          const transcript = await transcribeSaaras(audio, env.SARVAM_API_KEY);
          return json({ ok: true, transcript: String(transcript || "").trim() });
        } catch (err) {
          return json({ ok: false, error: err?.message || "Speech transcription failed", transcript: "" }, 502);
        }
      }

      if (request.method === "POST" && path === "/api/intercept") {
      const body = await request.json().catch(() => ({}));
      const result = await runImpulseInterceptor(
        {
          item: body.item,
          amount_inr: body.amount_inr,
          persona: body.persona,
          language: body.language,
          hourly_wage_inr: body.hourly_wage_inr,
          goal_name: body.goal_name,
        },
        env.SARVAM_API_KEY || ""
      );
      return json(result, 200, { "access-control-allow-origin": "*" });
    }

    if (request.method === "POST" && path === "/api/voice-log") {
      const body = await request.json().catch(() => ({}));
      const maybeUser = await getAuthenticatedUser(request, db).catch(() => null);
      const result = await runVoiceLog(
        { text: body.text || "", language: body.language },
        db,
        maybeUser,
        env.SARVAM_API_KEY || ""
      );
      return json(result, 200, { "access-control-allow-origin": "*" });
    }

    if (request.method === "GET" && path === "/api/runway") {
      const maybeUser = await getAuthenticatedUser(request, db).catch(() => null);
      const stats = await computeRunwayStats(db, maybeUser);
      let daily_logs = [];
      if (maybeUser) {
        const res = await db
          .prepare("SELECT * FROM daily_logs WHERE user_id = ? ORDER BY created_at DESC LIMIT 30")
          .bind(maybeUser.id)
          .all()
          .catch(() => ({ results: [] }));
        daily_logs = res.results || [];
      } else {
        const todayIst = new Date(Date.now() + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
        daily_logs = [
          {
            id: "preview_1",
            log_date: todayIst,
            kind: "spent",
            label: "Lunch thali & filter coffee",
            category: "Food & Dining",
            amount_inr: 240,
          },
          {
            id: "preview_2",
            log_date: todayIst,
            kind: "saved",
            label: "Skipped cab — took metro",
            category: "Transport",
            amount_inr: 180,
          },
        ];
      }
      return json({ ok: true, ...stats, daily_logs }, 200, { "access-control-allow-origin": "*" });
    }

    // Public-capable Sarvam Voice Agents (Samvaad) spec (personalizes if signed in)
    if (request.method === "GET" && path === "/api/voice-agents/spec") {
      const maybeUser = await getAuthenticatedUser(request, db).catch(() => null);
      let latestBill = null;
      if (maybeUser) {
        latestBill = await db
          .prepare("SELECT * FROM bills WHERE user_id = ? ORDER BY created_at DESC LIMIT 1")
          .bind(maybeUser.id)
          .first()
          .catch(() => null);
      }
      return json(buildSamvaadAgentSpec(url.origin, maybeUser, latestBill), 200, {
        "access-control-allow-origin": "*",
      });
    }



    // Voice Entries APIs (feature-flagged via VOICE_ENTRIES_V1; Saaras v4 + Sarvam 105B deterministic draft-only)
    if (request.method === "OPTIONS" && (path.startsWith("/api/voice/") || path.startsWith("/api/loans"))) {
      return new Response(null, {
        status: 204,
        headers: {
          "access-control-allow-origin": "*",
          "access-control-allow-methods": "GET, POST, OPTIONS",
          "access-control-allow-headers": "Content-Type, Authorization, x-buddy-key",
        },
      });
    }

    if (path.startsWith("/api/voice/")) {
      const corsHdr = { "access-control-allow-origin": "*", "cache-control": "no-store" };
      if (!isVoiceEntriesEnabled(env, request)) {
        return json({ ok: false, error: "Voice entries preview is not enabled." }, 404, corsHdr);
      }
      const {maybeUser,userKey}=identity;
      const buddyOpts = {
        setAsideEnabled: isSetAsideV2Enabled(env, request),
        voiceEntriesEnabled: true,
        loanPreviewEnabled: isLoanPreviewEnabled(env, request),
      };

      if (request.method === "POST" && path === "/api/voice/transcribe") {
        try {
          const ct = (request.headers.get("content-type") || "").toLowerCase();
          if (!ct.includes("multipart/form-data")) {
            return json({ ok: false, error: "Expected multipart/form-data audio upload." }, 400, corsHdr);
          }
          const fd = await request.formData();
          const audio = fd.get("audio") || fd.get("file");
          const lang = String(fd.get("language_code") || "unknown").trim();
          const durationSec = Number(fd.get("duration_sec") || 0);
          if (Number.isFinite(durationSec) && durationSec > 20.5) {
            return json({ ok: false, error: "Audio clip exceeds the 20-second limit." }, 400, corsHdr);
          }
          if (!audio || typeof audio === "string") {
            return json({ ok: false, error: "Audio file is required." }, 400, corsHdr);
          }
          if (Number(audio.size || 0) > MAX_VOICE_AUDIO_BYTES) {
            return json({ ok: false, error: "Audio clip exceeds maximum size for a 20-second recording." }, 413, corsHdr);
          }
          if (!env.SARVAM_API_KEY) {
            return json(
              {
                ok: true,
                demo_fallback: true,
                model: "saaras:v4",
                transcript: "",
                note: "Live speech key unavailable — use typed input or preset demo utterance.",
              },
              200,
              corsHdr
            );
          }
          // Process audio immediately via Saaras v4 and discard without logging or persisting
          const transcript = await transcribeSaaras(audio, env.SARVAM_API_KEY, lang);
          return json(
            {
              ok: true,
              demo_fallback: false,
              model: "saaras:v4",
              language_code: lang,
              transcript: String(transcript || "").trim(),
              audio_discarded: true,
            },
            200,
            corsHdr
          );
        } catch (err) {
          return json({ ok: false, error: "Speech transcription failed. Please use typed fallback." }, 502, corsHdr);
        }
      }

      if (request.method === "POST" && path === "/api/voice/parse") {
        const body = await request.json().catch(() => ({}));
        const currentState = await getBuddyStatePayload(db, userKey, buddyOpts);
        const draft = await parseVoiceDraft(
          body.text || "",
          {
            goal_id: currentState.goal_id,
            skipLlm: Boolean(body.skip_llm),
            nowMs: body.now_ms ? Number(body.now_ms) : Date.now(),
          },
          env.SARVAM_API_KEY || ""
        );
        return json({ ...draft, draft_only: true, balance_changed: false }, 200, corsHdr);
      }

      if (request.method === "POST" && path === "/api/voice/commit") {
        const body = await request.json().catch(() => ({}));
        const currentState = await getBuddyStatePayload(db, userKey, buddyOpts);
        const res = await commitVoiceDraftBatch(db, userKey, currentState.goal_id, body, buddyOpts);
        if (!res.ok) return json(res, res.status || 400, corsHdr);
        const state = await getBuddyStatePayload(db, userKey, buddyOpts);
        return json({ ...res, state }, 200, corsHdr);
      }

      if (request.method === "POST" && path === "/api/voice/correct") {
        const body = await request.json().catch(() => ({}));
        const res = await correctVoiceEntry(db, userKey, body);
        if (!res.ok) return json(res, res.status || 400, corsHdr);
        const state = await getBuddyStatePayload(db, userKey, buddyOpts);
        return json({ ...res, state }, 200, corsHdr);
      }

      if (request.method === "GET" && path === "/api/voice/entries") {
        const entries = await listVoiceEntries(db, userKey, 30);
        return json({ ok: true, entries }, 200, corsHdr);
      }

      return json({ ok: false, error: "Unknown voice endpoint" }, 404, corsHdr);
    }

    // Loan Payoff Preview APIs (feature-flagged via LOAN_PREVIEW_V1; deterministic integer-paise, pure read-only scenarios)
    if (path === "/api/loans" || path.startsWith("/api/loans/")) {
      const corsHdr = { "access-control-allow-origin": "*", "cache-control": "no-store" };
      if (!isLoanPreviewEnabled(env, request)) {
        return json({ ok: false, error: "Loan payoff preview is not enabled." }, 404, corsHdr);
      }
      const {maybeUser,userKey}=identity;

      if (request.method === "GET" && path === "/api/loans") {
        const loans = await listUserLoans(db, userKey);
        return json({ ok: true, loans }, 200, corsHdr);
      }

      if (request.method === "POST" && path === "/api/loans") {
        const body = await request.json().catch(() => ({}));
        const res = await saveUserLoan(db, userKey, body);
        return json(res, res.ok ? 200 : (res.status || 400), corsHdr);
      }

      if (request.method === "POST" && path === "/api/loans/preview") {
        const body = await request.json().catch(() => ({}));
        const preview = buildLoanPayoffPreview(body);
        return json({ ...preview, read_only_scenario: true, balance_changed: false }, preview.ok ? 200 : 400, corsHdr);
      }

      if (request.method === "POST" && path === "/api/loans/compare-savings") {
        const body = await request.json().catch(() => ({}));
        const cmp = comparePrepayVsSavings(body);
        return json({ ...cmp, read_only_scenario: true, balance_changed: false }, cmp.ok ? 200 : 400, corsHdr);
      }

      return json({ ok: false, error: "Unknown loan endpoint" }, 404, corsHdr);
    }

    // Independent Set Aside v2 Ledger & Retention APIs (feature-flagged via SET_ASIDE_V2)
    if (request.method === "OPTIONS" && path.startsWith("/api/set-aside/")) {
      return new Response(null, {
        status: 204,
        headers: {
          "access-control-allow-origin": "*",
          "access-control-allow-methods": "GET, POST, PATCH, OPTIONS",
          "access-control-allow-headers": "Content-Type, Authorization, x-buddy-key",
        },
      });
    }

    if (path.startsWith("/api/set-aside/")) {
      const corsHdr = { "access-control-allow-origin": "*", "cache-control": "no-store" };
      const setAsideEnabled = isSetAsideV2Enabled(env, request);
      if (!setAsideEnabled) {
        return json({ ok: false, error: "Set Aside v2 preview feature flag is disabled." }, 404, corsHdr);
      }
      const {maybeUser,userKey}=identity;
      const buddyOpts = {
        setAsideEnabled: true,
        voiceEntriesEnabled: isVoiceEntriesEnabled(env, request),
        loanPreviewEnabled: isLoanPreviewEnabled(env, request),
      };

      if (request.method === "GET" && path === "/api/set-aside/metrics") {
        const res = await computePilotOutcomeMetrics(db);
        return json(res, 200, corsHdr);
      }

      const currentState = await getBuddyStatePayload(db, userKey, buddyOpts);
      const goalId = currentState.goal_id;

      if (request.method === "POST" && path === "/api/set-aside/intents") {
        const body = await request.json().catch(() => ({}));
        const res = await createSetAsideIntent(db, userKey, goalId, body);
        if (!res.ok) return json(res, res.status || 400, corsHdr);
        const state = await getBuddyStatePayload(db, userKey, buddyOpts);
        return json({ ...res, state }, 200, corsHdr);
      }

      if (request.method === "PATCH" && path.startsWith("/api/set-aside/intents/")) {
        const intentId = decodeURIComponent(path.slice("/api/set-aside/intents/".length)).trim();
        const body = await request.json().catch(() => ({}));
        const res = await updateSetAsideIntent(db, userKey, goalId, intentId, body);
        if (!res.ok) return json(res, res.status || 400, corsHdr);
        const state = await getBuddyStatePayload(db, userKey, buddyOpts);
        return json({ ...res, state }, 200, corsHdr);
      }

      if (request.method === "POST" && path === "/api/set-aside/contributions") {
        const body = await request.json().catch(() => ({}));
        const res = await recordSetAsideContribution(db, userKey, goalId, body);
        if (!res.ok) return json(res, res.status || 400, corsHdr);
        const state = await getBuddyStatePayload(db, userKey, buddyOpts);
        return json({ ...res, state }, 200, corsHdr);
      }

      if (request.method === "POST" && path === "/api/set-aside/link") {
        const body = await request.json().catch(() => ({}));
        const res = await linkExistingContributionToDecisions(db, userKey, goalId, body);
        if (!res.ok) return json(res, res.status || 400, corsHdr);
        const state = await getBuddyStatePayload(db, userKey, buddyOpts);
        return json({ ...res, state }, 200, corsHdr);
      }

      if (request.method === "POST" && path === "/api/set-aside/withdrawals") {
        const body = await request.json().catch(() => ({}));
        const res = await recordSetAsideWithdrawal(db, userKey, goalId, body);
        if (!res.ok) return json(res, res.status || 400, corsHdr);
        const state = await getBuddyStatePayload(db, userKey, buddyOpts);
        return json({ ...res, state }, 200, corsHdr);
      }

      if (request.method === "POST" && path === "/api/set-aside/correct") {
        const body = await request.json().catch(() => ({}));
        const res = await recordSetAsideCorrection(db, userKey, goalId, body);
        if (!res.ok) return json(res, res.status || 400, corsHdr);
        const state = await getBuddyStatePayload(db, userKey, buddyOpts);
        return json({ ...res, state }, 200, corsHdr);
      }

      if (request.method === "POST" && path === "/api/set-aside/retention-checkin") {
        const body = await request.json().catch(() => ({}));
        const res = await recordRetentionCheckin(db, userKey, goalId, body);
        if (!res.ok) return json(res, res.status || 400, corsHdr);
        const state = await getBuddyStatePayload(db, userKey, buddyOpts);
        return json({ ...res, state }, 200, corsHdr);
      }

      if (request.method === "POST" && path === "/api/set-aside/cohort") {
        const body = await request.json().catch(() => ({}));
        const res = await updatePilotCohort(db, userKey, body);
        return json(res, res.ok ? 200 : (res.status || 400), corsHdr);
      }

      return json({ ok: false, error: "Unknown set-aside endpoint" }, 404, corsHdr);
    }

    // Bachat Buddy Consumer Savings Game APIs (session-owned personal data or separate sample keys)
    if (request.method === "OPTIONS" && path.startsWith("/api/buddy/")) {
      return new Response(null, {
        status: 204,
        headers: {
          "access-control-allow-origin": "*",
          "access-control-allow-methods": "GET, POST, PATCH, OPTIONS",
          "access-control-allow-headers": "Content-Type, Authorization, x-buddy-key",
        },
      });
    }

    if (path.startsWith("/api/buddy/")) {
      const corsHdr = { "access-control-allow-origin": "*", "cache-control": "no-store" };
      const {maybeUser,userKey}=identity;
      const buddyOpts = {
        setAsideEnabled: isSetAsideV2Enabled(env, request),
        voiceEntriesEnabled: isVoiceEntriesEnabled(env, request),
        loanPreviewEnabled: isLoanPreviewEnabled(env, request),
      };

      if (request.method === "POST" && path === "/api/buddy/practice-voice") {
        const body = await request.json().catch(()=>({}));
        return json(await practiceVoice(body||{},env.SARVAM_API_KEY),200,corsHdr);
      }
      if (request.method === "POST" && path === "/api/buddy/story-voice") {
        const state = await getBuddyStatePayload(db, userKey, buddyOpts);
        const body = await request.json().catch(()=>({}));
        return json(await storyVoice(state, body || {}, env.SARVAM_API_KEY), 200, corsHdr);
      }
      if (request.method === "POST" && path === "/api/buddy/weekly-review-claim") {
        const res = await claimWeeklyStoryReview(db, userKey, Date.now(), buddyOpts);
        return json(res, 200, corsHdr);
      }

      if (request.method === "GET" && path === "/api/buddy/state") {
        const state = await getBuddyStatePayload(db, userKey, buddyOpts);
        return json({ ...state, authenticated_user: maybeUser ? { id: maybeUser.id, name: maybeUser.name, email: maybeUser.email } : null }, 200, corsHdr);
      }

      if (request.method === "POST" && (path === "/api/buddy/goal" || path === "/api/buddy/state")) {
        const body = await request.json().catch(() => ({}));
        const res = await updateBuddyGoal(db, userKey, body, buddyOpts);
        return json(res, res.ok ? 200 : (res.status || 400), corsHdr);
      }

      if (request.method === "PATCH" && path.startsWith("/api/buddy/history/")) {
        const saveId = decodeURIComponent(path.slice("/api/buddy/history/".length)).trim();
        const body = await request.json().catch(() => ({}));
        const res = await updateBuddySaveHistory(db, userKey, saveId, body, buddyOpts);
        return json(res, res.ok ? 200 : (res.status || 400), corsHdr);
      }

      if (request.method === "POST" && path.startsWith("/api/buddy/history/") && path.endsWith("/undo")) {
        const saveId = decodeURIComponent(path.slice("/api/buddy/history/".length, -"/undo".length)).trim();
        const res = await undoBuddySaveHistory(db, userKey, saveId, buddyOpts);
        return json(res, res.ok ? 200 : (res.status || 400), corsHdr);
      }

      if (request.method === "POST" && path === "/api/buddy/save") {
        const body = await request.json().catch(() => ({}));
        const res = await recordBuddySave(db, userKey, body, buddyOpts);
        return json(res, res.ok ? 200 : (res.status || 400), corsHdr);
      }

      if (request.method === "POST" && path === "/api/buddy/commitment") {
        const body = await request.json().catch(() => ({}));
        const res = await createPendingCommitment(db, userKey, body, buddyOpts);
        return json(res, res.ok ? 200 : (res.status || 400), corsHdr);
      }

      if (request.method === "DELETE" && path.startsWith("/api/buddy/commitment/")) {
        await ensureBuddyTables(db);
        const cmtId = decodeURIComponent(path.slice("/api/buddy/commitment/".length)).trim();
        await db
          .prepare("UPDATE buddy_commitments SET status = 'dismissed' WHERE id = ? AND user_key = ?")
          .bind(cmtId, userKey)
          .run()
          .catch(() => {});
        const state = await getBuddyStatePayload(db, userKey, buddyOpts);
        return json({ ok: true, state }, 200, corsHdr);
      }

      if (request.method === "POST" && path === "/api/buddy/mission/reroll") {
        const res = await rerollBuddyMission(db, userKey, env.SARVAM_API_KEY || "", buddyOpts);
        return json(res, 200, corsHdr);
      }

      if (request.method === "POST" && path === "/api/buddy/ask") {
        const body = await request.json().catch(() => ({}));
        const res = await runAskBuddy(db, userKey, body, env.SARVAM_API_KEY || "", buddyOpts);
        return json(res, 200, corsHdr);
      }

      if (request.method === "POST" && path === "/api/buddy/wishlist") {
        await getBuddyStatePayload(db, userKey, buddyOpts);
        const body = await request.json().catch(() => ({}));
        const item = String(body.item || "Impulse item").trim().slice(0, 120);
        const amount = Math.max(50, Math.min(500000, Math.round(Number(body.amount_inr || body.amount || 500))));
        const persona = String(body.persona || "hype").slice(0, 20);
        const expiresAt = new Date(Date.now() + 48 * 3600 * 1000).toISOString();
        const id = randomId("wsh");
        await db
          .prepare(
            `INSERT INTO buddy_wishlist (id, user_key, item, amount_inr, persona, status, expires_at)
             VALUES (?, ?, ?, ?, ?, 'cooling', ?)`,
          )
          .bind(id, userKey, item, amount, persona, expiresAt)
          .run()
          .catch(() => {});
        const state = await getBuddyStatePayload(db, userKey, buddyOpts);
        return json({ ok: true, id, state }, 200, corsHdr);
      }

      if (request.method === "PATCH" && path.startsWith("/api/buddy/wishlist/")) {
        await ensureBuddyTables(db);
        const wishId = decodeURIComponent(path.slice("/api/buddy/wishlist/".length)).trim();
        const body = await request.json().catch(() => ({}));
        const status = ["banked", "bought", "cooling"].includes(String(body.status || "").toLowerCase())
          ? String(body.status).toLowerCase()
          : "banked";
        const existing = await db
          .prepare("SELECT * FROM buddy_wishlist WHERE id = ? AND user_key = ?")
          .bind(wishId, userKey)
          .first()
          .catch(() => null);
        if (status === "banked" && existing && existing.status !== "banked") {
          const saveRes = await recordBuddySave(db, userKey, {
            confirmed: Boolean(body.confirmed),
            amount: Number(existing.amount_inr || 500),
            source: `48h Wishlist win: ${existing.item}`,
            wishlist_id: wishId,
          }, buddyOpts);
          return json(saveRes, saveRes.ok ? 200 : (saveRes.status || 400), corsHdr);
        }
        await db
          .prepare("UPDATE buddy_wishlist SET status = ? WHERE id = ? AND user_key = ?")
          .bind(status, wishId, userKey)
          .run()
          .catch(() => {});
        const state = await getBuddyStatePayload(db, userKey, buddyOpts);
        return json({ ok: true, state }, 200, corsHdr);
      }

      if (request.method === "POST" && path === "/api/buddy/quiz/generate") {
        await getBuddyStatePayload(db, userKey, buddyOpts);
        return json(
          {
            ok: true,
            title: "Weekly Money IQ Quiz",
            questions: MONEY_IQ_QUESTIONS.map(({ id, question, options }) => ({ id, question, options })),
          },
          200,
          corsHdr,
        );
      }

      if (request.method === "POST" && path === "/api/buddy/quiz/submit") {
        const before = await getBuddyStatePayload(db, userKey, buddyOpts);
        const body = await request.json().catch(() => ({}));
        const answers = Array.isArray(body.answers) ? body.answers : [];
        let score = 0;
        const review = MONEY_IQ_QUESTIONS.map((q, idx) => {
          const chosen = Number(answers[idx]);
          const correct = chosen === q.correct_index;
          if (correct) score++;
          return { id: q.id, correct, chosen, correct_index: q.correct_index, explanation: q.explanation };
        });
        const xpEarned = score * 30 + (score >= 4 ? 100 : 0);
        await db
          .prepare("INSERT INTO buddy_quiz_scores (id, user_key, score, total, xp_earned) VALUES (?, ?, ?, ?, ?)")
          .bind(randomId("qz"), userKey, score, MONEY_IQ_QUESTIONS.length, xpEarned)
          .run()
          .catch(() => {});
        const stamps = new Set(before.stamps.filter((s) => s.unlocked).map((s) => s.id));
        let stampEarned = null;
        if (score >= 4 && !stamps.has("money_iq_whiz")) {
          stamps.add("money_iq_whiz");
          stampEarned = STAMP_CATALOG.find((s) => s.id === "money_iq_whiz") || null;
        }
        await db
          .prepare("UPDATE buddy_state SET xp = xp + ?, stamps_json = ?, updated_at = CURRENT_TIMESTAMP WHERE user_key = ?")
          .bind(xpEarned, JSON.stringify(Array.from(stamps)), userKey)
          .run()
          .catch(() => {});
        const state = await getBuddyStatePayload(db, userKey, buddyOpts);
        return json({ ok: true, score, total: MONEY_IQ_QUESTIONS.length, xp_earned: xpEarned, stamp_earned: stampEarned, review, state }, 200, corsHdr);
      }

      if (request.method === "POST" && path === "/api/buddy/statement-missions") {
        const body = await request.json().catch(() => ({}));
        const res = await generateStatementMissions(db, userKey, body.text || "", buddyOpts);
        return json(res, 200, corsHdr);
      }

      if (request.method === "POST" && path === "/api/buddy/garden/contribute") {
        const before = await getBuddyStatePayload(db, userKey, buddyOpts);
        const body = await request.json().catch(() => ({}));
        const memberName = String(body.member_name || "Friend").trim().slice(0, 60) || "Friend";
        const amount = Math.max(50, Math.min(500000, Math.round(Number(body.amount || 500))));
        const emoji = String(body.emoji_plant || "🌱").slice(0, 8);
        const existing = await db
          .prepare("SELECT * FROM shared_garden WHERE user_key = ? AND lower(member_name) = lower(?)")
          .bind(userKey, memberName)
          .first()
          .catch(() => null);
        if (existing) {
          await db
            .prepare("UPDATE shared_garden SET contributed_amount = contributed_amount + ?, emoji_plant = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?")
            .bind(amount, emoji, existing.id)
            .run()
            .catch(() => {});
        } else {
          await db
            .prepare("INSERT INTO shared_garden (id, user_key, member_name, goal_name, contributed_amount, emoji_plant) VALUES (?, ?, ?, ?, ?, ?)")
            .bind(randomId("grd"), userKey, memberName, before.goal_name, amount, emoji)
            .run()
            .catch(() => {});
        }
        const state = await getBuddyStatePayload(db, userKey, buddyOpts);
        return json({ ok: true, state }, 200, corsHdr);
      }

      if (request.method === "GET" && path === "/api/buddy/export.csv") {
        const state = await getBuddyStatePayload(db, userKey, buddyOpts);
        const rows = [
          ["Type", "Title", "Amount_INR", "Status", "Notes"],
          ["Goal", state.goal_name, state.saved_amount, `${state.progress_pct}%`, `Target ₹${state.goal_target}, Streak ${state.streak_days}d`],
          ...state.missions.map((m) => ["Mission", m.title, m.save_amount, m.status, m.category]),
          ...state.wishlist.map((w) => ["Wishlist48h", w.item, w.amount_inr, w.status, w.expires_at]),
          ...state.garden.map((g) => ["SharedGarden", g.member_name, g.contributed_amount, "active", g.emoji_plant]),
        ];
        const csv = rows.map((r) => r.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
        return new Response(csv, {
          status: 200,
          headers: {
            "content-type": "text/csv; charset=utf-8", "cache-control":"no-store",
            "content-disposition": 'attachment; filename="lekha-bachat-buddy.csv"',
            "access-control-allow-origin": "*",
          },
        });
      }
    }

    if (request.method === "OPTIONS" && path === "/api/waitlist") {
      return new Response(null, {
        status: 204,
        headers: {
          "access-control-allow-origin": "*",
          "access-control-allow-methods": "POST, OPTIONS",
          "access-control-allow-headers": "Content-Type",
        },
      });
    }
    if (request.method === "POST" && path === "/api/waitlist") {
      const body = await request.json().catch(() => ({}));
      const res = await recordWaitlistSignup(db, body);
      return json(res, res.ok ? 200 : (res.status || 400), {
        "access-control-allow-origin": "*",
        "cache-control": "no-store",
      });
    }

    // Public multi-page consumer routes
    const staticPageMap = {
      "/": { asset: "/index.html", title: "Lekha — Little saves. Big Goa plans." },
      "/demo": { asset: "/demo.html", title: "Lekha · Bachat Buddy — Live Demo" },
      "/onboarding": { asset: "/onboarding.html", title: "Set My Goal — Lekha · Bachat Buddy" },
      "/app": { asset: "/app.html", title: "Lekha · Bachat Buddy — Personalised App" },
      "/technology": { asset: "/technology.html", title: "Technology & Sarvam AI Architecture — Lekha" },
      "/privacy": { asset: "/privacy.html", title: "Privacy Policy — Lekha" },
      "/terms": { asset: "/terms.html", title: "Terms of Use — Lekha" },
      "/about": { asset: "/about.html", title: "About Lekha — Bachat Buddy" },
      "/judge": { asset: "/judge.html", title: "Lekha · The ₹280 challenge" },
      "/pricing": { asset: "/pricing.html", title: "Pricing — Lekha · Bachat Buddy" },
    };
    const normalizedPath = path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
    if (request.method === "GET" && staticPageMap[normalizedPath]) {
      const page = staticPageMap[normalizedPath];
      if (env && env.ASSETS && typeof env.ASSETS.fetch === "function") {
        const assetUrl = new URL(page.asset, url.origin);
        return env.ASSETS.fetch(new Request(assetUrl.toString(), { method: "GET", headers: request.headers }));
      }
      return new Response(
        `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${page.title}</title></head><body><h1>${page.title}</h1></body></html>`,
        { status: 200, headers: { "content-type": "text/html; charset=utf-8" } }
      );
    }
    if (request.method === "GET" && path === "/favicon.ico") {
      return new Response(null, { status: 204 });
    }
    if (request.method === "GET" && path === "/login") {
      return new Response(accountPage(false), { headers: { "content-type": "text/html; charset=utf-8" } });
    }
    if (request.method === "GET" && path === "/signup") {
      return new Response(accountPage(true), { headers: { "content-type": "text/html; charset=utf-8" } });
    }
    if (request.method === "GET" && path === "/classic") {
      return new Response(SAAS_HTML, { headers: { "content-type": "text/html; charset=utf-8" } });
    }

    try {
      // Real Telegram Bot API Webhook (authenticated via webhook_secret in URL)
      if (request.method === "POST" && path.startsWith("/api/webhook/telegram/")) {
        const secret = decodeURIComponent(path.slice("/api/webhook/telegram/".length)).trim();
        if (!secret) return json({ error: "Missing webhook secret" }, 400);
        await ensureExtraTables(db);

        const bot = await db
          .prepare("SELECT * FROM bot_integrations WHERE webhook_secret = ? AND platform = 'telegram' AND enabled = 1")
          .bind(secret)
          .first();
        if (!bot) return json({ error: "Webhook not found or disabled" }, 404);

        const user = await db
          .prepare("SELECT id, name, email, preferred_lang, monthly_savings_goal, plan FROM users WHERE id = ?")
          .bind(bot.user_id)
          .first();
        if (!user) return json({ error: "User not found" }, 404);

        const update = await request.json().catch(() => ({}));
        const msg = update?.message || update?.edited_message || {};
        const text = String(msg?.text || update?.text || "").trim();
        const chatId = msg?.chat?.id ? String(msg.chat.id) : bot.chat_id || "";

        if (!text) return json({ ok: true, ignored: true });
        const apiKey = env.SARVAM_API_KEY;
        if (!apiKey) return json({ error: "SARVAM_API_KEY not configured" }, 500);

        const targetLang = user.preferred_lang || "hi-IN";
        const result = await handleBotMessage(db, user, bot, text, targetLang, false, apiKey, chatId);

        let telegramSent = false;
        if (bot.bot_token && chatId) {
          try {
            const tgResp = await fetch(`https://api.telegram.org/bot${bot.bot_token}/sendMessage`, {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({
                chat_id: chatId,
                text: result.reply,
              }),
            });
            telegramSent = tgResp.ok;
          } catch {
            telegramSent = false;
          }
        }

        return json({
          ok: true,
          reply: result.reply,
          parsed_bill: result.parsed_bill,
          events_count: result.events_count,
          telegram_sent: telegramSent,
        });
      }

      // Auth endpoints
      if(request.method==="POST" && ["/api/auth/signup","/api/auth/login"].includes(path)){
        if(await limitAccountAttempts(request,db))return json({error:"Too many attempts. Try again in 10 minutes."},429);
      }
      if (request.method === "POST" && path === "/api/auth/signup") {
        const body = await request.json();
        const name = String(body.name || "").trim();
        const email = String(body.email || "").trim().toLowerCase();
        const password = String(body.password || "");
        const lang = String(body.preferred_lang || "hi-IN");
        if (!name || name.length>70 || email.length>254 || email==="demo@lekha.app" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length<12 || password.length>256) {
          return json({ error: "Name, valid email, and password (12+ chars) are required." }, 400);
        }
        const exists = await db.prepare("SELECT id FROM users WHERE email = ?").bind(email).first();
        if (exists) return json({ error: "An account with this email already exists." }, 409);

        const userId = randomId("usr");
        const { hash, salt } = await hashPassword(password);
        await db
          .prepare("INSERT INTO users (id, name, email, password_hash, password_salt, preferred_lang) VALUES (?, ?, ?, ?, ?, ?)")
          .bind(userId, name, email, hash, salt, lang)
          .run();
        // Never seed a new personal account with sample bills or transactions.
        const token = await createSession(db, userId);
        return json({ ok: true }, 200, { "set-cookie": sessionCookieHeader(token) });
      }

      if (request.method === "POST" && path === "/api/auth/login") {
        const body = await request.json();
        const email = String(body.email || "").trim().toLowerCase();
        const password = String(body.password || "");
        const user = await db.prepare("SELECT * FROM users WHERE email = ?").bind(email).first();
        if (!user || email==="demo@lekha.app" || password.length>256 || !(await verifyPassword(password, user.password_hash, user.password_salt))) {
          return json({ error: "Invalid email or password." }, 401);
        }
        const token = await createSession(db, user.id);
        return json({ ok: true }, 200, { "set-cookie": sessionCookieHeader(token) });
      }

      if (request.method === "POST" && path === "/api/auth/logout") {
        const token = parseCookie(request, "lekha_session");
        if (token) await db.prepare("DELETE FROM sessions WHERE token = ?").bind(token).run();
        return json({ ok: true }, 200, { "set-cookie": clearSessionCookieHeader() });
      }

      // Authenticated API guard (supports session cookie AND Authorization: Bearer lk_live_...)
      const user = await getAuthenticatedUser(request, db);
      if (!user) return json({ error: "Unauthorized" }, 401);

      if (request.method === "GET" && path === "/api/me") {
        await ensureUserDefaults(db, user);
        const [billsRes, budgetsRes, coachRes, subsRes, botsRes] = await Promise.all([
          db.prepare("SELECT * FROM bills WHERE user_id = ? ORDER BY created_at DESC LIMIT 100").bind(user.id).all(),
          db
            .prepare("SELECT category, monthly_limit_inr FROM budgets WHERE user_id = ? ORDER BY category ASC")
            .bind(user.id)
            .all(),
          db
            .prepare("SELECT role, content, detected_lang, created_at FROM coach_messages WHERE user_id = ? ORDER BY created_at ASC LIMIT 50")
            .bind(user.id)
            .all(),
          db
            .prepare("SELECT * FROM subscriptions WHERE user_id = ? ORDER BY amount_inr DESC, created_at DESC")
            .bind(user.id)
            .all(),
          db
            .prepare("SELECT * FROM bot_integrations WHERE user_id = ? ORDER BY created_at ASC")
            .bind(user.id)
            .all(),
        ]);
        return json({
          user,
          bills: (billsRes.results || []).map(hydrateBillRow),
          budgets: budgetsRes.results || [],
          coach_messages: coachRes.results || [],
          subscriptions: subsRes.results || [],
          bots: (botsRes.results || []).map(formatBotRow),
        });
      }

      if (request.method === "POST" && path === "/api/profile") {
        const body = await request.json();
        await db
          .prepare("UPDATE users SET monthly_savings_goal = ?, preferred_lang = ? WHERE id = ?")
          .bind(Number(body.monthly_savings_goal || 3000), String(body.preferred_lang || "hi-IN"), user.id)
          .run();
        return json({ ok: true });
      }

      if (request.method === "POST" && path === "/api/budgets") {
        const body = await request.json();
        await db
          .prepare(
            `INSERT INTO budgets (id, user_id, category, monthly_limit_inr) VALUES (?, ?, ?, ?)
             ON CONFLICT(user_id, category) DO UPDATE SET monthly_limit_inr = excluded.monthly_limit_inr`
          )
          .bind(randomId("bdg"), user.id, String(body.category || "Other"), Number(body.monthly_limit_inr || 0))
          .run();
        return json({ ok: true });
      }

      if (path.startsWith("/api/bills/")) {
        const billId = path.slice("/api/bills/".length);
        if (request.method === "PATCH") {
          const body = await request.json();
          await db
            .prepare("UPDATE bills SET dispute_status = ? WHERE id = ? AND user_id = ?")
            .bind(String(body.dispute_status || "Draft"), billId, user.id)
            .run();
          return json({ ok: true });
        }
        if (request.method === "DELETE") {
          await db.prepare("DELETE FROM bills WHERE id = ? AND user_id = ?").bind(billId, user.id).run();
          return json({ ok: true });
        }
      }

      // CSV Ledger Export
      if (request.method === "GET" && path === "/api/export/csv") {
        const billsRes = await db
          .prepare("SELECT * FROM bills WHERE user_id = ? ORDER BY date DESC, created_at DESC")
          .bind(user.id)
          .all();
        const header = [
          "id",
          "date",
          "merchant",
          "category",
          "total_inr",
          "recoverable_inr",
          "estimated_monthly_savings_inr",
          "dispute_status",
          "flags",
          "localized_summary",
        ].join(",");
        const rows = (billsRes.results || []).map((r) => {
          const audit = safeJsonParse(r.audit_json, {});
          const flagsStr = Array.isArray(audit.flags) ? audit.flags.join(" | ") : "";
          return [
            r.id,
            r.date,
            r.merchant,
            r.category,
            r.total_inr,
            r.recoverable_inr,
            r.estimated_monthly_savings_inr,
            r.dispute_status,
            flagsStr,
            r.localized_summary || "",
          ]
            .map(csvCell)
            .join(",");
        });
        const csv = [header, ...rows].join("\n") + "\n";
        return new Response(csv, {
          status: 200,
          headers: {
            "content-type": "text/csv; charset=utf-8", "cache-control":"no-store",
            "content-disposition": 'attachment; filename="lekha-ledger.csv"',
          },
        });
      }

      // Developer API Keys CRUD
      if (request.method === "GET" && path === "/api/keys") {
        await ensureExtraTables(db);
        const keysRes = await db
          .prepare("SELECT id, name, key_prefix, created_at FROM api_keys WHERE user_id = ? ORDER BY created_at DESC")
          .bind(user.id)
          .all();
        return json({ keys: keysRes.results || [] });
      }

      if (request.method === "POST" && path === "/api/keys") {
        await ensureExtraTables(db);
        const body = await request.json().catch(() => ({}));
        const name = String(body.name || "Production API Key").trim() || "Production API Key";
        const plaintext = generateApiKey();
        const keyPrefix = `${plaintext.slice(0, 15)}...`;
        const keyHash = await sha256Hex(plaintext);
        const id = randomId("key");
        const createdAt = new Date().toISOString();
        await db
          .prepare("INSERT INTO api_keys (id, user_id, name, key_prefix, key_hash, created_at) VALUES (?, ?, ?, ?, ?, ?)")
          .bind(id, user.id, name, keyPrefix, keyHash, createdAt)
          .run();
        return json({
          ok: true,
          id,
          name,
          key_prefix: keyPrefix,
          api_key: plaintext,
          created_at: createdAt,
        });
      }

      if (request.method === "DELETE" && path.startsWith("/api/keys/")) {
        await ensureExtraTables(db);
        const keyId = decodeURIComponent(path.slice("/api/keys/".length));
        await db.prepare("DELETE FROM api_keys WHERE id = ? AND user_id = ?").bind(keyId, user.id).run();
        return json({ ok: true });
      }

      // Bot Integrations Config (GET & POST)
      if (request.method === "GET" && path === "/api/bots") {
        await ensureUserDefaults(db, user);
        const botsRes = await db
          .prepare("SELECT * FROM bot_integrations WHERE user_id = ? ORDER BY created_at ASC")
          .bind(user.id)
          .all();
        const bots = (botsRes.results || []).map(formatBotRow);
        const tg = bots.find((b) => b.platform === "telegram") || bots[0] || null;
        return json({
          bots,
          webhook_url: tg ? tg.webhook_url : "",
        });
      }

      if (request.method === "POST" && path === "/api/bots") {
        await ensureExtraTables(db);
        const body = await request.json();
        const platform = String(body.platform || "telegram").trim().toLowerCase() === "whatsapp" ? "whatsapp" : "telegram";
        const rawToken = typeof body.bot_token === "string" ? body.bot_token.trim() : "";
        const chatId = String(body.chat_id || "").trim();
        const enabled = body.enabled === undefined ? 1 : body.enabled ? 1 : 0;

        const existing = await db
          .prepare("SELECT * FROM bot_integrations WHERE user_id = ? AND platform = ?")
          .bind(user.id, platform)
          .first();

        let botId;
        if (existing) {
          botId = existing.id;
          const nextSecret = body.rotate_secret ? randomId("whsec") : existing.webhook_secret;
          const nextToken = rawToken && !rawToken.startsWith("••••") ? rawToken : existing.bot_token || "";
          await db
            .prepare(
              "UPDATE bot_integrations SET webhook_secret = ?, bot_token = ?, chat_id = ?, enabled = ? WHERE id = ? AND user_id = ?"
            )
            .bind(nextSecret, nextToken, chatId || existing.chat_id || "", enabled, botId, user.id)
            .run();
        } else {
          botId = randomId("bot");
          const webhookSecret = randomId("whsec");
          const tokenToSave = rawToken.startsWith("••••") ? "" : rawToken;
          await db
            .prepare(
              `INSERT INTO bot_integrations (id, user_id, platform, webhook_secret, bot_token, chat_id, enabled, events_count, last_event_at)
               VALUES (?, ?, ?, ?, ?, ?, ?, 0, '')`
            )
            .bind(botId, user.id, platform, webhookSecret, tokenToSave, chatId, enabled)
            .run();
        }

        const saved = await db.prepare("SELECT * FROM bot_integrations WHERE id = ?").bind(botId).first();
        const formatted = formatBotRow(saved);
        return json({ ok: true, bot: formatted, webhook_url: formatted.webhook_url });
      }

      // Subscriptions CRUD
      if (request.method === "GET" && path === "/api/subscriptions") {
        await ensureUserDefaults(db, user);
        const subsRes = await db
          .prepare("SELECT * FROM subscriptions WHERE user_id = ? ORDER BY amount_inr DESC, created_at DESC")
          .bind(user.id)
          .all();
        return json({ subscriptions: subsRes.results || [] });
      }

      if (request.method === "POST" && path === "/api/subscriptions") {
        await ensureExtraTables(db);
        const body = await request.json();
        const merchant = String(body.merchant || "").trim();
        if (!merchant) return json({ error: "Merchant name is required." }, 400);
        const id = randomId("sub");
        const category = String(body.category || "Subscriptions").trim() || "Subscriptions";
        const amountInr = Number(body.amount_inr || 0);
        const billingCycle = String(body.billing_cycle || "monthly").trim().toLowerCase() || "monthly";
        const nextRenewal = String(body.next_renewal || "").trim();
        const status = String(body.status || "active").trim().toLowerCase() || "active";
        const leakFlag = String(body.leak_flag || "").trim();

        await db
          .prepare(
            `INSERT INTO subscriptions (id, user_id, merchant, category, amount_inr, billing_cycle, next_renewal, status, leak_flag)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
          )
          .bind(id, user.id, merchant, category, amountInr, billingCycle, nextRenewal, status, leakFlag)
          .run();

        const created = await db.prepare("SELECT * FROM subscriptions WHERE id = ?").bind(id).first();
        return json({ ok: true, subscription: created });
      }

      if (request.method === "DELETE" && path.startsWith("/api/subscriptions/")) {
        await ensureExtraTables(db);
        const subId = decodeURIComponent(path.slice("/api/subscriptions/".length));
        await db.prepare("DELETE FROM subscriptions WHERE id = ? AND user_id = ?").bind(subId, user.id).run();
        return json({ ok: true });
      }

      // Sarvam AI endpoints
      const apiKey = env.SARVAM_API_KEY;
      if (!apiKey) return json({ error: "SARVAM_API_KEY not configured" }, 500);

      // Live Bot Sandbox Simulator (exact same Sarvam 105B + Prism + Mayura + Bulbul pipeline)
      if (request.method === "POST" && path === "/api/bots/simulate") {
        await ensureUserDefaults(db, user);
        const fd = await readFormOrJson(request);
        const platform = String(fd.get("platform") || "telegram").trim().toLowerCase() === "whatsapp" ? "whatsapp" : "telegram";
        const message = String(fd.get("message") || "").trim();
        const targetLang = String(fd.get("language") || user.preferred_lang || "hi-IN");
        if (!message) return json({ error: "Please enter a message to simulate." }, 400);

        let bot = await db
          .prepare("SELECT * FROM bot_integrations WHERE user_id = ? AND platform = ?")
          .bind(user.id, platform)
          .first();
        if (!bot) {
          const botId = randomId("bot");
          await db
            .prepare(
              `INSERT INTO bot_integrations (id, user_id, platform, webhook_secret, bot_token, chat_id, enabled, events_count, last_event_at)
               VALUES (?, ?, ?, ?, '', '', 1, 0, '')`
            )
            .bind(botId, user.id, platform, randomId("whsec"))
            .run();
          bot = await db.prepare("SELECT * FROM bot_integrations WHERE id = ?").bind(botId).first();
        }

        const result = await handleBotMessage(db, user, bot, message, targetLang, true, apiKey);
        return json({
          reply: result.reply,
          parsed_bill: result.parsed_bill,
          audio_b64: result.audio_b64,
          events_count: result.events_count,
        });
      }

      // Subscription & Recurring Trap Radar AI Audit
      if (request.method === "POST" && path === "/api/subscriptions/audit") {
        await ensureUserDefaults(db, user);
        const body = await request.json().catch(() => ({}));
        const targetLang = String(body.language || user.preferred_lang || "hi-IN");
        const subsRes = await db
          .prepare("SELECT * FROM subscriptions WHERE user_id = ? ORDER BY amount_inr DESC")
          .bind(user.id)
          .all();
        const subs = subsRes.results || [];
        if (subs.length === 0) {
          return json({
            total_monthly_inr: 0,
            total_annual_inr: 0,
            estimated_annual_savings_inr: 0,
            flagged_traps: [],
            summary: "No subscriptions found to audit.",
            subscriptions: [],
          });
        }

        const subsText = subs
          .map(
            (s) =>
              `${s.merchant} (${s.category}): ₹${s.amount_inr}/${s.billing_cycle}, status=${s.status}, renewal=${s.next_renewal}, flag=${s.leak_flag || "none"}`
          )
          .join("\n");

        const prismScores = await scoreWithPrism(`Recurring household subscriptions:\n${subsText}`, apiKey);
        const audit = await auditSubscriptions105B(subs, prismScores, apiKey);

        for (const trap of audit.flagged_traps) {
          if (trap?.id && trap?.leak_flag) {
            await db
              .prepare("UPDATE subscriptions SET leak_flag = ? WHERE id = ? AND user_id = ?")
              .bind(String(trap.leak_flag), String(trap.id), user.id)
              .run();
          } else if (trap?.merchant && trap?.leak_flag) {
            await db
              .prepare("UPDATE subscriptions SET leak_flag = ? WHERE merchant = ? AND user_id = ?")
              .bind(String(trap.leak_flag), String(trap.merchant), user.id)
              .run();
          }
        }

        const localizedSummary = await translateMayura(audit.summary_en, targetLang, apiKey);
        const refreshed = await db
          .prepare("SELECT * FROM subscriptions WHERE user_id = ? ORDER BY amount_inr DESC")
          .bind(user.id)
          .all();

        return json({
          total_monthly_inr: audit.total_monthly_inr,
          total_annual_inr: audit.total_annual_inr,
          estimated_annual_savings_inr: audit.estimated_annual_savings_inr,
          flagged_traps: audit.flagged_traps,
          summary: localizedSummary,
          prism_scores: prismScores,
          subscriptions: refreshed.results || [],
        });
      }

      if (request.method === "POST" && path === "/api/audit") {
        const fd = await request.formData();
        const file = fd.get("file");
        const manualText = String(fd.get("bill_text") || "").trim();
        let billText = manualText;
        const lang = String(fd.get("language") || user.preferred_lang || "hi-IN");
        const genAudio = String(fd.get("generate_audio") || "1") === "1";

        if (isFileLike(file)) {
          let docText = "";
          let docErr = null;
          try {
            docText = String((await parseBillDocAI(file, lang, apiKey)) || "").trim();
          } catch (err) {
            docErr = err;
          }

          if (isImageFile(file) && (!docText || docText.length < 60)) {
            try {
              const visionText = await scanBillVisionGemma4(file, apiKey);
              if (visionText) {
                billText = [docText, visionText, manualText].filter(Boolean).join("\n\n").trim();
              } else if (docText) {
                billText = [docText, manualText].filter(Boolean).join("\n\n").trim();
              } else if (docErr) {
                throw docErr;
              }
            } catch (visionErr) {
              if (docText) {
                billText = [docText, manualText].filter(Boolean).join("\n\n").trim();
              } else {
                throw docErr || visionErr;
              }
            }
          } else {
            if (docErr && !docText) throw docErr;
            billText = [docText, manualText].filter(Boolean).join("\n\n").trim();
          }
        }
        if (!billText) return json({ error: "No bill file or text provided" }, 400);

        const result = await runAuditAndSave(db, user, billText, lang, genAudio, apiKey);
        return json(result);
      }

      if (request.method === "POST" && path === "/api/dictate") {
        const fd = await request.formData();
        const audio = fd.get("audio");
        const lang = String(fd.get("language") || user.preferred_lang || "hi-IN");
        if (!audio || typeof audio !== "object" || audio.size === 0) {
          return json({ error: "No audio received" }, 400);
        }
        const dictateRes = await createDictateJob(audio, lang, apiKey);
        const transcript = dictateRes?.transcript || "";
        if (!transcript) {
          return json({ dictate: dictateRes, transcript: "", message: "Sarvam Dictate job queued" });
        }
        const result = await runAuditAndSave(db, user, `Spoken expense note: ${transcript}`, lang, true, apiKey);
        return json({ transcript, dictate: dictateRes, ...result });
      }

      if (request.method === "GET" && path.startsWith("/api/dictate/")) {
        const jobId = decodeURIComponent(path.slice("/api/dictate/".length)).trim();
        if (!jobId) return json({ error: "Missing job_id" }, 400);
        return json(await getDictateJobStatus(jobId, apiKey));
      }

      // Sarvam Voice Agents (Samvaad) live tool webhook
      if (request.method === "POST" && path === "/api/voice-agents/tool") {
        const body = await request.json().catch(() => ({}));
        const toolName = String(body.tool || body.name || "cite_ccpa_guideline").trim();
        const toolArgs = body.arguments && typeof body.arguments === "object" ? body.arguments : body;
        const out = await handleSamvaadToolCall(toolName, toolArgs, db, user.id);
        return json(out, out.ok ? 200 : 400);
      }

      // Sarvam Content Studio (Instant Voice Cloning + Dubbing API)
      if (request.method === "POST" && path === "/api/content-studio/voices") {
        const fd = await request.formData();
        const refAudio = fd.get("ref_audio");
        const name = String(fd.get("name") || `${user.name} Voice`);
        if (!refAudio || typeof refAudio !== "object") return json({ error: "ref_audio file required" }, 400);
        return json(await createContentStudioVoice(name, refAudio, apiKey));
      }

      if (request.method === "POST" && path === "/api/content-studio/voiceover") {
        const ct = request.headers.get("content-type") || "";
        if (ct.includes("multipart/form-data")) {
          const fd = await request.formData();
          const out = await cloneVoiceStreamContentStudio(
            {
              text: fd.get("text"),
              languageCode: String(fd.get("language") || user.preferred_lang || "hi-IN"),
              voiceId: fd.get("voice_id") ? String(fd.get("voice_id")) : undefined,
              refAudioFile: fd.get("ref_audio") && typeof fd.get("ref_audio") === "object" ? fd.get("ref_audio") : undefined,
            },
            apiKey
          );
          return json(out);
        }
        const body = await request.json().catch(() => ({}));
        const out = await cloneVoiceStreamContentStudio(
          {
            text: body.text || "Namaste, Lekha detected a billing overcharge on your recent receipt.",
            languageCode: body.language || user.preferred_lang || "hi-IN",
            voiceId: body.voice_id,
          },
          apiKey
        );
        return json(out);
      }

      if (request.method === "POST" && path === "/api/content-studio/dub") {
        const body = await request.json().catch(() => ({}));
        const out = await createContentStudioDubbingJob(
          {
            srcLang: body.src_lang || "en-IN",
            targetLangs: body.target_langs || ["hi-IN", "mr-IN", "ta-IN"],
            mediaUrl: body.media_url || `${url.origin}/assets/demo.mp4`,
          },
          apiKey
        );
        return json(out);
      }

      if (request.method === "POST" && path === "/api/search") {
        const body = await request.json();
        const query = String(body.query || "").trim();
        if (!query) return json({ results: [] });

        const billsRes = await db
          .prepare(
            "SELECT id, merchant, category, date, total_inr, recoverable_inr, localized_summary, audit_json FROM bills WHERE user_id = ? ORDER BY date DESC, created_at DESC LIMIT 25"
          )
          .bind(user.id)
          .all();

        const candidates = (billsRes.results || []).map((b) => {
          const audit = safeJsonParse(b.audit_json, {});
          const items = (audit.line_items || []).map((li) => li?.item).filter(Boolean).join(", ");
          const flags = (audit.flags || []).join(" ");
          return {
            id: b.id,
            merchant: b.merchant,
            category: b.category,
            date: b.date,
            total_inr: b.total_inr,
            recoverable_inr: b.recoverable_inr,
            text: `${b.merchant} ${b.category} ${b.date} INR ${b.total_inr} recoverable ${b.recoverable_inr} ${items} ${flags} ${b.localized_summary || ""}`.trim(),
          };
        });

        if (candidates.length === 0) return json({ results: [] });

        const queryEmb = await embedTextTokenFactory(query, apiKey);
        let scored = [];

        if (queryEmb) {
          const capped = candidates.slice(0, 20);
          const embs = await Promise.all(capped.map((c) => embedTextTokenFactory(c.text, apiKey)));
          if (embs.some(Boolean)) {
            scored = capped.map((c, idx) => ({
              id: c.id,
              merchant: c.merchant,
              category: c.category,
              date: c.date,
              total_inr: c.total_inr,
              recoverable_inr: c.recoverable_inr,
              score: Number(
                (embs[idx] ? cosineSimilarity(queryEmb, embs[idx]) : keywordScore(query, c.text)).toFixed(4)
              ),
            }));
          }
        }

        if (scored.length === 0) {
          scored = candidates
            .map((c) => ({
              id: c.id,
              merchant: c.merchant,
              category: c.category,
              date: c.date,
              total_inr: c.total_inr,
              recoverable_inr: c.recoverable_inr,
              score: keywordScore(query, c.text),
            }))
            .filter((r) => r.score > 0);
        }

        scored.sort((a, b) => b.score - a.score);
        return json({ results: scored.slice(0, 10) });
      }

      if (request.method === "POST" && path === "/api/coach") {
        const fd = await request.formData();
        const audioFile = fd.get("audio");
        let question = String(fd.get("question") || "").trim();
        const preferredLang = String(fd.get("language") || user.preferred_lang || "hi-IN");

        let transcript = "";
        if (audioFile && typeof audioFile === "object" && audioFile.size > 0) {
          transcript = await transcribeSaaras(audioFile, apiKey);
          question = transcript || question;
        }
        if (!question) return json({ error: "Please ask a question by voice or text" }, 400);

        const detectedLang = await identifyLanguage(question, apiKey);
        const billsRes = await db
          .prepare("SELECT date, merchant, category, total_inr, recoverable_inr, audit_json FROM bills WHERE user_id = ? ORDER BY created_at DESC LIMIT 30")
          .bind(user.id)
          .all();
        const budgetsRes = await db
          .prepare("SELECT category, monthly_limit_inr FROM budgets WHERE user_id = ?")
          .bind(user.id)
          .all();

        const ledgerSummary = (billsRes.results || []).map((b) => ({
          date: b.date,
          merchant: b.merchant,
          category: b.category,
          total_inr: b.total_inr,
          recoverable_inr: b.recoverable_inr,
          flags: safeJsonParse(b.audit_json, {}).flags || [],
        }));

        const ansEn = await answerCoach105B(question, ledgerSummary, budgetsRes.results || [], apiKey);
        const ansLocal = await translateMayura(ansEn, preferredLang, apiKey);
        const audioB64 = await synthesizeBulbul(ansLocal, preferredLang, apiKey);

        await db
          .prepare("INSERT INTO coach_messages (id, user_id, role, content, detected_lang) VALUES (?, ?, 'user', ?, ?)")
          .bind(randomId("msg"), user.id, question, detectedLang)
          .run();
        await db
          .prepare("INSERT INTO coach_messages (id, user_id, role, content, detected_lang) VALUES (?, ?, 'assistant', ?, ?)")
          .bind(randomId("msg"), user.id, ansLocal, preferredLang)
          .run();

        return json({ transcript, detected_lang: detectedLang, answer: ansLocal, audio_b64: audioB64 });
      }

      // --- Lekha v3: Recovery Autopilot Pipeline, NCH 1915 Packet, Family Guard & Cowork CFO Brief ---

      // --- 24-Hour Cool-Off Vault (Auth-backed D1) ---
      if (request.method === "GET" && path === "/api/vault") {
        await seedVaultAndRunwayData(db, user.id);
        const rows = await db
          .prepare("SELECT * FROM cooloff_vault WHERE user_id = ? ORDER BY created_at DESC")
          .bind(user.id)
          .all();
        const items = rows.results || [];
        return json(
          { ok: true, items, summary: computeVaultSummary(items) },
          200,
          { "access-control-allow-origin": "*" }
        );
      }

      if (request.method === "POST" && path === "/api/vault") {
        await ensureVaultAndRunwayTables(db);
        const body = await request.json().catch(() => ({}));
        const item = String(body.item || "Impulse Purchase").trim().slice(0, 120) || "Impulse Purchase";
        const amountInr = Math.max(1, Math.round(Number(body.amount_inr || 0)));
        const sip5Yr = Math.round(amountInr * Math.pow(1.12, 5));
        const persona = ["aai", "friend", "coach"].includes(String(body.persona || "").toLowerCase())
          ? String(body.persona).toLowerCase()
          : "aai";
        const now = Date.now();
        const id = randomId("vlt");
        const createdAt = new Date(now).toISOString();
        const expiresAt = new Date(now + 24 * 3600 * 1000).toISOString();

        await db
          .prepare(
            `INSERT INTO cooloff_vault (id, user_id, item, amount_inr, sip_5yr_inr, persona, status, expires_at, created_at)
             VALUES (?, ?, ?, ?, ?, ?, 'cooling', ?, ?)`
          )
          .bind(id, user.id, item, amountInr, sip5Yr, persona, expiresAt, createdAt)
          .run();

        const rows = await db
          .prepare("SELECT * FROM cooloff_vault WHERE user_id = ? ORDER BY created_at DESC")
          .bind(user.id)
          .all();
        const items = rows.results || [];
        const saved = items.find((r) => r.id === id) || {
          id,
          user_id: user.id,
          item,
          amount_inr: amountInr,
          sip_5yr_inr: sip5Yr,
          persona,
          status: "cooling",
          expires_at: expiresAt,
          created_at: createdAt,
        };
        return json(
          { ok: true, item: saved, items, summary: computeVaultSummary(items) },
          200,
          { "access-control-allow-origin": "*" }
        );
      }

      if (request.method === "PATCH" && path.startsWith("/api/vault/")) {
        await ensureVaultAndRunwayTables(db);
        const vaultId = decodeURIComponent(path.slice("/api/vault/".length)).trim();
        const body = await request.json().catch(() => ({}));
        const nextStatus = ["banked", "bought", "cooling"].includes(String(body.status || "").toLowerCase())
          ? String(body.status).toLowerCase()
          : "banked";
        await db
          .prepare("UPDATE cooloff_vault SET status = ? WHERE id = ? AND user_id = ?")
          .bind(nextStatus, vaultId, user.id)
          .run();
        const rows = await db
          .prepare("SELECT * FROM cooloff_vault WHERE user_id = ? ORDER BY created_at DESC")
          .bind(user.id)
          .all();
        const items = rows.results || [];
        return json(
          { ok: true, items, summary: computeVaultSummary(items) },
          200,
          { "access-control-allow-origin": "*" }
        );
      }

      if (request.method === "GET" && path === "/api/disputes") {
        await seedV3StarterData(db, user.id);
        const rows = await db
          .prepare("SELECT * FROM disputes WHERE user_id = ? ORDER BY created_at DESC")
          .bind(user.id)
          .all();
        const disputes = rows.results || [];
        const total_claimed_inr = disputes.reduce((a, d) => a + Number(d.claim_inr || 0), 0);
        const total_recovered_inr = disputes.reduce((a, d) => a + Number(d.recovered_inr || 0), 0);
        return json({
          disputes,
          summary: {
            count: disputes.length,
            total_claimed_inr: Math.round(total_claimed_inr),
            total_recovered_inr: Math.round(total_recovered_inr),
            pending_inr: Math.max(0, Math.round(total_claimed_inr - total_recovered_inr)),
          },
        });
      }

      if (request.method === "POST" && path === "/api/disputes") {
        await ensureV3Tables(db);
        const body = await request.json().catch(() => ({}));
        const id = randomId("dsp");
        const merchant = String(body.merchant || "Merchant").slice(0, 120);
        const leakReason = String(body.leak_reason || "Mandatory service charge / billing leak (CCPA 2022)").slice(0, 280);
        const claimInr = Number(body.claim_inr || 0);
        const channel = String(body.channel || "samvaad_voice");
        const nchRef = `NCH-2026-${Math.floor(10000 + Math.random() * 89999)}`;
        await db
          .prepare(
            `INSERT INTO disputes (id, user_id, bill_id, merchant, leak_reason, claim_inr, recovered_inr, status, channel, nch_ref, notes)
             VALUES (?, ?, ?, ?, ?, ?, 0, 'flagged', ?, ?, ?)`
          )
          .bind(id, user.id, String(body.bill_id || ""), merchant, leakReason, claimInr, channel, nchRef, String(body.notes || ""))
          .run();
        const created = await db.prepare("SELECT * FROM disputes WHERE id = ?").bind(id).first();
        return json({ ok: true, dispute: created });
      }

      if (request.method === "PATCH" && path.startsWith("/api/disputes/")) {
        await ensureV3Tables(db);
        const id = decodeURIComponent(path.slice("/api/disputes/".length)).trim();
        const body = await request.json().catch(() => ({}));
        const existing = await db.prepare("SELECT * FROM disputes WHERE id = ? AND user_id = ?").bind(id, user.id).first();
        if (!existing) return json({ error: "Dispute not found" }, 404);
        const status = String(body.status || existing.status);
        const recovered = status === "recovered"
          ? Number(body.recovered_inr ?? existing.claim_inr)
          : Number(body.recovered_inr ?? existing.recovered_inr);
        const notes = body.notes !== undefined ? String(body.notes).slice(0, 300) : existing.notes;
        await db
          .prepare("UPDATE disputes SET status = ?, recovered_inr = ?, notes = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND user_id = ?")
          .bind(status, recovered, notes, id, user.id)
          .run();
        const updated = await db.prepare("SELECT * FROM disputes WHERE id = ?").bind(id).first();
        return json({ ok: true, dispute: updated });
      }

      if (request.method === "GET" && path.startsWith("/api/disputes/") && path.endsWith("/packet")) {
        await ensureV3Tables(db);
        const id = decodeURIComponent(path.slice("/api/disputes/".length, -"/packet".length)).trim();
        const dispute = await db.prepare("SELECT * FROM disputes WHERE id = ? AND user_id = ?").bind(id, user.id).first();
        if (!dispute) return json({ error: "Dispute not found" }, 404);
        const bill = dispute.bill_id
          ? await db.prepare("SELECT * FROM bills WHERE id = ? AND user_id = ?").bind(dispute.bill_id, user.id).first()
          : null;
        return json(buildNchComplaintPacket(user, dispute, bill));
      }

      if (request.method === "GET" && path === "/api/family") {
        await seedV3StarterData(db, user.id);
        const rows = await db
          .prepare("SELECT * FROM family_members WHERE user_id = ? ORDER BY created_at DESC")
          .bind(user.id)
          .all();
        return json({ members: rows.results || [] });
      }

      if (request.method === "POST" && path === "/api/family") {
        await ensureV3Tables(db);
        const body = await request.json().catch(() => ({}));
        const id = randomId("fam");
        await db
          .prepare(
            `INSERT INTO family_members (id, user_id, name, relation, language, channel, contact, voice_id)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
          )
          .bind(
            id,
            user.id,
            String(body.name || "Family Member").slice(0, 80),
            String(body.relation || "Parent").slice(0, 40),
            String(body.language || "hi-IN"),
            String(body.channel || "WhatsApp"),
            String(body.contact || "").slice(0, 80),
            String(body.voice_id || "").slice(0, 80)
          )
          .run();
        const created = await db.prepare("SELECT * FROM family_members WHERE id = ?").bind(id).first();
        return json({ ok: true, member: created });
      }

      if (request.method === "POST" && path === "/api/family/alert") {
        await seedV3StarterData(db, user.id);
        const body = await request.json().catch(() => ({}));
        let member = null;
        if (body.member_id) {
          member = await db.prepare("SELECT * FROM family_members WHERE id = ? AND user_id = ?").bind(body.member_id, user.id).first();
        }
        if (!member) {
          member = await db.prepare("SELECT * FROM family_members WHERE user_id = ? ORDER BY created_at ASC LIMIT 1").bind(user.id).first();
        }
        if (!member) return json({ error: "Add a family member first" }, 400);
        const alertRes = await generateFamilyGuardAlert(member, body, apiKey);
        await db
          .prepare("UPDATE family_members SET alerts_sent = alerts_sent + 1 WHERE id = ? AND user_id = ?")
          .bind(member.id, user.id)
          .run();
        return json(alertRes);
      }

      if (request.method === "POST" && path === "/api/cowork/weekly-brief") {
        const body = await request.json().catch(() => ({}));
        const brief = await generateWeeklyCfoBrief(db, user, body.language || user.preferred_lang || "hi-IN", apiKey);
        return json(brief);
      }

      if (request.method === "POST" && path === "/api/translate") {
        const body = await request.json();
        const translated = await translateMayura(String(body.text || ""), String(body.language || "hi-IN"), apiKey);
        return json({ translated });
      }

      return json({ error: "Not found" }, 404);
    } catch (err) {
      return json({ error: err?.message || String(err) }, 500);
    }
  },
};
