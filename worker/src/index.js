import {
  parseBillDocAI,
  scoreWithPrism,
  auditWith105B,
  translateMayura,
  synthesizeBulbul,
  transcribeSaaras,
  answerCoach105B,
} from "./sarvam.js";
import { SAAS_HTML } from "./ui.js";

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "access-control-allow-origin": "*",
    },
  });
}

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
      return new Response(SAAS_HTML, {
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

      if (request.method === "POST" && url.pathname === "/api/coach") {
        const fd = await request.formData();
        const audioFile = fd.get("audio");
        let question = String(fd.get("question") || "").trim();
        const ledger = JSON.parse(String(fd.get("ledger") || "[]"));
        const lang = String(fd.get("language") || "hi-IN");

        let transcript = "";
        if (audioFile && typeof audioFile === "object" && audioFile.size > 0) {
          transcript = await transcribeSaaras(audioFile, apiKey);
          question = transcript || question;
        }
        if (!question) return jsonResponse({ error: "Please ask a question by voice or text" }, 400);

        const ansEn = await answerCoach105B(question, ledger, apiKey);
        const ansLocal = await translateMayura(ansEn, lang, apiKey);
        const audioB64 = await synthesizeBulbul(ansLocal, lang, apiKey);

        return jsonResponse({
          transcript,
          answer: ansLocal,
          audio_b64: audioB64,
        });
      }

      if (request.method === "POST" && url.pathname === "/api/translate") {
        const body = await request.json();
        const translated = await translateMayura(String(body.text || ""), String(body.language || "hi-IN"), apiKey);
        return jsonResponse({ translated });
      }

      return jsonResponse({ error: "Not found" }, 404);
    } catch (err) {
      return jsonResponse({ error: err?.message || String(err) }, 500);
    }
  },
};
