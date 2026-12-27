/**
 * Deterministic reducing-balance loan estimates in integer paise.
 * Never uses an LLM for the schedule. Never initiates repayment.
 */

export const RBI_PREPAY_DIRECTIONS = {
  title: "Reserve Bank of India (Pre-payment Charges on Loans) Directions, 2025",
  circular: "RBI/2025-26/64 DoR.MCS.REC.38/01.01.001/2025-26",
  issued: "July 2, 2025",
  applies_to_loans_sanctioned_or_renewed_on_or_after: "January 1, 2026",
  url: "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12878",
  summary:
    "For floating-rate loans to individuals for non-business purposes, covered lenders shall not levy pre-payment charges. Other contracts follow the lender’s disclosed policy. These Directions apply to loans sanctioned or renewed on or after 1 January 2026. This preview never assumes a universal zero fee.",
};

const MAX_MONTHS = 600;

export function rupeesToPaise(rupees) {
  return Math.round(Number(rupees || 0) * 100);
}

export function paiseToRupeeNumber(paise) {
  return Math.round(Number(paise || 0)) / 100;
}

export function formatPaiseInr(paise) {
  const n = Math.round(Number(paise || 0));
  return (
    "₹" +
    (n / 100).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  );
}

/** Nearest paise, half up. annualRateBps: 8.5% = 850. */
export function monthlyInterestPaise(principalPaise, annualRateBps) {
  const p = Math.max(0, Math.round(Number(principalPaise || 0)));
  const bps = Math.max(0, Math.round(Number(annualRateBps || 0)));
  if (p === 0 || bps === 0) return 0;
  const numer = p * bps;
  const denom = 120000;
  return Math.floor((2 * numer + denom) / (2 * denom));
}

export function addMonthsIso(isoDate, months) {
  const [y, m, d] = String(isoDate || "2026-01-31").split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1 + months, 1));
  const last = new Date(Date.UTC(dt.getUTCFullYear(), dt.getUTCMonth() + 1, 0)).getUTCDate();
  const day = Math.min(d || 1, last);
  const out = new Date(Date.UTC(dt.getUTCFullYear(), dt.getUTCMonth(), day));
  return out.toISOString().slice(0, 10);
}

export function simulateSchedule(input = {}) {
  const started = Date.now();
  const timeoutMs = Math.max(20, Number(input.timeout_ms || 250));
  let principal = Math.max(0, Math.round(Number(input.principal_paise || 0)));
  const emi = Math.max(0, Math.round(Number(input.emi_paise || 0)));
  let rateBps = Math.max(0, Math.round(Number(input.annual_rate_bps || 0)));
  const extraOnce = Math.max(0, Math.round(Number(input.extra_once_paise || 0)));
  const extraMonthly = Math.max(0, Math.round(Number(input.extra_monthly_paise || 0)));
  const rateResetMonth = input.rate_reset_month ? Number(input.rate_reset_month) : null;
  const rateResetBps = input.rate_reset_bps != null ? Number(input.rate_reset_bps) : null;
  const nextDate = input.next_payment_date || "2026-01-31";

  if (principal === 0) {
    return {
      ok: true,
      payoff_month: 0,
      total_interest_paise: 0,
      remaining_principal_paise: 0,
      schedule: [],
      flags: ["zero_balance"],
      estimate: true,
    };
  }
  if (emi <= 0) {
    return { ok: false, error: "EMI must be greater than zero", flags: ["missing_emi"] };
  }

  const schedule = [];
  let totalInterest = 0;
  let month = 0;
  let flags = [];
  let negativeAmort = false;

  while (principal > 0 && month < MAX_MONTHS) {
    if (Date.now() - started > timeoutMs) {
      return { ok: false, error: "Schedule timed out", flags: ["timeout"], estimate: true };
    }
    month += 1;
    if (rateResetMonth && month === rateResetMonth && rateResetBps != null) {
      rateBps = Math.max(0, Math.round(rateResetBps));
      flags.push("rate_reset");
    }
    const opening = principal;
    const interest = monthlyInterestPaise(opening, rateBps);
    totalInterest += interest;
    const dues = opening + interest;
    if (emi < interest && extraMonthly === 0 && extraOnce === 0) {
      negativeAmort = true;
    }
    const regular = Math.min(emi, dues);
    let remaining = dues - regular;
    let extraPaid = 0;
    const extraDue = extraMonthly + (month === 1 ? extraOnce : 0);
    if (remaining > 0 && extraDue > 0) {
      extraPaid = Math.min(extraDue, remaining);
      remaining -= extraPaid;
    }
    principal = remaining;
    schedule.push({
      month,
      payment_date: addMonthsIso(nextDate, month - 1),
      opening_principal_paise: opening,
      interest_paise: interest,
      regular_payment_paise: regular,
      extra_payment_paise: extraPaid,
      closing_principal_paise: principal,
    });
    if (regular + extraPaid > dues) flags.push("overpayment_capped");
  }

  if (principal > 0) flags.push("max_term_reached");
  if (negativeAmort) flags.push("negative_amortisation");

  return {
    ok: true,
    payoff_month: month,
    total_interest_paise: totalInterest,
    remaining_principal_paise: principal,
    schedule,
    flags: [...new Set(flags)],
    estimate: true,
    rounding: "monthly interest on opening principal, nearest paise, half up",
    payment_timing: "month_end",
    extras_timing: "after_regular_payment_starting_first_month_end",
  };
}

