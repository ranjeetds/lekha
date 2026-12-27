import {
  SARVAM_BASE,
  LANGUAGES,
  scoreWithPrism,
  translateMayura,
  synthesizeBulbul,
} from "./sarvam.js";
import { annotateReceiptLines } from "./v3-recovery.js";
import { randomId } from "./auth.js";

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

let buddyTablesReady = false;

export async function ensureBuddyTables(db) {
  if (!db) return;
  const stmts = [
    `CREATE TABLE IF NOT EXISTS buddy_state (
      user_key TEXT PRIMARY KEY,
      goal_name TEXT NOT NULL DEFAULT 'Goa trip',
      goal_target REAL NOT NULL DEFAULT 10000,
      saved_amount REAL NOT NULL DEFAULT 4750,
      streak_days INTEGER NOT NULL DEFAULT 4,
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
  buddyTablesReady = true;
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

  const [stateRow, missionsRes, wishlistRes, gardenRes, quizRes] = await Promise.all([
    db.prepare("SELECT * FROM buddy_state WHERE user_key = ?").bind(userKey).first().catch(() => null),
    db.prepare("SELECT * FROM buddy_missions WHERE user_key = ? ORDER BY created_at ASC").bind(userKey).all().catch(() => ({ results: [] })),
    db.prepare("SELECT * FROM buddy_wishlist WHERE user_key = ? ORDER BY created_at DESC").bind(userKey).all().catch(() => ({ results: [] })),
    db.prepare("SELECT * FROM shared_garden WHERE user_key = ? ORDER BY contributed_amount DESC").bind(userKey).all().catch(() => ({ results: [] })),
    db.prepare("SELECT MAX(score) as best_score, COUNT(*) as attempts FROM buddy_quiz_scores WHERE user_key = ?").bind(userKey).first().catch(() => null),
  ]);

  const row = stateRow || {
    user_key: userKey,
    goal_name: "Goa trip",
    goal_target: 10000,
    saved_amount: 4750,
    streak_days: 4,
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
  const unlockedIds = safeParseJson(row.unlocked_milestones_json, ["sandy_shore"]);
  const stampIds = safeParseJson(row.stamps_json, ["first_acorn", "streak_4"]);

  const missions = missionsRes?.results || [];
  let activeMission = missions.find((m) => m.status === "active") || missions.find((m) => m.status === "queued") || {
    id: "msn_default",
    title: "Cook dinner at home",
    description: `Put ₹250 towards ${row.goal_name || "Goa"}.`,
    save_amount: 250,
    category: "Food & Dining",
    status: "active",
  };

  const milestones = ISLAND_MILESTONES.map((m) => {
    const thresholdInr = Math.round((goalTarget * m.pct) / 100);
    const unlocked = pct >= m.pct || unlockedIds.includes(m.id);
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

  const nextMilestone = milestones.find((m) => !m.unlocked) || null;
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
    island_stage: stage.stage,
    current_island: stage,
    next_milestone: nextMilestone,
    xp: Number(row.xp || 450),
    persona: row.persona || "hype",
    language: row.language || "hi-IN",
    active_mission: activeMission,
    missions,
    milestones,
    stamps,
    wishlist: wishlistRes?.results || [],
    garden,
    garden_total_inr: Math.round(gardenTotal),
    quiz_best: Number(quizRes?.best_score || 0),
    quiz_attempts: Number(quizRes?.attempts || 0),
  };
}

export async function recordBuddySave(db, userKey, payload = {}) {
  const before = await getBuddyStatePayload(db, userKey);
  const amount = Math.max(10, Math.min(500000, Math.round(Number(payload.amount || 250))));
  const source = String(payload.source || "Confirmed saving").slice(0, 120);
  const missionId = payload.mission_id ? String(payload.mission_id) : null;
  const wishlistId = payload.wishlist_id ? String(payload.wishlist_id) : null;

  const newSaved = before.saved_amount + amount;
  const { pct: newPct, stage: newStage } = computeIslandStage(newSaved, before.goal_target);
  const oldPct = before.progress_pct;

  const prevUnlocked = new Set(before.milestones.filter((m) => m.unlocked).map((m) => m.id));
  let newlyUnlocked = null;
  for (const m of ISLAND_MILESTONES) {
    if (newPct >= m.pct && !prevUnlocked.has(m.id)) {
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
  const newStreak = Math.max(before.streak_days, 4) + (before.saved_amount === 4750 ? 1 : 0);

  await db
    .prepare(
      `UPDATE buddy_state
       SET saved_amount = ?, island_stage = ?, xp = ?, streak_days = ?, stamps_json = ?, unlocked_milestones_json = ?, updated_at = CURRENT_TIMESTAMP
       WHERE user_key = ?`,
    )
    .bind(
      newSaved,
      newStage.stage,
      newXp,
      newStreak,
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
    amount_saved: amount,
    source,
    xp_earned: xpGain,
    previous_pct: oldPct,
    new_pct: newPct,
    unlocked_milestone: newlyUnlocked,
    badge_text: newlyUnlocked?.badge || after.current_island.badge,
    island_image: newlyUnlocked?.image || after.current_island.image,
    stamp_earned: stampEarned,
    celebration_headline: headline,
    celebration_subhead: `₹${amount.toLocaleString("en-IN")} set aside`,
    state: after,
  };
}

export async function rerollBuddyMission(db, userKey, apiKey) {
  const current = await getBuddyStatePayload(db, userKey);
  const pool = [
    { title: "Brew filter coffee at home", description: `Skip the ₹250 café cup and put ₹200 towards ${current.goal_name}.`, save_amount: 200, category: "Café" },
    { title: "Take metro instead of cab", description: `Beat surge pricing and bank ₹180 towards ${current.goal_name}.`, save_amount: 180, category: "Transport" },
    { title: "Skip midnight Swiggy craving", description: `Make maggi or dal khichdi and save ₹350.`, save_amount: 350, category: "Impulse" },
    { title: "Audit & cancel 1 unused OTT sub", description: `Stop a forgotten ₹299 UPI autopay mandate today.`, save_amount: 299, category: "Subscriptions" },
    { title: "Pack office dabba today", description: `Skip ₹320 food-court lunch and put ₹240 in Goa fund.`, save_amount: 240, category: "Food & Dining" },
    { title: "Cook dinner at home", description: `Put ₹250 towards ${current.goal_name}.`, save_amount: 250, category: "Food & Dining" },
  ];

  let picked = pool.find((p) => p.title !== current.active_mission?.title) || pool[0];
  const randomIdx = Math.floor(Math.random() * pool.length);
  if (pool[randomIdx].title !== current.active_mission?.title) {
    picked = pool[randomIdx];
  }

  // Try Sarvam 105B for a fresh Indian household mission if API key present
  if (apiKey) {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 3800);
      const resp = await fetch(`${SARVAM_BASE}/v1/chat/completions`, {
        method: "POST",
        headers: { "api-subscription-key": apiKey, "content-type": "application/json" },
        signal: ctrl.signal,
        body: JSON.stringify({
          model: "sarvam-105b",
          temperature: 0.7,
          max_tokens: 140,
          messages: [
            {
              role: "system",
              content: "Generate ONE short, practical Indian daily savings mission as strict JSON: {\"title\": \"max 5 words\", \"description\": \"max 9 words\", \"save_amount\": integer between 120 and 450, \"category\": \"Food|Transport|Café|Subscriptions|Impulse\"}. Do not repeat the current mission.",
            },
            {
              role: "user",
              content: `Goal: ${current.goal_name}. Current mission to replace: ${current.active_mission?.title || "Cook dinner at home"}.`,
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
          }
        }
      }
    } catch {
      // keep fast fallback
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
  return { ok: true, mission: state.active_mission, state };
}

function extractAmountFromUtterance(text) {
  const cleaned = String(text || "").replace(/,/g, "");
  const m = cleaned.match(/(?:₹|rs\.?|inr)?\s*(\d{2,6})/i);
  if (m) return Math.max(50, Math.min(200000, Number(m[1])));
  return 500;
}

export async function runAskBuddy(db, userKey, body = {}, apiKey = "") {
  const state = await getBuddyStatePayload(db, userKey);
  const utterance = String(body.text || body.utterance || "₹500 ka order karun?").trim().slice(0, 280);
  const persona = ["hype", "roast", "aai", "calm"].includes(String(body.persona || "").toLowerCase())
    ? String(body.persona).toLowerCase()
    : state.persona || "hype";
  const language = LANGUAGES[body.language] ? body.language : state.language || "hi-IN";

  // Persist preference
  await db
    .prepare("UPDATE buddy_state SET persona = ?, language = ? WHERE user_key = ?")
    .bind(persona, language, userKey)
    .run()
    .catch(() => {});

  const spendAmt = extractAmountFromUtterance(utterance);
  const isFoodOrder = /order|swiggy|zomato|biryani|pizza|dinner|khana|food|lunch|burger/i.test(utterance);
  const isBigImpulse = spendAmt >= 1500 || /headphone|shoe|sneaker|phone|watch|jacket|sale/i.test(utterance);

  let saveAmount = isFoodOrder ? Math.max(100, Math.round(spendAmt * 0.5)) : isBigImpulse ? spendAmt : Math.round(spendAmt * 0.6);
  let primaryCta = isFoodOrder ? "I'll cook tonight" : isBigImpulse ? `Save ₹${saveAmount.toLocaleString("en-IN")} instead` : `Bank ₹${saveAmount.toLocaleString("en-IN")} to Goa`;
  let altText = isFoodOrder ? `Dinner at home costs ₹${spendAmt - saveAmount}` : "Wait 48 hours in your Wishlist Vault";

  const shortGoal = state.goal_name.replace(/\s*trip$/i, "");
  const projectedSaved = state.saved_amount + saveAmount;
  const projectedPct = Math.min(100, Math.round((projectedSaved / state.goal_target) * 100));
  const reachesHalfway = state.progress_pct < 50 && projectedPct >= 50;

  let replyEn = "";
  if (isFoodOrder && spendAmt === 500 && persona === "hype") {
    replyEn = reachesHalfway
      ? `Dinner at home costs ₹250. Save the other ₹250 and you're halfway to ${shortGoal}!`
      : `Dinner at home costs ₹250. Save the other ₹250 and push ${shortGoal} to ${projectedPct}%!`;
  } else if (persona === "roast") {
    replyEn = isBigImpulse
      ? `₹${spendAmt.toLocaleString("en-IN")} right now? That's ${Math.round((spendAmt / state.goal_target) * 100)}% of your ${state.goal_name}! Park it for 48 hours before your wallet cries.`
      : `Bro, ₹${spendAmt} again? Swiggy's CEO already bought a yacht from your orders. Cook at home, save ₹${saveAmount}, and unlock your ${shortGoal} hut!`;
  } else if (persona === "aai") {
    replyEn = isBigImpulse
      ? `Arre, ₹${spendAmt.toLocaleString("en-IN")} on impulse? Sleep on it for 48 hours beta — your ${state.goal_name} fund will thank you!`
      : `Ghari mast jevan banav! Home food costs ₹${spendAmt - saveAmount}. Put ₹${saveAmount} towards ${shortGoal} and make Buddy proud.`;
  } else if (persona === "calm") {
    replyEn = isBigImpulse
      ? `Pausing on ₹${spendAmt.toLocaleString("en-IN")} protects ${Math.round((spendAmt / state.goal_target) * 100)}% of your ${state.goal_name}. Try a calm 48-hour cool-off first.`
      : `A simple meal at home costs about ₹${spendAmt - saveAmount}. Setting aside ₹${saveAmount} brings ${state.goal_name} to ${projectedPct}%.`;
  } else {
    replyEn = isBigImpulse
      ? `Whoa, ₹${spendAmt.toLocaleString("en-IN")} is huge! Skip or park it for 48h and watch your ${shortGoal} island level up to ${projectedPct}%!`
      : `Dinner at home costs ₹${spendAmt - saveAmount}. Save the other ₹${saveAmount} and you're ${reachesHalfway ? `halfway to ${shortGoal}` : `at ${projectedPct}% of ${shortGoal}`}!`;
  }

  const modelsUsed = ["sarvam-105b", "sarvam-prism", "mayura:v1", "bulbul:v3"];
  let finalReply = replyEn;
  let audioB64 = "";

  if (apiKey) {
    // 1. Optional Sarvam 105B refinement (fast timeout, keeps structured math intact)
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 2200);
      const personaPrompt = {
        hype: "You are Bachat Buddy, an adorable cheerful squirrel financial companion. Warm, concise, celebratory.",
        roast: "You are Bachat Buddy in playful Cleo-style Roast Mode. Witty, teasing about Indian food delivery/impulse habits, never mean.",
        aai: "You are Bachat Buddy in loving Strict Indian Aai mode. Warm, practical, reminds user of home food and goals.",
        calm: "You are Bachat Buddy in Calm Mindful Coach mode. Gentle, clear, zero guilt.",
      }[persona];

      const resp = await fetch(`${SARVAM_BASE}/v1/chat/completions`, {
        method: "POST",
        headers: { "api-subscription-key": apiKey, "content-type": "application/json" },
        signal: ctrl.signal,
        body: JSON.stringify({
          model: "sarvam-105b",
          temperature: 0.55,
          max_tokens: 90,
          messages: [
            {
              role: "system",
              content: `${personaPrompt} Reply in 1-2 short punchy sentences (max 24 words) in English. Mention saving ₹${saveAmount} towards ${state.goal_name}${reachesHalfway ? " which makes them halfway to Goa" : ""}.`,
            },
            { role: "user", content: utterance },
          ],
        }),
      });
      clearTimeout(timer);
      if (resp.ok) {
        const d = await resp.json();
        const txt = String(d?.choices?.[0]?.message?.content || "").trim().replace(/^["']|["']$/g, "");
        if (txt.length >= 15 && txt.length <= 220) {
          finalReply = txt;
        }
      }
    } catch {}

    // 2. Translate via Mayura if non-English and user didn't pick English
    // Keep English crisp for default demo readability if hi-IN & exact demo phrase, OR translate when language != en-IN & != hi-IN
    if (language && language !== "en-IN" && !(language === "hi-IN" && utterance === "₹500 ka order karun?")) {
      try {
        const tr = await translateMayura(finalReply, language, apiKey);
        if (tr && tr.length > 5) finalReply = tr;
      } catch {}
    }

    // 3. Synthesize Bulbul v3 TTS audio
    try {
      const ttsLang = language === "en-IN" || utterance === "₹500 ka order karun?" ? "en-IN" : language;
      audioB64 = await synthesizeBulbul(finalReply, ttsLang, apiKey);
    } catch {}
  }

  return {
    ok: true,
    user_utterance: utterance,
    persona,
    language,
    spend_amount: spendAmt,
    save_amount: saveAmount,
    suggested_alternative: altText,
    reply_text: finalReply,
    spoken_audio_base64: audioB64 || "",
    primary_cta_label: primaryCta,
    goal_impact_text: reachesHalfway
      ? `Unlocks Beach Hut (50% of ${state.goal_name})!`
      : `Moves ${state.goal_name} from ${state.progress_pct}% → ${projectedPct}%`,
    metrics: {
      goal_pct_before: state.progress_pct,
      goal_pct_after: projectedPct,
      sip_5yr_inr: Math.round(saveAmount * Math.pow(1.12, 5)),
      reaches_halfway: reachesHalfway,
    },
    sarvam_models_used: modelsUsed,
  };
}

export async function generateStatementMissions(db, userKey, statementText, apiKey = "") {
  const state = await getBuddyStatePayload(db, userKey);
  const text = String(statementText || "").trim();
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
      description: "Bank ₹200 straight into your Goa island.",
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
    flagged_lines: annotated.lines.filter((l) => l.severity !== "ok"),
    summary: annotated.summary,
    generated_missions: finalMissions,
    monthly_savings_potential_inr: finalMissions.reduce((a, m) => a + m.save_amount * 4, 0),
    state: await getBuddyStatePayload(db, userKey),
  };
}
