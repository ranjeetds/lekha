import { listUserLoans, computeDebtFreeSunrise } from "./loanEngine.js";
import { listVoiceEntries, monthFlow } from "./voiceParser.js";
import {
  SARVAM_BASE,
  LANGUAGES,
  translateMayura,
  synthesizeBulbul,
} from "./sarvam.js";
import { annotateReceiptLines } from "./v3-recovery.js";
import { randomId } from "./auth.js";
import {quote} from "../public/offers.mjs";
import {
  deriveGoalId,
  getSetAsideSummary,
  handleDecisionChangedInSetAside,
  recordPilotFirstDecision,
} from "./setAside.js";

export const SARVAM_CHAT_MODEL = "sarvam-105b-conversations";

// 5 Goal-Specific Illustrated Savings Worlds
export const GOAL_WORLDS = {
  goa: {
    id: "goa",
    label: "Goa Island",
    nav_label: "My Island",
    emoji: "🏝️",
    tagline: "Watch your sunny Goa cove come to life with every rupee saved.",
    milestones: [
      {
        stage: 1,
        id: "sandy_shore",
        pct: 0,
        title: "Sandy Shore",
        badge: "Suitcase packed",
        description: "Buddy arrived on the sunny shore with a dream and a teal satchel.",
        image: "/assets/buddy/hero-goa.jpg",
      },
      {
        stage: 2,
        id: "beach_hut",
        pct: 50,
        title: "Beach Hut",
        badge: "Beach hut unlocked",
        description: "A cozy terracotta hut with colorful bunting flags and an ocean breeze.",
        image: "/assets/buddy/island-hut.jpg",
      },
      {
        stage: 3,
        id: "sunset_hammock",
        pct: 70,
        title: "Sunset Hammock",
        badge: "Sunset hammock unlocked",
        description: "A woven palm-tree hammock, glowing campfire, and vintage surfboard.",
        image: "/assets/buddy/island-hammock.jpg",
      },
      {
        stage: 4,
        id: "coconut_cafe",
        pct: 85,
        title: "Coconut Café",
        badge: "Coconut café unlocked",
        description: "Warm string lights and fresh tender coconut shakes by the cove.",
        image: "/assets/buddy/island-hammock.jpg",
      },
      {
        stage: 5,
        id: "goa_sailboat",
        pct: 100,
        title: "Goa Sailboat",
        badge: "Goa sailboat unlocked",
        description: "Full paradise cove with lighthouse and wooden sailboat — 100% funded!",
        image: "/assets/buddy/island-sailboat.jpg",
      },
    ],
  },
  phone: {
    id: "phone",
    label: "Creative Studio",
    nav_label: "My Studio",
    emoji: "📱",
    tagline: "Build your flagship upgrade fund debt-free — zero EMI traps.",
    milestones: [
      {
        stage: 1,
        id: "phone_wishlist",
        pct: 0,
        title: "Sketch Desk",
        badge: "Studio started",
        description: "A sunlit wooden desk and a clear target for your next upgrade — no EMI traps.",
        image: "/assets/worlds/world-phone-1.jpg",
      },
      {
        stage: 2,
        id: "case_charger",
        pct: 25,
        title: "Case & Charger",
        badge: "25% funded",
        description: "Quarter-way there! Accessories and protection are already covered.",
        image: "/assets/worlds/world-phone-1.jpg",
      },
      {
        stage: 3,
        id: "trade_in_boost",
        pct: 50,
        title: "Studio Setup",
        badge: "Halfway funded",
        description: "50% saved! Tripod, headphones, and trade-in value bring your upgrade in sight.",
        image: "/assets/worlds/world-phone-2.jpg",
      },
      {
        stage: 4,
        id: "preorder_vault",
        pct: 75,
        title: "Pre-Order Vault",
        badge: "75% funded",
        description: "Three-quarters ready — launch-day pre-order is right around the corner.",
        image: "/assets/worlds/world-phone-2.jpg",
      },
      {
        stage: 5,
        id: "flagship_unlocked",
        pct: 100,
        title: "Flagship Studio!",
        badge: "100% funded",
        description: "Paid in full with real confirmed savings — enjoy your new setup guilt-free!",
        image: "/assets/worlds/world-phone-2.jpg",
      },
    ],
  },
  home: {
    id: "home",
    label: "Dream Home",
    nav_label: "My Home",
    emoji: "🏡",
    tagline: "Brick by brick, turn everyday habits into keys in your hand.",
    milestones: [
      {
        stage: 1,
        id: "home_sketch",
        pct: 0,
        title: "Hillside Plot",
        badge: "Home fund started",
        description: "A sunlit green hillside plot and a rolled blueprint — every rupee builds your home.",
        image: "/assets/worlds/world-home-1.jpg",
      },
      {
        stage: 2,
        id: "blueprint_desk",
        pct: 25,
        title: "Blueprint Desk",
        badge: "25% funded",
        description: "Floor plans, sunlit windows, and a solid quarter of your target banked.",
        image: "/assets/worlds/world-home-1.jpg",
      },
      {
        stage: 3,
        id: "strong_foundation",
        pct: 50,
        title: "Strong Foundation",
        badge: "Halfway funded",
        description: "Halfway to your home goal — terracotta walls and momentum on your side.",
        image: "/assets/worlds/world-home-2.jpg",
      },
      {
        stage: 4,
        id: "cozy_living_room",
        pct: 75,
        title: "Courtyard & Marigolds",
        badge: "75% funded",
        description: "Warm lamps, courtyard plants, and 75% of your target safely set aside.",
        image: "/assets/worlds/world-home-2.jpg",
      },
      {
        stage: 5,
        id: "keys_in_hand",
        pct: 100,
        title: "Keys in Hand!",
        badge: "100% funded",
        description: "Your home fund is 100% ready — welcome home!",
        image: "/assets/worlds/world-home-2.jpg",
      },
    ],
  },
  education: {
    id: "education",
    label: "Sunlit Library",
    nav_label: "My Library",
    emoji: "🎓",
    tagline: "Fund courses, exams, and degrees with calm, steady daily wins.",
    milestones: [
      {
        stage: 1,
        id: "edu_notebook",
        pct: 0,
        title: "Reading Corner",
        badge: "Learning fund open",
        description: "A cozy desk lamp, chai, and an open notebook — investing in your skills.",
        image: "/assets/worlds/world-education-1.jpg",
      },
      {
        stage: 2,
        id: "study_desk",
        pct: 25,
        title: "Study Desk",
        badge: "25% funded",
        description: "Books, notes, and a quarter of your learning fund locked in.",
        image: "/assets/worlds/world-education-1.jpg",
      },
      {
        stage: 3,
        id: "course_tuition",
        pct: 50,
        title: "Sunlit Shelves",
        badge: "Halfway funded",
        description: "50% funded — your core curriculum is covered.",
        image: "/assets/worlds/world-education-2.jpg",
      },
      {
        stage: 4,
        id: "exam_labs",
        pct: 75,
        title: "Exam & Labs",
        badge: "75% funded",
        description: "Certification fees and project labs are within reach.",
        image: "/assets/worlds/world-education-2.jpg",
      },
      {
        stage: 5,
        id: "graduation_cap",
        pct: 100,
        title: "Grand Library!",
        badge: "100% funded",
        description: "Education target 100% funded — time to level up!",
        image: "/assets/worlds/world-education-2.jpg",
      },
    ],
  },
  emergency: {
    id: "emergency",
    label: "Monsoon Shelter",
    nav_label: "My Shelter",
    emoji: "🛡️",
    tagline: "Build a rock-solid safety buffer for complete peace of mind.",
    milestones: [
      {
        stage: 1,
        id: "shield_start",
        pct: 0,
        title: "Monsoon Umbrella",
        badge: "Shelter started",
        description: "Buddy shields your growing sapling through the rain — every rupee builds calm.",
        image: "/assets/worlds/world-emergency-1.jpg",
      },
      {
        stage: 2,
        id: "one_week_buffer",
        pct: 25,
        title: "1-Week Buffer",
        badge: "25% funded",
        description: "Unexpected bills won't derail your week anymore.",
        image: "/assets/worlds/world-emergency-1.jpg",
      },
      {
        stage: 3,
        id: "one_month_shield",
        pct: 50,
        title: "Cozy Monsoon Cottage",
        badge: "Halfway funded",
        description: "Halfway to your target — a sturdy terracotta shelter is taking shape.",
        image: "/assets/worlds/world-emergency-2.jpg",
      },
      {
        stage: 4,
        id: "three_month_fortress",
        pct: 75,
        title: "3-Month Fortress",
        badge: "75% funded",
        description: "Three-quarters funded — strong resilience against life's surprises.",
        image: "/assets/worlds/world-emergency-2.jpg",
      },
      {
        stage: 5,
        id: "peace_of_mind",
        pct: 100,
        title: "Sunlit Sanctuary!",
        badge: "100% funded",
        description: "Your emergency shelter is 100% funded — complete peace of mind!",
        image: "/assets/worlds/world-emergency-2.jpg",
      },
    ],
  },
};

export const ISLAND_MILESTONES = GOAL_WORLDS.goa.milestones;

export function detectWorldTheme(goalName, explicitTheme) {
  const exp = String(explicitTheme || "").trim().toLowerCase();
  if (exp && GOAL_WORLDS[exp]) return exp;
  const g = String(goalName || "").toLowerCase();
  if (/phone|iphone|pixel|samsung|oneplus|laptop|macbook|ipad|tech|gadget|camera/.test(g)) return "phone";
  if (/home|house|flat|apartment|rent|deposit|furniture|decor|bhk/.test(g)) return "home";
  if (/edu|course|college|degree|upskill|mba|exam|tuition|study|learn|cert|bootcamp/.test(g)) return "education";
  if (/emerg|shield|buffer|rainy|safety|medical|health|backup|fund/.test(g)) return "emergency";
  return "goa";
}

export function getWorldMilestones(worldTheme) {
  return (GOAL_WORLDS[worldTheme] || GOAL_WORLDS.goa).milestones;
}

export function buildGoalMissions(goalName, worldTheme = "goa") {
  const cleanGoal = String(goalName || "your goal").trim() || "your goal";
  const shortGoal = cleanGoal.replace(/\s*trip$/i, "");
  return [
    {
      title: "Cook dinner at home",
      description: `Put ₹250 towards ${shortGoal}.`,
      save_amount: 250,
      category: "Food & Dining",
    },
    {
      title: "Take bus or metro instead of cab",
      description: `Skip surge pricing and bank ₹180 for ${shortGoal}.`,
      save_amount: 180,
      category: "Transport",
    },
    {
      title: "Brew filter coffee at home",
      description: `Skip the ₹250 café cup and save ₹200 for ${shortGoal}.`,
      save_amount: 200,
      category: "Café",
    },
    {
      title: "Audit & cancel 1 unused OTT sub",
      description: `Stop a forgotten ₹299 UPI autopay for ${shortGoal}.`,
      save_amount: 299,
      category: "Subscriptions",
    },
    {
      title: "Skip midnight delivery craving",
      description: `Save ₹350 and move ${shortGoal} closer.`,
      save_amount: 350,
      category: "Impulse",
    },
  ];
}

export const DEFAULT_MISSIONS = buildGoalMissions("Goa trip", "goa");

export const STAMP_CATALOG = [
  { id: "first_acorn", icon: "🌰", name: "First Acorn", desc: "Started your Bachat Buddy goal" },
  { id: "streak_4", icon: "🔥", name: "4-Day Flame", desc: "Saved 4 days in a row" },
  { id: "beach_hut_stamp", icon: "🏝️", name: "Halfway Hero", desc: "Reached 50% of your savings goal" },
  { id: "tiffin_hero", icon: "🍱", name: "Tiffin Hero", desc: "Cooked at home instead of ordering" },
  { id: "impulse_slayer", icon: "🛡️", name: "Impulse Slayer", desc: "Won a 48h wishlist cool-off" },
  { id: "money_iq_whiz", icon: "🧠", name: "Money IQ Whiz", desc: "Scored 4/5+ on Weekly Money IQ" },
  { id: "hammock_chill", icon: "🌅", name: "75% Climber", desc: "Crossed the 70-75% milestone" },
  { id: "goa_captain", icon: "⛵", name: "Goal Captain", desc: "Hit 100% and funded your dream" },
];

export const MONEY_IQ_QUESTIONS = [
  {
    id: "q1",
    question: "A Pune café adds a mandatory 10% 'Service Charge' + 18% GST on it to your ₹1,200 bill. Under CCPA guidelines, what is true?",
    options: [
      "You must pay it if printed on the menu",
      "Service charge is strictly voluntary — you can ask to remove both it and its GST",
      "Only 5% service charge is legal",
      "It is a government tax",
    ],
    correct_index: 1,
    explanation: "CCPA guidelines (upheld by Delhi HC) make restaurant service charge voluntary. Removing it saves ~₹142 on a ₹1,200 bill!",
  },
  {
    id: "q2",
    question: "Skipping just 2 ₹500 food delivery orders a week and cooking at home for ₹250 saves how much in a year?",
    options: ["₹6,000", "₹13,000", "₹26,000", "₹52,000"],
    correct_index: 2,
    explanation: "₹250 saved × 2 nights × 52 weeks = ₹26,000/year — enough for a flagship phone or dream vacation!",
  },
  {
    id: "q3",
    question: "You park a ₹4,999 impulse headphone purchase in Buddy's 48-hour Wishlist Vault. Behavioral studies show how often buyers still want it after 48h?",
    options: ["Over 90% of the time", "About 75% of the time", "Less than 30% of the time", "Never"],
    correct_index: 2,
    explanation: "Cooling off for 24–48 hours breaks the dopamine spike; most users bank the ₹4,999 instead!",
  },
  {
    id: "q4",
    question: "If you invest ₹250 saved today into a 12% p.a. Nifty 50 index SIP every week for 5 years, roughly what does it grow to?",
    options: ["₹65,000", "₹88,500", "₹1,10,000", "₹45,000"],
    correct_index: 1,
    explanation: "₹250/week (₹1,083/month) at 12% p.a. compounds to ~₹88,500 in 5 years from small daily tiffin wins.",
  },
  {
    id: "q5",
    question: "A caller says 'Enter your UPI PIN to receive a ₹1,499 cashback refund.' What should you do?",
    options: [
      "Enter PIN quickly before it expires",
      "Never enter UPI PIN to receive money — hang up and report on 1930",
      "Share only the last 4 digits of your PIN",
      "Accept the collect request first",
    ],
    correct_index: 1,
    explanation: "You NEVER need a UPI PIN to receive money. Entering a PIN always debits your account. Dial 1930 for cyber fraud.",
  },
];