function unsupportedStructure(body) {
  const kind = String(body.loan_structure || body.structure || "reducing_balance_term").toLowerCase();
  if (["revolving", "revolving_credit", "credit_card", "overdraft", "moratorium", "bullet"].includes(kind)) {
    return kind;
  }
  return null;
}

export function previewLoanScenarios(body = {}) {
  const unsupported = unsupportedStructure(body);
  const principalPaise = body.principal_paise != null ? Math.round(Number(body.principal_paise)) : rupeesToPaise(body.outstanding_principal_inr ?? body.principal ?? 3000000);
  const emiPaise = body.emi_paise != null ? Math.round(Number(body.emi_paise)) : rupeesToPaise(body.current_emi_inr ?? body.emi ?? 30000);
  const ratePct = Number(body.annual_rate_pct ?? body.annual_rate ?? 8.5);
  const rateBps = Math.round(ratePct * 100);
  const feesKnown = body.fees_known === true || body.current_fees_inr != null || body.prepay_fee_paise != null;
  const feePaise = feesKnown ? Math.round(Number(body.prepay_fee_paise ?? rupeesToPaise(body.current_fees_inr || 0))) : null;
  const minPrepayPaise = body.lender_min_prepay_inr != null ? rupeesToPaise(body.lender_min_prepay_inr) : 0;
  const rateType = String(body.rate_type || "fixed").toLowerCase();
  const fromSpend = Boolean(body.from_spending_decision);
  const repeatMonthly = body.repeat_monthly === true;
  const oneOffPaise = body.one_off_paise != null ? Math.round(Number(body.one_off_paise)) : rupeesToPaise(body.one_off_inr ?? 280);
  const monthlyExtraPaise = body.monthly_extra_paise != null ? Math.round(Number(body.monthly_extra_paise)) : rupeesToPaise(body.monthly_extra_inr ?? 3000);

  if (unsupported) {
    return {
      ok: true,
      supported: false,
      unsupported_structure: unsupported,
      message: `This preview supports plain monthly reducing-balance term loans first. ${unsupported} is flagged as unsupported.`,
      assumptions: visibleAssumptions(body, ratePct, feesKnown),
      rbi: RBI_PREPAY_DIRECTIONS,
      initiates_repayment: false,
    };
  }

  const base = simulateSchedule({
    principal_paise: principalPaise,
    emi_paise: emiPaise,
    annual_rate_bps: rateBps,
    next_payment_date: body.next_payment_date,
  });
  const once = simulateSchedule({
    principal_paise: principalPaise,
    emi_paise: emiPaise,
    annual_rate_bps: rateBps,
    extra_once_paise: oneOffPaise,
    next_payment_date: body.next_payment_date,
  });
  const monthly = simulateSchedule({
    principal_paise: principalPaise,
    emi_paise: emiPaise,
    annual_rate_bps: rateBps,
    extra_monthly_paise: monthlyExtraPaise,
    next_payment_date: body.next_payment_date,
  });

  const selectedMode = repeatMonthly ? "recurring_extra" : body.mode === "existing_emi" && !fromSpend ? "existing_emi" : "one_off";

  const scenarios = {
    existing_emi: packScenario("existing_emi", base, base, feePaise, 0),
    one_off: packScenario("one_off", once, base, feePaise, oneOffPaise),
    recurring_extra: packScenario("recurring_extra", monthly, base, feePaise, monthlyExtraPaise),
  };

  if (minPrepayPaise > 0 && oneOffPaise < minPrepayPaise) {
    scenarios.one_off.infeasible = true;
    scenarios.one_off.infeasible_reason = `Lender minimum prepayment is ${formatPaiseInr(minPrepayPaise)}. Accumulate a prepayment fund instead.`;
    scenarios.one_off.accumulate_fund_offer = true;
  }

  let rateRise = null;
  if (rateType === "floating") {
    const riseBps = Math.round(Number(body.rate_rise_bps ?? 100));
    const revisedEmiPaise = body.revised_emi_inr != null ? rupeesToPaise(body.revised_emi_inr) : null;
    rateRise = {
      assumption_rate_pct: ratePct + riseBps / 100,
      assumption_label: `Visible assumption: rate rises by ${(riseBps / 100).toFixed(2)} percentage points.`,
      requires_revised_emi: revisedEmiPaise == null,
      message: revisedEmiPaise == null
        ? "Enter the lender’s revised EMI to estimate the floating-rate rise. Tenure-only change is not assumed."
        : null,
      scenario: revisedEmiPaise
        ? packScenario(
            "rate_rise",
            simulateSchedule({
              principal_paise: principalPaise,
              emi_paise: revisedEmiPaise,
              annual_rate_bps: rateBps + riseBps,
              next_payment_date: body.next_payment_date,
            }),
            base,
            feePaise,
            0,
          )
        : null,
    };
  }

  return {
    ok: true,
    supported: true,
    estimate: true,
    initiates_repayment: false,
    lender_accepted_prepayment: false,
    default_mode: fromSpend ? "one_off" : selectedMode,
    keep_emi_shorten_tenure: true,
    selected_mode: selectedMode,
    scenarios,
    rate_rise: rateRise,
    fees_known: feesKnown,
    interest_difference_before_fees: !feesKnown,
    fee_prompt: feesKnown
      ? null
      : "Contract fees are unknown. Interest difference is shown before fees — check the loan documents. A ₹280 preview is not a lender-accepted prepayment.",
    assumptions: visibleAssumptions(body, ratePct, feesKnown),
    rbi: RBI_PREPAY_DIRECTIONS,
    refresh_with_lender_statement: "Use the actual lender statement to refresh the real outstanding balance.",
    saved_amount_unchanged: true,
  };
}

