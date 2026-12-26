/**
 * Lekha v3 Core Innovation Engine:
 *  - Visual Annotated Receipt Line-Item Parser (CCPA 2022 + GST-on-SC + Duplicate Item callouts)
 *  - Recovery Autopilot Pipeline (Flagged -> Disputed -> Promised -> Recovered ₹) in Cloudflare D1
 *  - 1-Tap NCH 1915 / CCPA Formal Consumer Complaint Packet Generator
 *  - Family Guard Mode (Parents & Family Dark-Pattern Alerts in Regional Languages + Content Studio Voice)
 *  - Autonomous Family CFO Weekly Audio Brief (Sarvam Cowork + 105B + Mayura + Content Studio)
 */

import {
  scoreWithPrism,
  translateMayura,
  synthesizeBulbul,
  SARVAM_BASE,
} from "./sarvam.js";
import { cloneVoiceStreamContentStudio } from "./sarvam-studio.js";
import { randomId } from "./auth.js";

let v3TablesReady = false;

export async function ensureV3Tables(db) {
  if (v3TablesReady) return;
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS disputes (
         id TEXT PRIMARY KEY,
         user_id TEXT NOT NULL,
         bill_id TEXT DEFAULT '',
         merchant TEXT NOT NULL,
         leak_reason TEXT NOT NULL,
         claim_inr REAL DEFAULT 0,
         recovered_inr REAL DEFAULT 0,
         status TEXT DEFAULT 'flagged',
         channel TEXT DEFAULT 'samvaad_voice',
         nch_ref TEXT DEFAULT '',
         notes TEXT DEFAULT '',
         created_at TEXT DEFAULT CURRENT_TIMESTAMP,
         updated_at TEXT DEFAULT CURRENT_TIMESTAMP
       )`
    )
    .run();

  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS family_members (
         id TEXT PRIMARY KEY,
         user_id TEXT NOT NULL,
         name TEXT NOT NULL,
         relation TEXT DEFAULT 'Parent',
         language TEXT DEFAULT 'hi-IN',
         channel TEXT DEFAULT 'WhatsApp',
         contact TEXT DEFAULT '',
         voice_id TEXT DEFAULT '',
         alerts_sent INTEGER DEFAULT 0,
         created_at TEXT DEFAULT CURRENT_TIMESTAMP
       )`
    )
    .run();

  v3TablesReady = true;
}