// Normalize all 9 Indian script digit blocks to ASCII 0-9
const INDIC_ZERO_CODES = [
  0x0966, // Devanagari (०-९)
  0x09e6, // Bengali (০-৯)
  0x0a66, // Gurmukhi (੦-੯)
  0x0ae6, // Gujarati (૦-૯)
  0x0b66, // Odia (୦-୯)
  0x0be6, // Tamil (௦-௯)
  0x0c66, // Telugu (౦-౯)
  0x0ce6, // Kannada (೦-೯)
  0x0d66, // Malayalam (൦-൯)
];

export function normalizeIndicNumerals(input) {
  const s = String(input || "");
  let out = "";
  for (let i = 0; i < s.length; i++) {
    const code = s.charCodeAt(i);
    let replaced = false;
    for (let j = 0; j < INDIC_ZERO_CODES.length; j++) {
      const zero = INDIC_ZERO_CODES[j];
      if (code >= zero && code <= zero + 9) {
        out += String(code - zero);
        replaced = true;
        break;
      }
    }
    if (!replaced) out += s[i];
  }
  return out;
}

const MARATHI_CUES =
  /(कॅबने|जायला|लागतील|बसने|वाचतील|होईल|करू|घेऊ|गेलो|गेले|किती|आणि|आहे|आहेत|नाही|मला|माझ्या|तुमची|बचत|खर्च|जेवण|घरी|स्वयंपाक|गोव्यासाठी|बाजूला|ठेवलेत|तर|जास्त)/u;
const DEVANAGARI_RE = /[\u0900-\u097F]/;

export function detectUtteranceLanguage(text, requestedLanguage = "hi-IN") {
  const raw = String(text || "");
  const validReq = LANGUAGES[requestedLanguage] ? requestedLanguage : "hi-IN";
  if (DEVANAGARI_RE.test(raw)) {
    if (MARATHI_CUES.test(raw)) return "mr-IN";
    if (validReq === "mr-IN") return "mr-IN";
    return "hi-IN";
  }
  return validReq;
}

const NON_MONETARY_AFTER_RE =
  /^\s*(?:%|percent\b|trips?\b|rides?\b|times?\b|x\b|days?\b|weeks?\b|months?\b|years?\b|hrs?\b|hours?\b|mins?\b|minutes?\b|secs?\b|seconds?\b|h\b|am\b|pm\b|people\b|persons?\b|friends?\b|tickets?\b|cups?\b|plates?\b|meals?\b|items?\b|orders?\b|bottles?\b|glasses?\b|packs?\b|sets?\b|pairs?\b|seats?\b|flights?\b|km\b|kms?\b|meters?\b|kg\b|liters?\b|litres?\b|ml\b|gb\b|mb\b|stars?\b|st\b|nd\b|rd\b|th\b|फेऱ्या|ट्रिप्स|वेळा|बार|लोग|कप|दिवस|आठवडे|महिने|दिन|हफ्ते|साल|घंटे)/iu;

const CURRENCY_BEFORE_RE = /(?:₹|rs\.?|inr)\s*$/i;
const CURRENCY_AFTER_RE = /^\s*(?:\/-|rupees?\b|rs\.?\b|inr\b|रुपये|रुपए|रु\.?)/iu;

export function extractComparisonNumbers(text) {
  const normalized = normalizeIndicNumerals(text).replace(/(\d),(?=\d{2,3}\b)/g, "$1");
  const numRe = /\d+(?:\.\d+)?/g;
  const currencyAmounts = [];
  const bareAmounts = [];
  let tripCount = 1;

  let m;
  while ((m = numRe.exec(normalized)) !== null) {
    const val = Math.round(Number(m[0]));
    if (!Number.isFinite(val) || val < 0 || val > 10000000) continue;

    const before = normalized.slice(Math.max(0, m.index - 12), m.index);
    const after = normalized.slice(m.index + m[0].length, m.index + m[0].length + 28);

    const isCurrency = CURRENCY_BEFORE_RE.test(before) || CURRENCY_AFTER_RE.test(after);
    const isNonMonetary = !isCurrency && NON_MONETARY_AFTER_RE.test(after);

    if (!isCurrency && /^\s*(?:trips?|rides?|times?|वेळा|बार|फेऱ्या|ट्रिप्स)\b/iu.test(after)) {
      if (val >= 2 && val <= 100) tripCount = val;
      continue;
    }
    if (isNonMonetary) continue;

    if (isCurrency) {
      currencyAmounts.push(val);
    } else if (val > 0) {
      bareAmounts.push(val);
    }
  }

  // Prefer explicit currency-marked amounts; fall back to bare monetary amounts only when < 2 currency amounts exist
  const amounts =
    currencyAmounts.length >= 2
      ? currencyAmounts
      : currencyAmounts.length === 1 && bareAmounts.length >= 1
        ? [currencyAmounts[0], ...bareAmounts]
        : currencyAmounts.length === 1
          ? currencyAmounts
          : bareAmounts;

  const asksPerUnit = /\b(per\s+(trip|ride|day|time|meal|order)|each\s+(trip|ride|day|time)?|a\s+(trip|ride))\b|प्रति\s*(ट्रिप|फेरी)/iu.test(
    normalized,
  );
  const asksTotalMultiple =
    tripCount >= 2 &&
    !asksPerUnit &&
    /\b(both|total|altogether|in\s+total|for\s+all|all\s+\d+|for\s+both|this\s+week\s+total)\b/i.test(normalized);

  const equalPriceCue =
    /\b(both\s+cost|same\s+price|same\s+fare|same\s+cost|costs?\s+the\s+same|both\s+are\s+₹?\d+|both\s+at|equal\s+fare|equal\s+price|equally)\b/i.test(
      normalized,
    ) || /(दोन्ही.{0,15}सारख|दोनों.{0,15}(समान|बराबर|एक\s*ही))/u.test(normalized);

  const freeAlternativeCue =
    /\b(walk|walking|on\s+foot|free|zero\s+cost|₹\s*0|0\s*rupees?|cook|home\s+meal|tiffin|skip|cancel|don'?t\s+buy)\b|घरी|घर\s*पर/iu.test(
      normalized,
    );

  // Case A: Two or more monetary amounts found (duplicates preserved!)
  if (amounts.length >= 2) {
    const a0 = amounts[0];
    const a1 = amounts[1];
    const expensive = Math.max(a0, a1);
    const cheap = Math.min(a0, a1);
    const perUnitDiff = expensive - cheap;
    const isEqualPrice = perUnitDiff === 0;
    const effectiveDiff = asksTotalMultiple ? perUnitDiff * tripCount : perUnitDiff;
    return {
      is_comparison: true,
      is_equal_price: isEqualPrice,
      missing_alternative_price: false,
      amounts,
      expensive,
      cheap,
      per_unit_diff: perUnitDiff,
      diff: effectiveDiff,
      trip_count: tripCount,
      asks_total_multiple: asksTotalMultiple,
      primary_spend: expensive,
    };
  }

  // Case B: One monetary amount with explicit equal-price phrasing ("Bus and metro both cost ₹50")
  if (amounts.length === 1 && equalPriceCue) {
    const p = amounts[0];
    return {
      is_comparison: true,
      is_equal_price: true,
      missing_alternative_price: false,
      amounts: [p, p],
      expensive: p,
      cheap: p,
      per_unit_diff: 0,
      diff: 0,
      trip_count: tripCount,
      asks_total_multiple: false,
      primary_spend: p,
    };
  }

  // Case C: One monetary amount with a two-option comparison where the alternative price is missing/unknown
  if (amounts.length === 1) {
    const hasMissingCue =
      /\b(unknown|don'?t\s+know|do\s+not\s+know|not\s+sure|no\s+idea|missing|forgot|forgot\s+the)\b|माहित\s*नाही|पता\s*नहीं/iu.test(
        normalized,
      );
    const hasTwoOptionCompare =
      /\b(instead\s+of|versus|vs\.?|rather\s+than|compared\s+(?:to|with)|over\s+a|take\s+(?:a|the)\s+\w+\s+instead)\b|ऐवजी|बजाय|की\s*जगह|पेक्षा/iu.test(
        normalized,
      );
    const mentionsTransportAlt =
      /\b(bus|metro|train|auto|rickshaw|cab|taxi|uber|ola|flight|ferry|shuttle)\b|बस|मेट्रो|ट्रेन|रिक्षा|कॅब/iu.test(
        normalized,
      );
    if ((hasMissingCue || (hasTwoOptionCompare && mentionsTransportAlt)) && !freeAlternativeCue) {
      return {
        is_comparison: false,
        is_equal_price: false,
        missing_alternative_price: true,
        amounts,
        expensive: amounts[0],
        cheap: 0,
        per_unit_diff: 0,
        diff: 0,
        trip_count: tripCount,
        asks_total_multiple: false,
        primary_spend: amounts[0],
      };
    }
    // Single spend with explicit free alternative (e.g. "walk instead of ₹320 taxi")
    if (hasTwoOptionCompare && /\b(walk|walking|on\s+foot|free)\b/i.test(normalized)) {
      return {
        is_comparison: true,
        is_equal_price: false,
        missing_alternative_price: false,
        amounts: [amounts[0], 0],
        expensive: amounts[0],
        cheap: 0,
        per_unit_diff: amounts[0],
        diff: asksTotalMultiple ? amounts[0] * tripCount : amounts[0],
        trip_count: tripCount,
        asks_total_multiple: asksTotalMultiple,
        primary_spend: amounts[0],
      };
    }
  }

  return {
    is_comparison: false,
    is_equal_price: false,
    missing_alternative_price: false,
    amounts,
    expensive: amounts[0] || 0,
    cheap: 0,
    per_unit_diff: 0,
    diff: 0,
    trip_count: tripCount,
    asks_total_multiple: false,
    primary_spend: amounts[0] || 0,
  };
}

// Detect directional extra-spend intent (choosing the MORE expensive option vs cheaper option)
export function detectExtraCostIntent(normalizedUtterance, comparison) {
  if (!comparison?.is_comparison || comparison.is_equal_price || comparison.diff <= 0) return false;
  const s = String(normalizedUtterance || "");
  // If user explicitly asks how much they SAVE by taking the cheaper option, that's saving intent
  if (/how much (do|will|can|would) i save|किती\s*वाचतील|कितने\s*बचेंगे|बचत\s*होगी|वाचतील/i.test(s)) {
    return false;
  }
  const firstIsExpensive = (comparison.amounts?.[0] || 0) > (comparison.amounts?.[1] || 0);
  const extraSpendCue =
    /\b(how much extra|extra\b|cost extra|spend extra|pay extra|more expensive|cost more|spend more|pay more|additional cost|replaces?|spending increase)\b/i.test(s) ||
    /(किती\s*जास्त|जास्त\s*खर्च|जास्त\s*लागतील|अतिरिक्त|कितना\s*ज़्यादा|ज़्यादा\s*खर्च|ज्यादा\s*लगेंगे|ज्यादा\s*खर्च)/u.test(s) ||
    /\b(cab|taxi|uber|ola|auto|flight|delivery|order)\b.{0,35}\b(instead of|over|replaces?|compared (with|to))\b.{0,35}\b(bus|metro|train|walk|home|cook|tiffin)\b/i.test(s) ||
    (firstIsExpensive && /\b(spend|pay|take|book|order|buy|choose)\b.{0,35}\b(instead of|rather than|over)\b/i.test(s));
  return Boolean(extraSpendCue);
}

function detectCheaperLabel(normalizedUtterance, comparison, language) {
  const s = String(normalizedUtterance || "").toLowerCase();
  if (/metro|मेट्रो/.test(s)) {
    return language === "mr-IN" ? `₹${comparison.cheap} ची मेट्रो` : language === "hi-IN" ? `₹${comparison.cheap} की मेट्रो` : `₹${comparison.cheap} metro`;
  }
  if (/bus|बस/.test(s)) {
    return language === "mr-IN" ? `₹${comparison.cheap} ची बस` : language === "hi-IN" ? `₹${comparison.cheap} की बस` : `₹${comparison.cheap} bus`;
  }
  if (/train|local|ट्रेन/.test(s)) {
    return language === "mr-IN" ? `₹${comparison.cheap} ची ट्रेन` : language === "hi-IN" ? `₹${comparison.cheap} की ट्रेन` : `₹${comparison.cheap} train`;
  }
  if (/cook|home|tiffin|घरी|घर/.test(s)) {
    return language === "mr-IN" ? `₹${comparison.cheap} चे घरचे जेवण` : language === "hi-IN" ? `₹${comparison.cheap} का घर का खाना` : `₹${comparison.cheap} home meal`;
  }
  return language === "mr-IN" ? `₹${comparison.cheap} चा स्वस्त पर्याय` : language === "hi-IN" ? `₹${comparison.cheap} वाला सस्ता विकल्प` : `₹${comparison.cheap} option`;
}

function detectExpensiveLabel(normalizedUtterance, comparison, language) {
  const s = String(normalizedUtterance || "").toLowerCase();
  if (/cab|uber|ola|कॅब|कैब/.test(s)) {
    return language === "mr-IN" ? `₹${comparison.expensive} ची कॅब` : language === "hi-IN" ? `₹${comparison.expensive} की कैब` : `₹${comparison.expensive} cab`;
  }
  if (/taxi|टॅक्सी|टैक्सी/.test(s)) {
    return language === "mr-IN" ? `₹${comparison.expensive} ची टॅक्सी` : language === "hi-IN" ? `₹${comparison.expensive} की टैक्सी` : `₹${comparison.expensive} taxi`;
  }
  if (/auto|rickshaw|रिक्षा|ऑटो/.test(s)) {
    return language === "mr-IN" ? `₹${comparison.expensive} ची रिक्षा` : language === "hi-IN" ? `₹${comparison.expensive} का ऑटो` : `₹${comparison.expensive} auto`;
  }
  return language === "mr-IN" ? `₹${comparison.expensive} चा पर्याय` : language === "hi-IN" ? `₹${comparison.expensive} वाला विकल्प` : `₹${comparison.expensive} option`;
}

export function isDemoUserKey(userKey) {
  const k = String(userKey || "");
  return k === "demo-default" || k === "guest_default" || k.startsWith("demo:");
}

