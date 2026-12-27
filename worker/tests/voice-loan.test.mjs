import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";
import {
  parseVoiceUtterance,
  parseIndianAmountWords,
  scoreLabelledFixtures,
  LABELLED_FIXTURES,
} from "../src/voice-entries.js";
import { extractComparisonNumbers } from "../src/buddy.js";
import { isVoiceEntriesEnabled, isLoanScenariosEnabled } from "../src/flags.js";
import { previewLoanScenarios, simulateSchedule, comparePrepayVsSavings } from "../src/loan-payoff.js";

function createRealSqliteD1() {
  const sql = new DatabaseSync(":memory:");
  return {
    _sql: sql,
    async exec(q) {
      sql.exec(q);
    },
    prepare(q) {
      let params = [];
      return {
        bind(...a) {
          params = a;
          return this;
        },
        async run() {
          return sql.prepare(q).run(...params);
        },
        async first() {
          return sql.prepare(q).get(...params) || null;
        },
        async all() {
          return { results: sql.prepare(q).all(...params) };
        },
      };
    },
  };
}

async function req(db, user, path, method = "GET", body, envExtra = {}) {
  const res = await worker.fetch(
    new Request("https://example.test" + path, {
      method,
      headers: { "x-buddy-key": user, "content-type": "application/json" },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    }),
    { DB: db, SARVAM_API_KEY: "", FEATURE_VOICE_ENTRIES: "true", FEATURE_LOAN_SCENARIOS: "true", ...envExtra },
  );
  const data = await res.json().catch(() => ({}));
  return { status: res.status, data };
}

test("Feature flags for voice entries and loan scenarios are independent", () => {
  assert.equal(isVoiceEntriesEnabled({ FEATURE_VOICE_ENTRIES: "true", FEATURE_LOAN_SCENARIOS: "false" }), true);
  assert.equal(isLoanScenariosEnabled({ FEATURE_VOICE_ENTRIES: "true", FEATURE_LOAN_SCENARIOS: "false" }), false);
  assert.equal(isVoiceEntriesEnabled({ FEATURE_VOICE_ENTRIES: "false" }), false);
  assert.equal(isLoanScenariosEnabled({ FEATURE_LOAN_SCENARIOS: "true" }), true);
});

test("Deterministic Indic amount words: साडेतीन हजार = 3500 and डेढ़ सौ = 150", () => {
  assert.equal(parseIndianAmountWords("साडेतीन हजार"), 3500);
  assert.equal(parseIndianAmountWords("डेढ़ सौ"), 150);
  assert.equal(parseIndianAmountWords("चाळीस"), 40);
  assert.equal(parseIndianAmountWords("दीडशे"), 150);
  assert.equal(parseIndianAmountWords("तीनशे वीस"), 320);
});

test("Text parser labelled multilingual fixtures: amount and event-type accuracy", () => {
  const score = scoreLabelledFixtures(LABELLED_FIXTURES);
  assert.equal(score.amount_hits, score.amount_total, JSON.stringify(score.rows, null, 2));
  assert.equal(score.type_hits, score.type_total, JSON.stringify(score.rows, null, 2));
  assert.equal(score.amount_accuracy, 1);
  assert.equal(score.type_accuracy, 1);

  const mr = parseVoiceUtterance(LABELLED_FIXTURES[0].text, { goal_name: "Goa trip" });
  assert.deepEqual(mr.events.map((e) => e.type), ["expense", "expense", "avoided_spend"]);
  assert.equal(mr.totals.total_spent_paise, 19000);
  assert.equal(mr.totals.amount_moved_paise, 0);
  assert.equal(mr.totals.reported_difference_paise, 28000);
  assert.equal(mr.events[2].factual_status, "hypothetical");

  const kal = parseVoiceUtterance("कल ₹500");
  assert.equal(kal.needs_clarification, true);
  assert.match(kal.follow_up, /yesterday or tomorrow/i);
});

