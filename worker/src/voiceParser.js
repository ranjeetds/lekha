// Lekha Voice Entries Parser & Atomic Ledger Commit (VOICE_ENTRIES_V1)
// Draft-only parser: NEVER mutates balances during /api/voice/parse!
// Deterministic multilingual amount-word & span validator: NEVER trusts LLM arithmetic.
// Privacy invariant: NEVER persists raw audio, full transcripts, PINs, OTPs, or identifiers.

import {intent as classifyRequest} from '../public/intents.mjs';
import { SARVAM_BASE } from "./sarvam.js";
import {
  serverProvenanceForUser,
  ensureSetAsideTables,
  computeNetLedgerPaise,
} from "./setAside.js";

export const PERMITTED_VOICE_TYPES = new Set([
  "expense",
  "income",
  "refund",
  "own_account_transfer",
  "goal_contribution",
  "goal_withdrawal",
  "emi_payment",
  "extra_principal_payment",
  "avoided_spend",
  "scenario_question",
]);

export const MAX_VOICE_AMOUNT_PAISE = 100_000_000; // ₹10,00,000 single entry cap
export const MAX_VOICE_DURATION_SEC = 20;
export const MAX_VOICE_AUDIO_BYTES = 2_500_000; // ~2.5MB hard limit for 20s clip

export function isVoiceEntriesEnabled(env, request = null) {
  const flag = String(env?.VOICE_ENTRIES_V1 ?? "0").trim().toLowerCase();
  if (flag === "1" || flag === "true" || flag === "on") return true;
  // A sample-only rollout must use the same explicit scoped key as Buddy.
  if (flag === "demo") return /^demo:[a-zA-Z0-9_:-]{1,75}$/.test(request?.headers?.get("x-buddy-key") || "");
  if (flag === "preview" && request) {
    try {
      const u = new URL(request.url);
      return u.searchParams.get("voice_v1") === "1";
    } catch {
      return false;
    }
  }
  return false;
}