export async function ensureBuddyTables(db) {
  if (!db) return;
  const stmts = [
    `CREATE TABLE IF NOT EXISTS buddy_state (
      user_key TEXT PRIMARY KEY,
      goal_name TEXT NOT NULL DEFAULT 'Goa trip',
      goal_target REAL NOT NULL DEFAULT 10000,
      saved_amount REAL NOT NULL DEFAULT 0,
      streak_days INTEGER NOT NULL DEFAULT 0,
      last_save_date TEXT,
      island_stage INTEGER NOT NULL DEFAULT 1,
      xp INTEGER NOT NULL DEFAULT 0,
      persona TEXT NOT NULL DEFAULT 'hype',
      language TEXT NOT NULL DEFAULT 'hi-IN',
      world_theme TEXT NOT NULL DEFAULT 'goa',
      stamps_json TEXT NOT NULL DEFAULT '[]',
      unlocked_milestones_json TEXT NOT NULL DEFAULT '[]',
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS buddy_missions (
      id TEXT PRIMARY KEY,
      user_key TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      save_amount REAL NOT NULL,
      category TEXT NOT NULL DEFAULT 'Food & Dining',
      status TEXT NOT NULL DEFAULT 'active',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS buddy_commitments (
      id TEXT PRIMARY KEY,
      user_key TEXT NOT NULL,
      amount REAL NOT NULL,
      source TEXT NOT NULL,
      mission_id TEXT,
      status TEXT NOT NULL DEFAULT 'pending',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS buddy_saves (
      id TEXT PRIMARY KEY,
      user_key TEXT NOT NULL,
      amount_inr REAL NOT NULL,
      source TEXT NOT NULL,
      goal_name TEXT NOT NULL DEFAULT 'Savings goal',
      xp_earned INTEGER NOT NULL DEFAULT 0,
      is_seed INTEGER NOT NULL DEFAULT 0,
      undone INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS early_access_waitlist (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL,
      plan TEXT NOT NULL DEFAULT 'plus',
      billing_cycle TEXT NOT NULL DEFAULT 'monthly',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS buddy_quiz_scores (
      id TEXT PRIMARY KEY,
      user_key TEXT NOT NULL,
      score INTEGER NOT NULL,
      total INTEGER NOT NULL,
      xp_earned INTEGER NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS shared_garden (
      id TEXT PRIMARY KEY,
      user_key TEXT NOT NULL,
      member_name TEXT NOT NULL,
      goal_name TEXT NOT NULL DEFAULT 'Goa trip',
      contributed_amount REAL NOT NULL DEFAULT 0,
      emoji_plant TEXT NOT NULL DEFAULT '🌴',
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS buddy_wishlist (
      id TEXT PRIMARY KEY,
      user_key TEXT NOT NULL,
      item TEXT NOT NULL,
      amount_inr REAL NOT NULL,
      persona TEXT NOT NULL DEFAULT 'hype',
      status TEXT NOT NULL DEFAULT 'cooling',
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )`,
  ];
  for (const sql of stmts) {
    await db.prepare(sql).run().catch(() => {});
  }
  await db.prepare("ALTER TABLE buddy_state ADD COLUMN last_save_date TEXT").run().catch(() => {});
  await db.prepare("ALTER TABLE buddy_state ADD COLUMN world_theme TEXT DEFAULT 'goa'").run().catch(() => {});
  await db.prepare("ALTER TABLE buddy_saves ADD COLUMN xp_earned INTEGER NOT NULL DEFAULT 0").run().catch(() => {});
  await db.prepare("ALTER TABLE buddy_saves ADD COLUMN is_seed INTEGER NOT NULL DEFAULT 0").run().catch(() => {});
}

const IST_OFFSET_MS = 5.5 * 3600 * 1000;
const DAY_MS = 86400 * 1000;
const DEMO_SEED_SOURCES = new Set([
  "Skipped weekend lounge & hosted at home",
  "Cancelled unused streaming & gym autopay",
  "Took metro & packed tiffin for 4 days",
]);

function isDemoSeedRow(isDemo, row) {
  if (!isDemo || !row) return false;
  return Number(row.is_seed || 0) === 1 || DEMO_SEED_SOURCES.has(String(row.source || ""));
}

export function toIstDateString(rawTs, fallbackMs = Date.now()) {
  let dt;
  if (rawTs instanceof Date) {
    dt = rawTs;
  } else if (typeof rawTs === "number") {
    dt = new Date(rawTs);
  } else {
    const s = String(rawTs || "").trim();
    if (!s) {
      dt = new Date(fallbackMs);
    } else if (/^\d{4}-\d{2}-\d{2}$/.test(s)) {
      return s;
    } else {
      dt = new Date(s.includes("T") ? s : s.replace(" ", "T") + "Z");
      if (Number.isNaN(dt.getTime())) dt = new Date(fallbackMs);
    }
  }
  return new Date(dt.getTime() + IST_OFFSET_MS).toISOString().slice(0, 10);
}

export function getCurrentIstWeekBounds(nowMs = Date.now()) {
  const istNow = new Date(nowMs + IST_OFFSET_MS);
  const dow = istNow.getUTCDay(); // 0=Sun, 1=Mon ... 6=Sat
  const daysSinceMonday = (dow + 6) % 7;
  const mondayUtcMs = Date.UTC(istNow.getUTCFullYear(), istNow.getUTCMonth(), istNow.getUTCDate() - daysSinceMonday);
  const sundayUtcMs = mondayUtcMs + 6 * DAY_MS;
  const startDate = new Date(mondayUtcMs);
  const endDate = new Date(sundayUtcMs);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const startLabel = `${startDate.getUTCDate()} ${months[startDate.getUTCMonth()]}`;
  const endLabel = `${endDate.getUTCDate()} ${months[endDate.getUTCMonth()]} ${endDate.getUTCFullYear()}`;
  return {
    week_start_date: startDate.toISOString().slice(0, 10),
    week_end_date: endDate.toISOString().slice(0, 10),
    week_range_label: `${startLabel} – ${endLabel}`,
  };
}

export function computeConsecutiveStreakDays(istDayIterable) {
  const sorted = Array.from(new Set(Array.from(istDayIterable || []).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d))))
    .sort()
    .reverse();
  if (sorted.length === 0) return 0;
  let streak = 1;
  let prevMs = Date.parse(sorted[0] + "T00:00:00Z");
  for (let i = 1; i < sorted.length; i++) {
    const curMs = Date.parse(sorted[i] + "T00:00:00Z");
    if (prevMs - curMs === DAY_MS) {
      streak++;
      prevMs = curMs;
    } else {
      break;
    }
  }
  return streak;
}

export function computeWeeklyWrapped(allActiveSaves, savedAmount, goalTarget, nowMs = Date.now()) {
  const bounds = getCurrentIstWeekBounds(nowMs);
  const active = (allActiveSaves || []).filter((r) => Number(r.undone || 0) !== 1);
  const weekRows = active.filter((r) => {
    const d = toIstDateString(r.created_at, nowMs);
    return d >= bounds.week_start_date && d <= bounds.week_end_date;
  });

  const weeklySaved = weekRows.reduce((acc, r) => acc + Math.max(0, Math.round(Number(r.amount_inr || 0))), 0);
  const weeklyDecisions = weekRows.length;
  const allTimeSaved = Math.max(0, Math.round(Number(savedAmount ?? 0)));
  const allTimeDecisions = active.length;
  const rem = Math.max(0, Math.max(500, Math.round(Number(goalTarget ?? 10000))) - allTimeSaved);

  let weeklyTopHabit = "Start your first confirmed saving";
  if (weekRows.length > 0) {
    const sortedWeek = [...weekRows].sort((a, b) => Number(b.amount_inr || 0) - Number(a.amount_inr || 0));
    weeklyTopHabit = String(sortedWeek[0].source || "Smart saving");
  } else if (allTimeDecisions > 0) {
    weeklyTopHabit = "No confirmed savings yet this week";
  }

  const weekDaySet = new Set(weekRows.map((r) => toIstDateString(r.created_at, nowMs)));
  const weeklyActiveDays = weekDaySet.size;

  let projectedDays;
  if (allTimeDecisions === 0 || allTimeSaved <= 0) {
    projectedDays = "Log your first confirmed saving to unlock your pace forecast";
  } else if (rem === 0) {
    projectedDays = "Goal 100% funded!";
  } else if (weeklyActiveDays < 3) {
    projectedDays = "Record savings on three days this week for a pace estimate";
  } else if (weeklyDecisions > 0 && weeklySaved > 0) {
    const avgDaily = Math.max(1, Math.round(weeklySaved / Math.max(1, weeklyActiveDays)));
    const days = Math.max(1, Math.ceil(rem / avgDaily));
    projectedDays = days + (days === 1 ? " saving day" : " saving days") + " at this week's pace";
  } else {
    projectedDays = "Log a saving this week to update your weekly pace";
  }

  return {
    ...bounds,
    weekly_saved_inr: weeklySaved,
    weekly_decisions: weeklyDecisions,
    weekly_active_days: weeklyActiveDays,
    weekly_top_habit: weeklyTopHabit,
    all_time_saved_inr: allTimeSaved,
    all_time_decisions: allTimeDecisions,
    projected_days: projectedDays,
  };
}