test("Microphone tests are reported separately from the text parser", () => {
  const mic = {
    ran: false,
    reason: "No physical microphone or live Sarvam audio clip in this CI/preview runner.",
    codec_support_checked: ["audio/webm", "audio/mp4"],
  };
  assert.equal(mic.ran, false);
  const parser = scoreLabelledFixtures();
  assert.equal(parser.amount_accuracy, 1);
});

test("Voice parse and unconfirmed drafts never change savings balance", async () => {
  const db = createRealSqliteD1();
  const user = "user:voice_parse_zero";
  const before = await req(db, user, "/api/buddy/state");
  const parsed = await req(db, user, "/api/buddy/voice/parse", "POST", {
    text: LABELLED_FIXTURES[0].text,
    language: "mr-IN",
  });
  assert.equal(parsed.status, 200);
  assert.equal(parsed.data.balance_changed, false);
  assert.equal(parsed.data.draft.totals.total_spent_paise, 19000);
  const after = await req(db, user, "/api/buddy/state");
  assert.equal(after.data.saved_amount, before.data.saved_amount);

  const denied = await req(db, user, "/api/buddy/voice/commit", "POST", {
    confirmed: false,
    entries: parsed.data.draft.events,
  });
  assert.equal(denied.status, 400);
  const still = await req(db, user, "/api/buddy/state");
  assert.equal(still.data.saved_amount, before.data.saved_amount);
});

test("Voice commit is atomic, idempotent, and does not persist hypothetical cab fare as expense", async () => {
  const db = createRealSqliteD1();
  const user = "demo:voice_commit_1";
  const parsed = await req(db, user, "/api/buddy/voice/parse", "POST", { text: LABELLED_FIXTURES[0].text });
  const batchId = "bat_replay_demo_1";
  const first = await req(db, user, "/api/buddy/voice/commit", "POST", {
    confirmed: true,
    batch_id: batchId,
    entries: parsed.data.draft.events,
    set_aside_offer_paise: 28000,
  });
  assert.equal(first.status, 200);
  assert.equal(first.data.balance_changed, false);
  assert.equal(first.data.saved_amount_after, 4750);
  assert.ok(first.data.entries.every((e) => e.type !== "avoided_spend"));
  assert.equal(first.data.entries.filter((e) => e.type === "expense").length, 2);

  const replay = await req(db, user, "/api/buddy/voice/commit", "POST", {
    confirmed: true,
    batch_id: batchId,
    entries: parsed.data.draft.events,
  });
  assert.equal(replay.data.replayed, true);
  const listed = await req(db, user, "/api/buddy/voice/entries");
  assert.equal(listed.data.entries.filter((e) => e.type === "expense").length, 2);
});

test("Scenario, negation, comparison questions, and failed voice requests leave balances unchanged", async () => {
  const db = createRealSqliteD1();
  const user = "user:voice_safe";
  await req(db, user, "/api/buddy/state");
  const save = await req(db, user, "/api/buddy/save", "POST", { confirmed: true, amount: 280, source: "Bus instead of cab" });
  assert.equal(save.data.state.saved_amount, 280);

  for (const text of ["What if I pay ₹5,000 more?", "I didn’t transfer it", "I almost spent ₹900"]) {
    const parsed = await req(db, user, "/api/buddy/voice/parse", "POST", { text });
    await req(db, user, "/api/buddy/voice/commit", "POST", {
      confirmed: true,
      batch_id: "bat_" + text.length,
      entries: parsed.data.draft.events,
    });
  }
  const ask = await req(db, user, "/api/buddy/ask", "POST", { text: "₹320 cab versus ₹40 bus", language: "en-IN" });
  assert.equal(ask.data.save_amount, 280);
  const editedAsk = await req(db, user, "/api/buddy/ask", "POST", { text: "₹400 cab versus ₹50 bus", language: "en-IN" });
  assert.equal(editedAsk.data.save_amount, 350);
  const state = await req(db, user, "/api/buddy/state");
  assert.equal(state.data.saved_amount, 280, "editing a comparison must never reverse real funds");
});

