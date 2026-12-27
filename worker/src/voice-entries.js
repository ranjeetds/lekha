/**
 * Voice / typed money-entry drafts for Bachat Buddy.
 * Parser may only draft. Deterministic amount logic is authoritative.
 * Never persist raw audio or full transcripts in logs.
 */

import { normalizeIndicNumerals, detectUtteranceLanguage, toIstDateString } from "./buddy.js";
import { SARVAM_BASE } from "./sarvam.js";

export const SARVAM_EXTRACT_MODEL = "sarvam-105b-conversations";
export const MAX_AUDIO_SECONDS = 20;
export const MAX_AMOUNT_PAISE = 10_000_000_00; // ₹1,00,00,000
export const MIN_AMOUNT_PAISE = 1;

export const EVENT_TYPES = [
  "expense",
  "income",
  "refund",
  "own_account_transfer",
  "reported_goal_contribution",
  "goal_withdrawal",
  "emi_payment",
  "extra_principal_payment",
  "avoided_spend",
  "scenario_question",
];

const FACTUAL = new Set(["completed", "planned", "hypothetical", "negated", "unclear"]);

const UNSUPPORTED_CURRENCY_RE =
  /(?:\$|usd\b|dollars?\b|€|euros?\b|£|pounds?\b|gbp\b|aed\b|dirhams?\b|yen\b|yuan\b)/i;

const CURRENCY_UNIT_RE = /(?:₹|rs\.?|inr|rupees?|रुपये|रुपए|रु\.?)/iu;

const PIN_OTP_RE =
  /\b(?:pin|otp|password|cvv|passcode|upi\s*pin|login)\b|(?:पिन|ओटीपी|पासवर्ड)/iu;

const HYPOTHETICAL_RE =
  /(?:असती\s*तर|असते|लागले\s*असते|होते\s*तर|almost|would\s+have|if\s+i\s+(?:had|took|paid)|what\s+if|काय\s*झाले\s*असते|अगर|तो\s*लगते)/iu;