function safeParseJson(raw, fallback) {
  if (!raw || typeof raw !== "string") return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function computeIslandStage(savedAmount, goalTarget, worldTheme = "goa") {
  const milestones = getWorldMilestones(worldTheme);
  const target = Math.max(1, Number(goalTarget) || 10000);
  const pct = Math.min(100, Math.max(0, (Number(savedAmount || 0) / target) * 100));
  let stage = milestones[0];
  for (const m of milestones) {
    if (pct >= m.pct) stage = m;
  }
  return { pct: Math.round(pct * 10) / 10, stage };
}

export function computeNextMilestone(savedAmount, goalTarget, worldTheme = "goa") {
  const milestones = getWorldMilestones(worldTheme);
  const target = Math.max(500, Math.round(Number(goalTarget || 10000)));
  const saved = Math.round(Number(savedAmount || 0));
  for (const m of milestones) {
    const thresholdInr = Math.round((target * m.pct) / 100);
    if (m.pct > 0 && saved < thresholdInr) {
      return {
        ...m,
        threshold_inr: thresholdInr,
        remaining_inr: Math.max(0, thresholdInr - saved),
        unlocked: false,
      };
    }
  }
  return null;
}

export function getBuddyUserKey(request, user) {
  const hdr = request.headers.get("x-buddy-key");
  const cleanHdr = hdr && /^[a-zA-Z0-9_:-]{4,80}$/.test(hdr.trim()) ? hdr.trim() : null;
  // Always honour explicit demo: keys so /demo is strictly isolated even if the user is signed in
  if (cleanHdr && cleanHdr.startsWith("demo:")) return cleanHdr;
  if (user?.id) return `user:${String(user.id)}`;
  if (cleanHdr) return cleanHdr;
  try {
    const url = new URL(request.url);
    const qk = url.searchParams.get("key");
    if (qk && /^[a-zA-Z0-9_:-]{4,80}$/.test(qk.trim())) return qk.trim();
  } catch {}
  return "demo:default";
}

export async function seedBuddyForUser(db, userKey) {
  await ensureBuddyTables(db);
  const existing = await db
    .prepare("SELECT * FROM buddy_state WHERE user_key = ?")
    .bind(userKey)
    .first()
    .catch(() => null);

  const isDemo = isDemoUserKey(userKey);

  if (!existing) {
    if (isDemo) {
      await db
        .prepare(
          `INSERT INTO buddy_state (user_key, goal_name, goal_target, saved_amount, streak_days, island_stage, xp, persona, language, world_theme, stamps_json, unlocked_milestones_json)
           VALUES (?, 'Goa trip', 10000, 4750, 4, 1, 450, 'hype', 'hi-IN', 'goa', '["first_acorn","streak_4"]', '["sandy_shore"]')`,
        )
        .bind(userKey)
        .run()
        .catch(() => {});
    } else {
      // Honest zero-start for personalised /app users — ZERO fabricated savings, XP, or streaks!
      await db
        .prepare(
          `INSERT INTO buddy_state (user_key, goal_name, goal_target, saved_amount, streak_days, island_stage, xp, persona, language, world_theme, stamps_json, unlocked_milestones_json)
           VALUES (?, 'My Savings Goal', 10000, 0, 0, 1, 0, 'hype', 'en-IN', 'goa', '[]', '[]')`,
        )
        .bind(userKey)
        .run()
        .catch(() => {});
    }
  }

  const stateRow =
    existing ||
    (await db
      .prepare("SELECT * FROM buddy_state WHERE user_key = ?")
      .bind(userKey)
      .first()
      .catch(() => null));

  const currentGoalName = stateRow?.goal_name || (isDemo ? "Goa trip" : "My Savings Goal");
  const currentTheme = detectWorldTheme(currentGoalName, stateRow?.world_theme);

  const mCount = await db
    .prepare("SELECT COUNT(*) as c FROM buddy_missions WHERE user_key = ?")
    .bind(userKey)
    .first()
    .catch(() => ({ c: 0 }));

  if (!mCount || Number(mCount.c || 0) === 0) {
    const starterMissions = buildGoalMissions(currentGoalName, currentTheme);
    for (let i = 0; i < starterMissions.length; i++) {
      const m = starterMissions[i];
      await db
        .prepare(
          `INSERT INTO buddy_missions (id, user_key, title, description, save_amount, category, status)
           VALUES (?, ?, ?, ?, ?, ?, ?)`,
        )
        .bind(randomId("msn"), userKey, m.title, m.description, m.save_amount, m.category, i === 0 ? "active" : "queued")
        .run()
        .catch(() => {});
    }
  }

  // Seed sample wishlist, shared garden crew, and starter history ONLY for demo keys
  if (isDemo) {
    const wCount = await db
      .prepare("SELECT COUNT(*) as c FROM buddy_wishlist WHERE user_key = ?")
      .bind(userKey)
      .first()
      .catch(() => ({ c: 0 }));

    if (!wCount || Number(wCount.c || 0) === 0) {
      const exp1 = new Date(Date.now() + 36 * 3600 * 1000).toISOString();
      const exp2 = new Date(Date.now() + 18 * 3600 * 1000).toISOString();
      await db
        .prepare(
          `INSERT INTO buddy_wishlist (id, user_key, item, amount_inr, persona, status, expires_at)
           VALUES (?, ?, ?, ?, 'roast', 'cooling', ?)`,
        )
        .bind(randomId("wsh"), userKey, "Sony WH-1000XM5 Headphones", 4999, exp1)
        .run()
        .catch(() => {});
      await db
        .prepare(
          `INSERT INTO buddy_wishlist (id, user_key, item, amount_inr, persona, status, expires_at)
           VALUES (?, ?, ?, ?, 'aai', 'cooling', ?)`,
        )
        .bind(randomId("wsh"), userKey, "Limited-edition Sneakers", 3200, exp2)
        .run()
        .catch(() => {});
    }

    const gCount = await db
      .prepare("SELECT COUNT(*) as c FROM shared_garden WHERE user_key = ?")
      .bind(userKey)
      .first()
      .catch(() => ({ c: 0 }));

    if (!gCount || Number(gCount.c || 0) === 0) {
      const starters = [
        { name: "You", amt: 4750, plant: "🌴" },
        { name: "Priya (Sister)", amt: 2200, plant: "🌺" },
        { name: "Rohan (Goa Crew)", amt: 1850, plant: "🥥" },
      ];
      for (const s of starters) {
        await db
          .prepare(
            `INSERT INTO shared_garden (id, user_key, member_name, goal_name, contributed_amount, emoji_plant)
             VALUES (?, ?, ?, 'Goa trip', ?, ?)`,
          )
          .bind(randomId("grd"), userKey, s.name, s.amt, s.plant)
          .run()
          .catch(() => {});
      }
    }

    const sCount = await db
      .prepare("SELECT COUNT(*) as c FROM buddy_saves WHERE user_key = ?")
      .bind(userKey)
      .first()
      .catch(() => ({ c: 0 }));
    if (!sCount || Number(sCount.c || 0) === 0) {
      const nowMs = Date.now();
      const demoSaves = [
        { amt: 2500, src: "Skipped weekend lounge & hosted at home", daysAgo: 3 },
        { amt: 1450, src: "Cancelled unused streaming & gym autopay", daysAgo: 2 },
        { amt: 800, src: "Took metro & packed tiffin for 4 days", daysAgo: 1 },
      ];
      for (const ds of demoSaves) {
        const ts = new Date(nowMs - ds.daysAgo * DAY_MS).toISOString();
        await db
          .prepare(
            `INSERT INTO buddy_saves (id, user_key, amount_inr, source, goal_name, xp_earned, is_seed, undone, created_at)
             VALUES (?, ?, ?, ?, 'Goa trip', 150, 1, 0, ?)`,
          )
          .bind(randomId("sav"), userKey, ds.amt, ds.src, ts)
          .run()
          .catch(() => {});
      }
    }
  } else {
    // Personalised /app user starts with only "You" at ₹0 in their garden
    const gCount = await db
      .prepare("SELECT COUNT(*) as c FROM shared_garden WHERE user_key = ?")
      .bind(userKey)
      .first()
      .catch(() => ({ c: 0 }));
    if (!gCount || Number(gCount.c || 0) === 0) {
      await db
        .prepare(
          `INSERT INTO shared_garden (id, user_key, member_name, goal_name, contributed_amount, emoji_plant)
           VALUES (?, ?, 'You', ?, 0, '🌱')`,
        )
        .bind(randomId("grd"), userKey, currentGoalName)
        .run()
        .catch(() => {});
    }
  }
}

export async function updateBuddyGoal(db, userKey, body = {}, options = {}) {
  await ensureBuddyTables(db);
  if (body.reset_demo) {
    if (!isDemoUserKey(userKey)) return {ok:false, status:403, error:"Only sample goals can be reset."};
    await db.prepare("DELETE FROM buddy_state WHERE user_key = ?").bind(userKey).run().catch(() => {});
    await db.prepare("DELETE FROM buddy_missions WHERE user_key = ?").bind(userKey).run().catch(() => {});
    await db.prepare("DELETE FROM buddy_wishlist WHERE user_key = ?").bind(userKey).run().catch(() => {});
    await db.prepare("DELETE FROM shared_garden WHERE user_key = ?").bind(userKey).run().catch(() => {});
    await db.prepare("DELETE FROM buddy_commitments WHERE user_key = ?").bind(userKey).run().catch(() => {});
    await db.prepare("DELETE FROM buddy_saves WHERE user_key = ?").bind(userKey).run().catch(() => {});
    const fresh = await getBuddyStatePayload(db, userKey, options);
    return { ok: true, reset: true, state: fresh };
  }

  const before = await getBuddyStatePayload(db, userKey, options);
  const goalName = String(body.goal_name || before.goal_name || "My Savings Goal").trim().slice(0, 60) || "My Savings Goal";
  const goalTarget = Math.max(500, Math.min(10000000, Math.round(Number(body.goal_target || before.goal_target || 10000))));
  const worldTheme = detectWorldTheme(goalName, body.world_theme);
  const language = body.language && LANGUAGES[String(body.language)] ? String(body.language) : null;
  const persona = ["hype", "roast", "aai", "calm"].includes(String(body.persona || "").toLowerCase())
    ? String(body.persona).toLowerCase()
    : null;

  await db
    .prepare(
      `UPDATE buddy_state
       SET goal_name = ?, goal_target = ?, world_theme = ?, language = COALESCE(?, language), persona = COALESCE(?, persona), updated_at = CURRENT_TIMESTAMP
       WHERE user_key = ?`,
    )
    .bind(goalName, goalTarget, worldTheme, language, persona, userKey)
    .run()
    .catch(() => {});

  await db
    .prepare("UPDATE shared_garden SET goal_name = ?, updated_at = CURRENT_TIMESTAMP WHERE user_key = ?")
    .bind(goalName, userKey)
    .run()
    .catch(() => {});

  const goalChanged = goalName !== before.goal_name || worldTheme !== before.world_theme;
  if (body.reset_missions === true || goalChanged) {
    await db.prepare("DELETE FROM buddy_missions WHERE user_key = ?").bind(userKey).run().catch(() => {});
    const freshMissions = buildGoalMissions(goalName, worldTheme);
    for (let i = 0; i < freshMissions.length; i++) {
      const m = freshMissions[i];
      await db
        .prepare(
          `INSERT INTO buddy_missions (id, user_key, title, description, save_amount, category, status)
           VALUES (?, ?, ?, ?, ?, ?, ?)`,
        )
        .bind(randomId("msn"), userKey, m.title, m.description, m.save_amount, m.category, i === 0 ? "active" : "queued")
        .run()
        .catch(() => {});
    }
  }

  const state = await getBuddyStatePayload(db, userKey, options);
  return { ok: true, state };
}

export async function getBuddyStatePayload(db, userKey, options = {}) {
  await seedBuddyForUser(db, userKey);

  const [stateRow, missionsRes, wishlistRes, gardenRes, quizRes, commitmentsRes, savesRes, allActiveSavesRes] = await Promise.all([
    db.prepare("SELECT * FROM buddy_state WHERE user_key = ?").bind(userKey).first().catch(() => null),
    db.prepare("SELECT * FROM buddy_missions WHERE user_key = ? ORDER BY created_at ASC").bind(userKey).all().catch(() => ({ results: [] })),
    db.prepare("SELECT * FROM buddy_wishlist WHERE user_key = ? ORDER BY created_at DESC").bind(userKey).all().catch(() => ({ results: [] })),
    db.prepare("SELECT * FROM shared_garden WHERE user_key = ? ORDER BY contributed_amount DESC").bind(userKey).all().catch(() => ({ results: [] })),
    db.prepare("SELECT MAX(score) as best_score, COUNT(*) as attempts FROM buddy_quiz_scores WHERE user_key = ?").bind(userKey).first().catch(() => null),
    db.prepare("SELECT * FROM buddy_commitments WHERE user_key = ? AND status = 'pending' ORDER BY created_at DESC").bind(userKey).all().catch(() => ({ results: [] })),
    db.prepare("SELECT * FROM buddy_saves WHERE user_key = ? ORDER BY created_at DESC LIMIT 60").bind(userKey).all().catch(() => ({ results: [] })),
    db.prepare("SELECT id, amount_inr, source, undone, created_at FROM buddy_saves WHERE user_key = ? AND undone = 0 ORDER BY created_at DESC").bind(userKey).all().catch(() => ({ results: [] })),
  ]);

  const isDemo = isDemoUserKey(userKey);
  const row = stateRow || {
    goal_name: isDemo ? "Goa trip" : "My Savings Goal",
    goal_target: 10000,
    saved_amount: isDemo ? 4750 : 0,
    streak_days: isDemo ? 4 : 0,
    last_save_date: null,
    island_stage: 1,
    xp: isDemo ? 450 : 0,
    persona: "hype",
    language: isDemo ? "hi-IN" : "en-IN",
    world_theme: "goa",
    stamps_json: isDemo ? '["first_acorn","streak_4"]' : "[]",
    unlocked_milestones_json: isDemo ? '["sandy_shore"]' : "[]",
  };

  const goalName = row.goal_name || (isDemo ? "Goa trip" : "My Savings Goal");
  const worldTheme = detectWorldTheme(goalName, row.world_theme);
  const worldMeta = GOAL_WORLDS[worldTheme] || GOAL_WORLDS.goa;
  const worldMilestones = worldMeta.milestones;

  const savedAmount = Math.max(0, Math.round(Number(row.saved_amount ?? 0)));
  const goalTarget = Math.max(500, Math.round(Number(row.goal_target ?? 10000)));
  const streakDays = Math.max(0, Math.round(Number(row.streak_days ?? 0)));
  const xp = Math.max(0, Math.round(Number(row.xp ?? 0)));

  const { pct, stage } = computeIslandStage(savedAmount, goalTarget, worldTheme);
  const stampIds = safeParseJson(row.stamps_json, []);
  const missions = missionsRes?.results || [];
  const completedMissions = missions.filter((m) => m.status === "completed");
  const activeMission =
    missions.find((m) => m.status === "active") ||
    missions.find((m) => m.status === "queued") ||
    null;

  const milestones = worldMilestones.map((m) => {
    const thresholdInr = Math.round((goalTarget * m.pct) / 100);
    const unlocked = m.pct === 0 ? true : savedAmount >= thresholdInr;
    return {
      ...m,
      threshold_inr: thresholdInr,
      remaining_inr: Math.max(0, thresholdInr - savedAmount),
      unlocked,
    };
  });

  const stamps = STAMP_CATALOG.map((s) => ({
    ...s,
    unlocked: stampIds.includes(s.id),
  }));

  const goalId = deriveGoalId(worldTheme);
  const setAsideEnabled = Boolean(options?.setAsideEnabled);
  const voiceEntriesEnabled = Boolean(options?.voiceEntriesEnabled);
  const loanPreviewEnabled = Boolean(options?.loanPreviewEnabled);
  const nowMs = options?.nowMs ?? Date.now();
  const garden = gardenRes?.results || [];
  const gardenTotal = garden.reduce((acc, g) => acc + Number(g.contributed_amount || 0), 0);
  const savesHistory = (savesRes?.results || []).map((r) => ({
    id: r.id,
    amount_inr: Math.round(Number(r.amount_inr || 0)),
    source: r.source,
    goal_name: r.goal_name || goalName,
    undone: Number(r.undone || 0) === 1,
    is_seed: Number(r.is_seed || 0) === 1,
    created_at: r.created_at,
  }));
  const allActiveSaves = allActiveSavesRes?.results || savesHistory.filter((r) => !r.undone);

  let effectiveSaved = savedAmount;
  let effectivePct = pct;
  let effectiveStage = stage;
  let effectiveMilestones = milestones;
  let effectiveNextMilestone = computeNextMilestone(savedAmount, goalTarget, worldTheme);
  let effectiveXp = xp;
  let weeklyWrapped = computeWeeklyWrapped(allActiveSaves, savedAmount, goalTarget, nowMs);
  let setAsidePayload = null;

  if (setAsideEnabled) {
    setAsidePayload = await getSetAsideSummary(db, userKey, goalId, allActiveSaves, nowMs);
    effectiveSaved = setAsidePayload.net_set_aside_inr;
    const netStageInfo = computeIslandStage(effectiveSaved, goalTarget, worldTheme);
    effectivePct = netStageInfo.pct;
    effectiveStage = netStageInfo.stage;
    effectiveMilestones = worldMilestones.map((m) => {
      const thresholdInr = Math.round((goalTarget * m.pct) / 100);
      const unlocked = m.pct === 0 ? true : effectiveSaved >= thresholdInr;
      return {
        ...m,
        threshold_inr: thresholdInr,
        remaining_inr: Math.max(0, thresholdInr - effectiveSaved),
        unlocked,
      };
    });
    effectiveNextMilestone = computeNextMilestone(effectiveSaved, goalTarget, worldTheme);

    const previewInr = setAsidePayload.preview_total_inr;
    const previewStageInfo = computeIslandStage(previewInr, goalTarget, worldTheme);
    setAsidePayload.preview_progress_pct = previewStageInfo.pct;
    setAsidePayload.preview_next_milestone = computeNextMilestone(previewInr, goalTarget, worldTheme);
    setAsidePayload.preview_unlocked_ids = worldMilestones
      .filter((m) => m.pct === 0 || previewInr >= Math.round((goalTarget * m.pct) / 100))
      .map((m) => m.id);

    // Habit XP from decisions (awarded once per decision) + monetary milestone XP strictly from net set-aside funds
    const seedRows = allActiveSaves.filter((r) => isDemoSeedRow(isDemo, r));
    const userRows = allActiveSaves.filter((r) => !isDemoSeedRow(isDemo, r));
    const seedXp = isDemo && seedRows.length > 0 ? Math.round((seedRows.length / 3) * 450) : 0;
    const habitXp = userRows.length * 50;
    const netMilestoneXp = effectiveMilestones.filter((m) => m.pct > 0 && m.unlocked).length * 120;
    effectiveXp = allActiveSaves.length === 0 && effectiveSaved === 0 ? 0 : seedXp + habitXp + netMilestoneXp;

    // Enrich weeklyWrapped with independent IST weekly event buckets
    const w = setAsidePayload.weekly;
    weeklyWrapped = {
      ...weeklyWrapped,
      week_start_date: w.week_start_date,
      week_end_date: w.week_end_date,
      week_range_label: w.week_range_label,
      weekly_spent_less_inr: w.spent_less_inr,
      weekly_moved_inr: w.moved_inr,
      weekly_taken_back_inr: w.taken_back_inr,
      weekly_net_change_inr: w.net_change_inr,
      all_time_set_aside_inr: w.all_time_set_aside_inr,
      weekly_saved_inr: w.moved_inr,
      all_time_saved_inr: w.all_time_set_aside_inr,
      all_time_progress_pct: effectivePct,
      weekly_decisions_count: w.decisions_this_week,
    };
  }

  // Small game changes: Bus-stop sapling + Weekly story + Debt-free sunrise (honest, supportive, non-manipulative)
  const nonSeedConfirmed = allActiveSaves.filter((r) => !isDemoSeedRow(isDemo, r));
  const hasConfirmedDecision = allActiveSaves.length > 0;
  const hasReportedContribution = setAsidePayload
    ? (setAsidePayload.ledger || []).some((e) => e.entry_type === "contribution" && Number(e.amount_paise || 0) > 0)
    : false;
  const day7Checkins = setAsidePayload
    ? (setAsidePayload.retention?.checkins || []).filter((c) => Number(c.milestone_day) === 7 && c.status !== "skip")
    : [];
  const day7RetainedPaise = Number(day7Checkins[0]?.reported_remaining_paise || 0);
  const saplingStage = day7RetainedPaise > 0 ? 3 : (hasReportedContribution ? 2 : (hasConfirmedDecision ? 1 : 0));
  const saplingSource =
    saplingStage === 3
      ? "Day-7 retention check · ₹" + Math.round(day7RetainedPaise / 100).toLocaleString("en-IN") + " reported still held"
      : saplingStage === 2
        ? "Watered by your reported transfer (self-reported)"
        : saplingStage === 1
          ? "Planted by your confirmed lower-cost decision"
          : "Confirm a lower-cost choice to plant your Bus-Stop Sapling";
  const busStopSapling = {
    stage: saplingStage,
    stage_label: ["Seed", "Sapling planted", "Sapling watered", "Leaf grown"][saplingStage],
    source_label: saplingSource,
    day7_retained_inr: Math.round(day7RetainedPaise / 100),
    confirmed_decisions_count: nonSeedConfirmed.length,
  };

  // Weekly story: decision, set aside, reported held (Unknown if unreported), review rewarded at most once/week
  const weekBoundsForStory = getCurrentIstWeekBounds(nowMs);
  await db
    .prepare(
      "CREATE TABLE IF NOT EXISTS weekly_story_reviews (id TEXT PRIMARY KEY, user_key TEXT NOT NULL, week_start_ist TEXT NOT NULL, xp_awarded INTEGER NOT NULL DEFAULT 25, created_at TEXT NOT NULL DEFAULT (datetime('now')), UNIQUE(user_key, week_start_ist))"
    )
    .run()
    .catch(() => {});
  const storyReviewRow = await db
    .prepare("SELECT id, xp_awarded, created_at FROM weekly_story_reviews WHERE user_key = ? AND week_start_ist = ?")
    .bind(userKey, weekBoundsForStory.week_start_date)
    .first()
    .catch(() => null);
  const allCheckins = setAsidePayload?.retention?.checkins || [];
  // Check-ins are snapshots of one balance, never additive transactions.
  const latest = allCheckins[0];
  const retentionReported = latest?.reported_remaining_paise != null && latest.status !== "skip";
  const reportedHeldInr = retentionReported
    ? Number(latest.reported_remaining_paise) / 100
    : null;
  const openSetAsideInr = setAsidePayload?.open_to_set_aside_inr || 0;
  const weeklyStory = {
    week_start_ist: weekBoundsForStory.week_start_date,
    week_range_label: weeklyWrapped.week_range_label,
    decisions_this_week: weeklyWrapped.weekly_decisions_count ?? weeklyWrapped.weekly_decisions ?? 0,
    spent_less_this_week_inr: setAsidePayload ? setAsidePayload.weekly.spent_less_inr : weeklyWrapped.weekly_saved_inr,
    money_set_aside_this_week_inr: setAsidePayload ? setAsidePayload.weekly.moved_inr : 0,
    money_still_reported_held_inr: reportedHeldInr,
    retention_status: retentionReported ? "reported" : "unknown",
    retention_label: retentionReported ? "₹" + reportedHeldInr.toLocaleString("en-IN") + " at last check" : "Unknown (not checked yet)",
    next_voluntary_action:
      openSetAsideInr > 0
        ? "Optional: review ₹" + openSetAsideInr.toLocaleString("en-IN") + " still open to set aside"
        : "Optional: check in on your savings whenever it suits you",
    review_rewarded_this_week: Boolean(storyReviewRow),
    review_xp_this_week: Number(storyReviewRow?.xp_awarded || 0),
    public_debt_balances_shown: false,
    no_forced_streaks: true,
  };
  if (storyReviewRow) {
    effectiveXp += Number(storyReviewRow.xp_awarded || 0);
  }

  let loansList = [];
  let debtFreeSunrise = null;
  if (loanPreviewEnabled) {
    loansList = await listUserLoans(db, userKey).catch(() => []);
    debtFreeSunrise = computeDebtFreeSunrise(loansList[0] || null);
  }
  let voiceEntries = [];
  if (voiceEntriesEnabled) {
    voiceEntries = await listVoiceEntries(db, userKey, 20).catch(() => []);
  }

  return {
    ok: true,
    user_key: userKey,
    goal_id: goalId,
    is_demo: isDemo,
    set_aside_enabled: setAsideEnabled,
    voice_entries_enabled: voiceEntriesEnabled,
    loan_preview_enabled: loanPreviewEnabled,
    bus_stop_sapling: busStopSapling,
    weekly_story: weeklyStory,
    debt_free_sunrise: debtFreeSunrise,
    loans: loansList,
    voice_entries: voiceEntries,
    month_flow: voiceEntriesEnabled ? await monthFlow(db,userKey).catch(()=>null) : null,
    goal_name: goalName,
    goal_target: goalTarget,
    world_theme: worldTheme,
    world_label: worldMeta.label,
    world_nav_label: worldMeta.nav_label || "My World",
    world_emoji: worldMeta.emoji,
    world_tagline: worldMeta.tagline,
    saved_amount: effectiveSaved,
    spent_less_amount: setAsideEnabled ? setAsidePayload.spent_less_inr : savedAmount,
    remaining_amount: Math.max(0, goalTarget - effectiveSaved),
    progress_pct: effectivePct,
    streak_days: streakDays,
    last_save_date: row.last_save_date || null,
    island_stage: effectiveStage.stage,
    current_island: effectiveStage,
    next_milestone: effectiveNextMilestone,
    xp: effectiveXp,
    persona: row.persona || "hype",
    language: row.language || (isDemo ? "hi-IN" : "en-IN"),
    active_mission: activeMission,
    completed_missions_count: completedMissions.length,
    missions,
    pending_commitments: commitmentsRes?.results || [],
    saves_history: savesHistory,
    weekly_wrapped: weeklyWrapped,
    set_aside: setAsidePayload,
    milestones: effectiveMilestones,
    stamps,
    wishlist: wishlistRes?.results || [],
    garden,
    garden_total_inr: Math.round(gardenTotal),
    quiz_best: Number(quizRes?.best_score || 0),
    quiz_attempts: Number(quizRes?.attempts || 0),
  };
}

export async function createPendingCommitment(db, userKey, payload = {}, options = {}) {
  await getBuddyStatePayload(db, userKey, options);
  const amount = Math.max(10, Math.min(500000, Math.round(Number(payload.amount || 0))));
  if (!amount) {
    return { ok: false, status: 400, error: "Valid saving amount required" };
  }
  const source = String(payload.source || "Pending saving commitment").slice(0, 140);
  const missionId = payload.mission_id ? String(payload.mission_id) : null;
  const id = randomId("cmt");
  await db
    .prepare(
      `INSERT INTO buddy_commitments (id, user_key, amount, source, mission_id, status)
       VALUES (?, ?, ?, ?, ?, 'pending')`,
    )
    .bind(id, userKey, amount, source, missionId)
    .run()
    .catch(() => {});

  const state = await getBuddyStatePayload(db, userKey, options);
  return { ok: true, id, credited: 0, state };
}

export async function recordBuddySave(db, userKey, payload = {}, options = {}) {
  if (payload.confirmed !== true) {
    return {
      ok: false,
      status: 400,
      error: "Explicit user confirmation required before crediting savings (pass confirmed: true).",
    };
  }

  const before = await getBuddyStatePayload(db, userKey, options);
  const amount = Number(payload.amount);
  if (!Number.isSafeInteger(amount) || amount < 1 || amount > 1000000) {
    return { ok:false, status:400, error:"Enter a whole amount between ₹1 and ₹10,00,000." };
  }
  const source = String(payload.source || "Confirmed saving").slice(0, 140);
  let missionId = payload.mission_id ? String(payload.mission_id) : null;
  const wishlistId = payload.wishlist_id ? String(payload.wishlist_id) : null;
  const commitmentId = payload.commitment_id ? String(payload.commitment_id) : null;

  if (
    !missionId &&
    before.active_mission &&
    /cook|dinner|tiffin|home|khana|jevan/i.test(source) &&
    /cook|dinner|tiffin/i.test(before.active_mission.title || "")
  ) {
    missionId = before.active_mission.id;
  }

  const oldPct = before.progress_pct;
  const prevUnlocked = new Set(before.milestones.filter((m) => m.unlocked).map((m) => m.id));
  const prevStamps = new Set(before.stamps.filter((s) => s.unlocked).map((s) => s.id));

  const saveId = randomId("sav");
  await db
    .prepare(
      `INSERT INTO buddy_saves (id, user_key, amount_inr, source, goal_name, xp_earned, is_seed, undone)
       VALUES (?, ?, ?, ?, ?, 50, 0, 0)`,
    )
    .bind(saveId, userKey, amount, source, before.goal_name)
    .run()
    .catch(() => {});

  if (missionId) {
    await db
      .prepare("UPDATE buddy_missions SET status = 'completed' WHERE id = ? AND user_key = ?")
      .bind(missionId, userKey)
      .run()
      .catch(() => {});
    const nextQueued = await db
      .prepare("SELECT id FROM buddy_missions WHERE user_key = ? AND status = 'queued' ORDER BY created_at ASC LIMIT 1")
      .bind(userKey)
      .first()
      .catch(() => null);
    if (nextQueued?.id) {
      await db
        .prepare("UPDATE buddy_missions SET status = 'active' WHERE id = ? AND user_key = ?")
        .bind(nextQueued.id, userKey)
        .run()
        .catch(() => {});
    }
  }

  if (commitmentId) {
    await db
      .prepare("UPDATE buddy_commitments SET status = 'confirmed' WHERE id = ? AND user_key = ?")
      .bind(commitmentId, userKey)
      .run()
      .catch(() => {});
  }

  if (wishlistId) {
    await db
      .prepare("UPDATE buddy_wishlist SET status = 'banked' WHERE id = ? AND user_key = ?")
      .bind(wishlistId, userKey)
      .run()
      .catch(() => {});
  }

  if (options?.setAsideEnabled) {
    await recordPilotFirstDecision(db, userKey);
  }
  await recomputeDerivedStateFromSaves(db, userKey);
  const after = await getBuddyStatePayload(db, userKey, options);
  const newPct = after.progress_pct;
  const newlyUnlocked = after.milestones.find((m) => m.pct > 0 && m.unlocked && !prevUnlocked.has(m.id)) || null;
  const stampEarned = after.stamps.find((s) => s.unlocked && !prevStamps.has(s.id)) || null;
  const xpGain = Math.max(0, after.xp - before.xp);

  let headline = `+₹${amount.toLocaleString("en-IN")} closer to ${after.goal_name}!`;
  if (oldPct < 50 && newPct >= 50) {
    headline = `Halfway to ${after.goal_name.replace(/\s*trip$/i, "")}!`;
  } else if (newPct >= 100 && oldPct < 100) {
    headline = `${after.goal_name} 100% funded!`;
  } else if (newlyUnlocked) {
    headline = `${newlyUnlocked.title} unlocked!`;
  }

  return {
    ok: true,
    confirmed: true,
    save_id: saveId,
    amount_saved: amount,
    source,
    xp_earned: xpGain,
    previous_pct: oldPct,
    new_pct: newPct,
    unlocked_milestone: newlyUnlocked,
    newly_unlocked_milestone: newlyUnlocked,
    badge_text: newlyUnlocked ? newlyUnlocked.badge : after.current_island?.badge || "Milestone progress",
    island_image: newlyUnlocked ? newlyUnlocked.image : after.current_island?.image || "/assets/buddy/island-hut.jpg",
    celebration_subhead: options.setAsideEnabled ? "No money moved" : `₹${amount.toLocaleString("en-IN")} set aside`,
    stamp_earned: stampEarned,
    celebration_headline: options.setAsideEnabled ? "Decision recorded" : headline,
    state: after,
  };
}

export async function recomputeDerivedStateFromSaves(db, userKey) {
  await ensureBuddyTables(db);
  const [stateRow, activeSavesRes, quizRes, bankedWishRes] = await Promise.all([
    db.prepare("SELECT * FROM buddy_state WHERE user_key = ?").bind(userKey).first().catch(() => null),
    db
      .prepare("SELECT * FROM buddy_saves WHERE user_key = ? AND undone = 0 ORDER BY created_at ASC")
      .bind(userKey)
      .all()
      .catch(() => ({ results: [] })),
    db
      .prepare("SELECT MAX(score) as best_score FROM buddy_quiz_scores WHERE user_key = ?")
      .bind(userKey)
      .first()
      .catch(() => null),
    db
      .prepare("SELECT COUNT(*) as c FROM buddy_wishlist WHERE user_key = ? AND status = 'banked'")
      .bind(userKey)
      .first()
      .catch(() => null),
  ]);

  if (!stateRow) return null;

  const isDemo = isDemoUserKey(userKey);
  const goalName = stateRow.goal_name || (isDemo ? "Goa trip" : "My Savings Goal");
  const goalTarget = Math.max(500, Math.round(Number(stateRow.goal_target ?? 10000)));
  const worldTheme = detectWorldTheme(goalName, stateRow.world_theme);
  const worldMilestones = getWorldMilestones(worldTheme);

  const activeSaves = activeSavesRes?.results || [];
  // Single source of truth: sum ONLY active ledger rows (seeded demo rows are already in buddy_saves — NEVER add a separate base 4750!)
  const savedAmount = activeSaves.reduce((acc, r) => acc + Math.max(0, Math.round(Number(r.amount_inr || 0))), 0);
  const activeCount = activeSaves.length;

  // Separate explicit demo seed rows from user-confirmed rows (personal accounts NEVER have seed rows)
  const seedRows = activeSaves.filter((r) => isDemoSeedRow(isDemo, r));
  const userRows = activeSaves.filter((r) => !isDemoSeedRow(isDemo, r));

  // Build IST calendar day set for consecutive-day streak calculation
  const daySet = new Set();
  let latestSaveDate = null;
  for (const r of userRows) {
    const istDay = toIstDateString(r.created_at);
    daySet.add(istDay);
    if (!latestSaveDate || istDay > latestSaveDate) latestSaveDate = istDay;
  }
  if (isDemo && seedRows.length > 0) {
    const nowMs = Date.now();
    // Seeded demo represents a prior 4-day streak ending yesterday so saving today -> 5, undoing -> 4
    for (let d = 1; d <= 4; d++) {
      const histDay = toIstDateString(nowMs - d * DAY_MS);
      daySet.add(histDay);
      if (!latestSaveDate || histDay > latestSaveDate) latestSaveDate = histDay;
    }
  }

  const { pct, stage } = computeIslandStage(savedAmount, goalTarget, worldTheme);

  // Recompute unlocked milestones strictly from recomputed savedAmount
  const unlockedIds = [];
  const unlockedNonZero = [];
  for (const m of worldMilestones) {
    const thresholdInr = Math.round((goalTarget * m.pct) / 100);
    if (m.pct === 0) {
      if (isDemo || activeCount > 0 || savedAmount > 0) unlockedIds.push(m.id);
    } else if (savedAmount >= thresholdInr) {
      unlockedIds.push(m.id);
      unlockedNonZero.push(m.id);
    }
  }

  const streakDays = computeConsecutiveStreakDays(daySet);
  const lastSaveDate = daySet.size === 0 ? null : latestSaveDate;

  // Deterministic XP: demo seed baseline (450 when all 3 seed rows active) + 50 per user save + 120 per unlocked non-zero milestone
  const seedXp = isDemo && seedRows.length > 0 ? Math.round((seedRows.length / 3) * 450) : 0;
  const userXp = userRows.length * 50;
  const milestoneXp = unlockedNonZero.length * 120;
  const xp = activeCount === 0 ? 0 : seedXp + userXp + milestoneXp;

  // Recompute stamps strictly from recomputed state
  const stamps = new Set();
  if (isDemo || activeCount > 0) stamps.add("first_acorn");
  if (streakDays >= 4) stamps.add("streak_4");
  if (pct >= 50) stamps.add("beach_hut_stamp");
  if (pct >= 70) stamps.add("hammock_chill");
  if (pct >= 100) stamps.add("goa_captain");
  if (activeSaves.some((r) => /cook|dinner|tiffin|home/i.test(String(r.source || "")))) {
    stamps.add("tiffin_hero");
  }
  if (Number(quizRes?.best_score || 0) >= 4) stamps.add("money_iq_whiz");
  if (Number(bankedWishRes?.c || 0) > 0) stamps.add("impulse_slayer");

  await db
    .prepare(
      `UPDATE buddy_state
       SET saved_amount = ?, island_stage = ?, xp = ?, streak_days = ?, last_save_date = ?, stamps_json = ?, unlocked_milestones_json = ?, updated_at = CURRENT_TIMESTAMP
       WHERE user_key = ?`,
    )
    .bind(
      savedAmount,
      stage.stage,
      xp,
      streakDays,
      lastSaveDate,
      JSON.stringify(Array.from(stamps)),
      JSON.stringify(unlockedIds),
      userKey,
    )
    .run()
    .catch(() => {});

  await db
    .prepare("UPDATE shared_garden SET contributed_amount = ?, updated_at = CURRENT_TIMESTAMP WHERE user_key = ? AND member_name = 'You'")
    .bind(savedAmount, userKey)
    .run()
    .catch(() => {});

  return { savedAmount, xp, streakDays, stage: stage.stage, unlockedIds };
}

export async function updateBuddySaveHistory(db, userKey, saveId, body = {}, options = {}) {
  await ensureBuddyTables(db);
  const entry = await db
    .prepare("SELECT * FROM buddy_saves WHERE id = ? AND user_key = ? AND undone = 0")
    .bind(saveId, userKey)
    .first()
    .catch(() => null);
  if (!entry) {
    return { ok: false, status: 404, error: "Active savings entry not found" };
  }
  const newAmount = Math.max(1, Math.min(1000000, Math.round(Number(body.amount ?? body.amount_inr ?? 0))));
  if (!newAmount) {
    return { ok: false, status: 400, error: "Valid amount required" };
  }
  const oldAmount = Math.round(Number(entry.amount_inr || 0));

  await db
    .prepare("UPDATE buddy_saves SET amount_inr = ? WHERE id = ? AND user_key = ?")
    .bind(newAmount, saveId, userKey)
    .run()
    .catch(() => {});

  if (options?.setAsideEnabled) {
    await handleDecisionChangedInSetAside(db, userKey, saveId, newAmount, false);
  }
  await recomputeDerivedStateFromSaves(db, userKey);
  const after = await getBuddyStatePayload(db, userKey, options);
  return { ok: true, id: saveId, previous_amount: oldAmount, amount_inr: newAmount, state: after };
}

export async function undoBuddySaveHistory(db, userKey, saveId, options = {}) {
  await ensureBuddyTables(db);
  const entry = await db
    .prepare("SELECT * FROM buddy_saves WHERE id = ? AND user_key = ? AND undone = 0")
    .bind(saveId, userKey)
    .first()
    .catch(() => null);
  if (!entry) {
    return { ok: false, status: 404, error: "Active savings entry not found" };
  }
  const amt = Math.round(Number(entry.amount_inr || 0));

  await db
    .prepare("UPDATE buddy_saves SET undone = 1 WHERE id = ? AND user_key = ?")
    .bind(saveId, userKey)
    .run()
    .catch(() => {});

  if (options?.setAsideEnabled) {
    await handleDecisionChangedInSetAside(db, userKey, saveId, 0, true);
  }
  await recomputeDerivedStateFromSaves(db, userKey);
  const after = await getBuddyStatePayload(db, userKey, options);
  return { ok: true, id: saveId, undone_amount: amt, state: after };
}

export async function recordWaitlistSignup(db, body = {}) {
  await ensureBuddyTables(db);
  const email = String(body.email || "").trim().toLowerCase().slice(0, 140);
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, status: 400, error: "Please enter a valid email address." };
  }
  const plan = String(body.plan ?? "plus").toLowerCase();
  const billingCycle = String(body.billing_cycle ?? "monthly").toLowerCase();
  const region = String(body.region ?? "IN").toUpperCase();
  const offer = quote(region,plan,billingCycle);
  if (!offer || (body.version != null && body.version !== offer.version)) {
    return {ok:false,status:400,error:"Refresh pricing and choose an available plan."};
  }
  // Keep the founding cohort and schema intact. Only the server assigns a new cohort.
  const id = randomId("wlt_" + offer.version + "_" + offer.region);
  try {
    const saved = await db.prepare(
      `INSERT INTO early_access_waitlist (id, email, plan, billing_cycle)
       VALUES (?, ?, ?, ?)`
    ).bind(id,email,plan,billingCycle).run();
    if (saved?.success === false || saved?.meta?.changes === 0) throw new Error();
  } catch {
    return {ok:false,status:503,error:"Could not confirm your place. Please try again."};
  }

  const row = await db
    .prepare("SELECT COUNT(*) as c FROM early_access_waitlist")
    .first()
    .catch(() => ({ c: 1 }));

  return {
    ok: true,
    id,
    email,
    plan,
    billing_cycle: billingCycle,
    offer,
    count: Number(row?.c || 1),
  };
}