export async function seedV3StarterData(db, userId) {
  await ensureV3Tables(db);
  const existingDisputes = await db
    .prepare("SELECT COUNT(*) as c FROM disputes WHERE user_id = ?")
    .bind(userId)
    .first();
  if (!existingDisputes || existingDisputes.c === 0) {
    const bills = await db
      .prepare("SELECT id, merchant, recoverable_inr FROM bills WHERE user_id = ? ORDER BY created_at DESC LIMIT 3")
      .bind(userId)
      .all();
    const rows = bills.results || [];
    if (rows[0]) {
      await db
        .prepare(
          `INSERT INTO disputes (id, user_id, bill_id, merchant, leak_reason, claim_inr, recovered_inr, status, channel, nch_ref, notes)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
        .bind(
          randomId("dsp"),
          userId,
          rows[0].id,
          rows[0].merchant || "Bawarchi Spice Bistro",
          "Mandatory 10% service charge + GST on service charge (CCPA 2022 violation)",
          Number(rows[0].recoverable_inr || 295),
          0,
          "disputed",
          "samvaad_voice",
          "NCH-2026-84192",
          "Samvaad voice rebuttal rehearsed; WhatsApp refund notice sent."
        )
        .run();
    }
    await db
      .prepare(
        `INSERT INTO disputes (id, user_id, bill_id, merchant, leak_reason, claim_inr, recovered_inr, status, channel, nch_ref, notes)
         VALUES (?, ?, '', 'Urban Brew Cafe', 'Illegal 10% service charge auto-added to dine-in bill', 240, 240, 'recovered', 'whatsapp_notice', 'NCH-2026-79011', 'Manager refunded ₹240 via UPI after CCPA 2022 notice.')`
      )
      .bind(randomId("dsp"), userId)
      .run();
  }

  const existingFamily = await db
    .prepare("SELECT COUNT(*) as c FROM family_members WHERE user_id = ?")
    .bind(userId)
    .first();
  if (!existingFamily || existingFamily.c === 0) {
    await db
      .prepare(
        `INSERT INTO family_members (id, user_id, name, relation, language, channel, contact, voice_id, alerts_sent)
         VALUES (?, ?, 'Aai', 'Mother', 'mr-IN', 'WhatsApp', '+91-98XXXXXX12', '', 2),
                (?, ?, 'Papa', 'Father', 'hi-IN', 'Telegram', '@papa_home', '', 1)`
      )
      .bind(randomId("fam"), userId, randomId("fam"), userId)
      .run();
  }
}

/**
 * Turn raw receipt text into visually annotated line items for the Lekha v3 Receipt Canvas.
 */
function extractLineAmountInr(line) {
  const cleaned = String(line || "")
    .replace(/\b\d+(?:\.\d+)?\s*%/g, " ")
    .replace(/\b\d+\s*[xX]\b/g, " ")
    .replace(/\b(19|20)\d{2}\b/g, " ");
  const matches = [...cleaned.matchAll(/(?:₹|rs\.?|inr)?\s*(\d[\d,]*(?:\.\d{1,2})?)/gi)];
  if (!matches.length) return 0;
  const last = matches[matches.length - 1][1].replace(/,/g, "");
  const val = Number(last);
  return Number.isFinite(val) ? Math.round(val * 100) / 100 : 0;
}

export function annotateReceiptLines(rawText = "") {
  const rawLines = String(rawText || "")
    .split(/\r?\n|,(?!\d{3}\b)/)
    .map((l) => l.trim())
    .filter(Boolean);

  const lines = rawLines.map((line, idx) => {
    const low = line.toLowerCase();
    const amount_inr = extractLineAmountInr(line);
    let severity = "ok";
    let tag = "";
    let category = "normal";
    let rule = "";
    let law = "";

    if (/gst\s*(?:on|@[^\n]*on)?\s*(?:s\.?c\.?|service\s*charge)|tax\s*on\s*service\s*charge|(?:cgst|sgst|igst)[^\n]*service\s*charge|compounded[^\n]*service\s*charge/i.test(low)) {
      severity = "danger";
      tag = "GST on Service Charge";
      category = "gst_on_service_charge";
      law = "CCPA Guidelines (4 Jul 2022) & CGST Act";
      rule = "GST cannot be compounded on an involuntary service charge.";
    } else if (/service\s*charge|s\.?c\.?\s*@?\s*\d+%|staff\s*welfare\s*charge/i.test(low)) {
      severity = "danger";
      tag = "Illegal Service Charge";
      category = "service_charge";
      law = "CCPA Guidelines (4 Jul 2022) — F. No. J-25/57/2022-CCPA";
      rule = "CCPA Guidelines (4 Jul 2022): Service charge is strictly voluntary.";
    } else if (/consumables?|gloves?|ppe\s*kit|syringe|cotton|gauze|bio[\s-]?medical|waste\s*disposal|admission\s*kit|hospital\s*admin|documentation\s*fee|saniti[sz]er\s*charge|bedside\s*kit|diagnostic\s*handling/i.test(low)) {
      severity = "danger";
      tag = "Inflated Hospital Consumable";
      category = "hospital_consumables";
      law = "IRDAI Master Circular on Health Insurance (2024) & Consumer Protection Act 2019";
      rule = "Unitemized hospital consumables and admin fees are frequently inflated or non-payable; demand an itemized MRP bill.";
    } else if (/auto[\s-]?renew|mandate|autopay|e[\s-]?mandate|standing\s*instruction|trial\s*ended|ott\s*(?:renewal|bundle|pass)|recurring\s*debit|silent\s*renewal|subscription\s*renew/i.test(low)) {
      severity = "warn";
      tag = "UPI Autopay / OTT Trap";
      category = "upi_autopay_trap";
      law = "RBI e-Mandate Framework (2021) & CCPA Dark Patterns Guidelines 2023";
      rule = "RBI e-Mandate rules require 24-hour pre-debit notification & 1-click revoke.";
    } else if (/duplicate|double\s*billed|\b2x\b|extra\s*fee|convenience\s*fee|platform\s*fee|packing\s*charge|handling\s*fee|surge\s*fee/i.test(low)) {
      severity = "warn";
      tag = "Hidden / Duplicate Fee";
      category = "hidden_duplicate_fee";
      law = "CCPA Dark Patterns Guidelines 2023 (Drip Pricing)";
      rule = "Verify dark-pattern convenience, drip-pricing, or duplicate line item before paying.";
    }

    return { index: idx + 1, text: line, amount_inr, severity, tag, category, rule, law };
  });

  const flagged = lines.filter((l) => l.severity !== "ok");
  const estimated_recoverable_inr = Math.round(
    flagged.reduce((sum, l) => sum + Number(l.amount_inr || 0), 0)
  );
  const ranked = [...flagged].sort((a, b) => {
    const sevRank = (s) => (s === "danger" ? 2 : s === "warn" ? 1 : 0);
    const diff = sevRank(b.severity) - sevRank(a.severity);
    if (diff !== 0) return diff;
    return Number(b.amount_inr || 0) - Number(a.amount_inr || 0);
  });
  const primary_law = ranked[0]?.law || "Consumer Protection Act, 2019";

  return {
    lines,
    summary: {
      total_flagged_lines: flagged.length,
      estimated_recoverable_inr,
      primary_law,
    },
  };
}

/**
 * Build a ready-to-file National Consumer Helpline (NCH 1915) / CCPA Formal Complaint Packet.
 */
export function buildNchComplaintPacket(user, dispute, bill = null) {
  const today = new Date().toISOString().slice(0, 10);
  const merchant = dispute?.merchant || bill?.merchant || "Merchant";
  const claim = Number(dispute?.claim_inr || bill?.recoverable_inr || 0);
  const reason = dispute?.leak_reason || "Involuntary service charge / billing overcharge";
  return {
    packet_id: dispute?.nch_ref || `NCH-${today.replace(/-/g, "")}-${Math.floor(1000 + Math.random() * 9000)}`,
    filed_date: today,
    helpline: "National Consumer Helpline 1915 (https://consumerhelpline.gov.in)",
    complainant: { name: user?.name || "Household Member", email: user?.email || "" },
    opposite_party: { merchant, bill_total_inr: Number(bill?.total_inr || 0) },
    claim_amount_inr: claim,
    legal_grounds: [
      "Central Consumer Protection Authority (CCPA) Guidelines dated 4 July 2022 (F. No. J-25/57/2022-CCPA) — prohibition on default/automatic addition of service charge.",
      "Consumer Protection Act, 2019 — Section 2(47) Unfair Trade Practice & Dark Patterns Guidelines 2023.",
    ],
    summary: `On ${today}, ${merchant} levied an unjustified overcharge of ₹${claim} (${reason}). The consumer requests an immediate refund of ₹${claim} to the original UPI/card payment instrument within 48 hours.`,
    whatsapp_demand_text: `Hello ${merchant} Team, my recent bill included an unjustified overcharge of ₹${claim} (${reason}). Under CCPA 2022 guidelines, service charges are strictly voluntary. Please refund ₹${claim} via UPI within 48 hours (Ref: ${dispute?.nch_ref || "LEKHA-CCPA"}), otherwise I will escalate this dossier on National Consumer Helpline 1915. Thank you.`,
  };
}

/**
 * Family Guard Mode: generate a warm regional-language voice alert for a parent/family member
 * using Sarvam Mayura + Content Studio (cloned voice if configured, else studio voiceover).
 */
export async function generateFamilyGuardAlert(member, alertContext, apiKey) {
  const merchant = alertContext?.merchant || "a recent bill";
  const amount = Number(alertContext?.amount_inr || 295);
  const issue = alertContext?.issue || "an unexpected auto-debit or service charge";
  const relationGreeting =
    member.relation === "Mother"
      ? `${member.name}, please check this carefully:`
      : member.relation === "Father"
      ? `${member.name}, quick money safety alert:`
      : `Hi ${member.name}, quick household bill alert:`;

  const englishAlert = `${relationGreeting} Lekha Family Guard spotted ₹${amount} in ${issue} from ${merchant}. Do not approve or pay this charge yet — open the Lekha alert to cancel or request a refund safely.`;

  const voiceRes = await cloneVoiceStreamContentStudio(
    {
      text: englishAlert,
      languageCode: member.language || "hi-IN",
      voiceId: member.voice_id || undefined,
    },
    apiKey
  );

  return {
    ok: true,
    member: { id: member.id, name: member.name, relation: member.relation, language: member.language, channel: member.channel },
    english_message: englishAlert,
    localized_message: voiceRes.translated_text || englishAlert,
    provider: voiceRes.provider,
    audio_base64: voiceRes.audio_base64,
    content_type: voiceRes.content_type || "audio/wav",
  };
}

/**
 * Autonomous Family CFO Weekly Audio Brief (Sarvam Cowork + 105B + Prism + Mayura + Content Studio).
 */
export async function generateWeeklyCfoBrief(db, user, targetLang, apiKey) {
  await ensureV3Tables(db);
  const billsStats = await db
    .prepare("SELECT COUNT(*) as c, COALESCE(SUM(total_inr),0) as spent, COALESCE(SUM(recoverable_inr),0) as leaks FROM bills WHERE user_id = ?")
    .bind(user.id)
    .first();
  const subStats = await db
    .prepare("SELECT COUNT(*) as c, COALESCE(SUM(amount_inr),0) as monthly FROM subscriptions WHERE user_id = ?")
    .bind(user.id)
    .first()
    .catch(() => ({ c: 0, monthly: 0 }));
  const dispStats = await db
    .prepare("SELECT COUNT(*) as c, COALESCE(SUM(claim_inr),0) as claimed, COALESCE(SUM(recovered_inr),0) as recovered FROM disputes WHERE user_id = ?")
    .bind(user.id)
    .first();

  const metricsSummary = `Bills audited: ${billsStats?.c || 0}, Total spend: ₹${Math.round(billsStats?.spent || 0)}, Total leaks found: ₹${Math.round(billsStats?.leaks || 0)}, Monthly subscriptions: ${subStats?.c || 0} (₹${Math.round(subStats?.monthly || 0)}/mo), Active disputes: ${dispStats?.c || 0}, Already recovered: ₹${Math.round(dispStats?.recovered || 0)}.`;

  // Run Sarvam 105B to produce a crisp 3-action Family CFO brief
  let briefEn = `Namaste ${user.name}! Your weekly Lekha Family CFO brief is ready. ${metricsSummary} Top actions this week: 1) Follow up on your open CCPA service-charge disputes to recover pending rupees. 2) Audit overlapping OTT subscriptions before the next UPI Autopay date. 3) Keep Family Guard alerts active so parents never get hit by silent renewals.`;
  try {
    const resp = await fetch(`${SARVAM_BASE}/v1/chat/completions`, {
      method: "POST",
      headers: { "api-subscription-key": apiKey, "content-type": "application/json" },
      body: JSON.stringify({
        model: "sarvam-105b",
        temperature: 0.3,
        max_tokens: 260,
        messages: [
          {
            role: "system",
            content:
              "You are Lekha's Autonomous Family CFO running on Sarvam Cowork. Write a warm, concrete 3-sentence weekly spoken briefing (under 75 words) for an Indian household summarizing their numbers and top 2 actions to recover money this week. Plain spoken text, no markdown.",
          },
          { role: "user", content: `Household: ${user.name}. Metrics: ${metricsSummary}` },
        ],
      }),
    });
    const data = await resp.json().catch(() => ({}));
    const content = data?.choices?.[0]?.message?.content?.trim();
    if (content) briefEn = content.replace(/[*#`_]/g, "");
  } catch {
    // Keep deterministic fallback
  }

  const lang = targetLang || user.preferred_lang || "hi-IN";
  const localized = lang !== "en-IN" ? await translateMayura(briefEn, lang, apiKey) : briefEn;
  const audio_base64 = await synthesizeBulbul(localized, lang, apiKey);

  return {
    ok: true,
    orchestrator: "Sarvam Cowork Autonomous Family CFO",
    language: lang,
    metrics: {
      bills_audited: billsStats?.c || 0,
      total_spent_inr: Math.round(billsStats?.spent || 0),
      total_leaks_inr: Math.round(billsStats?.leaks || 0),
      monthly_subs_inr: Math.round(subStats?.monthly || 0),
      recovered_inr: Math.round(dispStats?.recovered || 0),
      open_claims_inr: Math.round((dispStats?.claimed || 0) - (dispStats?.recovered || 0)),
    },
    brief_english: briefEn,
    brief_localized: localized,
    audio_base64,
  };
}
