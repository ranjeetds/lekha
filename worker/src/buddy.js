import {
  SARVAM_BASE,
  LANGUAGES,
  translateMayura,
  synthesizeBulbul,
} from "./sarvam.js";
import { annotateReceiptLines } from "./v3-recovery.js";
import { randomId } from "./auth.js";

export const SARVAM_CHAT_MODEL = "sarvam-105b-conversations";

export const ISLAND_MILESTONES = [
  {
    stage: 1,
    id: "sandy_shore",
    pct: 0,
    title: "Sandy Shore",
    badge: "Suitcase packed",
    description: "Buddy arrived on the sunny Goa shore with a dream and a teal satchel.",
    image: "/assets/buddy/hero-goa.jpg",
  },
  {
    stage: 2,
    id: "beach_hut",
    pct: 50,
    title: "Beach Hut",
    badge: "Beach hut unlocked",
    description: "A cozy terracotta Goa hut with colorful bunting flags and an ocean breeze.",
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
];

export const DEFAULT_MISSIONS = [
  {
    title: "Cook dinner at home",
    description: "Put ₹250 towards Goa.",
    save_amount: 250,
    category: "Food & Dining",
  },
  {
    title: "Take metro instead of cab",
    description: "Skip surge pricing and bank ₹180.",
    save_amount: 180,
    category: "Transport",
  },
  {
    title: "Brew filter coffee at home",
    description: "Skip the ₹250 café cup and save ₹200.",
    save_amount: 200,
    category: "Café",
  },
  {
    title: "Audit & cancel 1 unused OTT sub",
    description: "Kill a forgotten UPI autopay mandate.",
    save_amount: 299,
    category: "Subscriptions",
  },
  {
    title: "Skip midnight Swiggy craving",
    description: "Save ₹350 and wake up proud.",
    save_amount: 350,
    category: "Impulse",
  },
];

export const STAMP_CATALOG = [
  { id: "first_acorn", icon: "🌰", name: "First Acorn", desc: "Started your Bachat Buddy goal" },
  { id: "streak_4", icon: "🔥", name: "4-Day Flame", desc: "Saved 4 days in a row" },
  { id: "beach_hut_stamp", icon: "🏝️", name: "Hut Builder", desc: "Reached 50% and unlocked Beach Hut" },
  { id: "tiffin_hero", icon: "🍱", name: "Tiffin Hero", desc: "Cooked at home instead of ordering" },
  { id: "impulse_slayer", icon: "🛡️", name: "Impulse Slayer", desc: "Won a 48h wishlist cool-off" },
  { id: "money_iq_whiz", icon: "🧠", name: "Money IQ Whiz", desc: "Scored 4/5+ on Weekly Money IQ" },
  { id: "hammock_chill", icon: "🌅", name: "Sunset Chiller", desc: "Unlocked the 70% Sunset Hammock" },
  { id: "goa_captain", icon: "⛵", name: "Goa Captain", desc: "Hit 100% and launched the sailboat" },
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
    explanation: "₹250 saved × 2 nights × 52 weeks = ₹26,000/year — more than 2.5 Goa trips!",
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

// Normalize all 9 Indian script digit blocks (Devanagari, Bengali, Gurmukhi, Gujarati, Odia, Tamil, Telugu, Kannada, Malayalam) to ASCII 0-9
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
  /(कॅबने|जायला|लागतील|बसने|वाचतील|होईल|करू|घेऊ|गेलो|गेले|किती|आणि|आहे|आहेत|नाही|मला|माझ्या|तुमची|बचत|खर्च|जेवण|घरी|स्वयंपाक|गोव्यासाठी|बाजूला|ठेवलेत|तर)/u;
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

export function extractComparisonNumbers(text) {
  const normalized = normalizeIndicNumerals(text).replace(/(d),(?=d{2,3})/g, "$1");
  const matches = normalized.match(/\d+(?:\.\d+)?/g) || [];
  const nums = matches
    .map((m) => Math.round(Number(m)))
    .filter((n) => Number.isFinite(n) && n > 0 && n <= 10000000);
  // Deduplicate adjacent identical numbers while preserving order
  const unique = [];
  for (const n of nums) {
    if (!unique.includes(n)) unique.push(n);
  }
  if (unique.length >= 2) {
    const expensive = Math.max(unique[0], unique[1]);
    const cheap = Math.min(unique[0], unique[1]);
    const diff = expensive - cheap;
    return {
      is_comparison: diff > 0,
      amounts: unique,
      expensive,
      cheap,
      diff,
      primary_spend: expensive,
    };
  }
  return {
    is_comparison: false,
    amounts: unique,
    expensive: unique[0] || 0,
    cheap: 0,
    diff: 0,
    primary_spend: unique[0] || 0,
  };
}

export async function ensureBuddyTables(db) {
  if (!db) return;
  const stmts = [
    `CREATE TABLE IF NOT EXISTS buddy_state (
      user_key TEXT PRIMARY KEY,
      goal_name TEXT NOT NULL DEFAULT 'Goa trip',
      goal_target REAL NOT NULL DEFAULT 10000,
      saved_amount REAL NOT NULL DEFAULT 4750,
      streak_days INTEGER NOT NULL DEFAULT 4,
      last_save_date TEXT,
      island_stage INTEGER NOT NULL DEFAULT 1,
      xp INTEGER NOT NULL DEFAULT 450,
      persona TEXT NOT NULL DEFAULT 'hype',
      language TEXT NOT NULL DEFAULT 'hi-IN',
      stamps_json TEXT NOT NULL DEFAULT '["first_acorn","streak_4"]',
      unlocked_milestones_json TEXT NOT NULL DEFAULT '["sandy_shore"]',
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
  // Safe additive migration for existing D1 databases
  await db.prepare("ALTER TABLE buddy_state ADD COLUMN last_save_date TEXT").run().catch(() => {});
}

function safeParseJson(raw, fallback) {
  if (!raw || typeof raw !== "string") return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function computeIslandStage(savedAmount, goalTarget) {
  const target = Math.max(1, Number(goalTarget) || 10000);
  const pct = Math.min(100, Math.max(0, (Number(savedAmount || 0) / target) * 100));
  let stage = ISLAND_MILESTONES[0];
  for (const m of ISLAND_MILESTONES) {
    if (pct >= m.pct) stage = m;
  }
  return { pct: Math.round(pct * 10) / 10, stage };
}

export function computeNextMilestone(savedAmount, goalTarget) {
  const target = Math.max(500, Math.round(Number(goalTarget || 10000)));
  const saved = Math.round(Number(savedAmount || 0));
  for (const m of ISLAND_MILESTONES) {
    const thresholdInr = Math.round((target * m.pct) / 100);
    if (saved < thresholdInr) {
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
  if (user?.id) return String(user.id);
  const hdr = request.headers.get("x-buddy-key");
  if (hdr && /^[a-zA-Z0-9_-]{4,64}$/.test(hdr.trim())) return hdr.trim();
  try {
    const url = new URL(request.url);
    const qk = url.searchParams.get("key");
    if (qk && /^[a-zA-Z0-9_-]{4,64}$/.test(qk.trim())) return qk.trim();
  } catch {}
  return "guest_default";
}

export async function seedBuddyForUser(db, userKey) {
  await ensureBuddyTables(db);
  const existing = await db
    .prepare("SELECT * FROM buddy_state WHERE user_key = ?")
    .bind(userKey)
    .first()
    .catch(() => null);

  if (!existing) {
    await db
      .prepare(
        `INSERT INTO buddy_state (user_key, goal_name, goal_target, saved_amount, streak_days, island_stage, xp, persona, language, stamps_json, unlocked_milestones_json)
         VALUES (?, 'Goa trip', 10000, 4750, 4, 1, 450, 'hype', 'hi-IN', '["first_acorn","streak_4"]', '["sandy_shore"]')`,
      )
      .bind(userKey)
      .run()
      .catch(() => {});
  }

  const mCount = await db
    .prepare("SELECT COUNT(*) as c FROM buddy_missions WHERE user_key = ?")
    .bind(userKey)
    .first()
    .catch(() => ({ c: 0 }));

  if (!mCount || Number(mCount.c || 0) === 0) {
    for (let i = 0; i < DEFAULT_MISSIONS.length; i++) {
      const m = DEFAULT_MISSIONS[i];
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
}

export async function getBuddyStatePayload(db, userKey) {
  await seedBuddyForUser(db, userKey);

  const [stateRow, missionsRes, wishlistRes, gardenRes, quizRes, commitmentsRes] = await Promise.all([
    db.prepare("SELECT * FROM buddy_state WHERE user_key = ?").bind(userKey).first().catch(() => null),
    db.prepare("SELECT * FROM buddy_missions WHERE user_key = ? ORDER BY created_at ASC").bind(userKey).all().catch(() => ({ results: [] })),
    db.prepare("SELECT * FROM buddy_wishlist WHERE user_key = ? ORDER BY created_at DESC").bind(userKey).all().catch(() => ({ results: [] })),
    db.prepare("SELECT * FROM shared_garden WHERE user_key = ? ORDER BY contributed_amount DESC").bind(userKey).all().catch(() => ({ results: [] })),
    db.prepare("SELECT MAX(score) as best_score, COUNT(*) as attempts FROM buddy_quiz_scores WHERE user_key = ?").bind(userKey).first().catch(() => null),
    db.prepare("SELECT * FROM buddy_commitments WHERE user_key = ? AND status = 'pending' ORDER BY created_at DESC").bind(userKey).all().catch(() => ({ results: [] })),
  ]);

  const row = stateRow || {
    user_key: userKey,
    goal_name: "Goa trip",
    goal_target: 10000,
    saved_amount: 4750,
    streak_days: 4,
    last_save_date: null,
    island_stage: 1,
    xp: 450,
    persona: "hype",
    language: "hi-IN",
    stamps_json: '["first_acorn","streak_4"]',
    unlocked_milestones_json: '["sandy_shore"]',
  };

  const savedAmount = Math.round(Number(row.saved_amount || 0));
  const goalTarget = Math.max(500, Math.round(Number(row.goal_target || 10000)));
  const { pct, stage } = computeIslandStage(savedAmount, goalTarget);
  const stampIds = safeParseJson(row.stamps_json, ["first_acorn", "streak_4"]);

  const missions = missionsRes?.results || [];
  const completedMissions = missions.filter((m) => m.status === "completed");
  // Never resurrect a completed mission as active!
  const activeMission =
    missions.find((m) => m.status === "active") ||
    missions.find((m) => m.status === "queued") ||
    null;

  const milestones = ISLAND_MILESTONES.map((m) => {
    const thresholdInr = Math.round((goalTarget * m.pct) / 100);
    const unlocked = savedAmount >= thresholdInr;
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

  const nextMilestone = computeNextMilestone(savedAmount, goalTarget);
  const garden = gardenRes?.results || [];
  const gardenTotal = garden.reduce((acc, g) => acc + Number(g.contributed_amount || 0), 0);

  return {
    ok: true,
    user_key: userKey,
    goal_name: row.goal_name || "Goa trip",
    goal_target: goalTarget,
    saved_amount: savedAmount,
    remaining_amount: Math.max(0, goalTarget - savedAmount),
    progress_pct: pct,
    streak_days: Number(row.streak_days || 4),
    last_save_date: row.last_save_date || null,
    island_stage: stage.stage,
    current_island: stage,
    next_milestone: nextMilestone,
    xp: Number(row.xp || 450),
    persona: row.persona || "hype",
    language: row.language || "hi-IN",
    active_mission: activeMission,
    completed_missions_count: completedMissions.length,
    missions,
    pending_commitments: commitmentsRes?.results || [],
    milestones,
    stamps,
    wishlist: wishlistRes?.results || [],
    garden,
    garden_total_inr: Math.round(gardenTotal),
    quiz_best: Number(quizRes?.best_score || 0),
    quiz_attempts: Number(quizRes?.attempts || 0),
  };
}

export async function createPendingCommitment(db, userKey, payload = {}) {
  await getBuddyStatePayload(db, userKey);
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

  const state = await getBuddyStatePayload(db, userKey);
  return { ok: true, id, credited: 0, state };
}

export async function recordBuddySave(db, userKey, payload = {}) {
  // Enforce explicit user confirmation before crediting any savings
  if (payload.confirmed !== true) {
    return {
      ok: false,
      status: 400,
      error: "Explicit user confirmation required before crediting savings (pass confirmed: true).",
    };
  }

  const before = await getBuddyStatePayload(db, userKey);
  const amount = Math.max(10, Math.min(500000, Math.round(Number(payload.amount || 250))));
  const source = String(payload.source || "Confirmed saving").slice(0, 140);
  let missionId = payload.mission_id ? String(payload.mission_id) : null;
  const wishlistId = payload.wishlist_id ? String(payload.wishlist_id) : null;
  const commitmentId = payload.commitment_id ? String(payload.commitment_id) : null;

  // If user confirmed a cooking/dinner save from Ask Buddy while the active mission is cooking dinner, mark that mission completed too
  if (
    !missionId &&
    before.active_mission &&
    /cook|dinner|tiffin|home|khana|jevan/i.test(source) &&
    /cook|dinner|tiffin/i.test(before.active_mission.title || "")
  ) {
    missionId = before.active_mission.id;
  }

  const newSaved = before.saved_amount + amount;
  const { pct: newPct, stage: newStage } = computeIslandStage(newSaved, before.goal_target);
  const oldPct = before.progress_pct;

  const prevUnlocked = new Set(before.milestones.filter((m) => m.unlocked).map((m) => m.id));
  let newlyUnlocked = null;
  for (const m of ISLAND_MILESTONES) {
    const thresholdInr = Math.round((before.goal_target * m.pct) / 100);
    if (newSaved >= thresholdInr && !prevUnlocked.has(m.id)) {
      prevUnlocked.add(m.id);
      newlyUnlocked = m;
    }
  }

  const stamps = new Set(before.stamps.filter((s) => s.unlocked).map((s) => s.id));
  let stampEarned = null;
  const addStamp = (id) => {
    if (!stamps.has(id)) {
      stamps.add(id);
      stampEarned = STAMP_CATALOG.find((s) => s.id === id) || null;
    }
  };
  if (newlyUnlocked?.id === "beach_hut") addStamp("beach_hut_stamp");
  if (newlyUnlocked?.id === "sunset_hammock") addStamp("hammock_chill");
  if (newlyUnlocked?.id === "goa_sailboat") addStamp("goa_captain");
  if (/cook|dinner|tiffin|home/i.test(source)) addStamp("tiffin_hero");
  if (wishlistId) addStamp("impulse_slayer");

  const xpGain = 50 + (newlyUnlocked ? 120 : 0);
  const newXp = before.xp + xpGain;

  // Increment streak at most once per calendar day (UTC+5:30 IST date)
  const istToday = new Date(Date.now() + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
  const newStreak = before.last_save_date === istToday ? before.streak_days : before.streak_days + 1;

  await db
    .prepare(
      `UPDATE buddy_state
       SET saved_amount = ?, island_stage = ?, xp = ?, streak_days = ?, last_save_date = ?, stamps_json = ?, unlocked_milestones_json = ?, updated_at = CURRENT_TIMESTAMP
       WHERE user_key = ?`,
    )
    .bind(
      newSaved,
      newStage.stage,
      newXp,
      newStreak,
      istToday,
      JSON.stringify(Array.from(stamps)),
      JSON.stringify(Array.from(prevUnlocked)),
      userKey,
    )
    .run()
    .catch(() => {});

  // Update "You" in shared garden too
  await db
    .prepare("UPDATE shared_garden SET contributed_amount = ?, updated_at = CURRENT_TIMESTAMP WHERE user_key = ? AND member_name = 'You'")
    .bind(newSaved, userKey)
    .run()
    .catch(() => {});

  if (missionId) {
    await db
      .prepare("UPDATE buddy_missions SET status = 'completed' WHERE id = ? AND user_key = ?")
      .bind(missionId, userKey)
      .run()
      .catch(() => {});
    // Promote next queued mission to active
    const nextQueued = await db
      .prepare("SELECT id FROM buddy_missions WHERE user_key = ? AND status = 'queued' ORDER BY created_at ASC LIMIT 1")
      .bind(userKey)
      .first()
      .catch(() => null);
    if (nextQueued?.id) {
      await db
        .prepare("UPDATE buddy_missions SET status = 'active' WHERE id = ?")
        .bind(nextQueued.id)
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

  const after = await getBuddyStatePayload(db, userKey);

  let headline = `+₹${amount.toLocaleString("en-IN")} closer to ${after.goal_name}!`;
  if (newlyUnlocked?.id === "beach_hut" || (oldPct < 50 && newPct >= 50)) {
    headline = `Halfway to ${after.goal_name.replace(/\s*trip$/i, "")}!`;
  } else if (newlyUnlocked?.id === "goa_sailboat" || newPct >= 100) {
    headline = `${after.goal_name} 100% funded!`;
  } else if (newlyUnlocked) {
    headline = `${newlyUnlocked.title} unlocked!`;
  }

  return {
    ok: true,
    confirmed: true,
    amount_saved: amount,
    source,
    xp_earned: xpGain,
    previous_pct: oldPct,
    new_pct: newPct,
    unlocked_milestone: newlyUnlocked,
    next_milestone: after.next_milestone,
    badge_text: newlyUnlocked?.badge || after.current_island.badge,
    island_image: newlyUnlocked?.image || after.current_island.image,
    stamp_earned: stampEarned,
    celebration_headline: headline,
    celebration_subhead: `₹${amount.toLocaleString("en-IN")} confirmed & set aside`,
    state: after,
  };
}

export async function rerollBuddyMission(db, userKey, apiKey) {
  const current = await getBuddyStatePayload(db, userKey);
  const completedTitles = new Set((current.missions || []).filter((m) => m.status === "completed").map((m) => m.title));
  const pool = [
    { title: "Brew filter coffee at home", description: `Skip the ₹250 café cup and put ₹200 towards ${current.goal_name}.`, save_amount: 200, category: "Café" },
    { title: "Take metro instead of cab", description: `Beat surge pricing and bank ₹180 towards ${current.goal_name}.`, save_amount: 180, category: "Transport" },
    { title: "Skip midnight Swiggy craving", description: `Make dal khichdi at home and save ₹350.`, save_amount: 350, category: "Impulse" },
    { title: "Audit & cancel 1 unused OTT sub", description: `Stop a forgotten ₹299 UPI autopay mandate today.`, save_amount: 299, category: "Subscriptions" },
    { title: "Pack office dabba today", description: `Skip ₹320 food-court lunch and put ₹240 in ${current.goal_name}.`, save_amount: 240, category: "Food & Dining" },
    { title: "Use public bus for one commute", description: `Swap a surge cab for bus/metro and save ₹240.`, save_amount: 240, category: "Transport" },
  ].filter((p) => p.title !== current.active_mission?.title && !completedTitles.has(p.title));

  let picked = pool[Math.floor(Math.random() * pool.length)] || {
    title: "Skip one impulse online order",
    description: `Put ₹250 towards ${current.goal_name}.`,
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
                'Generate ONE short, practical Indian daily savings mission as strict JSON ONLY: {"title": "max 5 words", "description": "max 9 words", "save_amount": integer between 120 and 450, "category": "Food|Transport|Café|Subscriptions|Impulse"}. Do not repeat any completed or current mission.',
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

  const state = await getBuddyStatePayload(db, userKey);
  return { ok: true, sarvam_live: sarvamLive, mission: state.active_mission, state };
}

function buildContextualFallback({ normalizedUtterance, comparison, language, state }) {
  const shortGoal = state.goal_name.replace(/\s*trip$/i, "");
  const isTransport = /cab|uber|ola|auto|bus|metro|train|कॅब|बस|मेट्रो|रिक्षा/i.test(normalizedUtterance);
  const isFood = /order|swiggy|zomato|biryani|pizza|dinner|khana|food|lunch|burger|जेवण|खाना|ऑर्डर/i.test(normalizedUtterance);

  let saveAmount;
  let primaryCta;
  let altAction;
  if (comparison.is_comparison) {
    saveAmount = comparison.diff;
    if (isTransport) {
      primaryCta = language === "mr-IN" ? `बसने जाऊन ₹${saveAmount} वाचवा` : language === "hi-IN" ? `बस से जाकर ₹${saveAmount} बचाएं` : `Take the bus & save ₹${saveAmount}`;
      altAction = `Choose the ₹${comparison.cheap} option instead of ₹${comparison.expensive}`;
    } else {
      primaryCta = language === "mr-IN" ? `₹${saveAmount} बाजूला ठेवा` : language === "hi-IN" ? `₹${saveAmount} बचाएं` : `Save ₹${saveAmount} instead`;
      altAction = `Pick the ₹${comparison.cheap} option instead of ₹${comparison.expensive}`;
    }
  } else {
    const spend = comparison.primary_spend || 500;
    saveAmount = isFood ? Math.max(50, Math.round(spend * 0.5)) : spend;
    if (isFood) {
      primaryCta = language === "mr-IN" ? `घरी जेवण बनवून ₹${saveAmount} वाचवा` : language === "hi-IN" ? `घर पर खाना बनाकर ₹${saveAmount} बचाएं` : "I'll cook tonight";
      altAction = `Cook at home (~₹${Math.max(0, spend - saveAmount)})`;
    } else {
      primaryCta = language === "mr-IN" ? `₹${saveAmount} गोव्यासाठी वाचवा` : language === "hi-IN" ? `₹${saveAmount} ${shortGoal} के लिए बचाएं` : `Set aside ₹${saveAmount} for ${shortGoal}`;
      altAction = "Skip or park in 48h Wishlist Vault";
    }
  }

  const newTotal = state.saved_amount + saveAmount;
  const nextAfter = computeNextMilestone(newTotal, state.goal_target);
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
      replyText = `Taking the ₹${comparison.cheap} bus instead of the ₹${comparison.expensive} cab saves ₹${saveAmount.toLocaleString("en-IN")}. Set that aside for ${state.goal_name} and your total reaches ₹${newTotal.toLocaleString("en-IN")}${unlockedNow ? `, unlocking ${unlockedNow.title}!` : "."}`;
    } else if (comparison.is_comparison) {
      replyText = `Choosing the ₹${comparison.cheap} option over ₹${comparison.expensive} saves ₹${saveAmount.toLocaleString("en-IN")}, bringing your ${state.goal_name} savings to ₹${newTotal.toLocaleString("en-IN")}.`;
    } else if (isFood) {
      replyText = `Cooking at home instead saves ₹${saveAmount.toLocaleString("en-IN")} — pushing your ${state.goal_name} total to ₹${newTotal.toLocaleString("en-IN")}${unlockedNow ? ` and unlocking ${unlockedNow.title}!` : "."}`;
    } else {
      replyText = `Skipping that ₹${saveAmount.toLocaleString("en-IN")} spend brings your ${state.goal_name} total to ₹${newTotal.toLocaleString("en-IN")}${unlockedNow ? ` and unlocks ${unlockedNow.title}!` : "."}`;
    }
  }

  return {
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

export async function runAskBuddy(db, userKey, body = {}, apiKey = "") {
  const t0 = Date.now();
  const state = await getBuddyStatePayload(db, userKey);
  const rawUtterance = String(body.text || body.utterance || "₹500 ka order karun?").trim().slice(0, 320);
  const normalizedUtterance = normalizeIndicNumerals(rawUtterance);
  const persona = ["hype", "roast", "aai", "calm"].includes(String(body.persona || "").toLowerCase())
    ? String(body.persona).toLowerCase()
    : state.persona || "hype";
  const effectiveLanguage = detectUtteranceLanguage(rawUtterance, body.language || state.language || "hi-IN");
  const langMeta = LANGUAGES[effectiveLanguage] || LANGUAGES["en-IN"];

  // Persist preference
  await db
    .prepare("UPDATE buddy_state SET persona = ?, language = ? WHERE user_key = ?")
    .bind(persona, effectiveLanguage, userKey)
    .run()
    .catch(() => {});

  const comparison = extractComparisonNumbers(rawUtterance);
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
      const mathHint = comparison.is_comparison
        ? `The user is comparing ₹${comparison.expensive} vs ₹${comparison.cheap}. Exact saving = ${comparison.expensive} - ${comparison.cheap} = ₹${comparison.diff}. New total = ${state.saved_amount} + ${comparison.diff} = ₹${state.saved_amount + comparison.diff}.`
        : `The user is considering spending ₹${spendAmt}. Suggest skipping it or a cheaper alternative (e.g. cooking at home saves ₹${fallback.save_amount}). save_amount MUST be <= ₹${spendAmt} (NEVER subtract from saved_amount!). Then new_total = ${state.saved_amount} + save_amount = ₹${state.saved_amount + fallback.save_amount}.`;

      const systemPrompt = [
        `You are ${personaGuide}`,
        `USER SAVINGS STATE: goal="${state.goal_name}", saved_amount=₹${state.saved_amount}, goal_target=₹${state.goal_target}, next_milestone="${nextMilestoneDesc}".`,
        `CRITICAL RULES:`,
        `1. Answer the user's ACTUAL spending question accurately (transport, shopping, food, bills, etc.). NEVER invent unrelated food/dinner advice if they asked about cab/bus/gadgets/etc.`,
        `2. ${mathHint}`,
        `3. NEVER suggest a milestone that is already unlocked (saved_amount >= threshold). Only mention ${nextMilestoneDesc} or the milestone unlocked by new_total.`,
        `4. LANGUAGE REQUIREMENT: Write reply_text and primary_cta_label STRICTLY in natural ${langMeta.name} (${effectiveLanguage}, native script ${langMeta.native}). Do NOT reply in English when ${langMeta.name} is not English.`,
        `5. Keep reply_text to 1-2 crisp, spoken-friendly sentences mentioning the exact ₹ saving and the exact new total (₹${comparison.is_comparison ? state.saved_amount + comparison.diff : "saved_amount + save_amount"}).`,
        `6. Return STRICT JSON ONLY (no markdown fences) with keys: {"reply_text": string, "save_amount": number, "new_total": number, "alternative_action": string, "primary_cta_label": string (max 6 words in ${langMeta.name}), "decision_summary": string}.`,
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
            { role: "user", content: `Original question: ${rawUtterance}\nNormalized numbers: ${normalizedUtterance}` },
          ],
        }),
      });
      clearTimeout(timer);
      chatLatencyMs = Date.now() - tChat;
      if (resp.ok) {
        const data = await resp.json();
        const content = String(data?.choices?.[0]?.message?.content || "").trim();
        const match = content.match(/\{[\s\S]*\}/);
        if (match) {
          const parsed = JSON.parse(match[0]);
          if (parsed && typeof parsed.reply_text === "string" && parsed.reply_text.trim().length >= 8) {
            llmResult = parsed;
            sarvamLive = true;
            modelsCalled.push(SARVAM_CHAT_MODEL);
          } else {
            fallbackReason = "Sarvam returned incomplete JSON";
          }
        } else {
          fallbackReason = "Sarvam response was not JSON";
        }
      } else {
        fallbackReason = `Sarvam HTTP ${resp.status}`;
      }
    } catch (err) {
      chatLatencyMs = Date.now() - tChat;
      fallbackReason = err?.name === "AbortError" ? "Sarvam timeout" : String(err?.message || "Sarvam error").slice(0, 80);
    }
  } else {
    fallbackReason = "SARVAM_API_KEY not configured";
  }

  // Programmatic arithmetic & sanity guard
  let saveAmount = Number(llmResult?.save_amount);
  if (!Number.isFinite(saveAmount) || saveAmount <= 0 || saveAmount > 500000) {
    saveAmount = fallback.save_amount;
  } else {
    saveAmount = Math.round(saveAmount);
  }
  let mathCorrected = false;
  if (comparison.is_comparison && saveAmount !== comparison.diff) {
    saveAmount = comparison.diff;
    mathCorrected = true;
  } else if (!comparison.is_comparison && spendAmt > 0 && saveAmount > spendAmt) {
    saveAmount = fallback.save_amount;
    mathCorrected = true;
  }

  const newTotal = state.saved_amount + saveAmount;
  const projectedPct = Math.min(100, Math.round((newTotal / state.goal_target) * 1000) / 10);
  const milestoneUnlockedBySave =
    currentNextMs && newTotal >= currentNextMs.threshold_inr ? currentNextMs : null;
  const nextAfterSave = computeNextMilestone(newTotal, state.goal_target);

  let finalReply = llmResult?.reply_text ? String(llmResult.reply_text).trim() : fallback.reply_text;
  let primaryCta = llmResult?.primary_cta_label ? String(llmResult.primary_cta_label).trim().slice(0, 48) : fallback.primary_cta_label;
  const altAction = llmResult?.alternative_action ? String(llmResult.alternative_action).trim() : fallback.alternative_action;
  const decisionSummary = llmResult?.decision_summary ? String(llmResult.decision_summary).trim() : fallback.decision_summary;

  // Guard: if LLM prose had wrong math, use exact-math localized reply
  if (llmResult && (mathCorrected || comparison.is_comparison)) {
    const replyNorm = normalizeIndicNumerals(finalReply).replace(/,/g, "");
    if (mathCorrected || (comparison.is_comparison && !replyNorm.includes(String(comparison.diff)))) {
      finalReply = fallback.reply_text;
    }
  }

  // If language is non-English and reply came back purely Latin/ASCII without Indic script, translate via Mayura
  if (apiKey && effectiveLanguage !== "en-IN" && !/[\u0900-\u0D7F]/.test(finalReply)) {
    try {
      const tr = await translateMayura(finalReply, effectiveLanguage, apiKey);
      if (tr && tr.length > 5) {
        finalReply = tr;
        modelsCalled.push("mayura:v1");
      }
    } catch {}
  }

  // Real Sarvam Bulbul v3 TTS in the exact effectiveLanguage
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
  const goalImpactText = milestoneUnlockedBySave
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
    latency_ms: Date.now() - t0,
    chat_latency_ms: chatLatencyMs,
    tts_latency_ms: ttsLatencyMs,
    audio_bytes_len: audioBytesLen,
    user_utterance: rawUtterance,
    normalized_utterance: normalizedUtterance,
    persona,
    language: effectiveLanguage,
    spend_amount: spendAmt,
    save_amount: saveAmount,
    new_total: newTotal,
    suggested_alternative: altAction,
    decision_summary: decisionSummary,
    reply_text: finalReply,
    spoken_audio_base64: audioB64 || "",
    primary_cta_label: primaryCta,
    goal_impact_text: goalImpactText,
    next_milestone_text: nextAfterSave
      ? `Next: ${nextAfterSave.title} at ₹${nextAfterSave.threshold_inr.toLocaleString("en-IN")}`
      : `${state.goal_name} 100% funded!`,
    metrics: {
      saved_before: state.saved_amount,
      saved_after: newTotal,
      goal_pct_before: state.progress_pct,
      goal_pct_after: projectedPct,
      sip_5yr_inr: Math.round(saveAmount * Math.pow(1.12, 5)),
      unlocks_milestone: milestoneUnlockedBySave?.title || null,
    },
  };
}

export async function generateStatementMissions(db, userKey, statementText, apiKey = "") {
  const t0 = Date.now();
  const state = await getBuddyStatePayload(db, userKey);
  const text = normalizeIndicNumerals(String(statementText || "").trim());
  const annotated = annotateReceiptLines(
    text || "Swiggy Food Delivery ₹540\nService Charge 10% ₹250\nOTT Bundle UPI Autopay ₹699\nUber Surge Cab ₹320",
  );

  const generated = [];
  if (/swiggy|zomato|delivery|biryani|pizza|restaurant/i.test(text) || generated.length === 0) {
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
  if (/uber|ola|cab|rapido|cafe|starbucks|coffee/i.test(text) || generated.length < 3) {
    generated.push({
      title: "Skip café / cab surge once",
      description: `Bank ₹200 straight into your ${state.goal_name} island.`,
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
    monthly_savings_potential_inr: finalMissions.reduce((a, m) => a + m.save_amount * 4, 0),
    state: await getBuddyStatePayload(db, userKey),
  };
}