export async function rerollBuddyMission(db, userKey, apiKey = "", options = {}) {
  const current = await getBuddyStatePayload(db, userKey, options);
  const completedTitles = new Set(
    (current.missions || []).filter((m) => m.status === "completed").map((m) => m.title),
  );
  const shortGoal = current.goal_name.replace(/\s*trip$/i, "");
  const pool = [
    { title: "Take metro instead of cab", description: `Skip surge pricing and bank ₹180 for ${shortGoal}.`, save_amount: 180, category: "Transport" },
    { title: "Brew filter coffee at home", description: `Skip the ₹250 café cup and save ₹200 for ${shortGoal}.`, save_amount: 200, category: "Café" },
    { title: "Skip midnight delivery craving", description: `Make dal khichdi at home and save ₹350 for ${shortGoal}.`, save_amount: 350, category: "Impulse" },
    { title: "Audit & cancel 1 unused OTT sub", description: `Stop a forgotten ₹299 UPI autopay mandate today.`, save_amount: 299, category: "Subscriptions" },
    { title: "Pack office dabba today", description: `Skip ₹320 food-court lunch and put ₹240 in ${shortGoal}.`, save_amount: 240, category: "Food & Dining" },
    { title: "Use public bus for one commute", description: `Swap a surge cab for bus/metro and save ₹240.`, save_amount: 240, category: "Transport" },
  ].filter((p) => p.title !== current.active_mission?.title && !completedTitles.has(p.title));

  let picked = pool[Math.floor(Math.random() * pool.length)] || {
    title: "Skip one impulse online order",
    description: `Put ₹250 towards ${shortGoal}.`,
    save_amount: 250,
    category: "Impulse",
  };

  let sarvamLive = false;
  if (apiKey) {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 6000);
      const resp = await fetch(`${SARVAM_BASE}/v1/chat/completions`, {
        method: "POST",
        headers: { "api-subscription-key": apiKey, "content-type": "application/json" },
        signal: ctrl.signal,
        body: JSON.stringify({
          model: SARVAM_CHAT_MODEL,
          temperature: 0.6,
          max_tokens: 200,
          messages: [
            {
              role: "system",
              content:
                'Generate ONE short, practical Indian daily savings mission as strict JSON ONLY: {"title": "max 5 words", "description": "max 9 words", "save_amount": integer between 120 and 450, "category": "Food|Transport|Café|Subscriptions|Impulse"}. Do not repeat any completed or current mission. Reference only the user goal.',
            },
            {
              role: "user",
              content: `Goal: ${current.goal_name}. Avoid: ${[current.active_mission?.title, ...completedTitles].filter(Boolean).join(", ") || "none"}.`,
            },
          ],
        }),
      });
      clearTimeout(timer);
      if (resp.ok) {
        const data = await resp.json();
        const raw = data?.choices?.[0]?.message?.content || "";
        const m = raw.match(/\{[\s\S]*\}/);
        if (m) {
          const parsed = JSON.parse(m[0]);
          if (parsed?.title && Number(parsed.save_amount) >= 50) {
            picked = {
              title: String(parsed.title).slice(0, 50),
              description: String(parsed.description || `Put ₹${parsed.save_amount} towards ${current.goal_name}.`).slice(0, 90),
              save_amount: Math.min(1000, Math.max(80, Math.round(Number(parsed.save_amount)))),
              category: String(parsed.category || "Lifestyle").slice(0, 30),
            };
            sarvamLive = true;
          }
        }
      }
    } catch {
      // keep non-repeated pool fallback
    }
  }

  await db
    .prepare("UPDATE buddy_missions SET status = 'skipped' WHERE user_key = ? AND status = 'active'")
    .bind(userKey)
    .run()
    .catch(() => {});

  const newId = randomId("msn");
  await db
    .prepare(
      `INSERT INTO buddy_missions (id, user_key, title, description, save_amount, category, status)
       VALUES (?, ?, ?, ?, ?, ?, 'active')`,
    )
    .bind(newId, userKey, picked.title, picked.description, picked.save_amount, picked.category)
    .run()
    .catch(() => {});

  const state = await getBuddyStatePayload(db, userKey, options);
  return { ok: true, sarvam_live: sarvamLive, mission: state.active_mission, state };
}