function packScenario(id, result, baseline, feePaise, extraPaise) {
  const avoided = Math.max(0, (baseline.total_interest_paise || 0) - (result.total_interest_paise || 0));
  const net = feePaise == null ? null : avoided - feePaise;
  return {
    id,
    payoff_month: result.payoff_month,
    months_saved: Math.max(0, (baseline.payoff_month || 0) - (result.payoff_month || 0)),
    total_interest_paise: result.total_interest_paise,
    total_interest_label: formatPaiseInr(result.total_interest_paise),
    interest_avoided_paise: avoided,
    interest_avoided_label: formatPaiseInr(avoided),
    incremental_fee_paise: feePaise,
    net_interest_benefit_paise: net,
    extra_paise: extraPaise,
    flags: result.flags || [],
    estimate: true,
    infeasible: false,
  };
}

function visibleAssumptions(body, ratePct, feesKnown) {
  return [
    "Plain monthly reducing-balance term loan.",
    "Interest is charged on opening principal and rounded to nearest paise, half up.",
    "Payments occur at month end. Extra payments apply after the regular EMI, starting at the first month end.",
    "EMI stays unchanged and tenure shortens unless you enter a revised EMI.",
    `Annual rate assumption: ${ratePct}%.`,
    feesKnown ? "Fees use the amounts you entered." : "Fees unknown — interest difference shown before fees.",
    "Schedules are estimates. Real lender rounding and accrual dates may change results.",
    "This tool never initiates loan repayment.",
  ];
}

export function comparePrepayVsSavings(body = {}) {
  const loan = previewLoanScenarios({ ...body, repeat_monthly: body.repeat_monthly === true });
  if (!loan.supported) return { ok: true, educational: true, loan };
  const months = Math.max(
    loan.scenarios.existing_emi.payoff_month,
    loan.scenarios.one_off.payoff_month,
    loan.scenarios.recurring_extra.payoff_month,
  );
  const extraMonthly = body.repeat_monthly ? rupeesToPaise(body.monthly_extra_inr ?? 3000) : 0;
  const oneOff = rupeesToPaise(body.one_off_inr ?? 280);
  const emi = rupeesToPaise(body.current_emi_inr ?? body.emi ?? 30000);
  const userReturn = Number(body.after_tax_after_fee_return_pct ?? 6);
  const reserve = rupeesToPaise(body.emergency_reserve_inr ?? 25000);
  const startingCash = rupeesToPaise(body.starting_liquid_inr ?? 40000);

  const paths = [
    buildWealthPath("prepay", loan, { months, extraMonthly, oneOff, emi, annualReturnPct: 0, reserve, startingCash, prepay: true }),
    buildWealthPath("save_user", loan, { months, extraMonthly, oneOff, emi, annualReturnPct: userReturn, reserve, startingCash, prepay: false }),
    buildWealthPath("save_zero", loan, { months, extraMonthly, oneOff, emi, annualReturnPct: 0, reserve, startingCash, prepay: false }),
    buildWealthPath("save_adverse", loan, { months, extraMonthly, oneOff, emi, annualReturnPct: -8, reserve, startingCash, prepay: false }),
  ];

  return {
    ok: true,
    educational: true,
    no_product_rankings: true,
    no_trade_execution: true,
    common_month: months,
    identical_monthly_cash_budget: true,
    emergency_reserve_paise: reserve,
    paths,
    note: "Compare ending assets minus liabilities. Interest avoided is already reflected in a lower remaining loan and is not added to assets again.",
    saved_amount_unchanged: true,
  };
}

