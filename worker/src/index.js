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
  seedStarterData,
} from "./auth.js";
import { LANDING_HTML, authPageHtml } from "./landing.js";
import { SAAS_HTML } from "./ui.js";

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", ...extraHeaders },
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

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const db = env.DB;

    // Public pages
    if (request.method === "GET" && path === "/") {
      return new Response(LANDING_HTML, { headers: { "content-type": "text/html; charset=utf-8" } });
    }
    if (request.method === "GET" && path === "/login") {
      return new Response(authPageHtml("login"), { headers: { "content-type": "text/html; charset=utf-8" } });
    }
    if (request.method === "GET" && path === "/signup") {
      return new Response(authPageHtml("signup"), { headers: { "content-type": "text/html; charset=utf-8" } });
    }
    if (request.method === "GET" && path === "/app") {
      const user = await getSessionUser(request, db);
      if (!user) return Response.redirect(new URL("/login", url), 302);
      return new Response(SAAS_HTML, { headers: { "content-type": "text/html; charset=utf-8" } });
    }

    try {
      // Auth endpoints
      if (request.method === "POST" && path === "/api/auth/signup") {
        const body = await request.json();
        const name = String(body.name || "").trim();
        const email = String(body.email || "").trim().toLowerCase();
        const password = String(body.password || "");
        const lang = String(body.preferred_lang || "hi-IN");
        if (!name || !email || password.length < 6) {
          return json({ error: "Name, valid email, and password (6+ chars) are required." }, 400);
        }
        const exists = await db.prepare("SELECT id FROM users WHERE email = ?").bind(email).first();
        if (exists) return json({ error: "An account with this email already exists." }, 409);

        const userId = randomId("usr");
        const { hash, salt } = await hashPassword(password);
        await db
          .prepare("INSERT INTO users (id, name, email, password_hash, password_salt, preferred_lang) VALUES (?, ?, ?, ?, ?, ?)")
          .bind(userId, name, email, hash, salt, lang)
          .run();
        await seedStarterData(db, userId);
        const token = await createSession(db, userId);
        return json({ ok: true }, 200, { "set-cookie": sessionCookieHeader(token) });
      }

      if (request.method === "POST" && path === "/api/auth/login") {
        const body = await request.json();
        const email = String(body.email || "").trim().toLowerCase();
        const password = String(body.password || "");
        const user = await db.prepare("SELECT * FROM users WHERE email = ?").bind(email).first();
        if (!user || !(await verifyPassword(password, user.password_hash, user.password_salt))) {
          return json({ error: "Invalid email or password." }, 401);
        }
        const token = await createSession(db, user.id);
        return json({ ok: true }, 200, { "set-cookie": sessionCookieHeader(token) });
      }

      if (request.method === "POST" && path === "/api/auth/demo") {
        const demoEmail = "demo@lekha.app";
        let user = await db.prepare("SELECT id FROM users WHERE email = ?").bind(demoEmail).first();
        if (!user) {
          const userId = randomId("usr");
          const { hash, salt } = await hashPassword("lekha-demo-2026");
          await db
            .prepare("INSERT INTO users (id, name, email, password_hash, password_salt, preferred_lang, plan) VALUES (?, ?, ?, ?, ?, 'hi-IN', 'Family Pro')")
            .bind(userId, "Demo Household", demoEmail, hash, salt)
            .run();
          await seedStarterData(db, userId);
          user = { id: userId };
        }
        const token = await createSession(db, user.id);
        return json({ ok: true }, 200, { "set-cookie": sessionCookieHeader(token) });
      }

      if (request.method === "POST" && path === "/api/auth/logout") {
        const token = parseCookie(request, "lekha_session");
        if (token) await db.prepare("DELETE FROM sessions WHERE token = ?").bind(token).run();
        return json({ ok: true }, 200, { "set-cookie": clearSessionCookieHeader() });
      }

      // Authenticated API guard
      const user = await getSessionUser(request, db);
      if (!user) return json({ error: "Unauthorized" }, 401);

      if (request.method === "GET" && path === "/api/me") {
        const billsRes = await db
          .prepare("SELECT * FROM bills WHERE user_id = ? ORDER BY created_at DESC LIMIT 100")
          .bind(user.id)
          .all();
        const budgetsRes = await db
          .prepare("SELECT category, monthly_limit_inr FROM budgets WHERE user_id = ? ORDER BY category ASC")
          .bind(user.id)
          .all();
        const coachRes = await db
          .prepare("SELECT role, content, detected_lang, created_at FROM coach_messages WHERE user_id = ? ORDER BY created_at ASC LIMIT 50")
          .bind(user.id)
          .all();
        return json({
          user,
          bills: (billsRes.results || []).map(hydrateBillRow),
          budgets: budgetsRes.results || [],
          coach_messages: coachRes.results || [],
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

      const apiKey = env.SARVAM_API_KEY;
      if (!apiKey) return json({ error: "SARVAM_API_KEY not configured" }, 500);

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
        const transcript = await transcribeSaaras(audio, apiKey);
        if (!transcript) return json({ error: "Could not transcribe audio" }, 400);
        const result = await runAuditAndSave(db, user, `Spoken expense note: ${transcript}`, lang, true, apiKey);
        return json({ transcript, ...result });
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

      if (request.method === "POST" && path === "/api/negotiate") {
        const fd = await readFormOrJson(request);
        const billId = String(fd.get("bill_id") || "").trim();
        const audio = fd.get("audio");
        const textMsg = String(fd.get("message") || "").trim();
        const targetLang = String(fd.get("language") || user.preferred_lang || "hi-IN");

        if (!billId) return json({ error: "bill_id is required" }, 400);

        const billRow = await db
          .prepare("SELECT * FROM bills WHERE id = ? AND user_id = ?")
          .bind(billId, user.id)
          .first();
        if (!billRow) return json({ error: "Bill not found" }, 404);

        let transcript = "";
        if (isFileLike(audio)) {
          transcript = await transcribeSaaras(audio, apiKey);
        }
        const userMessage =
          [transcript, textMsg].filter(Boolean).join(" ").trim() ||
          "Hi, I noticed extra service charges or overcharges on this bill and would like them waived or refunded.";

        const bill = hydrateBillRow(billRow);
        const neg = await negotiateMerchant105B(bill, userMessage, apiKey);
        const localizedReply = await translateMayura(neg.reply, targetLang, apiKey);
        const audioB64 = await synthesizeBulbul(localizedReply, targetLang, apiKey);

        return json({
          transcript,
          reply: localizedReply,
          coach_tip: neg.coach_tip,
          refund_likelihood_pct: neg.refund_likelihood_pct,
          audio_b64: audioB64,
        });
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