function buildContextualFallback({ normalizedUtterance, comparison, isExtraCost, language, state }) {
  const shortGoal = state.goal_name.replace(/\s*trip$/i, "");
  const isTransport = /cab|taxi|uber|ola|auto|bus|metro|train|कॅब|बस|मेट्रो|रिक्षा/i.test(normalizedUtterance);
  const isFood = /order|swiggy|zomato|biryani|pizza|dinner|khana|food|lunch|burger|जेवण|खाना|ऑर्डर/i.test(normalizedUtterance);

  // Equal-price comparison: both options cost the same -> ₹0 saved, no recording CTA
  if (comparison.is_equal_price) {
    const pFmt = (comparison.expensive || 0).toLocaleString("en-IN");
    const replyText =
      language === "mr-IN"
        ? `दोन्ही पर्यायांना ₹${pFmt} लागतात, त्यामुळे बचत ₹0 आहे. तुमचे ${state.goal_name} लक्ष्य ₹${state.saved_amount.toLocaleString("en-IN")} वरच राहील.`
        : language === "hi-IN"
          ? `दोनों विकल्पों की कीमत ₹${pFmt} है, इसलिए बचत ₹0 है। आपका ${state.goal_name} कुल ₹${state.saved_amount.toLocaleString("en-IN")} पर ही रहेगा।`
          : `Both options cost ₹${pFmt}, so switching saves ₹0. Your ${state.goal_name} total stays at ₹${state.saved_amount.toLocaleString("en-IN")}.`;
    return {
      decision_type: "no_difference",
      is_saving: false,
      credit_allowed_for_asked_option: false,
      extra_cost_amount: 0,
      primary_action_type: "none",
      reply_text: replyText,
      save_amount: 0,
      new_total: state.saved_amount,
      alternative_action: "No price difference between options",
      primary_cta_label: "No savings to record (₹0)",
      decision_summary: `Equal fare: ₹${comparison.expensive} vs ₹${comparison.cheap} (₹0 saved)`,
      next_milestone_text: "No price difference (₹0 saved)",
    };
  }

  // Missing alternative price: ask user for the missing fare instead of treating it as ₹0!
  if (comparison.missing_alternative_price) {
    const knownFmt = (comparison.expensive || 0).toLocaleString("en-IN");
    const replyText =
      language === "mr-IN"
        ? `एक पर्याय ₹${knownFmt} आहे, पण दुसऱ्या पर्यायाचे भाडे किती आहे? दोन्ही किमती सांगा म्हणजे ${state.goal_name} साठी अचूक बचत मोजता येईल.`
        : language === "hi-IN"
          ? `एक विकल्प ₹${knownFmt} का है, लेकिन दूसरे विकल्प का किराया कितना है? दोनों कीमतें बताएं ताकि ${state.goal_name} की सही बचत निकाल सकूँ।`
          : `I have the ₹${knownFmt} fare, but what does the alternative cost? Share both fares so I can calculate your exact saving for ${state.goal_name}.`;
    return {
      decision_type: "needs_clarification",
      is_saving: false,
      credit_allowed_for_asked_option: false,
      extra_cost_amount: 0,
      primary_action_type: "clarify",
      reply_text: replyText,
      save_amount: 0,
      new_total: state.saved_amount,
      alternative_action: "Share the missing alternative fare",
      primary_cta_label: "Share both fares to calculate",
      decision_summary: `Need alternative fare (known: ₹${comparison.expensive})`,
      next_milestone_text: "Share the alternative fare to calculate exact savings",
    };
  }

  // Directional extra-spend response: NEVER frame taking the expensive option as a saving!
  if (isExtraCost && comparison.is_comparison) {
    const diff = comparison.diff;
    const cheapLbl = detectCheaperLabel(normalizedUtterance, comparison, language);
    const expLbl = detectExpensiveLabel(normalizedUtterance, comparison, language);
    const newTotalIfSwitch = state.saved_amount + diff;

    let replyText;
    let primaryCta;
    if (language === "mr-IN") {
      replyText = `${cheapLbl} ऐवजी ${expLbl} घेतल्यास ₹${diff.toLocaleString("en-IN")} जास्त खर्च होतील — त्यामुळे ${state.goal_name} थोडे लांब जाईल. उलट ${cheapLbl} निवडल्यास ₹${diff.toLocaleString("en-IN")} वाचतील!`;
      primaryCta = `${cheapLbl} निवडून ₹${diff} वाचवा`;
    } else if (language === "hi-IN") {
      replyText = `${cheapLbl} की जगह ${expLbl} लेने पर ₹${diff.toLocaleString("en-IN")} ज़्यादा खर्च होंगे — इससे ${state.goal_name} धीमा पड़ेगा। इसके बजाय ${cheapLbl} चुनें और ₹${diff.toLocaleString("en-IN")} बचाएं!`;
      primaryCta = `${cheapLbl} चुनें और ₹${diff} बचाएं`;
    } else {
      replyText = `Taking the ${expLbl} instead of the ${cheapLbl} costs ₹${diff.toLocaleString("en-IN")} extra — that slows your ${state.goal_name} down. Switch to the ${cheapLbl} instead to save ₹${diff.toLocaleString("en-IN")}!`;
      primaryCta = `Switch to the ${cheapLbl} instead to save ₹${diff}`;
    }

    return {
      decision_type: "extra_cost",
      is_saving: false,
      credit_allowed_for_asked_option: false,
      extra_cost_amount: diff,
      primary_action_type: "switch_to_cheaper",
      reply_text: replyText,
      save_amount: diff,
      new_total: newTotalIfSwitch,
      alternative_action: `Switch to the ${cheapLbl} instead of the ${expLbl}`,
      primary_cta_label: primaryCta,
      decision_summary: `Extra spend: ₹${diff} (${expLbl} vs ${cheapLbl})`,
      next_milestone_text: `⚠️ Extra spend: ₹${diff.toLocaleString("en-IN")} (not a saving)`,
    };
  }

  let saveAmount;
  let primaryCta;
  let altAction;
  if (comparison.is_comparison) {
    saveAmount = comparison.diff;
    const cheapLbl = detectCheaperLabel(normalizedUtterance, comparison, language);
    if (isTransport) {
      primaryCta =
        language === "mr-IN"
          ? `${cheapLbl} ने जाऊन ₹${saveAmount} वाचवा`
          : language === "hi-IN"
            ? `${cheapLbl} से जाकर ₹${saveAmount} बचाएं`
            : `Take the ${cheapLbl} & save ₹${saveAmount}`;
      altAction = `Choose the ${cheapLbl} instead of ₹${comparison.expensive}`;
    } else {
      primaryCta =
        language === "mr-IN"
          ? `₹${saveAmount} बाजूला ठेवा`
          : language === "hi-IN"
            ? `₹${saveAmount} बचाएं`
            : `Save ₹${saveAmount} instead`;
      altAction = `Pick the ₹${comparison.cheap} option instead of ₹${comparison.expensive}`;
    }
  } else {
    const spend = comparison.primary_spend || 500;
    saveAmount = isFood ? Math.max(50, Math.round(spend * 0.5)) : spend;
    if (isFood) {
      primaryCta =
        language === "mr-IN"
          ? `घरी जेवण बनवून ₹${saveAmount} वाचवा`
          : language === "hi-IN"
            ? `घर पर खाना बनाकर ₹${saveAmount} बचाएं`
            : "I'll cook tonight";
      altAction = `Cook at home (~₹${Math.max(0, spend - saveAmount)})`;
    } else {
      primaryCta =
        language === "mr-IN"
          ? `₹${saveAmount} ${shortGoal} साठी वाचवा`
          : language === "hi-IN"
            ? `₹${saveAmount} ${shortGoal} के लिए बचाएं`
            : `Set aside ₹${saveAmount} for ${shortGoal}`;
      altAction = "Skip or park in 48h Wishlist Vault";
    }
  }

  const newTotal = state.saved_amount + saveAmount;
  const nextAfter = computeNextMilestone(newTotal, state.goal_target, state.world_theme);
  const unlockedNow =
    state.next_milestone && newTotal >= state.next_milestone.threshold_inr ? state.next_milestone : null;

  let replyText;
  if (language === "mr-IN") {
    if (comparison.is_comparison && isTransport) {
      replyText = `बसने गेलात तर ₹${saveAmount.toLocaleString("en-IN")} वाचतील. ते ${state.goal_name} साठी बाजूला ठेवलेत तर तुमची एकूण बचत ₹${newTotal.toLocaleString("en-IN")} होईल${unlockedNow ? ` आणि ${unlockedNow.title} अनलॉक होईल!` : "."}`;
    } else if (comparison.is_comparison) {
      replyText = `₹${comparison.cheap} चा पर्याय निवडलात तर ₹${saveAmount.toLocaleString("en-IN")} वाचतील. ते बाजूला ठेवलेत तर तुमची एकूण बचत ₹${newTotal.toLocaleString("en-IN")} होईल.`;
    } else {
      replyText = `₹${saveAmount.toLocaleString("en-IN")} वाचवून ${state.goal_name} साठी बाजूला ठेवलेत तर तुमची एकूण बचत ₹${newTotal.toLocaleString("en-IN")} होईल.`;
    }
  } else if (language === "hi-IN") {
    if (comparison.is_comparison && isTransport) {
      replyText = `कैब की जगह बस लेने से ₹${saveAmount.toLocaleString("en-IN")} बचेंगे। इन्हें ${state.goal_name} के लिए अलग रखने पर आपकी कुल बचत ₹${newTotal.toLocaleString("en-IN")} हो जाएगी${unlockedNow ? ` और ${unlockedNow.title} अनलॉक होगा!` : "।"}`;
    } else if (comparison.is_comparison) {
      replyText = `₹${comparison.cheap} वाला विकल्प चुनने से ₹${saveAmount.toLocaleString("en-IN")} बचेंगे। इससे आपकी कुल बचत ₹${newTotal.toLocaleString("en-IN")} हो जाएगी।`;
    } else if (isFood) {
      replyText = `घर पर खाना बनाने से ₹${saveAmount.toLocaleString("en-IN")} बचेंगे। इन्हें ${state.goal_name} के लिए अलग रखने पर आपकी कुल बचत ₹${newTotal.toLocaleString("en-IN")} हो जाएगी।`;
    } else {
      replyText = `यह खर्च टालकर ₹${saveAmount.toLocaleString("en-IN")} अलग रखने से आपकी ${state.goal_name} की कुल बचत ₹${newTotal.toLocaleString("en-IN")} हो जाएगी।`;
    }
  } else {
    if (comparison.is_comparison && isTransport) {
      replyText = `Taking the ₹${comparison.cheap} option instead of ₹${comparison.expensive} saves ₹${saveAmount.toLocaleString("en-IN")}. Set that aside for ${state.goal_name} and your total reaches ₹${newTotal.toLocaleString("en-IN")}${unlockedNow ? `, unlocking ${unlockedNow.title}!` : "."}`;
    } else if (comparison.is_comparison) {
      replyText = `Choosing the ₹${comparison.cheap} option over ₹${comparison.expensive} saves ₹${saveAmount.toLocaleString("en-IN")}, taking your ${state.goal_name} fund to ₹${newTotal.toLocaleString("en-IN")}${unlockedNow ? ` and unlocking ${unlockedNow.title}!` : "."}`;
    } else if (isFood) {
      replyText = `Cooking at home tonight saves ₹${saveAmount.toLocaleString("en-IN")} and takes your ${state.goal_name} fund to ₹${newTotal.toLocaleString("en-IN")}${unlockedNow ? ` — unlocking ${unlockedNow.title}!` : "."}`;
    } else {
      replyText = `Skipping that ₹${saveAmount.toLocaleString("en-IN")} spend brings your ${state.goal_name} total to ₹${newTotal.toLocaleString("en-IN")}${unlockedNow ? ` and unlocks ${unlockedNow.title}!` : "."}`;
    }
  }

  return {
    decision_type: "saving",
    is_saving: true,
    credit_allowed_for_asked_option: true,
    extra_cost_amount: 0,
    primary_action_type: "confirm_saving",
    reply_text: replyText,
    save_amount: saveAmount,
    new_total: newTotal,
    alternative_action: altAction,
    primary_cta_label: primaryCta,
    decision_summary: comparison.is_comparison ? `₹${comparison.expensive} vs ₹${comparison.cheap}` : normalizedUtterance.slice(0, 60),
    next_milestone_text: unlockedNow
      ? `Unlocks ${unlockedNow.title} (₹${unlockedNow.threshold_inr.toLocaleString("en-IN")})!`
      : nextAfter
        ? `₹${nextAfter.remaining_inr.toLocaleString("en-IN")} left for ${nextAfter.title}`
        : `${state.goal_name} 100% funded!`,
  };
}