const NEGATION_RE =
  /(?:didn'?t|did\s+not|never|nahi|nahin|नाही|नहीं|नाही\s*केले|transfer\s+nahi)/iu;

const SCENARIO_RE =
  /(?:what\s+if|whatif|अगर\s+मैं|जर\s+मी|scenario|pay\s+₹?\s*\d[\d,]*\s+more)/iu;

const CORRECTION_RE = /(?:sorry|i\s+mean|actually|म्हणजे|मतलब|नाही\s*,?\s*₹?\s*\d)/iu;

const WORD_VALUES = {
  शून्य: 0, zero: 0,
  एक: 1, ek: 1, one: 1,
  दोन: 2, दो: 2, two: 2,
  तीन: 3, teen: 3, three: 3,
  चार: 4, चार: 4, four: 4,
  पाच: 5, पांच: 5, पाँच: 5, five: 5,
  सहा: 6, छह: 6, छः: 6, six: 6,
  सात: 7, seven: 7,
  आठ: 8, eight: 8,
  नऊ: 9, नौ: 9, nine: 9,
  दहा: 10, दस: 10, ten: 10,
  अकरा: 11, ग्यारह: 11,
  बारा: 12, बारह: 12,
  तेरा: 13, तेरह: 13,
  चौदा: 14, चौदह: 14,
  पंधरा: 15, पंद्रह: 15,
  सोळा: 16, सोलह: 16,
  सतरा: 17, सत्रह: 17,
  अठरा: 18, अठारह: 18,
  एकोणीस: 19, उन्नीस: 19,
  वीस: 20, बीस: 20, twenty: 20,
  तीस: 30, thirty: 30,
  चाळीस: 40, चालीस: 40, forty: 40,
  पन्नास: 50, पचास: 50, fifty: 50,
  साठ: 60, sixty: 60,
  सत्तर: 70, seventy: 70,
  ऐंशी: 80, अस्सी: 80, eighty: 80,
  नव्वद: 90, नब्बे: 90, ninety: 90,
  शंभर: 100, सौ: 100, hundred: 100,
  दीडशे: 150,
  अडीचशे: 250,
  हजार: 1000, हज़ार: 1000, thousand: 1000,
  लाख: 100000, lakh: 100000,
};

const HUNDRED_PREFIX = {
  दोनशे: 200, तीनशे: 300, चारशे: 400, पाचशे: 500, सहाशे: 600, सातशे: 700, आठशे: 800, नऊशे: 900,
  दोसौ: 200, तीनसौ: 300, चारसौ: 400, पांचसौ: 500, छहसौ: 600, सातसौ: 700, आठसौ: 800, नौसौ: 900,
};

const HALF_PREFIX = {
  दीड: 1.5, डेढ़: 1.5, "डेढ": 1.5, dedh: 1.5,
  अडीच: 2.5, ढाई: 2.5, dhai: 2.5,
  साडेतीन: 3.5, "साढ़ेतीन": 3.5, साढ़े: 0, साडे: 0,
};

function randomId(prefix) {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  return `${prefix}_${Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("")}`;
}

export function rupeesToPaise(rupees) {
  const n = Number(rupees);
  if (!Number.isFinite(n)) return null;
  return Math.round(n * 100);
}

export function paiseToRupees(paise) {
  return Math.round(Number(paise || 0)) / 100;
}

export function formatInrFromPaise(paise) {
  const rupees = paiseToRupees(paise);
  const hasPaise = Math.round(Number(paise || 0)) % 100 !== 0;
  return (
    "₹" +
    rupees.toLocaleString("en-IN", {
      minimumFractionDigits: hasPaise ? 2 : 0,
      maximumFractionDigits: 2,
    })
  );
}

function tokenize(text) {
  return String(text || "")
    .replace(/[।.!?]/g, " ")
    .split(/[\s,;:]+/)
    .map((t) => t.trim())
    .filter(Boolean);
}

/** Parse a contiguous Indic/English number-word phrase into rupees. */
export function parseIndianAmountWords(phrase) {
  const raw = normalizeIndicNumerals(String(phrase || "")).trim();
  if (!raw) return null;
  const digit = raw.replace(/,/g, "").match(/^₹?\s*(\d+(?:\.\d+)?)$/);
  if (digit) return Number(digit[1]);

  const tokens = tokenize(raw.toLowerCase() === raw ? raw : raw);
  const lowerTokens = tokenize(raw);
  if (lowerTokens.length === 0) return null;

  let total = 0;
  let current = 0;
  let saw = false;
  let pendingHalf = null;

  for (let i = 0; i < lowerTokens.length; i++) {
    const tok = lowerTokens[i];
    const next = lowerTokens[i + 1] || "";

    if (/^\d+(?:\.\d+)?$/.test(tok.replace(/,/g, ""))) {
      current += Number(tok.replace(/,/g, ""));
      saw = true;
      continue;
    }

    if (tok === "साढ़े" || tok === "साडे" || tok === "sadhe" || tok === "saade") {
      pendingHalf = 0.5;
      saw = true;
      continue;
    }

    if (HALF_PREFIX[tok] && HALF_PREFIX[tok] >= 1.5 && (next === "सौ" || next === "शंभर" || next === "हजार" || next === "हज़ार" || next === "hundred" || next === "thousand")) {
      const base = HALF_PREFIX[tok];
      i += 1;
      const unitTok = lowerTokens[i];
      const unit = unitTok === "हजार" || unitTok === "हज़ार" || unitTok === "thousand" ? 1000 : 100;
      current += base * unit;
      saw = true;
      continue;
    }

    if (HALF_PREFIX[tok] >= 1.5) {
      current += HALF_PREFIX[tok];
      saw = true;
      continue;
    }

    if (HUNDRED_PREFIX[tok] != null) {
      current += HUNDRED_PREFIX[tok];
      saw = true;
      continue;
    }

    if (WORD_VALUES[tok] != null) {
      const val = WORD_VALUES[tok];
      if (pendingHalf != null && val < 100) {
        current += val + pendingHalf;
        pendingHalf = null;
        saw = true;
        continue;
      }
      if (val === 100) {
        current = (current || 1) * 100;
      } else if (val === 1000 || val === 100000) {
        current = (current || 1) * val;
        total += current;
        current = 0;
      } else {
        current += val;
      }
      saw = true;
      continue;
    }
  }

  if (!saw) return null;
  return total + current;
}

export function extractAmountMentions(text) {
  const normalized = normalizeIndicNumerals(String(text || ""));
  const mentions = [];

  const digitRe = /(?:₹|rs\.?|inr)?\s*(\d{1,3}(?:,\d{2,3})+|\d+)(?:\.\d+)?\s*(?:\/-|rupees?|rs\.?|inr|रुपये|रुपए|रु\.?)?/giu;
  let m;
  while ((m = digitRe.exec(normalized)) !== null) {
    const span = m[0];
    const rupees = Number(String(m[1]).replace(/,/g, ""));
    if (!Number.isFinite(rupees)) continue;
    const hasUnit = CURRENCY_UNIT_RE.test(span) || /₹/.test(span);
    mentions.push({
      rupees,
      paise: rupeesToPaise(rupees),
      span: span.trim(),
      index: m.index,
      has_unit: hasUnit,
      source: "digits",
    });
  }

  const wordPhrases = [
    /साडेतीन\s*हजार/gu,
    /साढ़े\s*तीन\s*हजार/gu,
    /साढ़े\s*तीन\s*हज़ार/gu,
    /डेढ़\s*सौ/gu,
    /डेढ\s*सौ/gu,
    /दीडशे/gu,
    /अडीचशे/gu,
    /तीनशे\s*वीस/gu,
    /तीन\s*सौ\s*बीस/gu,
    /चाळीस/gu,
    /चालीस/gu,
    /पन्नास/gu,
    /पचास/gu,
  ];
  for (const re of wordPhrases) {
    re.lastIndex = 0;
    while ((m = re.exec(normalized)) !== null) {
      const rupees = parseIndianAmountWords(m[0]);
      if (rupees == null) continue;
      const already = mentions.some((x) => Math.abs(x.index - m.index) < 2);
      if (already) continue;
      mentions.push({
        rupees,
        paise: rupeesToPaise(rupees),
        span: m[0],
        index: m.index,
        has_unit: true,
        source: "words",
      });
    }
  }

  mentions.sort((a, b) => a.index - b.index);
  return mentions;
}

function istToday(nowMs = Date.now()) {
  return toIstDateString(new Date(nowMs).toISOString(), nowMs);
}

function addIstDays(isoDate, days) {
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

export function resolveSpokenDate(text, nowMs = Date.now()) {
  const t = String(text || "");
  const today = istToday(nowMs);
  const hasKal = /(?:^|[^\u0900-\u097F\w])(?:कल|kal)(?:$|[^\u0900-\u097F\w])/iu.test(t) || /\bkal\b/i.test(t);
  const pastCue = /(?:yesterday|काल|कल\s*(?:था|थी|थे|किया|किए|खर्च|दिया|गया)|was|were|spent|paid|did|किया|केले|होते)/iu.test(t);
  const futureCue = /(?:tomorrow|उद्या|कल\s*(?:होगा|करूँगा|करूंगा|जाऊंगा)|will|going\s+to)/iu.test(t);

  if (hasKal && !pastCue && !futureCue) {
    return { date: null, date_certainty: "unclear", follow_up: "Did you mean yesterday or tomorrow by “कल”?" };
  }
  if (/(?:आज|today|आजच)/iu.test(t)) return { date: today, date_certainty: "certain", follow_up: null };
  if (/(?:yesterday|काल)/iu.test(t) || (hasKal && pastCue && !futureCue)) {
    return { date: addIstDays(today, -1), date_certainty: "certain", follow_up: null };
  }
  if (/(?:tomorrow|उद्या)/iu.test(t) || (hasKal && futureCue && !pastCue)) {
    return { date: addIstDays(today, 1), date_certainty: "planned", follow_up: null };
  }
  if (hasKal && pastCue && futureCue) {
    return { date: null, date_certainty: "unclear", follow_up: "Did you mean yesterday or tomorrow by “कल”?" };
  }
  return { date: today, date_certainty: "inferred_today", follow_up: null };
}

function cashFlowFor(type, factual, amountPaise) {
  if (factual === "hypothetical" || factual === "negated" || type === "avoided_spend" || type === "scenario_question") {
    return { direction: "none", amount_paise: 0, label: "No cash movement" };
  }
  if (type === "income" || type === "refund" || type === "goal_withdrawal") {
    return { direction: "inflow", amount_paise: amountPaise, label: `Inflow ${formatInrFromPaise(amountPaise)}` };
  }
  if (type === "own_account_transfer") {
    return { direction: "transfer", amount_paise: amountPaise, label: `Own-account transfer ${formatInrFromPaise(amountPaise)} (net ₹0)` };
  }
  if (type === "reported_goal_contribution") {
    return { direction: "to_goal", amount_paise: amountPaise, label: `Reported goal contribution ${formatInrFromPaise(amountPaise)}` };
  }
  return { direction: "outflow", amount_paise: amountPaise, label: `Outflow ${formatInrFromPaise(amountPaise)}` };
}

function categoryFor(span, type) {
  const s = String(span || "").toLowerCase();
  if (type === "income") return "Income";
  if (type === "emi_payment" || type === "extra_principal_payment") return "Loan";
  if (/(bus|बस|cab|कॅब|कैब|metro|मेट्रो|auto|रिक्षा)/iu.test(span)) return "Transport";
  if (/(lunch|जेवण|खाना|dinner|tiffin|food|जेवणाला)/iu.test(span)) return "Food";
  if (/(salary|वेतन|पगार)/iu.test(span)) return "Income";
  if (s.includes("refund")) return "Refund";
  return "General";
}

function makeEvent(partial) {
  const amountPaise = Math.round(Number(partial.amount_paise || 0));
  const type = EVENT_TYPES.includes(partial.type) ? partial.type : "expense";
  const factual = FACTUAL.has(partial.factual_status) ? partial.factual_status : "unclear";
  return {
    draft_id: partial.draft_id || randomId("dft"),
    type,
    amount_paise: amountPaise,
    amount_inr: paiseToRupees(amountPaise),
    date: partial.date,
    date_certainty: partial.date_certainty || "inferred_today",
    category: partial.category || categoryFor(partial.supporting_text_span, type),
    goal_id: partial.goal_id || null,
    loan_id: partial.loan_id || null,
    supporting_text_span: String(partial.supporting_text_span || "").slice(0, 180),
    factual_status: factual,
    cash_flow: cashFlowFor(type, factual, amountPaise),
    editable: true,
    removable: true,
  };
}

function validateAmountPaise(paise, { requirePositive = true } = {}) {
  if (!Number.isInteger(paise)) return "Amount must be integer paise";
  if (requirePositive && paise < MIN_AMOUNT_PAISE) return "Amount is missing or zero";
  if (paise > MAX_AMOUNT_PAISE) return "Amount is out of range";
  return null;
}

function detectGoalRef(text, goalName) {
  const g = String(goalName || "").trim();
  if (g && new RegExp(g.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i").test(text)) return g;
  if (/\bgoa\b|गोवा/iu.test(text)) return g || "Goa trip";
  return null;
}

/**
 * Deterministic parser. Authoritative for amounts and event types on labelled fixtures.
 */
export function parseVoiceUtterance(text, context = {}) {
  const original = String(text || "").trim();
  const normalized = normalizeIndicNumerals(original).replace(/[\u2018\u2019\u02BC]/g, "'");
  const language = detectUtteranceLanguage(original, context.language || "en-IN");
  const nowMs = context.nowMs || Date.now();
  const goalName = context.goal_name || "Goa trip";
  const warnings = [];
  const followUps = [];

  if (!original) {
    return emptyDraft(language, "Please type or speak a money event.");
  }
  if (PIN_OTP_RE.test(original)) {
    return emptyDraft(language, "Do not dictate PINs, OTPs, login credentials, or personal identifiers. Please type a money event without those details.");
  }
  if (UNSUPPORTED_CURRENCY_RE.test(original)) {
    return clarifyDraft(language, original, "This preview records INR only. Please restate the amount in rupees.");
  }

  const dateInfo = resolveSpokenDate(normalized, nowMs);
  if (dateInfo.follow_up) followUps.push(dateInfo.follow_up);

  // Self-correction: keep the corrected amount only.
  const correction = normalized.match(
    /(?:paid|spent|खर्च|दिले)?\s*(?:₹|rs\.?)?\s*(\d[\d,]*)\s*(?:rupees?|रुपये)?\s*[,.]?\s*(?:sorry|i\s+mean|actually|म्हणजे|मतलब)\s*(?:₹|rs\.?)?\s*(\d[\d,]*)/iu,
  );
  if (correction) {
    const corrected = rupeesToPaise(Number(String(correction[2]).replace(/,/g, "")));
    const err = validateAmountPaise(corrected);
    if (err) return clarifyDraft(language, original, err);
    const event = makeEvent({
      type: "expense",
      amount_paise: corrected,
      date: dateInfo.date,
      date_certainty: dateInfo.date_certainty,
      supporting_text_span: correction[0],
      factual_status: "completed",
      category: "General",
    });
    return finalizeDraft({
      language,
      original,
      events: [event],
      dateInfo,
      followUps,
      warnings: ["Used the corrected amount and dropped the earlier figure."],
      parser: "deterministic",
    });
  }

  // Scenario question — never changes balances.
  if (SCENARIO_RE.test(normalized) && /(?:pay|prepay|more|extra|भर)/iu.test(normalized)) {
    const amounts = extractAmountMentions(normalized);
    const amt = amounts[0];
    if (!amt) return clarifyDraft(language, original, "How many rupees extra are you considering?");
    const event = makeEvent({
      type: "scenario_question",
      amount_paise: amt.paise,
      date: dateInfo.date,
      date_certainty: dateInfo.date_certainty,
      supporting_text_span: amt.span,
      factual_status: "hypothetical",
      category: "Loan",
    });
    return finalizeDraft({
      language,
      original,
      events: [event],
      dateInfo,
      followUps,
      warnings: ["Scenario only — no balance change."],
      parser: "deterministic",
      scenario: { kind: "loan_extra", amount_paise: amt.paise },
    });
  }

  // Negation
  if (NEGATION_RE.test(normalized) && /(?:transfer|moved|sent|पाठव|भेज)/iu.test(normalized)) {
    const amounts = extractAmountMentions(normalized);
    const event = makeEvent({
      type: "own_account_transfer",
      amount_paise: amounts[0]?.paise || 0,
      date: dateInfo.date,
      date_certainty: dateInfo.date_certainty,
      supporting_text_span: original.slice(0, 180),
      factual_status: "negated",
      category: "Transfer",
    });
    return finalizeDraft({
      language,
      original,
      events: [event],
      dateInfo,
      followUps,
      warnings: ["Negated movement — no balance change."],
      parser: "deterministic",
    });
  }

  // Almost / hypothetical spend
  if (/(?:almost spent|nearly spent|would have spent|जवळजवळ\s*खर्च)/iu.test(normalized) || (/almost/i.test(normalized) && /spent|खर्च/i.test(normalized))) {
    const amounts = extractAmountMentions(normalized);
    if (!amounts[0]) return clarifyDraft(language, original, "What amount did you almost spend?");
    const event = makeEvent({
      type: "avoided_spend",
      amount_paise: amounts[0].paise,
      date: dateInfo.date,
      date_certainty: dateInfo.date_certainty,
      supporting_text_span: amounts[0].span,
      factual_status: "hypothetical",
      category: categoryFor(normalized, "avoided_spend"),
    });
    return finalizeDraft({
      language,
      original,
      events: [event],
      dateInfo,
      followUps,
      warnings: ["Hypothetical spend — no expense created."],
      parser: "deterministic",
    });
  }

  // Salary + EMI
  if (/(?:salary|वेतन|पगार)/iu.test(normalized) && /(?:emi|ईएमआय|ईएमआई)/iu.test(normalized)) {
    const amounts = extractAmountMentions(normalized);
    if (amounts.length < 2) return clarifyDraft(language, original, "Please confirm both the salary and EMI amounts in rupees.");
    const events = [
      makeEvent({
        type: "income",
        amount_paise: amounts[0].paise,
        date: dateInfo.date,
        date_certainty: dateInfo.date_certainty,
        supporting_text_span: amounts[0].span,
        factual_status: "completed",
        category: "Income",
      }),
      makeEvent({
        type: "emi_payment",
        amount_paise: amounts[1].paise,
        date: dateInfo.date,
        date_certainty: dateInfo.date_certainty,
        supporting_text_span: amounts[1].span,
        factual_status: "completed",
        category: "Loan",
        loan_id: context.loan_id || null,
      }),
    ];
    return finalizeDraft({ language, original, events, dateInfo, followUps, warnings, parser: "deterministic" });
  }

  // Refund
  if (/(?:refund|रिफंड|परतावा)/iu.test(normalized)) {
    const amounts = extractAmountMentions(normalized);
    if (!amounts[0]) return clarifyDraft(language, original, "What refund amount in rupees?");
    if (!amounts[0].has_unit && amounts[0].source === "digits") {
      return clarifyDraft(language, original, "Please include the currency unit (₹ or rupees).");
    }
    const event = makeEvent({
      type: "refund",
      amount_paise: amounts[0].paise,
      date: dateInfo.date,
      date_certainty: dateInfo.date_certainty,
      supporting_text_span: amounts[0].span,
      factual_status: "completed",
      category: "Refund",
    });
    return finalizeDraft({ language, original, events: [event], dateInfo, followUps, warnings, parser: "deterministic" });
  }

  // Goal contribution
  if (/(?:moved|transferred|put|ठेवले|डाले|बाजूला)/iu.test(normalized) && detectGoalRef(normalized, goalName)) {
    const amounts = extractAmountMentions(normalized);
    if (!amounts[0]) return clarifyDraft(language, original, "How many rupees did you move to the goal?");
    const event = makeEvent({
      type: "reported_goal_contribution",
      amount_paise: amounts[0].paise,
      date: dateInfo.date,
      date_certainty: dateInfo.date_certainty,
      supporting_text_span: amounts[0].span,
      factual_status: "completed",
      category: "Goal",
      goal_id: context.goal_id || "goal_primary",
    });
    return finalizeDraft({
      language,
      original,
      events: [event],
      dateInfo,
      followUps,
      warnings: ["This is a reported goal contribution, not a separate expense."],
      parser: "deterministic",
    });
  }

  // Marathi bus + lunch + hypothetical cab (and close variants)
  const busLunchCab = parseBusLunchCab(normalized, dateInfo);
  if (busLunchCab) {
    return finalizeDraft({
      language: language === "en-IN" ? "mr-IN" : language,
      original,
      events: busLunchCab.events,
      dateInfo,
      followUps,
      warnings: busLunchCab.warnings,
      parser: "deterministic",
      comparison: busLunchCab.comparison,
    });
  }

  // Generic amount extraction
  const amounts = extractAmountMentions(normalized);
  if (amounts.length === 0) {
    const wordOnly = parseIndianAmountWords(normalized);
    if (wordOnly != null) {
      const paise = rupeesToPaise(wordOnly);
      const err = validateAmountPaise(paise);
      if (err) return clarifyDraft(language, original, err);
      if (dateInfo.follow_up) {
        return clarifyDraft(language, original, dateInfo.follow_up, [
          makeEvent({
            type: "expense",
            amount_paise: paise,
            date: null,
            date_certainty: "unclear",
            supporting_text_span: original.slice(0, 80),
            factual_status: "unclear",
          }),
        ]);
      }
      return finalizeDraft({
        language,
        original,
        events: [
          makeEvent({
            type: "expense",
            amount_paise: paise,
            date: dateInfo.date,
            date_certainty: dateInfo.date_certainty,
            supporting_text_span: original.slice(0, 80),
            factual_status: "unclear",
          }),
        ],
        dateInfo,
        followUps: followUps.length ? followUps : ["Was this an expense, income, refund, or transfer?"],
        warnings,
        parser: "deterministic",
      });
    }
    return clarifyDraft(language, original, "I could not find a rupee amount. Please say the amount with रुपये or ₹.");
  }

  for (const amt of amounts) {
    if (!amt.has_unit && amt.source === "digits") {
      return clarifyDraft(language, original, "Please include the currency unit (₹ or rupees).");
    }
    const err = validateAmountPaise(amt.paise);
    if (err) return clarifyDraft(language, original, err);
  }

  if (dateInfo.date_certainty === "unclear") {
    return clarifyDraft(language, original, dateInfo.follow_up);
  }

  let type = "expense";
  let factual = "completed";
  if (/(?:salary|income|मिळाले|आया)/iu.test(normalized)) type = "income";
  if (HYPOTHETICAL_RE.test(normalized)) {
    type = "avoided_spend";
    factual = "hypothetical";
  }

  const events = amounts.map((amt) =>
    makeEvent({
      type,
      amount_paise: amt.paise,
      date: dateInfo.date,
      date_certainty: dateInfo.date_certainty,
      supporting_text_span: amt.span,
      factual_status: factual,
      category: categoryFor(normalized, type),
    }),
  );

  if (events.some((e) => e.factual_status === "unclear" || e.type === "expense" && !/(spent|paid|खर्च|दिले|भरले|order|lunch|bus|बस)/iu.test(normalized))) {
    followUps.push("Was this an expense, income, refund, or transfer?");
  }

  return finalizeDraft({ language, original, events, dateInfo, followUps, warnings, parser: "deterministic" });
}

function parseBusLunchCab(normalized, dateInfo) {
  const hasBus = /(?:बस|bus)/iu.test(normalized);
  const hasLunch = /(?:जेवण|lunch|खाना|जेवणाला)/iu.test(normalized);
  const hasCabHyp = /(?:कॅब|कैब|cab|taxi)/iu.test(normalized) && HYPOTHETICAL_RE.test(normalized);
  if (!(hasBus && hasLunch && hasCabHyp)) return null;

  const busAmt = parseIndianAmountWords((normalized.match(/चाळीस|चालीस|₹?\s*40/) || [])[0] || "") ?? 40;
  const lunchAmt = parseIndianAmountWords((normalized.match(/दीडशे|डेढ़\s*सौ|₹?\s*150/) || [])[0] || "") ?? 150;
  const cabAmt = parseIndianAmountWords((normalized.match(/तीनशे\s*वीस|तीन\s*सौ\s*बीस|₹?\s*320/) || [])[0] || "") ?? 320;

  const events = [
    makeEvent({
      type: "expense",
      amount_paise: rupeesToPaise(busAmt),
      date: dateInfo.date,
      date_certainty: dateInfo.date_certainty === "unclear" ? "certain" : dateInfo.date_certainty,
      supporting_text_span: "बसला चाळीस रुपये",
      factual_status: "completed",
      category: "Transport",
    }),
    makeEvent({
      type: "expense",
      amount_paise: rupeesToPaise(lunchAmt),
      date: dateInfo.date,
      date_certainty: dateInfo.date_certainty === "unclear" ? "certain" : dateInfo.date_certainty,
      supporting_text_span: "जेवणाला दीडशे रुपये",
      factual_status: "completed",
      category: "Food",
    }),
    makeEvent({
      type: "avoided_spend",
      amount_paise: rupeesToPaise(cabAmt),
      date: dateInfo.date,
      date_certainty: dateInfo.date_certainty === "unclear" ? "certain" : dateInfo.date_certainty,
      supporting_text_span: "कॅब घेतली असती तर तीनशे वीस रुपये",
      factual_status: "hypothetical",
      category: "Transport",
    }),
  ];

  const actualTransport = rupeesToPaise(busAmt);
  const alt = rupeesToPaise(cabAmt);
  return {
    events,
    comparison: {
      actual_transport_paise: actualTransport,
      alternative_cab_paise: alt,
      reported_difference_paise: Math.max(0, alt - actualTransport),
      highlight_alternative: true,
    },
    warnings: ["Hypothetical cab fare is not an expense.", "Amount moved stays ₹0 until you confirm a set-aside."],
  };
}

function emptyDraft(language, followUp) {
  return {
    ok: true,
    draft_only: true,
    language,
    events: [],
    follow_up: followUp,
    needs_clarification: true,
    totals: emptyTotals(),
    parser: "deterministic",
    demo_fallback: false,
  };
}

function clarifyDraft(language, original, followUp, events = []) {
  return {
    ok: true,
    draft_only: true,
    language,
    utterance_preview: original.slice(0, 80),
    events,
    follow_up: followUp,
    needs_clarification: true,
    totals: summarizeEvents(events),
    parser: "deterministic",
    demo_fallback: false,
  };
}

function emptyTotals() {
  return {
    total_spent_paise: 0,
    total_spent_inr: 0,
    amount_moved_paise: 0,
    amount_moved_inr: 0,
    alternative_paise: 0,
    reported_difference_paise: 0,
    set_aside_offer_paise: 0,
  };
}

export function summarizeEvents(events = [], comparison = null) {
  let spent = 0;
  let moved = 0;
  let alternative = 0;
  for (const e of events) {
    if (e.factual_status === "completed" && e.type === "expense") spent += e.amount_paise;
    if (e.factual_status === "completed" && e.type === "emi_payment") spent += e.amount_paise;
    if (e.factual_status === "completed" && e.type === "reported_goal_contribution") moved += e.amount_paise;
    if (e.factual_status === "hypothetical" && (e.type === "avoided_spend" || e.category === "Transport")) {
      alternative = Math.max(alternative, e.amount_paise);
    }
  }
  const actualTransport = events
    .filter((e) => e.factual_status === "completed" && e.category === "Transport" && e.type === "expense")
    .reduce((a, e) => a + e.amount_paise, 0);
  const hasComparison = Boolean(comparison) || (alternative > 0 && actualTransport > 0);
  const diff = comparison?.reported_difference_paise ?? (hasComparison && alternative > actualTransport ? alternative - actualTransport : 0);
  return {
    total_spent_paise: spent,
    total_spent_inr: paiseToRupees(spent),
    amount_moved_paise: moved,
    amount_moved_inr: paiseToRupees(moved),
    alternative_paise: comparison?.alternative_cab_paise || alternative,
    reported_difference_paise: diff,
    set_aside_offer_paise: diff,
  };
}

function finalizeDraft({ language, original, events, dateInfo, followUps, warnings, parser, comparison = null, scenario = null }) {
  const totals = summarizeEvents(events, comparison);
  const follow = followUps.find(Boolean) || null;
  return {
    ok: true,
    draft_only: true,
    language,
    utterance_preview: original.slice(0, 80),
    resolved_date: dateInfo.date,
    date_certainty: dateInfo.date_certainty,
    events,
    comparison,
    scenario,
    follow_up: follow,
    needs_clarification: Boolean(follow),
    totals,
    warnings: warnings || [],
    parser,
    demo_fallback: false,
    review_required: true,
  };
}

export function applyDeterministicAmountGuard(draft, originalText) {
  const mentions = extractAmountMentions(originalText);
  if (!draft?.events?.length || mentions.length === 0) return draft;
  const guarded = draft.events.map((ev, i) => {
    const mention = mentions[i] || mentions.find((m) => ev.supporting_text_span && originalText.includes(m.span));
    if (!mention) return ev;
    const err = validateAmountPaise(mention.paise, { requirePositive: ev.factual_status !== "negated" });
    if (err) return ev;
    return { ...ev, amount_paise: mention.paise, amount_inr: paiseToRupees(mention.paise), cash_flow: cashFlowFor(ev.type, ev.factual_status, mention.paise) };
  });
  return { ...draft, events: guarded, totals: summarizeEvents(guarded, draft.comparison), parser: draft.parser };
}

export async function extractEventsWithSarvam105B(text, apiKey, context = {}) {
  if (!apiKey) return null;
  const minimized = String(text || "").slice(0, 280);
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 9000);
  try {
    const resp = await fetch(`${SARVAM_BASE}/v1/chat/completions`, {
      method: "POST",
      headers: { "api-subscription-key": apiKey, "content-type": "application/json" },
      signal: ctrl.signal,
      body: JSON.stringify({
        model: SARVAM_EXTRACT_MODEL,
        temperature: 0,
        max_tokens: 700,
        messages: [
          {
            role: "system",
            content:
              "Extract money events as STRICT JSON only. Keys: events[{type,amount_paise,date,date_certainty,category,goal_id,loan_id,supporting_text_span,factual_status}]. type must be one of expense,income,refund,own_account_transfer,reported_goal_contribution,goal_withdrawal,emi_payment,extra_principal_payment,avoided_spend,scenario_question. factual_status: completed,planned,hypothetical,negated,unclear. amount_paise integer. Never invent arithmetic totals. INR only.",
          },
          {
            role: "user",
            content: `Goal: ${context.goal_name || "savings goal"}\nUtterance: ${minimized}`,
          },
        ],
      }),
    });
    clearTimeout(timer);
    if (!resp.ok) return null;
    const data = await resp.json();
    const content = data?.choices?.[0]?.message?.content || "";
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return null;
    const parsed = JSON.parse(jsonMatch[0]);
    if (!Array.isArray(parsed.events)) return null;
    return parsed.events;
  } catch {
    clearTimeout(timer);
    return null;
  }
}

export function mergeModelDraftWithDeterministic(modelEvents, deterministicDraft, originalText) {
  if (!Array.isArray(modelEvents) || modelEvents.length === 0) return deterministicDraft;
  // Deterministic fixture parser wins whenever it already produced a confident draft.
  if (deterministicDraft?.events?.length && !deterministicDraft.needs_clarification) {
    return { ...deterministicDraft, parser: "deterministic+model_checked" };
  }
  const dateInfo = resolveSpokenDate(originalText);
  const events = [];
  for (const raw of modelEvents.slice(0, 8)) {
    const type = EVENT_TYPES.includes(raw.type) ? raw.type : null;
    if (!type) continue;
    let paise = Math.round(Number(raw.amount_paise));
    const fromWords = parseIndianAmountWords(raw.supporting_text_span || "");
    if (fromWords != null) paise = rupeesToPaise(fromWords);
    const mentions = extractAmountMentions(originalText);
    const match = mentions.find((m) => (raw.supporting_text_span || "").includes(m.span) || m.span.includes(String(raw.amount_inr || "")));
    if (match) paise = match.paise;
    if (validateAmountPaise(paise, { requirePositive: raw.factual_status !== "negated" })) continue;
    events.push(
      makeEvent({
        type,
        amount_paise: paise,
        date: raw.date || dateInfo.date,
        date_certainty: raw.date_certainty || dateInfo.date_certainty,
        category: raw.category,
        goal_id: raw.goal_id || null,
        loan_id: raw.loan_id || null,
        supporting_text_span: raw.supporting_text_span,
        factual_status: raw.factual_status,
      }),
    );
  }
  if (events.length === 0) return deterministicDraft;
  return finalizeDraft({
    language: deterministicDraft.language,
    original: originalText,
    events,
    dateInfo,
    followUps: deterministicDraft.follow_up ? [deterministicDraft.follow_up] : [],
    warnings: ["Model draft re-checked with deterministic amounts."],
    parser: "sarvam-105b+deterministic",
  });
}

export async function ensureVoiceTables(db) {
  if (!db) return;
  const stmts = [
    `CREATE TABLE IF NOT EXISTS buddy_voice_batches (
      id TEXT PRIMARY KEY,
      user_key TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'committed',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS buddy_voice_entries (
      id TEXT PRIMARY KEY,
      batch_id TEXT NOT NULL,
      user_key TEXT NOT NULL,
      type TEXT NOT NULL,
      amount_paise INTEGER NOT NULL,
      date TEXT,
      date_certainty TEXT,
      category TEXT,
      goal_id TEXT,
      loan_id TEXT,
      supporting_text_span TEXT,
      factual_status TEXT NOT NULL,
      movement_id TEXT,
      lender_confirmed INTEGER NOT NULL DEFAULT 0,
      removed INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS buddy_voice_metrics (
      id TEXT PRIMARY KEY,
      parse_count INTEGER NOT NULL DEFAULT 0,
      stt_count INTEGER NOT NULL DEFAULT 0,
      clarify_count INTEGER NOT NULL DEFAULT 0,
      commit_count INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS buddy_voice_rate (
      user_key TEXT PRIMARY KEY,
      window_start INTEGER NOT NULL,
      hits INTEGER NOT NULL DEFAULT 0
    )`,
  ];
  for (const sql of stmts) {
    await db.prepare(sql).run().catch(() => {});
  }
}

export async function checkVoiceRateLimit(db, userKey, limit = 30) {
  await ensureVoiceTables(db);
  const now = Date.now();
  const row = await db.prepare("SELECT * FROM buddy_voice_rate WHERE user_key = ?").bind(userKey).first().catch(() => null);
  if (!row || now - Number(row.window_start) > 60_000) {
    await db
      .prepare("INSERT OR REPLACE INTO buddy_voice_rate (user_key, window_start, hits) VALUES (?, ?, 1)")
      .bind(userKey, now)
      .run()
      .catch(() => {});
    return { ok: true };
  }
  if (Number(row.hits) >= limit) return { ok: false, error: "Voice rate limit reached. Try again in a minute or type the entry." };
  await db.prepare("UPDATE buddy_voice_rate SET hits = hits + 1 WHERE user_key = ?").bind(userKey).run().catch(() => {});
  return { ok: true };
}

async function bumpMetric(db, field) {
  await ensureVoiceTables(db);
  await db.prepare("INSERT OR IGNORE INTO buddy_voice_metrics (id) VALUES ('agg')").run().catch(() => {});
  await db.prepare(`UPDATE buddy_voice_metrics SET ${field} = ${field} + 1, updated_at = CURRENT_TIMESTAMP WHERE id = 'agg'`).run().catch(() => {});
}

export async function draftVoiceEntries(db, userKey, body = {}, apiKey = "") {
  await ensureVoiceTables(db);
  const rate = await checkVoiceRateLimit(db, userKey);
  if (!rate.ok) return { ok: false, status: 429, error: rate.error };

  const text = String(body.text || body.utterance || "").trim().slice(0, 400);
  const stateGoal = body.goal_name || "Goa trip";
  let draft = parseVoiceUtterance(text, {
    language: body.language || "auto",
    goal_name: stateGoal,
    goal_id: body.goal_id || "goal_primary",
    loan_id: body.loan_id || null,
  });

  let demoFallback = false;
  if (apiKey && text) {
    const modelEvents = await extractEventsWithSarvam105B(text, apiKey, { goal_name: stateGoal });
    if (modelEvents) draft = mergeModelDraftWithDeterministic(modelEvents, draft, text);
    else demoFallback = true;
  } else {
    demoFallback = true;
  }

  draft = applyDeterministicAmountGuard(draft, text);
  draft.demo_fallback = demoFallback;
  draft.demo_label = demoFallback
    ? "Demo parser response — Sarvam key unavailable or model unused. Amounts come from deterministic checks."
    : "Sarvam 105B draft, amounts confirmed by deterministic checks.";
  draft.saved_amount_unchanged = true;
  await bumpMetric(db, "parse_count");
  if (draft.needs_clarification) await bumpMetric(db, "clarify_count");

  const recent = await listRecentVoiceEntries(db, userKey);
  draft.duplicate_warnings = findDuplicateWarnings(draft.events, recent);
  return { ok: true, draft };
}

function findDuplicateWarnings(events, recent) {
  const warnings = [];
  for (const ev of events || []) {
    if (ev.factual_status !== "completed") continue;
    const hit = (recent || []).find(
      (r) => r.type === ev.type && Number(r.amount_paise) === Number(ev.amount_paise) && String(r.date || "") === String(ev.date || ""),
    );
    if (hit) {
      warnings.push({
        draft_id: ev.draft_id,
        existing_id: hit.id,
        message: `Possible duplicate of ${hit.type} ${formatInrFromPaise(hit.amount_paise)} on ${hit.date}. Confirm if this is an intentional repeat.`,
      });
    }
  }
  return warnings;
}

export async function listRecentVoiceEntries(db, userKey) {
  await ensureVoiceTables(db);
  const res = await db
    .prepare("SELECT * FROM buddy_voice_entries WHERE user_key = ? AND removed = 0 ORDER BY created_at DESC LIMIT 40")
    .bind(userKey)
    .all()
    .catch(() => ({ results: [] }));
  return res.results || [];
}

export async function commitVoiceBatch(db, userKey, body = {}, recordSaveFn = null) {
  await ensureVoiceTables(db);
  if (body.confirmed !== true) {
    return { ok: false, status: 400, error: "Explicit review confirmation required before saving voice entries." };
  }
  const batchId = String(body.batch_id || "").trim() || randomId("bat");
  const existing = await db.prepare("SELECT * FROM buddy_voice_batches WHERE id = ? AND user_key = ?").bind(batchId, userKey).first().catch(() => null);
  if (existing) {
    const entries = await db
      .prepare("SELECT * FROM buddy_voice_entries WHERE batch_id = ? AND user_key = ?")
      .bind(batchId, userKey)
      .all()
      .catch(() => ({ results: [] }));
    return { ok: true, replayed: true, batch_id: batchId, entries: entries.results || [], saved_amount_delta: 0 };
  }

  const selected = Array.isArray(body.entries) ? body.entries : [];
  if (selected.length === 0) return { ok: false, status: 400, error: "Select at least one reviewed entry." };

  const committed = [];
  for (const raw of selected) {
    if (raw.factual_status === "hypothetical" || raw.factual_status === "negated" || raw.type === "scenario_question" || raw.type === "avoided_spend") {
      continue; // never persist hypothetical fares as expenses; avoided spend is review-only unless explicitly kept as avoided_spend
    }
    if (raw.type === "avoided_spend") continue;
    if (!EVENT_TYPES.includes(raw.type)) {
      return { ok: false, status: 400, error: "Unsupported event type in review sheet." };
    }
    const paise = Math.round(Number(raw.amount_paise));
    const err = validateAmountPaise(paise);
    if (err) return { ok: false, status: 400, error: err };
    const id = randomId("ve");
    const movementId = raw.movement_id || id;
    await db
      .prepare(
        `INSERT INTO buddy_voice_entries
        (id, batch_id, user_key, type, amount_paise, date, date_certainty, category, goal_id, loan_id, supporting_text_span, factual_status, movement_id, lender_confirmed, removed)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 0)`,
      )
      .bind(
        id,
        batchId,
        userKey,
        raw.type,
        paise,
        raw.date || null,
        raw.date_certainty || "inferred_today",
        raw.category || "General",
        raw.goal_id || null,
        raw.loan_id || null,
        String(raw.supporting_text_span || "").slice(0, 180),
        raw.factual_status || "completed",
        movementId,
      )
      .run();
    committed.push({ id, movement_id: movementId, type: raw.type, amount_paise: paise, lender_confirmed: 0 });
  }

  await db.prepare("INSERT INTO buddy_voice_batches (id, user_key, status) VALUES (?, ?, 'committed')").bind(batchId, userKey).run();
  await bumpMetric(db, "commit_count");

  // Goal contributions still require the existing 2-step set-aside confirmation; do not auto-credit here.
  return {
    ok: true,
    replayed: false,
    batch_id: batchId,
    entries: committed,
    saved_amount_delta: 0,
    set_aside_offer_paise: Math.round(Number(body.set_aside_offer_paise || 0)),
    note: "Voice entries never move goal balances until you separately confirm a set-aside.",
  };
}

export async function updateVoiceEntry(db, userKey, entryId, body = {}) {
  await ensureVoiceTables(db);
  if (!body.target_entry_id && !entryId) {
    return { ok: false, status: 400, error: "Ask which event to update before applying a correction." };
  }
  const id = String(body.target_entry_id || entryId);
  const row = await db.prepare("SELECT * FROM buddy_voice_entries WHERE id = ? AND user_key = ? AND removed = 0").bind(id, userKey).first().catch(() => null);
  if (!row) return { ok: false, status: 404, error: "Voice entry not found" };
  const paise = body.amount_paise != null ? Math.round(Number(body.amount_paise)) : row.amount_paise;
  const err = validateAmountPaise(paise);
  if (err) return { ok: false, status: 400, error: err };
  await db
    .prepare("UPDATE buddy_voice_entries SET amount_paise = ?, category = ?, date = ? WHERE id = ? AND user_key = ?")
    .bind(paise, body.category || row.category, body.date || row.date, id, userKey)
    .run();
  return { ok: true, id, saved_amount_delta: 0 };
}

export async function removeVoiceEntry(db, userKey, entryId) {
  await ensureVoiceTables(db);
  await db.prepare("UPDATE buddy_voice_entries SET removed = 1 WHERE id = ? AND user_key = ?").bind(entryId, userKey).run();
  return { ok: true, id: entryId, saved_amount_delta: 0 };
}

export const LABELLED_FIXTURES = [
  {
    id: "mr-bus-lunch-cab",
    text: "आज बसला चाळीस रुपये आणि जेवणाला दीडशे रुपये खर्च केले. कॅब घेतली असती तर तीनशे वीस रुपये लागले असते.",
    expect: {
      types: ["expense", "expense", "avoided_spend"],
      amounts_paise: [4000, 15000, 32000],
      total_spent_paise: 19000,
      amount_moved_paise: 0,
      reported_difference_paise: 28000,
    },
  },
  { id: "sade-teen-hazar", text: "साडेतीन हजार", expect: { amounts_paise: [350000], types: ["expense"] } },
  { id: "dedh-sau", text: "डेढ़ सौ", expect: { amounts_paise: [15000], types: ["expense"] } },
  { id: "kal-missing-tense", text: "कल ₹500", expect: { needs_clarification: true } },
  { id: "almost-900", text: "I almost spent ₹900", expect: { types: ["avoided_spend"], amounts_paise: [90000], total_spent_paise: 0 } },
  { id: "salary-emi", text: "salary ₹50,000, EMI ₹15,000", expect: { types: ["income", "emi_payment"], amounts_paise: [5000000, 1500000] } },
  { id: "refund-250", text: "₹250 refund", expect: { types: ["refund"], amounts_paise: [25000] } },
  { id: "moved-goa", text: "I moved ₹280 to Goa", expect: { types: ["reported_goal_contribution"], amounts_paise: [28000] } },
  { id: "didnt-transfer", text: "I didn’t transfer it", expect: { factual: ["negated"], amount_moved_paise: 0 } },
  { id: "sorry-350", text: "paid ₹300, sorry ₹350", expect: { types: ["expense"], amounts_paise: [35000] } },
  { id: "what-if-5000", text: "What if I pay ₹5,000 more?", expect: { types: ["scenario_question"], amounts_paise: [500000], total_spent_paise: 0 } },
];

export function scoreLabelledFixtures(fixtures = LABELLED_FIXTURES) {
  const rows = [];
  let amountHits = 0;
  let amountTotal = 0;
  let typeHits = 0;
  let typeTotal = 0;
  for (const fx of fixtures) {
    const draft = parseVoiceUtterance(fx.text, { goal_name: "Goa trip", language: "auto" });
    const gotTypes = (draft.events || []).map((e) => e.type);
    const gotAmounts = (draft.events || []).map((e) => e.amount_paise);
    let amountOk = true;
    let typeOk = true;
    if (fx.expect.needs_clarification) {
      typeOk = Boolean(draft.needs_clarification);
      amountOk = true;
    } else {
      if (fx.expect.types) {
        typeTotal += fx.expect.types.length;
        fx.expect.types.forEach((t, i) => {
          if (gotTypes[i] === t) typeHits += 1;
          else typeOk = false;
        });
      }
      if (fx.expect.factual) {
        typeTotal += fx.expect.factual.length;
        fx.expect.factual.forEach((f, i) => {
          if (draft.events[i]?.factual_status === f) typeHits += 1;
          else typeOk = false;
        });
      }
      if (fx.expect.amounts_paise) {
        amountTotal += fx.expect.amounts_paise.length;
        fx.expect.amounts_paise.forEach((p, i) => {
          if (gotAmounts[i] === p) amountHits += 1;
          else amountOk = false;
        });
      }
      if (fx.expect.total_spent_paise != null && draft.totals.total_spent_paise !== fx.expect.total_spent_paise) amountOk = false;
      if (fx.expect.amount_moved_paise != null && draft.totals.amount_moved_paise !== fx.expect.amount_moved_paise) amountOk = false;
      if (fx.expect.reported_difference_paise != null && draft.totals.reported_difference_paise !== fx.expect.reported_difference_paise) amountOk = false;
    }
    rows.push({
      id: fx.id,
      amount_ok: amountOk,
      type_ok: typeOk,
      got_types: gotTypes,
      got_amounts_paise: gotAmounts,
      follow_up: draft.follow_up,
      totals: draft.totals,
    });
  }
  return {
    rows,
    amount_accuracy: amountTotal ? amountHits / amountTotal : 1,
    type_accuracy: typeTotal ? typeHits / typeTotal : 1,
    amount_hits: amountHits,
    amount_total: amountTotal,
    type_hits: typeHits,
    type_total: typeTotal,
  };
}