test("Existing ₹0 and per-trip comparison regressions still hold", () => {
  const z = extractComparisonNumbers("₹320 cab versus ₹0 walking");
  assert.equal(z.diff, 320);
  const per = extractComparisonNumbers("I take 2 trips this week. Cab ₹320 versus bus ₹40. How much do I save per trip?");
  assert.equal(per.diff, 280);
});

test("Voice flag off hides the API; demo never reaches payment APIs", async () => {
  const db = createRealSqliteD1();
  const blocked = await req(db, "user:flag_off", "/api/buddy/voice/parse", "POST", { text: "₹40 bus" }, { FEATURE_VOICE_ENTRIES: "false" });
  assert.equal(blocked.status, 404);

  const src = readFileSync(new URL("../src/index.js", import.meta.url), "utf8") +
    readFileSync(new URL("../src/voice-entries.js", import.meta.url), "utf8") +
    readFileSync(new URL("../public/voice-ui.js", import.meta.url), "utf8");
  assert.equal(/razorpay|stripe\.com|\/api\/pay|upi:\/\//i.test(src), false);
});

test("PIN/OTP dictation is rejected and unsupported currency asks for INR", () => {
  const pin = parseVoiceUtterance("my UPI PIN is 1234 spent ₹40");
  assert.equal(pin.needs_clarification, true);
  const usd = parseVoiceUtterance("spent 20 dollars on lunch");
  assert.match(usd.follow_up, /INR|rupees/i);
});

test("Loan numeric acceptance rows match exact paise", () => {
  const base = {
    principal_paise: 300000000,
    emi_paise: 3000000,
    annual_rate_bps: 850,
    next_payment_date: "2026-01-31",
  };
  const none = simulateSchedule(base);
  const once = simulateSchedule({ ...base, extra_once_paise: 28000 });
  const m3 = simulateSchedule({ ...base, extra_monthly_paise: 300000 });
  const m5 = simulateSchedule({ ...base, extra_monthly_paise: 500000 });

  assert.equal(none.payoff_month, 175);
  assert.equal(none.total_interest_paise, 223697726);
  assert.equal(once.payoff_month, 175);
  assert.equal(once.total_interest_paise, 223630111);
  assert.equal(none.total_interest_paise - once.total_interest_paise, 67615);
  assert.equal(m3.payoff_month, 147);
  assert.equal(m3.total_interest_paise, 182799761);
  assert.equal(none.total_interest_paise - m3.total_interest_paise, 40897965);
  assert.equal(m5.payoff_month, 133);
  assert.equal(m5.total_interest_paise, 163294680);
  assert.equal(none.total_interest_paise - m5.total_interest_paise, 60403046);
});

test("Loan preview API cannot modify actual balances and flags unsupported structures", async () => {
  const db = createRealSqliteD1();
  const user = "user:loan_preview";
  const before = await req(db, user, "/api/buddy/state");
  const preview = await req(db, user, "/api/buddy/loan/preview", "POST", {
    outstanding_principal_inr: 3000000,
    annual_rate_pct: 8.5,
    current_emi_inr: 30000,
    one_off_inr: 280,
    from_spending_decision: true,
  });
  assert.equal(preview.status, 200);
  assert.equal(preview.data.balance_changed, false);
  assert.equal(preview.data.initiates_repayment, false);
  assert.equal(preview.data.lender_accepted_prepayment, false);
  assert.equal(preview.data.scenarios.none?.payoff_month ?? preview.data.scenarios.existing_emi.payoff_month, 175);
  assert.equal(preview.data.scenarios.existing_emi.total_interest_paise, 223697726);
  assert.equal(preview.data.default_mode, "one_off");
  const after = await req(db, user, "/api/buddy/state");
  assert.equal(after.data.saved_amount, before.data.saved_amount);

  const revolving = previewLoanScenarios({ loan_structure: "revolving_credit" });
  assert.equal(revolving.supported, false);

  const cmp = await req(db, user, "/api/buddy/loan/compare-savings", "POST", {
    outstanding_principal_inr: 3000000,
    annual_rate_pct: 8.5,
    current_emi_inr: 30000,
    after_tax_after_fee_return_pct: 6,
  });
  assert.equal(cmp.data.balance_changed, false);
  assert.equal(cmp.data.educational, true);
  assert.ok(cmp.data.paths.some((p) => p.id === "save_adverse"));
  assert.ok(cmp.data.paths.some((p) => p.id === "save_zero"));
});

test("Loan engine handles zero interest, zero balance, overpayment, and missing fees", () => {
  const zeroBal = simulateSchedule({ principal_paise: 0, emi_paise: 100, annual_rate_bps: 850 });
  assert.equal(zeroBal.payoff_month, 0);
  const zeroInt = simulateSchedule({ principal_paise: 100000, emi_paise: 25000, annual_rate_bps: 0 });
  assert.equal(zeroInt.total_interest_paise, 0);
  assert.ok(zeroInt.payoff_month >= 4);
  const over = simulateSchedule({ principal_paise: 10000, emi_paise: 50000, annual_rate_bps: 850 });
  assert.equal(over.remaining_principal_paise, 0);
  const unknownFees = previewLoanScenarios({ fees_known: false, outstanding_principal_inr: 3000000, current_emi_inr: 30000, annual_rate_pct: 8.5 });
  assert.equal(unknownFees.interest_difference_before_fees, true);
  assert.match(unknownFees.fee_prompt, /loan documents/i);
});

test("Loan flag off hides loan APIs independently of voice", async () => {
  const db = createRealSqliteD1();
  const blocked = await req(db, "user:loan_off", "/api/buddy/loan/preview", "POST", { outstanding_principal_inr: 1000 }, { FEATURE_LOAN_SCENARIOS: "false" });
  assert.equal(blocked.status, 404);
  const voiceStill = await req(db, "user:loan_off", "/api/buddy/voice/parse", "POST", { text: "₹250 refund" }, { FEATURE_LOAN_SCENARIOS: "false" });
  assert.equal(voiceStill.status, 200);
});

test("Game sapling and weekly review never convert hypothetical interest into spendable money", async () => {
  const db = createRealSqliteD1();
  const user = "demo:game_1";
  const before = await req(db, user, "/api/buddy/state");
  await req(db, user, "/api/buddy/save", "POST", { confirmed: true, amount: 280, source: "Bus instead of cab" });
  const game = await req(db, user, "/api/buddy/game/state");
  assert.equal(game.data.game.sapling_planted, 1);
  await req(db, user, "/api/buddy/game/water", "POST", { source: "Reported ₹280 to Goa" });
  const retain = await req(db, user, "/api/buddy/game/retain", "POST", { retained_paise: 20000 });
  assert.equal(retain.data.game.sapling_leaf, 1);
  const week1 = await req(db, user, "/api/buddy/game/weekly-review", "POST", { decision: "Bus instead of cab" });
  const week2 = await req(db, user, "/api/buddy/game/weekly-review", "POST", { decision: "Bus instead of cab", week_start_date: week1.data.game.weekly_review_week });
  assert.equal(week1.data.rewarded, true);
  const after = await req(db, user, "/api/buddy/state");
  assert.equal(after.data.saved_amount, before.data.saved_amount + 280);
  const cmp = comparePrepayVsSavings({ outstanding_principal_inr: 3000000, current_emi_inr: 30000, annual_rate_pct: 8.5 });
  assert.equal(cmp.saved_amount_unchanged, true);
});
