import {
  identifyLanguage,
  parseBillDocAI,
  scoreWithPrism,
  auditWith105B,
  translateMayura,
  synthesizeBulbul,
  transcribeSaaras,
  answerCoach105B,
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

function hydrateBillRow(r) {
  const audit = JSON.parse(r.audit_json || "{}");
  const prism = JSON.parse(r.prism_json || "{}");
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
        let billText = String(fd.get("bill_text") || "").trim();
        const lang = String(fd.get("language") || user.preferred_lang || "hi-IN");
        const genAudio = String(fd.get("generate_audio") || "1") === "1";

        if (file && typeof file === "object" && file.size > 0) {
          billText = await parseBillDocAI(file, lang, apiKey);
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
          flags: JSON.parse(b.audit_json || "{}").flags || [],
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