function buildWealthPath(id, loan, cfg) {
  const scenario = cfg.prepay
    ? (cfg.extraMonthly ? loan.scenarios.recurring_extra : loan.scenarios.one_off)
    : loan.scenarios.existing_emi;
  let assets = cfg.startingCash;
  let invested = 0;
  const monthlyRate = cfg.annualReturnPct / 100 / 12;
  for (let m = 1; m <= cfg.months; m++) {
    const loanAlive = m <= scenario.payoff_month;
    const emiPaid = loanAlive ? cfg.emi : 0;
    const extra = cfg.prepay ? (cfg.extraMonthly || (m === 1 ? cfg.oneOff : 0)) : 0;
    const budget = cfg.emi + (cfg.extraMonthly || 0) + (m === 1 ? cfg.oneOff : 0);
    const leftover = Math.max(0, budget - emiPaid - extra);
    if (!cfg.prepay) {
      invested += cfg.extraMonthly + (m === 1 ? cfg.oneOff : 0);
    } else {
      invested += leftover; // freed EMI / surplus after payoff, same cash budget
    }
    invested = Math.round(invested * (1 + monthlyRate));
    assets = cfg.startingCash - cfg.reserve + invested;
  }
  const remainingLiability = 0; // compared at the longest payoff month, loan is done on both educational paths if months = max payoff
  const endingAssets = Math.max(cfg.reserve, assets + cfg.reserve);
  const liquid = Math.max(cfg.reserve, cfg.startingCash);
  return {
    id,
    ending_assets_paise: endingAssets,
    remaining_liability_paise: remainingLiability,
    ending_net_worth_paise: endingAssets - remainingLiability,
    liquidity_paise: liquid,
    reserve_protected: liquid >= cfg.reserve,
    assumed_return_pct: cfg.annualReturnPct,
  };
}

export async function ensureGameTables(db) {
  if (!db) return;
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS buddy_game_state (
        user_key TEXT PRIMARY KEY,
        sapling_planted INTEGER NOT NULL DEFAULT 0,
        sapling_watered INTEGER NOT NULL DEFAULT 0,
        sapling_leaf INTEGER NOT NULL DEFAULT 0,
        retained_paise INTEGER NOT NULL DEFAULT 0,
        planted_source TEXT,
        watered_source TEXT,
        leaf_source TEXT,
        weekly_review_week TEXT,
        sunrise_preview_month INTEGER,
        actual_principal_progress_paise INTEGER NOT NULL DEFAULT 0,
        updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      )`,
    )
    .run()
    .catch(() => {});
}

export async function getGameState(db, userKey) {
  await ensureGameTables(db);
  const row = await db.prepare("SELECT * FROM buddy_game_state WHERE user_key = ?").bind(userKey).first().catch(() => null);
  return (
    row || {
      user_key: userKey,
      sapling_planted: 0,
      sapling_watered: 0,
      sapling_leaf: 0,
      retained_paise: 0,
      planted_source: null,
      watered_source: null,
      leaf_source: null,
      weekly_review_week: null,
      sunrise_preview_month: null,
      actual_principal_progress_paise: 0,
    }
  );
}

export async function updateGameState(db, userKey, patch = {}) {
  const cur = await getGameState(db, userKey);
  const next = { ...cur, ...patch };
  await db
    .prepare(
      `INSERT OR REPLACE INTO buddy_game_state
      (user_key, sapling_planted, sapling_watered, sapling_leaf, retained_paise, planted_source, watered_source, leaf_source, weekly_review_week, sunrise_preview_month, actual_principal_progress_paise, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)`,
    )
    .bind(
      userKey,
      next.sapling_planted ? 1 : 0,
      next.sapling_watered ? 1 : 0,
      next.sapling_leaf ? 1 : 0,
      Math.round(Number(next.retained_paise || 0)),
      next.planted_source || null,
      next.watered_source || null,
      next.leaf_source || null,
      next.weekly_review_week || null,
      next.sunrise_preview_month || null,
      Math.round(Number(next.actual_principal_progress_paise || 0)),
    )
    .run();
  return getGameState(db, userKey);
}