export async function runAskBuddy(db, userKey, body = {}, apiKey = "", options = {}) {
  const t0 = Date.now();
  const state = await getBuddyStatePayload(db, userKey, options);
  const rawUtterance = String(body.text || body.utterance || "₹500 ka order karun?").trim().slice(0, 320);
  const normalizedUtterance = normalizeIndicNumerals(rawUtterance);
  const persona = ["hype", "roast", "aai", "calm"].includes(String(body.persona || "").toLowerCase())
    ? String(body.persona).toLowerCase()
    : state.persona || "hype";
  const effectiveLanguage = body.explicit_language === true && Object.hasOwn(LANGUAGES,body.language)
    ? body.language : detectUtteranceLanguage(rawUtterance, body.language || state.language || "en-IN");
  const langMeta = LANGUAGES[effectiveLanguage] || LANGUAGES["en-IN"];

  await db
    .prepare("UPDATE buddy_state SET persona = ?, language = ? WHERE user_key = ?")
    .bind(persona, effectiveLanguage, userKey)
    .run()
    .catch(() => {});

  const comparison = extractComparisonNumbers(rawUtterance);
  const isExtraCost = detectExtraCostIntent(normalizedUtterance, comparison);
  const spendAmt = comparison.primary_spend || 500;
  const currentNextMs = state.next_milestone;
  const nextMilestoneDesc = currentNextMs
    ? `${currentNextMs.title} at ₹${currentNextMs.threshold_inr.toLocaleString("en-IN")} (₹${currentNextMs.remaining_inr.toLocaleString("en-IN")} away)`
    : "All milestones unlocked (100% funded)";

  const personaGuide = {
    hype: "Bachat Buddy, a warm, upbeat, supportive squirrel financial companion.",
    roast: "Bachat Buddy in witty, playful Roast Mode — teases wasteful spending warmly without being rude.",
    aai: "Bachat Buddy in affectionate, practical Indian Aai (mother) mode.",
    calm: "Bachat Buddy in calm, mindful financial coach mode — clear, grounded, zero guilt.",
  }[persona];

  const fallback = buildContextualFallback({
    normalizedUtterance,
    comparison,
    isExtraCost,
    language: effectiveLanguage,
    state,
  });

  const modelsCalled = [];
  let sarvamLive = false;
  let fallbackReason = null;
  let llmResult = null;
  let chatLatencyMs = 0;

  if (apiKey) {
    const tChat = Date.now();
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 9000);
      const projectedAfterSave = state.saved_amount + (comparison.is_comparison ? comparison.diff : fallback.save_amount);
      const projectedNextMs = computeNextMilestone(projectedAfterSave, state.goal_target, state.world_theme);
      const projectedMsHint = projectedNextMs
        ? `After saving, remaining to ${projectedNextMs.title} (₹${projectedNextMs.threshold_inr}) is EXACTLY ₹${projectedNextMs.remaining_inr}. Do NOT invent any other remaining figure.`
        : `Goal reaches 100% funded!`;

      const mathHint = comparison.is_equal_price
        ? `EQUAL PRICES: Both options cost ₹${comparison.expensive}. Exact saving = ₹0. Set decision_type="no_difference", save_amount=0, extra_cost_amount=0, new_total=${state.saved_amount}. Explain clearly that both options cost the same so switching saves ₹0.`
        : comparison.missing_alternative_price
          ? `MISSING ALTERNATIVE FARE: Only one price (₹${comparison.expensive}) is given and the alternative option's fare is missing/unknown. Set decision_type="needs_clarification", save_amount=0, extra_cost_amount=0, new_total=${state.saved_amount}. Ask the user for the missing alternative fare — NEVER treat an unknown fare as ₹0 and NEVER claim ₹${comparison.expensive} is saved.`
          : isExtraCost
            ? `DIRECTIONAL REASONING: The user is asking how much EXTRA the expensive option (₹${comparison.expensive}) costs compared with the cheaper option (₹${comparison.cheap}). Taking the ₹${comparison.expensive} option SPENDS ₹${comparison.diff} EXTRA (NOT a saving!). Set decision_type="extra_cost", extra_cost_amount=${comparison.diff}. TONE RULE: Be calm, grounded, and honest — NEVER use celebratory or enthusiastic words like "wonderful", "opportunity", "great", "awesome", "boost", "congratulations", "yay", "exciting", or "fantastic" when describing a spending increase. State clearly that it costs ₹${comparison.diff} extra and slows down ${state.goal_name}, then suggest choosing the ₹${comparison.cheap} option instead to keep ₹${comparison.diff}.`
            : comparison.is_comparison
              ? `The user is comparing ₹${comparison.expensive} vs ₹${comparison.cheap}${comparison.asks_total_multiple ? ` across ${comparison.trip_count} trips` : ""}. Exact saving = ₹${comparison.diff}${comparison.asks_total_multiple ? ` (₹${comparison.per_unit_diff} × ${comparison.trip_count})` : ` (${comparison.expensive} - ${comparison.cheap})`}. New total = ${state.saved_amount} + ${comparison.diff} = ₹${state.saved_amount + comparison.diff}. ${projectedMsHint}`
              : `The user is considering spending ₹${spendAmt}. Suggest skipping it or a cheaper alternative (e.g. cooking at home saves ₹${fallback.save_amount}). save_amount MUST be <= ₹${spendAmt}. Then new_total = ${state.saved_amount} + save_amount = ₹${state.saved_amount + fallback.save_amount}. ${projectedMsHint}`;

      const systemPrompt = [
        `You are ${personaGuide}`,
        `USER SAVINGS STATE: goal="${state.goal_name}", saved_amount=₹${state.saved_amount}, goal_target=₹${state.goal_target}, next_milestone="${nextMilestoneDesc}".`,
        `CRITICAL RULES:`,
        `1. Understand the user's EXACT spending decision — NEVER reply about cooking dinner unless the user asked about food/dinner.`,
        `2. NEVER mention "Goa" or "Beach Hut" unless the user's goal is actually Goa. Always use goal="${state.goal_name}".`,
        `3. ${mathHint}`,
        state.set_aside_enabled ? "Only mention the difference and the cheaper choice in reply_text. Never say the balance has changed, give a projected total or unlock a milestone. The user chooses an amount later." : "",
        `4. Respond ONLY in ${langMeta.name} (${effectiveLanguage}) using native script when non-English.`,
        `5. Return STRICT JSON ONLY (no markdown fences) with keys: {"decision_type":"saving"|"extra_cost","reply_text":"1-2 natural spoken sentences","save_amount":integer,"extra_cost_amount":integer,"new_total":integer,"alternative_action":"short alternative","primary_cta_label":"short button text in ${langMeta.name}"}.`,
      ].join("\n");

      const resp = await fetch(`${SARVAM_BASE}/v1/chat/completions`, {
        method: "POST",
        headers: { "api-subscription-key": apiKey, "content-type": "application/json" },
        signal: ctrl.signal,
        body: JSON.stringify({
          model: SARVAM_CHAT_MODEL,
          temperature: 0.25,
          max_tokens: 340,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: `User question (original): ${rawUtterance}\nNormalized digits: ${normalizedUtterance}` },
          ],
        }),
      });
      clearTimeout(timer);
      chatLatencyMs = Date.now() - tChat;

      if (resp.ok) {
        const data = await resp.json();
        const content = data?.choices?.[0]?.message?.content || "";
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          if (parsed && typeof parsed.reply_text === "string" && parsed.reply_text.trim().length > 4) {
            llmResult = parsed;
            sarvamLive = true;
            modelsCalled.push(SARVAM_CHAT_MODEL);
          } else {
            fallbackReason = "empty_llm_json";
          }
        } else if (content.trim().length > 8) {
          llmResult = { reply_text: content.trim() };
          sarvamLive = true;
          modelsCalled.push(SARVAM_CHAT_MODEL);
        } else {
          fallbackReason = "empty_llm_content";
        }
      } else {
        fallbackReason = `sarvam_http_${resp.status}`;
      }
    } catch (e) {
      chatLatencyMs = Date.now() - tChat;
      fallbackReason = e?.name === "AbortError" ? "sarvam_timeout" : "sarvam_network_error";
    }
  } else {
    fallbackReason = "no_api_key";
  }

  // A bare A vs B question has no chosen side. Keep explicit extra-spend
  // requests directional even when the provider returns a conflicting label.
  const neutralPair = comparison.is_comparison && !isExtraCost &&
    /(?:\b(?:vs\.?|versus|or|compare)\b|बनाम|(?:^|\s)(?:या|की|कि|किंवा)(?:\s|$))/.test(normalizedUtterance.toLowerCase()) &&
    !/(?:\b(?:chose|paid|took|booked|bought|spent|instead|rather)\b|दिया|लिया|घेतली|निवडली)/i.test(normalizedUtterance);
  const directionConflict = neutralPair && llmResult?.decision_type === "extra_cost";
  const finalDecisionType = comparison.is_equal_price
    ? "no_difference"
    : comparison.missing_alternative_price
      ? "needs_clarification"
      : isExtraCost || (!neutralPair && llmResult?.decision_type === "extra_cost")
        ? "extra_cost"
        : "saving";
  const finalIsSaving = finalDecisionType === "saving";

  let saveAmount = fallback.save_amount;
  if (
    finalDecisionType !== "no_difference" &&
    finalDecisionType !== "needs_clarification" &&
    llmResult &&
    Number.isFinite(Number(llmResult.save_amount)) &&
    Number(llmResult.save_amount) > 0
  ) {
    saveAmount = Math.round(Number(llmResult.save_amount));
  }
  let mathCorrected = false;
  if (finalDecisionType === "no_difference" || finalDecisionType === "needs_clarification") {
    if (saveAmount !== 0) mathCorrected = true;
    saveAmount = 0;
  } else if (comparison.is_comparison) {
    if (saveAmount !== comparison.diff) {
      saveAmount = comparison.diff;
      mathCorrected = true;
    }
  } else if (spendAmt > 0 && saveAmount > spendAmt) {
    saveAmount = fallback.save_amount;
    mathCorrected = true;
  }

  const extraCostAmount = finalDecisionType === "extra_cost" ? (comparison.is_comparison ? comparison.diff : saveAmount) : 0;
  const newTotal = state.saved_amount + saveAmount;
  const nextAfterSave = computeNextMilestone(newTotal, state.goal_target, state.world_theme);
  const milestoneUnlockedBySave =
    saveAmount > 0 && state.next_milestone && newTotal >= state.next_milestone.threshold_inr ? state.next_milestone : null;

  let finalReply = directionConflict ? fallback.reply_text : (llmResult?.reply_text || "").trim() || fallback.reply_text;
  let finalCta =
    directionConflict || finalDecisionType === "extra_cost" || finalDecisionType === "no_difference" || finalDecisionType === "needs_clarification"
      ? fallback.primary_cta_label
      : (llmResult?.primary_cta_label || "").trim() || fallback.primary_cta_label;
  const finalAlt = directionConflict ? fallback.alternative_action : (llmResult?.alternative_action || "").trim() || fallback.alternative_action;

  if (llmResult) {
    const replyNorm = normalizeIndicNumerals(finalReply);
    if (finalDecisionType === "no_difference") {
      if (!/\b0\b|₹0|no\s+difference|same|₹\s*0/i.test(replyNorm)) {
        finalReply = fallback.reply_text;
      }
    } else if (finalDecisionType === "needs_clarification") {
      if (!/\?|cost|fare|price|किराया|भाडे|किंमत|कितना|किती/i.test(replyNorm)) {
        finalReply = fallback.reply_text;
      }
    } else if (mathCorrected || (comparison.is_comparison && !replyNorm.includes(String(comparison.diff)))) {
      finalReply = fallback.reply_text;
    }
    // Guard against LLM leaking "Goa" for non-Goa goals
    if (state.world_theme !== "goa" && /\bgoa\b|गोवा|गोव्या/i.test(finalReply)) {
      finalReply = fallback.reply_text;
    }
    // Guard against LLM framing extra_cost with celebratory tone or omitting extra spend
    const CELEBRATORY_RE = /\b(wonderful|opportunity|awesome|great choice|great news|congrat|yay|fantastic|amazing|exciting|boost your savings|perfect chance)\b/i;
    if (
      finalDecisionType === "extra_cost" &&
      (!/extra|more|जास्त|ज़्यादा|ज्यादा|अतिरिक्त/i.test(finalReply) || CELEBRATORY_RE.test(finalReply))
    ) {
      const diffFmt = extraCostAmount.toLocaleString("en-IN");
      const cheapLbl = detectCheaperLabel(normalizedUtterance, comparison, effectiveLanguage);
      if (effectiveLanguage === "mr-IN") {
        finalReply = `यामुळे ₹${diffFmt} जास्त खर्च होतील — तुमचे ${state.goal_name} लक्ष्य ₹${diffFmt} मागे जाईल. उलट ${cheapLbl} निवडल्यास ₹${diffFmt} वाचतील.`;
      } else if (effectiveLanguage === "hi-IN") {
        finalReply = `इसमें ₹${diffFmt} ज़्यादा खर्च होंगे — आपका ${state.goal_name} लक्ष्य ₹${diffFmt} पीछे चला जाएगा। इसके बजाय ${cheapLbl} चुनें ताकि ₹${diffFmt} बचें।`;
      } else {
        finalReply = `That costs ₹${diffFmt} extra — it pushes your ${state.goal_name} back by ₹${diffFmt}. Choose the ${cheapLbl} instead to keep ₹${diffFmt} for your ${state.goal_name}.`;
      }
    }
  }

  // Guard both spoken and typed replies, including model fallbacks.
  if (state.set_aside_enabled && finalDecisionType === "saving" && saveAmount > 0) {
    const normalized = normalizeIndicNumerals(finalReply).replace(/[,，]/g, "");
    const totalMentioned = newTotal > saveAmount && normalized.includes(String(newTotal));
    if (directionConflict || !llmResult || totalMentioned || /unlock|new total|balance|funded|अनलॉक|कुल बचत|एकूण बचत/i.test(finalReply)) {
      const delta = "₹" + saveAmount.toLocaleString("en-IN");
      finalReply = effectiveLanguage === "hi-IN" ? `आप ${delta} कम खर्च कर सकते हैं। कितने अलग रखने हैं, यह आप तय करें।`
        : effectiveLanguage === "mr-IN" ? `${delta} कमी खर्च होऊ शकतात. किती बाजूला ठेवायचे ते तुम्ही ठरवा.`
        : `You could spend ${delta} less. You decide how much to set aside.`;
    }
  }

  if (apiKey && effectiveLanguage !== "en-IN" && !/[\u0900-\u0D7F]/.test(finalReply)) {
    try {
      const tr = await translateMayura(finalReply, effectiveLanguage, apiKey);
      if (tr && tr.length > 5) {
        finalReply = tr;
        modelsCalled.push("mayura:v1");
      }
    } catch {}
  }

  let audioB64 = "";
  let ttsLatencyMs = 0;
  if (apiKey && finalReply) {
    const tTts = Date.now();
    try {
      audioB64 = await synthesizeBulbul(finalReply, effectiveLanguage, apiKey);
      ttsLatencyMs = Date.now() - tTts;
      if (audioB64 && audioB64.length > 40) {
        modelsCalled.push("bulbul:v3");
      }
    } catch {
      ttsLatencyMs = Date.now() - tTts;
    }
  }

  const audioBytesLen = audioB64 ? Math.floor((audioB64.length * 3) / 4) : 0;
  const goalImpactText =
    finalDecisionType === "no_difference"
      ? "No price difference (₹0 saved)"
      : finalDecisionType === "needs_clarification"
        ? "Share the alternative fare to calculate exact savings"
        : finalDecisionType === "extra_cost"
          ? `⚠️ Extra spend: ₹${extraCostAmount.toLocaleString("en-IN")} (not a saving) · Switch to save ₹${saveAmount.toLocaleString("en-IN")}`
          : state.set_aside_enabled ? `Potential difference · ₹${saveAmount.toLocaleString("en-IN")}`
          : milestoneUnlockedBySave
            ? `Unlocks ${milestoneUnlockedBySave.title} (₹${milestoneUnlockedBySave.threshold_inr.toLocaleString("en-IN")})!`
            : nextAfterSave
              ? `Moves ${state.goal_name} to ₹${newTotal.toLocaleString("en-IN")} · ₹${nextAfterSave.remaining_inr.toLocaleString("en-IN")} to ${nextAfterSave.title}`
              : `${state.goal_name} reaches ₹${newTotal.toLocaleString("en-IN")} (100% funded!)`;

  return {
    ok: true,
    sarvam_live: sarvamLive,
    fallback_reason: sarvamLive ? null : fallbackReason,
    models_called: modelsCalled,
    sarvam_models_used: modelsCalled,
    comparison_meta: comparison.is_comparison
      ? {
          is_comparison: true,
          expensive_amount: comparison.expensive,
          cheap_amount: comparison.cheap,
          diff_amount: comparison.diff,
          expensive_label: detectExpensiveLabel(normalizedUtterance, comparison, effectiveLanguage),
          cheap_label: detectCheaperLabel(normalizedUtterance, comparison, effectiveLanguage),
        }
      : {
          is_comparison: false,
          expensive_amount: spendAmt,
          cheap_amount: Math.max(0, spendAmt - saveAmount),
          diff_amount: saveAmount,
          expensive_label: `₹${spendAmt} spend`,
          cheap_label: saveAmount === spendAmt ? "Skip purchase" : `₹${Math.max(0, spendAmt - saveAmount)} alternative`,
        },
    latency_ms: Date.now() - t0,
    chat_latency_ms: chatLatencyMs,
    tts_latency_ms: ttsLatencyMs,
    audio_bytes_len: audioBytesLen,
    user_utterance: rawUtterance,
    normalized_utterance: normalizedUtterance,
    decision_type: finalDecisionType,
    is_saving: finalIsSaving,
    credit_allowed_for_asked_option: finalIsSaving,
    extra_cost_amount: extraCostAmount,
    primary_action_type:
      finalDecisionType === "no_difference"
        ? "none"
        : finalDecisionType === "needs_clarification"
          ? "clarify"
          : finalDecisionType === "extra_cost"
            ? "switch_to_cheaper"
            : "confirm_saving",
    persona,
    language: effectiveLanguage,
    language_name: langMeta.name,
    spend_amount: spendAmt,
    save_amount: saveAmount,
    new_total: newTotal,
    reply_text: finalReply,
    alternative_action: finalAlt,
    primary_cta_label: finalCta,
    goal_impact_text: goalImpactText,
    decision_summary: fallback.decision_summary,
    unlocks_milestone: milestoneUnlockedBySave,
    spoken_audio_base64: audioB64,
  };
}