export function todayIstIso(nowMs = Date.now()) {
  return new Date(nowMs + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
}

export function shiftIstIso(daysDelta, nowMs = Date.now()) {
  return new Date(nowMs + 5.5 * 3600 * 1000 + daysDelta * 86400 * 1000).toISOString().slice(0, 10);
}

export function normalizeDevanagariDigits(str) {
  return String(str || "").replace(/[०-९]/g, (ch) => String(ch.charCodeAt(0) - 0x0966));
}

// --- Deterministic Multilingual Number Word Parser (Marathi, Hindi, English, Code-Mixed) ---
const WORD_UNITS = new Map([
  ["zero", 0], ["one", 1], ["two", 2], ["three", 3], ["four", 4], ["five", 5],
  ["six", 6], ["seven", 7], ["eight", 8], ["nine", 9], ["ten", 10],
  ["eleven", 11], ["twelve", 12], ["thirteen", 13], ["fourteen", 14], ["fifteen", 15],
  ["sixteen", 16], ["seventeen", 17], ["eighteen", 18], ["nineteen", 19],
  ["twenty", 20], ["thirty", 30], ["forty", 40], ["fifty", 50],
  ["sixty", 60], ["seventy", 70], ["eighty", 80], ["ninety", 90],
  ["शून्य", 0], ["एक", 1], ["दोन", 2], ["दो", 2], ["तीन", 3], ["चार", 4],
  ["पाच", 5], ["पाँच", 5], ["पांच", 5], ["सहा", 6], ["छह", 6], ["सात", 7],
  ["आठ", 8], ["नऊ", 9], ["नौ", 9], ["दहा", 10], ["दस", 10],
  ["अकरा", 11], ["ग्यारह", 11], ["बारा", 12], ["बारह", 12], ["पंधरा", 15], ["पंद्रह", 15],
  ["वीस", 20], ["बीस", 20], ["पंचवीस", 25], ["पच्चीस", 25], ["तीस", 30],
  ["चाळीस", 40], ["चालीस", 40], ["पन्नास", 50], ["पचास", 50],
  ["साठ", 60], ["सत्तर", 70], ["पंचाहत्तर", 75], ["पचहत्तर", 75],
  ["ऐंशी", 80], ["अस्सी", 80], ["नव्वद", 90], ["नब्बे", 90],
  ["शंभर", 100], ["सौ", 100], ["सव्वाशे", 125], ["दीडशे", 150], ["अडीचशे", 250],
  ["दोनशे", 200], ["तीनशे", 300], ["चारशे", 400], ["पाचशे", 500],
  ["सहाशे", 600], ["सातशे", 700], ["आठशे", 800], ["नऊशे", 900],
  ["ek", 1], ["do", 2], ["don", 2], ["teen", 3], ["char", 4], ["paanch", 5], ["pach", 5],
  ["das", 10], ["bees", 20], ["vees", 20], ["tees", 30], ["chalis", 40], ["pachas", 50],
  ["pannaas", 50], ["sau", 100], ["shambhar", 100], ["deedshe", 150], ["dedh", 1.5],
]);

function parseMultiplierWord(w) {
  const s = String(w || "").toLowerCase();
  if (["लाख", "lakh", "lakhs"].includes(s)) return 100000;
  if (["हजार", "हज़ार", "hazar", "hazaar", "thousand"].includes(s)) return 1000;
  if (["सौ", "शंभर", "शे", "hundred"].includes(s)) return 100;
  return 1;
}

const FRACTIONAL_PATTERNS = [
  // "साडेतीन हजार" = 3500, "साढ़े चार हजार" = 4500
  {
    re: /(?:साडे|साढ़े|sade)\s*(एक|दोन|दो|तीन|चार|पाच|पाँच|पांच|सहा|छह|सात|आठ|नऊ|नौ|\d+)\s*(हजार|हज़ार|hazar|hazaar|thousand|लाख|lakh|शंभर|सौ|शे|hundred)/gi,
    calc: (m) => {
      const base = /^\d+$/.test(m[1]) ? Number(m[1]) : (WORD_UNITS.get(m[1].toLowerCase()) ?? WORD_UNITS.get(m[1]) ?? 0);
      return Math.round((base + 0.5) * parseMultiplierWord(m[2]));
    },
  },
  // "सव्वा दोन हजार" = 2250
  {
    re: /(?:सव्वा|सवा|savva|sawa)\s*(एक|दोन|दो|तीन|चार|पाच|पाँच|पांच|सहा|सात|आठ|नऊ|नौ|\d+)?\s*(हजार|हज़ार|hazar|thousand|लाख|lakh|शंभर|सौ|शे|hundred)/gi,
    calc: (m) => {
      const base = m[1] ? (/^\d+$/.test(m[1]) ? Number(m[1]) : (WORD_UNITS.get(m[1]) ?? 1)) : 1;
      return Math.round((base + 0.25) * parseMultiplierWord(m[2]));
    },
  },
  // "पावणे दोनशे" = 175
  {
    re: /(?:पावणे|पौने|pavne|paune)\s*(दोनशे|तीनशे|चारशे|पाचशे|दोन|दो|तीन|चार|पाच|पाँच|पांच|\d+)\s*(हजार|हज़ार|hazar|thousand|लाख|lakh|सौ|शंभर|hundred)?/gi,
    calc: (m) => {
      const w = m[1];
      if (w.endsWith("शे") && WORD_UNITS.has(w)) return WORD_UNITS.get(w) - 25;
      const base = /^\d+$/.test(w) ? Number(w) : (WORD_UNITS.get(w) ?? 0);
      return Math.round((base - 0.25) * (m[2] ? parseMultiplierWord(m[2]) : 100));
    },
  },
  // "डेढ़ सौ" = 150, "दीड हजार" = 1500
  {
    re: /(?:डेढ़|डेढ|दीड|dedh|deed)\s*(सौ|शंभर|hundred|हजार|हज़ार|hazar|hazaar|thousand|लाख|lakh)/gi,
    calc: (m) => Math.round(1.5 * parseMultiplierWord(m[1])),
  },
  // "अडीच हजार" = 2500, "ढाई सौ" = 250
  {
    re: /(?:अडीच|ढाई|adhich|dhai)\s*(सौ|शंभर|hundred|हजार|हज़ार|hazar|hazaar|thousand|लाख|lakh)/gi,
    calc: (m) => Math.round(2.5 * parseMultiplierWord(m[1])),
  },
  // Marathi compound hundreds + tens: "तीनशे वीस" = 320, "दोनशे ऐंशी" = 280
  {
    re: /(शंभर|दोनशे|तीनशे|चारशे|पाचशे|सहाशे|सातशे|आठशे|नऊशे)\s+(एक|दोन|तीन|चार|पाच|सहा|सात|आठ|नऊ|दहा|पंधरा|वीस|पंचवीस|तीस|चाळीस|पन्नास|साठ|सत्तर|पंचाहत्तर|ऐंशी|नव्वद)/gi,
    calc: (m) => (WORD_UNITS.get(m[1]) || 0) + (WORD_UNITS.get(m[2]) || 0),
  },
  // "<num> हजार/सौ/लाख"
  {
    re: /(एक|दोन|दो|तीन|चार|पाच|पाँच|पांच|सहा|छह|सात|आठ|नऊ|नौ|दहा|दस|वीस|बीस|तीस|चाळीस|चालीस|पन्नास|पचास|one|two|three|four|five|six|seven|eight|nine|ten|twenty|thirty|forty|fifty|\d+(?:\.\d+)?)\s*(हजार|हज़ार|hazar|hazaar|thousand|लाख|lakh|lakhs|सौ|शंभर|hundred)/gi,
    calc: (m) => {
      const k = m[1].toLowerCase();
      const base = /^\d+(?:\.\d+)?$/.test(k) ? Number(k) : (WORD_UNITS.get(k) ?? WORD_UNITS.get(m[1]) ?? 0);
      return Math.round(base * parseMultiplierWord(m[2]));
    },
  },
];

export function extractMonetarySpans(rawText) {
  const text = normalizeDevanagariDigits(rawText);
  const found = [];
  const occupied = [];

  const overlaps = (start, end) => occupied.some(([a, b]) => start < b && end > a);
  const record = (start, end, inr, span, source) => {
    if (!Number.isFinite(inr) || inr < 0) return;
    if (overlaps(start, end)) return;
    occupied.push([start, end]);
    found.push({
      start,
      end,
      amount_inr: inr,
      amount_paise: Math.round(inr * 100),
      span: span.trim(),
      source,
    });
  };

  for (const pat of FRACTIONAL_PATTERNS) {
    pat.re.lastIndex = 0;
    let m;
    while ((m = pat.re.exec(text)) !== null) {
      const val = pat.calc(m);
      if (val > 0) record(m.index, m.index + m[0].length, val, m[0], "word_compound");
    }
  }

  // Explicit quantity × unit price (e.g., "2 coffees for ₹120 each", "3 teas at ₹30 apiece", "2 × ₹120", "2 कॉफी ₹120 प्रत्येकी")
  const unitPricePatterns = [
    /\b(\d{1,3})\s+(?:[a-z\u0900-\u097f]+(?:\s+[a-z\u0900-\u097f]+){0,2})\s+(?:for|at|@|of)\s+(?:₹|rs\.?|inr)\s*(\d[\d,]*(?:\.\d{1,2})?)\s*(?:each|apiece|per\s+[a-z\u0900-\u097f]+|प्रत्येकी|हर\s*एक)/gi,
    /\b(\d{1,3})\s+(?:[a-z\u0900-\u097f]+(?:\s+[a-z\u0900-\u097f]+){0,2})\s+(?:for|at|@|of)?\s*(\d[\d,]*(?:\.\d{1,2})?)\s*(?:रुपये|रुपए|रुपया|rupees?|rs\.?|inr|₹)\s*(?:each|apiece|per\s+[a-z\u0900-\u097f]+|प्रत्येकी|हर\s*एक)/gi,
    /\b(\d{1,3})\s+(?:[a-z\u0900-\u097f]+(?:\s+[a-z\u0900-\u097f]+){0,2})\s+(?:₹|rs\.?|inr)\s*(\d[\d,]*(?:\.\d{1,2})?)\s*(?:each|apiece|प्रत्येकी|हर\s*एक)/gi,
    /\b(\d{1,3})\s*[x×]\s*(?:₹|rs\.?|inr)\s*(\d[\d,]*(?:\.\d{1,2})?)/gi,
  ];
  let m;
  for (const upRe of unitPricePatterns) {
    upRe.lastIndex = 0;
    while ((m = upRe.exec(text)) !== null) {
      const qty = Number(m[1]);
      const unitVal = Number(String(m[2]).replace(/,/g, ""));
      if (Number.isFinite(qty) && qty > 0 && Number.isFinite(unitVal) && unitVal > 0) {
        record(m.index, m.index + m[0].length, qty * unitVal, m[0], "unit_price_product");
      }
    }
  }

  const explicitNumRe = /(?:(?:₹|rs\.?|inr)\s*(\d[\d,]*(?:\.\d{1,2})?))|(?:(\d[\d,]*(?:\.\d{1,2})?)\s*(?:रुपये|रुपए|रुपया|rupees?|rs\.?|inr|₹))/gi;
  while ((m = explicitNumRe.exec(text)) !== null) {
    const rawNum = (m[1] || m[2] || "").replace(/,/g, "");
    const val = Number(rawNum);
    if (Number.isFinite(val)) {
      record(m.index, m.index + m[0].length, val, m[0], "numeric_currency");
    }
  }

  const wordSingleRe = /(?<![\p{L}\p{M}])(दीडशे|सव्वाशे|अडीचशे|शंभर|दोनशे|तीनशे|चारशे|पाचशे|सहाशे|सातशे|आठशे|नऊशे|चाळीस|चालीस|पन्नास|पचास|वीस|बीस|तीस|साठ|सत्तर|ऐंशी|अस्सी|नव्वद|पंधरा|दहा|पाच|पाँच)(?![\p{L}\p{M}])(?:\s*(?:रुपये|रुपए|रुपया|rs\.?|₹))?/giu;
  while ((m = wordSingleRe.exec(text)) !== null) {
    const val = WORD_UNITS.get(m[1]);
    if (val !== undefined && val > 0) {
      record(m.index, m.index + m[0].length, val, m[0], "word_single");
    }
  }

  const hasExplicitCurrency = found.some((f) => f.source === "numeric_currency" || f.source === "unit_price_product" || f.source === "word_compound" || f.source === "word_single");
  const bareNumRe = /\b(\d[\d,]*(?:\.\d{1,2})?)\b/g;
  while ((m = bareNumRe.exec(text)) !== null) {
    if (overlaps(m.index, m.index + m[0].length)) continue;
    const after = text.slice(m.index + m[0].length, m.index + m[0].length + 28);
    if (/^\s*(?:%|percent|trips?|rides?|days?|weeks?|months?|years?|hrs?|hours?|mins?|minutes?|times?|x\b|km\b|people|friends|tickets?|coffees?|teas?|cups?|plates?|bottles?|items?|pieces?|books?|meals?|snacks?|chais?|कप|चहा|कॉफी)/i.test(after)) {
      continue;
    }
    const val = Number(m[1].replace(/,/g, ""));
    // If explicit currency spans already exist in the text, don't misread a small item count ("2 sandwiches for ₹120") as rupees
    if (hasExplicitCurrency && val > 0 && val <= 50 && /^\s+[a-z\u0900-\u097f]+/i.test(after)) {
      continue;
    }
    if (Number.isFinite(val)) {
      record(m.index, m.index + m[0].length, val, m[0], "numeric_bare");
    }
  }

  found.sort((a, b) => a.start - b.start);
  return found;
}

export function detectUnsupportedCurrency(rawText) {
  const s = String(rawText || "");
  return /(\$\s*\d|\b\d[\d,]*\s*(?:usd|dollars?|eur|euros?|gbp|pounds?|aed|dirhams?|sgd|aud|cad)\b|[€£¥]\s*\d)/i.test(s);
}

export function detectSensitiveIdentifiers(rawText) {
  const s = String(rawText || "");
  return /\b(?:otp|pin|cvv|password|mpin|upi\s*pin)\b/i.test(s);
}

export function resolveDateFromText(rawText, nowMs = Date.now()) {
  const s = String(rawText || "").trim();
  const today = todayIstIso(nowMs);

  const isoMatch = s.match(/\b(20\d{2}-\d{2}-\d{2})\b/);
  if (isoMatch) {
    return { date: isoMatch[1], date_certainty: "exact", ambiguous_reason: null };
  }
  if (/(आज|aaj|\btoday\b)/i.test(s)) {
    return { date: today, date_certainty: "exact", ambiguous_reason: null };
  }
  if (/(\byesterday\b|काल)/i.test(s)) {
    return { date: shiftIstIso(-1, nowMs), date_certainty: "relative_resolved", ambiguous_reason: null };
  }
  if (/(\btomorrow\b|उद्या)/i.test(s)) {
    return { date: shiftIstIso(1, nowMs), date_certainty: "relative_resolved", ambiguous_reason: null };
  }
  if (/(कल|\bkal\b)/i.test(s)) {
    const pastTense = /(था|थी|थे|किया|किये|किए|दिया|खर्च\s*किया|गया|गई|paid|spent|bought|received)/i.test(s);
    const futureTense = /(करूँगा|करूंगा|करूँगी|होगा|होगी|दूँगा|दूंगा|जाऊँगा|will|going\s+to|plan)/i.test(s);
    if (pastTense && !futureTense) {
      return { date: shiftIstIso(-1, nowMs), date_certainty: "relative_resolved", ambiguous_reason: null };
    }
    if (futureTense && !pastTense) {
      return { date: shiftIstIso(1, nowMs), date_certainty: "relative_resolved", ambiguous_reason: null };
    }
    return {
      date: today,
      date_certainty: "ambiguous",
      ambiguous_reason: 'Hindi "कल" can mean yesterday or tomorrow when tense is missing. Did you mean yesterday or tomorrow?',
    };
  }

  return { date: today, date_certainty: "relative_resolved", ambiguous_reason: null };
}

function inferCategory(clause) {
  const s = String(clause || "").toLowerCase();
  if (/(बस|bus|कॅब|कैब|टैक्सी|cab|taxi|auto|metro|rickshaw|uber|ola|train|petrol|fuel|transport|trip|commute|walk)/i.test(s)) return "Transport";
  if (/(जेवण|खाने|खाना|भोजन|lunch|dinner|breakfast|food|tea|चाय|coffee|cafe|swiggy|zomato|tiffin|snack|pizza|meal)/i.test(s)) return "Food & Dining";
  if (/(salary|पगार|वेतन|bonus|freelance|income|dividend)/i.test(s)) return "Income";
  if (/(refund|cashback|returned|reversal|परतावा)/i.test(s)) return "Refund";
  if (/(emi|loan|mortgage|home\s*loan|car\s*loan|principal|prepay|prepayment)/i.test(s)) return "Loan & EMI";
  if (/(goa|emergency|buffer|home|phone|education|goal|savings|pot)/i.test(s)) return "Savings Goal";
  if (/(rent|electricity|bill|wifi|mobile|recharge|grocery|groceries|kirana)/i.test(s)) return "Bills & Essentials";
  return "General";
}

function inferGoalRef(clause, defaultGoalId = "goal_goa") {
  const s = String(clause || "").toLowerCase();
  if (/goa|गोवा|गोव्या/i.test(s)) return "goal_goa";
  if (/emergency|buffer|इमर्जन्सी|आणीबाणी/i.test(s)) return "goal_emergency";
  if (/home|house|घर/i.test(s)) return "goal_home";
  if (/phone|laptop|फोन/i.test(s)) return "goal_phone";
  if (/education|study|शिक्षण/i.test(s)) return "goal_education";
  return defaultGoalId;
}

export function parseVoiceUtteranceDeterministic(rawText, options = {}) {
  const nowMs = options.nowMs ?? Date.now();
  const defaultGoalId = options.goal_id || "goal_goa";
  const text = normalizeDevanagariDigits(String(rawText || "").trim());

  if (!text) {
    return {
      ok: false,
      needs_clarification: true,
      clarification_reason: "empty_input",
      clarification_question: "Please speak or type what happened (e.g., bus ₹40, lunch ₹150).",
      can_commit: false,
      entries: [],
      hypothetical_alternatives: [],
      avoided_spend_summary: null,
      summary: { total_spent_paise: 0, total_income_paise: 0, amount_moved_paise: 0, avoided_spend_paise: 0 },
    };
  }

  if (detectSensitiveIdentifiers(text)) {
    return {
      ok: true,
      needs_clarification: true,
      clarification_reason: "sensitive_identifier",
      clarification_question: "Never dictate PINs, OTPs, CVVs, or passwords. Please describe only the amount and category.",
      can_commit: false,
      entries: [],
      hypothetical_alternatives: [],
      avoided_spend_summary: null,
      summary: { total_spent_paise: 0, total_income_paise: 0, amount_moved_paise: 0, avoided_spend_paise: 0 },
    };
  }

  if (detectUnsupportedCurrency(text)) {
    return {
      ok: true,
      needs_clarification: true,
      clarification_reason: "unsupported_currency",
      clarification_question: "Lekha currently supports INR (₹) only. What is the amount in Indian Rupees?",
      can_commit: false,
      entries: [],
      hypothetical_alternatives: [],
      avoided_spend_summary: null,
      summary: { total_spent_paise: 0, total_income_paise: 0, amount_moved_paise: 0, avoided_spend_paise: 0 },
    };
  }

  const request=classifyRequest(text);
  const ambiguous=/\b(?:saved|saving)\b|बचाए|वाचवले/i.test(text)&&!/(?:instead of|set aside|moved|transferred|put .*aside|बाजूला|अलग रख)/i.test(text);
  if(request.kind==='afford'||ambiguous){
    return {ok:true,needs_clarification:true,can_commit:false,entries:[],hypothetical_alternatives:[],
      clarification_reason:ambiguous?'ambiguous_saving':'affordability',
      clarification_question:ambiguous?'Did you spend less or put money aside? Say “I put ₹250 aside for Goa” with the amount you actually moved.':'Open Can I afford it? to compare this purchase before recording anything.',
      summary:{total_spent_paise:0,total_income_paise:0,amount_moved_paise:0,avoided_spend_paise:0}};
  }
  const dateInfo = resolveDateFromText(text, nowMs);
  const allSpans = extractMonetarySpans(text);

  const outOfRange = allSpans.find((sp) => sp.amount_paise > MAX_VOICE_AMOUNT_PAISE);
  if (outOfRange) {
    return {
      ok: true,
      needs_clarification: true,
      clarification_reason: "out_of_range",
      clarification_question: "That amount (" + outOfRange.span + ") exceeds the ₹10,00,000 single-entry limit. Please double-check the number.",
      can_commit: false,
      entries: [],
      hypothetical_alternatives: [],
      avoided_spend_summary: null,
      summary: { total_spent_paise: 0, total_income_paise: 0, amount_moved_paise: 0, avoided_spend_paise: 0 },
    };
  }

  // Case A: Negated transfer/spend
  if (/(didn['’]?t\s+(?:transfer|move|send|pay|spend)|did\s+not\s+(?:transfer|move|send|pay|spend)|not\s+transferred|ट्रान्सफर\s*केल[ेा]\s*नाही|नहीं\s*(?:भेजा|ट्रांसफर|दिया))/i.test(text)) {
    const amt = allSpans[0]?.amount_paise || 0;
    return {
      ok: true,
      needs_clarification: false,
      can_commit: false,
      factual_note: "Marked as negated — no money was moved and no balance changed.",
      entries: [
        {
          draft_id: "draft_neg_1",
          type: "own_account_transfer",
          amount_paise: amt,
          currency: "INR",
          date: dateInfo.date,
          date_certainty: dateInfo.date_certainty,
          category: "Savings Goal",
          goal_ref: null,
          loan_ref: null,
          supporting_span: text.slice(0, 120),
          factual_status: "negated",
          cash_flow_effect: "none",
          selected: false,
        },
      ],
      hypothetical_alternatives: [],
      avoided_spend_summary: null,
      summary: { total_spent_paise: 0, total_income_paise: 0, amount_moved_paise: 0, avoided_spend_paise: 0 },
    };
  }

  // Case B: Scenario / "What if" question
  if (/(\bwhat\s+if\b|\bsuppose\b|काय\s*होईल|क्या\s*होगा|if\s+i\s+pay\s+.*more|extra\s+emi|prepay\s+scenario)/i.test(text)) {
    const amt = allSpans[0]?.amount_paise || 0;
    return {
      ok: true,
      needs_clarification: false,
      can_commit: false,
      suggested_tool: "loan_payoff_preview",
      factual_note: "Scenario question only — no balance changed. Open Loan Payoff Preview to test this amount.",
      entries: [
        {
          draft_id: "draft_scen_1",
          type: "scenario_question",
          amount_paise: amt,
          currency: "INR",
          date: dateInfo.date,
          date_certainty: dateInfo.date_certainty,
          category: "Loan & EMI",
          goal_ref: null,
          loan_ref: null,
          supporting_span: text.slice(0, 120),
          factual_status: "hypothetical",
          cash_flow_effect: "none",
          selected: false,
        },
      ],
      hypothetical_alternatives: [],
      avoided_spend_summary: null,
      summary: { total_spent_paise: 0, total_income_paise: 0, amount_moved_paise: 0, avoided_spend_paise: 0 },
    };
  }

  // Case C: Self-correction ("paid ₹300, sorry ₹350")
  if (/(sorry|actually|i\s+mean|correction|not\s+₹?\d|माफ|नाही\s*₹?\d|नहीं\s*₹?\d)/i.test(text) && allSpans.length >= 2) {
    const corrected = allSpans[allSpans.length - 1];
    const entry = {
      draft_id: "draft_corr_1",
      type: "expense",
      amount_paise: corrected.amount_paise,
      currency: "INR",
      date: dateInfo.date,
      date_certainty: dateInfo.date_certainty,
      category: inferCategory(text),
      goal_ref: null,
      loan_ref: null,
      supporting_span: corrected.span,
      factual_status: "completed",
      cash_flow_effect: "outflow",
      selected: dateInfo.date_certainty !== "ambiguous",
      self_corrected_from_paise: allSpans[0].amount_paise,
    };
    return buildDraftResponse([entry], [], null, dateInfo);
  }

  // Case D: Pure "I almost spent ₹900" / avoided impulse (hypothetical, NEVER an expense!)
  if (/(almost\s+spent|nearly\s+spent|was\s+about\s+to\s+spend|skipped\s+buying|didn['’]?t\s+buy|जवळजवळ\s*खर्च|लगभग\s*खर्च)/i.test(text) && allSpans.length >= 1) {
    const amt = allSpans[0].amount_paise;
    const entry = {
      draft_id: "draft_avoid_1",
      type: "avoided_spend",
      amount_paise: amt,
      currency: "INR",
      date: dateInfo.date,
      date_certainty: dateInfo.date_certainty,
      category: inferCategory(text),
      goal_ref: defaultGoalId,
      loan_ref: null,
      supporting_span: text.slice(0, 120),
      factual_status: "hypothetical",
      cash_flow_effect: "none",
      selected: true,
    };
    const avoidedSummary = {
      amount_paise: amt,
      actual_paise: 0,
      alternative_paise: amt,
      category: entry.category,
      set_aside_up_to_paise: amt,
    };
    return buildDraftResponse([entry], [], avoidedSummary, dateInfo);
  }

  // Helper: detect future / planned tense in English, Marathi, Hindi
  const isPlannedFutureClause = (clauseStr, dInfo) => {
    const s = String(clauseStr || "");
    if (/\b(?:will|going\s+to|gonna|plan(?:ning)?\s+to|need\s+to|have\s+to|intend\s+to|scheduled\s+to|tomorrow|next\s+(?:week|month|monday|tuesday|wednesday|thursday|friday|saturday|sunday))\b/i.test(s)) {
      return true;
    }
    if (/(?:उद्या|देईन|भरीन|भरेन|करेन|घेईन|पाठवेन|दूंगा|दूँगा|दूँगी|दूंगी|करूंगा|करूँगा|करूंगी|भरूंगा|भरूँगा|खरीदूंगा|भेजूंगा)/.test(s)) {
      return true;
    }
    if (dInfo && dInfo.date && dInfo.date > todayIstIso(nowMs) && !/\b(?:paid|spent|bought|moved|transferred|received|got)\b/i.test(s)) {
      return true;
    }
    return false;
  };

  // Case E: Pure side-by-side comparison ("cab ₹320 vs bus ₹40", "2 trips, cab ₹320 versus bus ₹40", "₹50 bus vs ₹50 metro", "walk ₹0 vs cab ₹280")
  // Do NOT hijack multi-expense or actual-spend "instead of" sentences (e.g. "I spent ₹40 on bus and ₹150 on lunch instead of a ₹320 cab")
  const hasActualSpendInsteadOf =
    /(?:\b(?:instead\s+of|rather\s+than)\b|ऐवजी|के\s*बजाय|बजाय)/i.test(text) &&
    (allSpans.length >= 3 || /\b(?:spent|paid|bought|took)\b|(?:खर्च|दिले|दिए)/i.test(text));
  if (!hasActualSpendInsteadOf && /\b(?:vs\.?|versus|instead\s+of)\b/i.test(text) && allSpans.length >= 2) {
    const a = allSpans[0].amount_paise;
    const b = allSpans[1].amount_paise;
    const diff = Math.abs(a - b);
    const lower = Math.min(a, b);
    const higher = Math.max(a, b);
    const entry = {
      draft_id: "draft_cmp_1",
      type: "avoided_spend",
      amount_paise: diff,
      currency: "INR",
      date: dateInfo.date,
      date_certainty: dateInfo.date_certainty,
      category: inferCategory(text),
      goal_ref: defaultGoalId,
      loan_ref: null,
      supporting_span: text.slice(0, 120),
      factual_status: diff > 0 ? "hypothetical" : "completed",
      cash_flow_effect: "none",
      selected: diff > 0,
      per_trip: true,
    };
    const avoidedSummary = diff > 0
      ? {
          amount_paise: diff,
          actual_paise: lower,
          alternative_paise: higher,
          category: entry.category,
          set_aside_up_to_paise: diff,
          per_trip: true,
        }
      : null;
    return buildDraftResponse([entry], higher > lower ? [{
      label: "Higher-cost alternative",
      amount_paise: higher,
      factual_status: "hypothetical",
      category: entry.category,
      supporting_span: allSpans[0].span,
    }] : [], avoidedSummary, dateInfo);
  }

  // Case F: Multi-sentence / multi-clause utterance
  const entries = [];
  const hypotheticalAlternatives = [];
  let idx = 1;

  // Separate explicit "instead of / rather than / ऐवजी / के बजाय" alternative tail from actual spend clauses
  let actualTextPart = text;
  const insteadOfMatch = text.match(/^(.*?)\s+(?:instead\s+of|rather\s+than|के\s*बजाय|बजाय|ऐवजी)\s+(.+)$/i);
  if (insteadOfMatch) {
    actualTextPart = insteadOfMatch[1].trim();
    const altTail = insteadOfMatch[2].trim();
    const altSpans = extractMonetarySpans(altTail);
    for (const asp of altSpans) {
      hypotheticalAlternatives.push({
        label: /कॅब|कैब|टैक्सी|cab|taxi|uber|ola/i.test(altTail) ? "Cab alternative" : "Alternative option",
        amount_paise: asp.amount_paise,
        factual_status: "hypothetical",
        category: inferCategory(altTail),
        supporting_span: altTail.slice(0, 120),
      });
    }
  }

  const rawClauses = actualTextPart
    .split(/(?:[.।!?]+|\s+आणि\s+|\s+और\s+|\s+and\s+|,\s+)/i)
    .map((c) => c.trim())
    .filter(Boolean);

  const wholeUtterancePlanned = isPlannedFutureClause(actualTextPart, dateInfo);

  for (const clause of rawClauses) {
    const spans = extractMonetarySpans(clause);
    if (spans.length === 0) continue;

    const isHypotheticalAlt = /(असती\s*तर|असते\s*तर|लागले\s*असते|होता\s*तो|लगते|would\s+have\s+cost|would['’]?ve\s+cost|if\s+i\s+had\s+taken|instead\s+of\s+taking)/i.test(clause);
    if (isHypotheticalAlt) {
      hypotheticalAlternatives.push({
        label: /कॅब|कैब|टैक्सी|cab|taxi/i.test(clause) ? "Cab alternative" : "Alternative option",
        amount_paise: spans[0].amount_paise,
        factual_status: "hypothetical",
        category: inferCategory(clause),
        supporting_span: clause.slice(0, 120),
      });
      continue;
    }

    for (const sp of spans) {
      let type = "expense";
      let cashFlow = "outflow";
      let goalRef = null;
      let loanRef = null;
      let lenderConfirmed = null;

      if (/(refund|cashback|परतावा|वापस\s*मिला|returned)/i.test(clause)) {
        type = "refund";
        cashFlow = "inflow";
      } else if (/(salary|पगार|वेतन|income|credited|received\s+salary|bonus)/i.test(clause)) {
        type = "income";
        cashFlow = "inflow";
      } else if (/(extra\s+principal|prepay|prepayment|part\s*payment|मुद्दल)/i.test(clause)) {
        type = "extra_principal_payment";
        cashFlow = "outflow";
        lenderConfirmed = false;
      } else if (/(\bemi\b|हप्ता|किस्त|loan\s+installment)/i.test(clause)) {
        type = "emi_payment";
        cashFlow = "outflow";
      } else if (/(withdrew|withdrawal|took(?:\s+.{0,28}?)?\s+back|काढले|निकाले|वापस लिए)/i.test(clause) && (/took.*back/i.test(clause) || /(goal|goa|गोवा|गोव्या|emergency|buffer|savings|pot|लक्ष्य|बचत|घर|फोन|शिक्षण|education|phone|home)/i.test(clause))) {
        type = "goal_withdrawal";
        cashFlow = "inflow";
        goalRef = inferGoalRef(clause, defaultGoalId);
      } else if (/(moved|set\s*aside|transferred|shifted|put|बाजूला\s*ठेवले|अलग\s*रख[ेाी]|टाकले)/i.test(clause) && /(goal|goa|गोवा|गोव्या|emergency|buffer|home|phone|education|savings|pot|लक्ष्य|बचत|घर|फोन|शिक्षण)/i.test(clause)) {
        type = "goal_contribution";
        cashFlow = "transfer";
        goalRef = inferGoalRef(clause, defaultGoalId);
      } else if (/(self\s*transfer|own\s*account|between\s+my\s+accounts|transferred\s+to\s+my\s+bank)/i.test(clause)) {
        type = "own_account_transfer";
        cashFlow = "transfer";
      }

      const clausePlanned = wholeUtterancePlanned || isPlannedFutureClause(clause, dateInfo);
      const factualStatus = clausePlanned ? "planned" : "completed";
      entries.push({
        draft_id: "draft_" + (idx++),
        type,
        amount_paise: sp.amount_paise,
        currency: "INR",
        date: dateInfo.date,
        date_certainty: dateInfo.date_certainty,
        category: inferCategory(clause),
        goal_ref: goalRef,
        loan_ref: loanRef,
        lender_confirmed: lenderConfirmed,
        principal_interest_split: type === "emi_payment" ? null : undefined,
        supporting_span: clause.slice(0, 120),
        factual_status: factualStatus,
        cash_flow_effect: clausePlanned ? "none" : cashFlow,
        selected: !clausePlanned && dateInfo.date_certainty !== "ambiguous",
      });
    }
  }

  let avoidedSpendSummary = null;
  if (hypotheticalAlternatives.length > 0) {
    const alt = hypotheticalAlternatives[0];
    // A lunch cannot substitute for an unknown cab fare. Never invent a zero actual.
    const matches = entries.filter(e => e.type === "expense" && e.factual_status === "completed" && e.category === alt.category);
    const actualPaise = matches.length === 1 ? matches[0].amount_paise : null;
    const diffPaise = actualPaise === null || hypotheticalAlternatives.length !== 1 ? 0 : Math.max(0, alt.amount_paise - actualPaise);
    if (diffPaise > 0) {
      avoidedSpendSummary = {
        amount_paise: diffPaise,
        actual_paise: actualPaise,
        alternative_paise: alt.amount_paise,
        category: alt.category,
        set_aside_up_to_paise: diffPaise,
        label: "Reported difference for " + alt.category.toLowerCase() + ": ₹" + Math.round(diffPaise / 100).toLocaleString("en-IN"),
      };
    }
  }

  if (entries.length === 0 && hypotheticalAlternatives.length === 0) {
    return {
      ok: true,
      needs_clarification: true,
      clarification_reason: "missing_amount",
      clarification_question: "I couldn't find an INR amount in that note. Could you include the rupee amount?",
      can_commit: false,
      entries: [],
      hypothetical_alternatives: [],
      avoided_spend_summary: null,
      summary: { total_spent_paise: 0, total_income_paise: 0, amount_moved_paise: 0, avoided_spend_paise: 0 },
    };
  }

  return buildDraftResponse(entries, hypotheticalAlternatives, avoidedSpendSummary, dateInfo);
}

function buildDraftResponse(entries, hypotheticalAlternatives, avoidedSpendSummary, dateInfo) {
  const totalSpentPaise = entries
    .filter((e) => ["expense", "emi_payment", "extra_principal_payment"].includes(e.type) && e.factual_status === "completed")
    .reduce((acc, e) => acc + e.amount_paise, 0);
  const totalIncomePaise = entries
    .filter((e) => ["income", "refund"].includes(e.type) && e.factual_status === "completed")
    .reduce((acc, e) => acc + e.amount_paise, 0);
  const amountMovedPaise = entries
    .filter((e) => ["goal_contribution", "own_account_transfer"].includes(e.type) && e.factual_status === "completed")
    .reduce((acc, e) => acc + e.amount_paise, 0);
  const avoidedPaise = avoidedSpendSummary
    ? avoidedSpendSummary.amount_paise
    : entries.filter((e) => e.type === "avoided_spend").reduce((acc, e) => acc + e.amount_paise, 0);

  const needsClarification = dateInfo.date_certainty === "ambiguous";
  const committableCount = entries.filter(
    (e) =>
      e.type !== "scenario_question" &&
      e.factual_status !== "negated" &&
      e.factual_status !== "planned" &&
      e.factual_status !== "unclear" &&
      e.amount_paise > 0
  ).length;

  return {
    ok: true,
    needs_clarification: needsClarification,
    clarification_reason: needsClarification ? "ambiguous_date" : null,
    clarification_question: needsClarification ? dateInfo.ambiguous_reason : null,
    can_commit: !needsClarification && committableCount > 0,
    entries,
    hypothetical_alternatives: hypotheticalAlternatives,
    avoided_spend_summary: avoidedSpendSummary,
    summary: {
      total_spent_paise: totalSpentPaise,
      total_income_paise: totalIncomePaise,
      amount_moved_paise: amountMovedPaise,
      avoided_spend_paise: avoidedPaise,
      set_aside_cta_label: avoidedPaise > 0 ? "Set aside up to ₹" + Math.round(avoidedPaise / 100).toLocaleString("en-IN") : null,
    },
  };
}

export async function parseVoiceDraft(rawText, options = {}, apiKey = "") {
  const det = parseVoiceUtteranceDeterministic(rawText, options);
  if (!apiKey || options.skipLlm || det.needs_clarification || !det.ok) {
    return { ...det, parser_mode: apiKey && !options.skipLlm ? "deterministic_guarded" : "deterministic" };
  }
  try {
    const resp = await fetch(SARVAM_BASE + "/v2/chat/completions", {
      method: "POST",
      headers: {
        "api-subscription-key": apiKey,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: "sarvam-105b",
        temperature: 0.0,
        reasoning_effort: "none",
        max_tokens: 350,
        messages: [
          {
            role: "system",
            content: 'Classify the financial category for each extracted item in strict JSON: {"categories": ["Transport", ...]}. Never invent numbers or modify amounts.',
          },
          {
            role: "user",
            content: JSON.stringify({
              spans: det.entries.map((e) => e.supporting_span.slice(0, 60)),
            }),
          },
        ],
      }),
    });
    if (resp.ok) {
      const data = await resp.json();
      const content = data?.choices?.[0]?.message?.content || "";
      const m = content.match(/\{[\s\S]*\}/);
      if (m) {
        const parsed = JSON.parse(m[0]);
        if (Array.isArray(parsed.categories)) {
          det.entries.forEach((e, i) => {
            if (typeof parsed.categories[i] === "string" && parsed.categories[i].trim() && e.category === "General") {
              e.category = parsed.categories[i].trim().slice(0, 32);
            }
          });
        }
      }
      return { ...det, parser_mode: "sarvam_105b_validated" };
    }
  } catch {
    // Graceful fallback
  }
  return { ...det, parser_mode: "deterministic_fallback" };
}

const ensuredVoiceDbs = new WeakSet();

export async function ensureVoiceTables(db) {
  if (!db || ensuredVoiceDbs.has(db)) return;
  const stmts = [
    "CREATE TABLE IF NOT EXISTS voice_commit_batches (batch_id TEXT PRIMARY KEY, user_key TEXT NOT NULL, goal_id TEXT NOT NULL, provenance TEXT NOT NULL CHECK(provenance IN ('user_reported', 'simulated')), entry_count INTEGER NOT NULL DEFAULT 0, total_spent_paise INTEGER NOT NULL DEFAULT 0, avoided_spend_paise INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL DEFAULT (datetime('now')))",
    "CREATE TABLE IF NOT EXISTS voice_entries (id TEXT PRIMARY KEY, batch_id TEXT NOT NULL, user_key TEXT NOT NULL, goal_id TEXT NOT NULL, entry_type TEXT NOT NULL, amount_paise INTEGER NOT NULL CHECK(amount_paise >= 0), currency TEXT NOT NULL DEFAULT 'INR', entry_date TEXT NOT NULL, date_certainty TEXT NOT NULL DEFAULT 'exact', category TEXT NOT NULL DEFAULT 'General', cash_flow_effect TEXT NOT NULL, factual_status TEXT NOT NULL DEFAULT 'completed', provenance TEXT NOT NULL CHECK(provenance IN ('user_reported', 'simulated')), linked_ledger_id TEXT DEFAULT NULL, linked_decision_id TEXT DEFAULT NULL, linked_loan_id TEXT DEFAULT NULL, lender_confirmed INTEGER NOT NULL DEFAULT 0, note TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'active', parent_entry_id TEXT DEFAULT NULL, created_at TEXT NOT NULL DEFAULT (datetime('now')), updated_at TEXT NOT NULL DEFAULT (datetime('now')))",
  ];
  for (const sql of stmts) {
    await db.prepare(sql).run().catch(() => {});
  }
  ensuredVoiceDbs.add(db);
}

export async function commitVoiceDraftBatch(db, userKey, goalId, body = {}, options = {}) {
  await ensureVoiceTables(db);
  const provenance = serverProvenanceForUser(userKey);
  const batchId = String(body.batch_id || ("vbatch_" + crypto.randomUUID().slice(0, 14))).trim();
  const allowDuplicate = Boolean(body.allow_duplicate);
  const setAsideEnabled = Boolean(options.setAsideEnabled);
  if (setAsideEnabled) {
    await ensureSetAsideTables(db);
  }

  const existingBatch = await db
    .prepare("SELECT * FROM voice_commit_batches WHERE batch_id = ?")
    .bind(batchId)
    .first()
    .catch(() => null);
  if (existingBatch) {
    if (existingBatch.user_key !== userKey) {
      return { ok: false, status: 403, error: "Batch belongs to a different owner." };
    }
    const rows = await db
      .prepare("SELECT * FROM voice_entries WHERE batch_id = ? AND user_key = ?")
      .bind(batchId, userKey)
      .all()
      .catch(() => ({ results: [] }));
    return {
      ok: true,
      replayed: true,
      batch_id: batchId,
      committed_entries: rows?.results || [],
      avoided_spend_paise: existingBatch.avoided_spend_paise,
    };
  }

  const rawEntries = Array.isArray(body.entries) ? body.entries : [];
  const selected = rawEntries.filter(
    (e) =>
      e &&
      e.selected !== false &&
      e.type !== "scenario_question" &&
      e.factual_status !== "negated" &&
      e.factual_status !== "planned" &&
      e.factual_status !== "unclear"
  );
  if (selected.length === 0) {
    return { ok: false, status: 400, error: "No committable completed entries selected." };
  }

  const validated = [];
  for (const e of selected) {
    const type = String(e.type || "").trim();
    if (!PERMITTED_VOICE_TYPES.has(type) || type === "scenario_question") {
      return { ok: false, status: 400, error: "Unsupported or non-committable entry type: " + type };
    }
    const factualStatus = String(e.factual_status || "completed");
    if (factualStatus !== "completed" && !(factualStatus === "hypothetical" && type === "avoided_spend")) {
      return { ok: false, status: 400, error: "Hypothetical entries cannot be committed as completed transactions." };
    }
    const amountPaise = Math.round(Number(e.amount_paise ?? (Number(e.amount_inr || 0) * 100)));
    if (!Number.isFinite(amountPaise) || amountPaise <= 0 || amountPaise > MAX_VOICE_AMOUNT_PAISE) {
      return { ok: false, status: 400, error: "Every committed entry must have a valid INR amount between ₹0.01 and ₹10,00,000." };
    }
    if (e.date_certainty === "ambiguous") {
      return { ok: false, status: 400, error: "Resolve ambiguous dates before committing." };
    }
    const entryDate = /^\d{4}-\d{2}-\d{2}$/.test(String(e.date || "")) ? String(e.date) : todayIstIso();
    const category = String(e.category || "General").trim().slice(0, 40);
    const cashFlow = ["outflow", "inflow", "transfer", "none"].includes(e.cash_flow_effect)
      ? e.cash_flow_effect
      : (["income", "refund", "goal_withdrawal"].includes(type) ? "inflow" : (["goal_contribution", "own_account_transfer"].includes(type) ? "transfer" : (type === "avoided_spend" ? "none" : "outflow")));

    validated.push({
      type,
      amount_paise: amountPaise,
      entry_date: entryDate,
      date_certainty: String(e.date_certainty || "exact"),
      category,
      cash_flow_effect: cashFlow,
      factual_status: factualStatus,
      goal_id: String(e.goal_ref || goalId),
      loan_id: e.loan_ref ? String(e.loan_ref) : null,
      note: String(e.note || category).trim().slice(0, 80),
    });
  }

  if (!allowDuplicate) {
    const duplicates = [];
    for (const v of validated) {
      const dup = await db
        .prepare("SELECT id, entry_type, amount_paise, entry_date, category FROM voice_entries WHERE user_key = ? AND entry_type = ? AND amount_paise = ? AND entry_date = ? AND status = 'active' LIMIT 1")
        .bind(userKey, v.type, v.amount_paise, v.entry_date)
        .first()
        .catch(() => null);
      if (dup) duplicates.push(dup);
    }
    if (duplicates.length > 0) {
      return {
        ok: false,
        status: 409,
        duplicate_warning: true,
        duplicates,
        error: "A matching entry already exists for today. Confirm intentional repeat (allow_duplicate: true) to save again.",
      };
    }
  }

  // Pre-validate goal balances BEFORE queuing any writes (so empty-goal withdrawals are rejected atomically)
  const runningNetByGoal = new Map();
  if (setAsideEnabled) {
    const goalIdsNeeded = new Set(
      validated
        .filter((v) => v.type === "goal_contribution" || v.type === "goal_withdrawal")
        .map((v) => v.goal_id)
    );
    for (const gid of goalIdsNeeded) {
      const ledgerRes = await db
        .prepare("SELECT entry_type, amount_paise FROM set_aside_ledger WHERE user_key = ? AND goal_id = ?")
        .bind(userKey, gid)
        .all()
        .catch(() => ({ results: [] }));
      runningNetByGoal.set(gid, computeNetLedgerPaise(ledgerRes?.results || []));
    }
  }

  const totalSpentPaise = validated
    .filter((v) => ["expense", "emi_payment", "extra_principal_payment"].includes(v.type))
    .reduce((acc, v) => acc + v.amount_paise, 0);
  const avoidedPaise = Math.max(
    0,
    Math.round(Number(body.avoided_spend_paise || 0)) ||
      validated.filter((v) => v.type === "avoided_spend").reduce((acc, v) => acc + v.amount_paise, 0)
  );

  // Single atomic transaction boundary: batch record + ledger movements + voice entries
  const stmts = [
    db
      .prepare("INSERT INTO voice_commit_batches (batch_id, user_key, goal_id, provenance, entry_count, total_spent_paise, avoided_spend_paise) VALUES (?, ?, ?, ?, ?, ?, ?)")
      .bind(batchId, userKey, goalId, provenance, validated.length, totalSpentPaise, avoidedPaise),
  ];

  const committed = [];
  for (let i = 0; i < validated.length; i++) {
    const v = validated[i];
    let entryId = "ve_" + crypto.randomUUID().slice(0, 12);
    let linkedLedgerId = null;

    if (setAsideEnabled && v.type === "goal_contribution") {
      const ledgerId = "sal_" + crypto.randomUUID().slice(0, 12);
      const idemKey = "voice_" + batchId + "_" + i;
      linkedLedgerId = ledgerId;
      entryId = ledgerId;
      runningNetByGoal.set(v.goal_id, (runningNetByGoal.get(v.goal_id) || 0) + v.amount_paise);
      stmts.push(
        db
          .prepare(
            "INSERT INTO set_aside_ledger (id, user_key, goal_id, entry_type, amount_paise, currency, provenance, source, idempotency_key, note) VALUES (?, ?, ?, 'contribution', ?, 'INR', ?, 'self_transfer', ?, ?)"
          )
          .bind(ledgerId, userKey, v.goal_id, v.amount_paise, provenance, idemKey, v.note)
      );
    } else if (setAsideEnabled && v.type === "goal_withdrawal") {
      const available = runningNetByGoal.get(v.goal_id) || 0;
      if (v.amount_paise > available) {
        return {
          ok: false,
          status: 409,
          error: "Withdrawal cannot exceed current net set-aside balance (negative balance prevented).",
        };
      }
      const ledgerId = "sal_" + crypto.randomUUID().slice(0, 12);
      const idemKey = "voice_wd_" + batchId + "_" + i;
      linkedLedgerId = ledgerId;
      entryId = ledgerId;
      runningNetByGoal.set(v.goal_id, available - v.amount_paise);
      stmts.push(
        db
          .prepare(
            "INSERT INTO set_aside_ledger (id, user_key, goal_id, entry_type, amount_paise, currency, provenance, source, idempotency_key, note) VALUES (?, ?, ?, 'withdrawal', ?, 'INR', ?, 'self_transfer', ?, ?)"
          )
          .bind(ledgerId, userKey, v.goal_id, v.amount_paise, provenance, idemKey, v.note)
      );
    }

    stmts.push(
      db
        .prepare("INSERT INTO voice_entries (id, batch_id, user_key, goal_id, entry_type, amount_paise, currency, entry_date, date_certainty, category, cash_flow_effect, factual_status, provenance, linked_ledger_id, linked_loan_id, lender_confirmed, note, status) VALUES (?, ?, ?, ?, ?, ?, 'INR', ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, 'active')")
        .bind(entryId, batchId, userKey, v.goal_id, v.type, v.amount_paise, v.entry_date, v.date_certainty, v.category, v.cash_flow_effect, v.factual_status, provenance, linkedLedgerId, v.loan_id, v.note)
    );

    committed.push({
      id: entryId,
      batch_id: batchId,
      entry_type: v.type,
      amount_paise: v.amount_paise,
      entry_date: v.entry_date,
      category: v.category,
      cash_flow_effect: v.cash_flow_effect,
      linked_ledger_id: linkedLedgerId,
      lender_confirmed: 0,
      provenance,
    });
  }

  try {
    await db.batch(stmts);
  } catch (err) {
    return {
      ok: false,
      status: 500,
      error: "Atomic voice commit failed and was rolled back: " + (err?.message || "database error"),
    };
  }

  return {
    ok: true,
    replayed: false,
    batch_id: batchId,
    committed_entries: committed,
    total_spent_paise: totalSpentPaise,
    avoided_spend_paise: avoidedPaise,
    set_aside_cta_label: avoidedPaise > 0 ? "Set aside up to ₹" + Math.round(avoidedPaise / 100).toLocaleString("en-IN") : null,
  };
}

export async function correctVoiceEntry(db, userKey, body = {}) {
  await ensureVoiceTables(db);
  const entryId = body.entry_id ? String(body.entry_id).trim() : null;

  if (!entryId) {
    const candidates = await db
      .prepare("SELECT id, entry_type, amount_paise, entry_date, category, note FROM voice_entries WHERE user_key = ? AND status = 'active' ORDER BY created_at DESC LIMIT 10")
      .bind(userKey)
      .all()
      .catch(() => ({ results: [] }));
    const list = candidates?.results || [];
    if (list.length !== 1) {
      return {
        ok: false,
        status: 409,
        needs_disambiguation: true,
        candidates: list,
        error: "Multiple entries exist — please choose which specific entry to update before applying a correction.",
      };
    }
    body = { ...body, entry_id: list[0].id };
  }

  const target = await db
    .prepare("SELECT * FROM voice_entries WHERE id = ? AND user_key = ? AND status = 'active'")
    .bind(body.entry_id, userKey)
    .first()
    .catch(() => null);
  if (!target) {
    return { ok: false, status: 404, error: "Active voice entry not found for this owner." };
  }

  const newAmountPaise = Math.round(Number(body.new_amount_paise ?? (Number(body.new_amount_inr || 0) * 100)));
  if (!Number.isFinite(newAmountPaise) || newAmountPaise <= 0 || newAmountPaise > MAX_VOICE_AMOUNT_PAISE) {
    return { ok: false, status: 400, error: "New amount must be a valid positive INR value." };
  }
  const newCategory = String(body.new_category || target.category).trim().slice(0, 40);
  const replacementId = "ve_" + crypto.randomUUID().slice(0, 12);

  const stmts = [];
  let linkedCorrectionId = null;

  // If this voice entry is linked to a set_aside_ledger goal movement, post an audited correction atomically
  if (target.linked_ledger_id && (target.entry_type === "goal_contribution" || target.entry_type === "goal_withdrawal")) {
    await ensureSetAsideTables(db);
    const oldAmountPaise = Math.round(Number(target.amount_paise || 0));
    const deltaPaise =
      target.entry_type === "goal_contribution"
        ? newAmountPaise - oldAmountPaise
        : oldAmountPaise - newAmountPaise;

    if (deltaPaise !== 0) {
      const ledgerRes = await db
        .prepare("SELECT entry_type, amount_paise FROM set_aside_ledger WHERE user_key = ? AND goal_id = ?")
        .bind(userKey, target.goal_id)
        .all()
        .catch(() => ({ results: [] }));
      const currentNet = computeNetLedgerPaise(ledgerRes?.results || []);
      if (currentNet + deltaPaise < 0) {
        return {
          ok: false,
          status: 409,
          error: "Correction would result in a negative net set-aside balance.",
        };
      }
      linkedCorrectionId = "sal_cor_" + crypto.randomUUID().slice(0, 10);
      const corrIdemKey = "voice_cor_" + target.id + "_" + replacementId;
      const corrNote = String(body.note || ("Corrected voice " + target.entry_type + " in Lekha only")).slice(0, 120);
      stmts.push(
        db
          .prepare(
            "INSERT INTO set_aside_ledger (id, user_key, goal_id, entry_type, amount_paise, currency, provenance, source, idempotency_key, parent_entry_id, note) VALUES (?, ?, ?, 'correction', ?, 'INR', ?, 'manual_correction', ?, ?, ?)"
          )
          .bind(linkedCorrectionId, userKey, target.goal_id, deltaPaise, target.provenance, corrIdemKey, target.linked_ledger_id, corrNote)
      );
    }
  }

  stmts.push(
    db
      .prepare("UPDATE voice_entries SET status = 'corrected', updated_at = datetime('now') WHERE id = ? AND user_key = ?")
      .bind(target.id, userKey),
    db
      .prepare("INSERT INTO voice_entries (id, batch_id, user_key, goal_id, entry_type, amount_paise, currency, entry_date, date_certainty, category, cash_flow_effect, factual_status, provenance, linked_ledger_id, linked_loan_id, lender_confirmed, note, status, parent_entry_id) VALUES (?, ?, ?, ?, ?, ?, 'INR', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'active', ?)")
      .bind(replacementId, target.batch_id, userKey, target.goal_id, target.entry_type, newAmountPaise, target.entry_date, target.date_certainty, newCategory, target.cash_flow_effect, target.factual_status, target.provenance, target.linked_ledger_id, target.linked_loan_id, target.lender_confirmed, String(body.note || target.note).slice(0, 80), target.id)
  );

  try {
    await db.batch(stmts);
  } catch (err) {
    return {
      ok: false,
      status: 500,
      error: "Atomic voice correction failed and was rolled back: " + (err?.message || "database error"),
    };
  }

  return {
    ok: true,
    corrected_from_id: target.id,
    new_entry_id: replacementId,
    new_amount_paise: newAmountPaise,
    linked_ledger_correction_id: linkedCorrectionId,
    note: "Updated in Lekha only — never reverses any real bank transfer.",
  };
}

export async function listVoiceEntries(db, userKey, limit = 25) {
  await ensureVoiceTables(db);
  const res = await db
    .prepare("SELECT * FROM voice_entries WHERE user_key = ? AND status = 'active' ORDER BY created_at DESC LIMIT ?")
    .bind(userKey, Math.max(1, Math.min(50, limit)))
    .all()
    .catch(() => ({ results: [] }));
  return res?.results || [];
}

// Month-to-date cash flow is independent of the 20-row Activity feed.
export async function monthFlow(db,userKey,now=Date.now()){
  const day=todayIstIso(now);
  const month=day.slice(0,7);
  await ensureVoiceTables(db);
  const totals=await db.prepare(`SELECT COUNT(*) AS count,
    COALESCE(SUM(CASE WHEN entry_type='income' THEN amount_paise ELSE 0 END),0) AS income,
    COALESCE(SUM(CASE WHEN entry_type='expense' THEN amount_paise ELSE 0 END),0) AS spent,
    COALESCE(SUM(CASE WHEN entry_type IN ('emi_payment','extra_principal_payment') THEN amount_paise ELSE 0 END),0) AS emi
    FROM voice_entries WHERE user_key=? AND status='active' AND factual_status='completed'
    AND entry_date BETWEEN ? AND ?`).bind(userKey,month+'-01',day).first();
  return {month,...totals};
}