export async function generateStatementMissions(db, userKey, statementText = "", options = {}) {
  const t0 = Date.now();
  const state = await getBuddyStatePayload(db, userKey, options);
  const text = normalizeIndicNumerals(String(statementText || "").trim());
  const annotated = annotateReceiptLines(
    text,
  );

  const generated = [];
  if (/swiggy|zomato|delivery|biryani|pizza|restaurant/i.test(text) ) {
    generated.push({
      title: "Swap 2 food deliveries for dabba",
      description: `Save ₹250 tonight towards ${state.goal_name}.`,
      save_amount: 250,
      category: "Food & Dining",
    });
  }
  if (/autopay|ott|subscription|netflix|prime|spotify/i.test(text) || annotated.lines.some((l) => l.category === "upi_autopay_trap")) {
    generated.push({
      title: "Cancel 1 unused UPI Autopay",
      description: "Reclaim ₹299/month in under 2 minutes.",
      save_amount: 299,
      category: "Subscriptions",
    });
  }
  if (/uber|ola|cab|rapido|cafe|starbucks|coffee/i.test(text) ) {
    generated.push({
      title: "Skip café / cab surge once",
      description: `Bank ₹200 straight into your ${state.goal_name} fund.`,
      save_amount: 200,
      category: "Transport & Café",
    });
  }
  const finalMissions = generated.slice(0, 3);

  for (const m of finalMissions) {
    await db
      .prepare(
        `INSERT INTO buddy_missions (id, user_key, title, description, save_amount, category, status)
         VALUES (?, ?, ?, ?, ?, ?, 'queued')`,
      )
      .bind(randomId("msn"), userKey, m.title, m.description, m.save_amount, m.category)
      .run()
      .catch(() => {});
  }

  return {
    ok: true,
    latency_ms: Date.now() - t0,
    flagged_lines: annotated.lines.filter((l) => l.severity !== "ok"),
    summary: annotated.summary,
    generated_missions: finalMissions,
    monthly_savings_potential_inr: null,
    state: await getBuddyStatePayload(db, userKey, options),
  };
}


export async function claimWeeklyStoryReview(db, userKey, nowMs = Date.now(), options = {}) {
  await ensureBuddyTables(db);
  await db
    .prepare(
      "CREATE TABLE IF NOT EXISTS weekly_story_reviews (id TEXT PRIMARY KEY, user_key TEXT NOT NULL, week_start_ist TEXT NOT NULL, xp_awarded INTEGER NOT NULL DEFAULT 25, created_at TEXT NOT NULL DEFAULT (datetime('now')), UNIQUE(user_key, week_start_ist))"
    )
    .run()
    .catch(() => {});
  const bounds = getCurrentIstWeekBounds(nowMs);
  const existing = await db
    .prepare("SELECT * FROM weekly_story_reviews WHERE user_key = ? AND week_start_ist = ?")
    .bind(userKey, bounds.week_start_date)
    .first()
    .catch(() => null);
  if (existing) {
    const state = await getBuddyStatePayload(db, userKey, { ...options, nowMs });
    return {
      ok: true,
      already_rewarded: true,
      xp_awarded: 0,
      week_start_ist: bounds.week_start_date,
      note: "Weekly review habit already rewarded once this week.",
      state,
    };
  }
  const id = "wsr_" + crypto.randomUUID().slice(0, 12);
  await db
    .prepare("INSERT INTO weekly_story_reviews (id, user_key, week_start_ist, xp_awarded) VALUES (?, ?, ?, 25)")
    .bind(id, userKey, bounds.week_start_date)
    .run();
  const state = await getBuddyStatePayload(db, userKey, { ...options, nowMs });
  return {
    ok: true,
    already_rewarded: false,
    xp_awarded: 25,
    week_start_ist: bounds.week_start_date,
    note: "Weekly review habit rewarded (+25 XP, max once per week — even if you needed funds back).",
    state,
  };
}
