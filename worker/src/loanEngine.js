// Lekha Loan Payoff Preview Engine (LOAN_PREVIEW_V1)
// Deterministic integer-paise monthly reducing-balance calculator — NEVER uses an LLM for schedules or arithmetic.
// Pure read-only scenarios: NEVER modifies buddy_saves, buddy_state, or set_aside_ledger.

const MAX_MONTHS = 1200; // 100-year safety cap against infinite loops / timeouts
const MAX_PRINCIPAL_PAISE = 100_000_000_000; // ₹100 Crore cap

export const UNSUPPORTED_LOAN_STRUCTURES = new Set([
  "revolving_credit",
  "credit_card",
  "moratorium",
  "interest_only",
  "step_up_balloon",
  "overdraft",
]);

export const RBI_PREPAYMENT_REFERENCE = {
  title: "RBI Master Directions — Pre-payment Charges on Loans",
  url: "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12878",
  effective_note:
    "RBI directions (including the 2025 Master Directions effective for loans sanctioned/renewed on or after 1 January 2026, building on prior floating-rate directions for individual non-business borrowers) prohibit pre-payment charges on eligible floating-rate loans to individuals for non-business purposes (and certain MSE/micro-enterprise floating-rate loans), while fixed-rate contracts, hybrid/fixed-reset periods, and other loan categories may carry contractual fees.",
  disclaimer:
    "Estimate only. Do not assume zero fees without checking your actual loan agreement and latest lender statement. Lekha never initiates loan repayment or confirms lender acceptance.",
};

export function isLoanPreviewEnabled(env, request = null) {
  const flag = String(env?.LOAN_PREVIEW_V1 ?? "0").trim().toLowerCase();
  if (flag === "1" || flag === "true" || flag === "on") return true;
  // A sample-only rollout must use the same explicit scoped key as Buddy.
  if (flag === "demo") return /^demo:[a-zA-Z0-9_:-]{1,75}$/.test(request?.headers?.get("x-buddy-key") || "");
  if (flag === "preview" && request) {
    try {
      const u = new URL(request.url);
      return u.searchParams.get("loan_preview") === "1";
    } catch {
      return false;
    }
  }
  return false;
}

export function formatPaiseInr(paise) {
  const p = Math.round(Number(paise || 0));
  const neg = p < 0;
  const abs = Math.abs(p);
  const rupees = Math.floor(abs / 100);
  const rem = abs % 100;
  const formattedRupees = rupees.toLocaleString("en-IN");
  const dec = rem > 0 ? "." + String(rem).padStart(2, "0") : "";
  return (neg ? "-₹" : "₹") + formattedRupees + dec;
}

export function formatPaiseExact(paise) {
  const p = Math.round(Number(paise || 0));
  const neg = p < 0;
  const abs = Math.abs(p);
  const rupees = Math.floor(abs / 100);
  const rem = abs % 100;
  return (neg ? "-₹" : "₹") + rupees.toLocaleString("en-IN") + "." + String(rem).padStart(2, "0");
}

/**
 * Exact half-up monthly interest in integer paise using BigInt rational arithmetic.
 * annualRatePct: e.g. 8.5 -> 8.5% p.a.
 * Monthly interest = round_half_up(openingPrincipalPaise * annualRatePct / 1200)
 */
export function computeMonthlyInterestPaise(openingPrincipalPaise, annualRatePct) {
  if (openingPrincipalPaise <= 0 || annualRatePct <= 0) return 0;
  const pBig = BigInt(Math.round(openingPrincipalPaise));
  // Scale annualRatePct by 10,000 so 8.5% -> 85,000; divide by 12,000,000 with half-up (+6,000,000)
  const rateScaled = BigInt(Math.round(Number(annualRatePct) * 10000));
  const numerator = pBig * rateScaled + 6000000n;
  return Number(numerator / 12000000n);
}

/**
 * Advance YYYY-MM-DD by N months safely handling month-end rollovers (e.g. Jan 31 + 1m -> Feb 28/29).
 */
export function addMonthsIso(startDateIso, monthsToAdd) {
  if (!startDateIso || !/^\d{4}-\d{2}-\d{2}$/.test(String(startDateIso))) {
    const nowIst = new Date(Date.now() + 5.5 * 3600 * 1000);
    const y = nowIst.getUTCFullYear();
    const m = nowIst.getUTCMonth();
    const d = nowIst.getUTCDate();
    return addMonthsFromYmd(y, m, d, monthsToAdd);
  }
  const [y, m, d] = startDateIso.split("-").map(Number);
  return addMonthsFromYmd(y, m - 1, d, monthsToAdd);
}

function addMonthsFromYmd(year, monthIdx, day, monthsToAdd) {
  const targetMonthTotal = monthIdx + Math.max(0, Math.round(monthsToAdd));
  const targetYear = year + Math.floor(targetMonthTotal / 12);
  const targetMonth = ((targetMonthTotal % 12) + 12) % 12;
  const maxDay = new Date(Date.UTC(targetYear, targetMonth + 1, 0)).getUTCDate();
  const clampedDay = Math.min(day, maxDay);
  return (
    String(targetYear).padStart(4, "0") +
    "-" +
    String(targetMonth + 1).padStart(2, "0") +
    "-" +
    String(clampedDay).padStart(2, "0")
  );
}

/**
 * Assess RBI prepayment fee applicability without hard-coding universal zero fees.
 */
export function assessRbiPrepaymentFees({
  rate_type = "unknown",
  borrower_category = "unknown",
  prepayment_fee_bps = null,
  prepayment_flat_fee_paise = 0,
  extra_total_paise = 0,
} = {}) {
  const hasExplicitFee =
    (prepayment_fee_bps !== null && prepayment_fee_bps !== undefined && prepayment_fee_bps !== "" && Number.isFinite(Number(prepayment_fee_bps))) ||
    (Number(prepayment_flat_fee_paise || 0) > 0);

  if (hasExplicitFee) {
    const bps = Math.max(0, Math.round(Number(prepayment_fee_bps || 0)));
    const flat = Math.max(0, Math.round(Number(prepayment_flat_fee_paise || 0)));
    const pctFee = Number((BigInt(Math.max(0, Math.round(extra_total_paise))) * BigInt(bps) + 5000n) / 10000n);
    return {
      status: "user_supplied",
      estimated_fee_paise: pctFee + flat,
      fee_known: true,
      note: `Using your entered prepayment fee (${(bps / 100).toFixed(2)}% + ${formatPaiseInr(flat)}). Verify against your loan agreement.`,
      rbi_reference: RBI_PREPAYMENT_REFERENCE,
    };
  }

  if (rate_type === "floating" && borrower_category === "individual_non_business") {
    return {
      status: "rbi_floating_individual_eligible",
      estimated_fee_paise: 0,
      fee_known: true,
      note:
        "Under RBI Master Directions, eligible floating-rate loans to individuals for non-business purposes carry zero pre-payment charges. Confirm your sanction date and contract classification with your lender.",
      rbi_reference: RBI_PREPAYMENT_REFERENCE,
    };
  }

  return {
    status: "unknown_check_contract",
    estimated_fee_paise: null,
    fee_known: false,
    note:
      "Contract fee terms are unknown (fixed-rate, business, or unspecified contract). Showing interest difference BEFORE fees — check your loan documents for prepayment charges or lock-in clauses.",
    rbi_reference: RBI_PREPAYMENT_REFERENCE,
  };
}

/**
 * Deterministic month-by-month reducing-balance loan simulator in integer paise.
 * Rules:
 *  - Interest calculated on opening principal each month, rounded half-up to nearest paise.
 *  - Regular EMI applied at month end.
 *  - Extra payment applied AFTER regular payment at month end (from startMonth, default 1).
 *  - Final instalment capped at exact remaining dues (principal + interest).
 *  - Optional rate_resets: Array<{ month: number, annual_rate_pct: number, revised_emi_paise?: number }>
 */
export function simulateLoanSchedule(input = {}) {
  const structureType = String(input.structure_type || "reducing_balance_term").trim().toLowerCase();
  if (UNSUPPORTED_LOAN_STRUCTURES.has(structureType)) {
    return {
      ok: false,
      infeasible: true,
      unsupported_structure: true,
      reason: "unsupported_structure",
      error: `Loan structure "${structureType}" is not supported yet. Only plain monthly reducing-balance term loans are supported.`,
    };
  }

  const principalPaise = Math.round(Number(input.outstanding_principal_paise ?? (Number(input.outstanding_principal_inr || 0) * 100)));
  const annualRatePct = Number(input.annual_rate_pct ?? (Number(input.annual_rate_bps || 0) / 100));
  const emiPaise = Math.round(Number(input.current_emi_paise ?? (Number(input.current_emi_inr || 0) * 100)));
  const extraOncePaise = Math.max(0, Math.round(Number(input.extra_once_paise ?? (Number(input.extra_once_inr || 0) * 100))));
  const extraMonthlyPaise = Math.max(0, Math.round(Number(input.extra_monthly_paise ?? (Number(input.extra_monthly_inr || 0) * 100))));
  const extraStartMonth = Math.max(1, Math.round(Number(input.extra_start_month || 1)));
  const minPrepaymentPaise = Math.max(0, Math.round(Number(input.min_prepayment_paise ?? (Number(input.min_prepayment_inr || 0) * 100))));
  const nextPaymentDate = String(input.next_payment_date || "").trim();
  const rateResets = Array.isArray(input.rate_resets) ? input.rate_resets : [];
  const includeSchedule = Boolean(input.include_schedule);

  if (!Number.isFinite(principalPaise) || principalPaise < 0 || principalPaise > MAX_PRINCIPAL_PAISE) {
    return { ok: false, infeasible: true, reason: "invalid_principal", error: "Outstanding principal must be between ₹0 and ₹100 Crore." };
  }
  if (!Number.isFinite(annualRatePct) || annualRatePct < 0 || annualRatePct > 100) {
    return { ok: false, infeasible: true, reason: "invalid_rate", error: "Annual interest rate must be between 0% and 100%." };
  }
  if (principalPaise === 0) {
    return {
      ok: true,
      infeasible: false,
      payoff_month: 0,
      payoff_date: nextPaymentDate || addMonthsIso("", 0),
      total_interest_paise: 0,
      total_paid_paise: 0,
      total_extra_paid_paise: 0,
      final_payment_paise: 0,
      final_payment_surplus_paise: 0,
      is_estimate: true,
      rounding_rule: "Monthly interest rounded half-up to nearest paise on opening principal.",
      schedule: [],
    };
  }
  if (!Number.isFinite(emiPaise) || emiPaise <= 0) {
    return { ok: false, infeasible: true, reason: "invalid_emi", error: "Current EMI must be greater than ₹0." };
  }

  // Check lender minimum prepayment threshold
  const requestedExtra = extraOncePaise > 0 ? extraOncePaise : extraMonthlyPaise;
  if (minPrepaymentPaise > 0 && requestedExtra > 0 && requestedExtra < minPrepaymentPaise) {
    return {
      ok: false,
      infeasible: true,
      reason: "below_lender_minimum",
      min_prepayment_paise: minPrepaymentPaise,
      requested_extra_paise: requestedExtra,
      suggestion: "accumulate_prepayment_fund",
      error: `Extra payment (${formatPaiseInr(requestedExtra)}) is below the lender's minimum prepayment of ${formatPaiseInr(minPrepaymentPaise)}. Consider accumulating a prepayment fund in your Goal World first.`,
    };
  }

  let balance = principalPaise;
  let currentRate = annualRatePct;
  let currentEmi = emiPaise;
  let month = 0;
  let totalInterest = 0;
  let totalPaid = 0;
  let totalExtraPaid = 0;
  let finalPaymentPaise = 0;
  let finalPaymentSurplusPaise = 0;
  const schedule = [];

  const resetMap = new Map();
  for (const r of rateResets) {
    const m = Math.round(Number(r?.month || 0));
    if (m >= 1 && Number.isFinite(Number(r?.annual_rate_pct))) {
      resetMap.set(m, {
        annual_rate_pct: Number(r.annual_rate_pct),
        revised_emi_paise: r.revised_emi_paise !== undefined ? Math.round(Number(r.revised_emi_paise)) : null,
      });
    }
  }

  while (balance > 0 && month < MAX_MONTHS) {
    month += 1;
    if (resetMap.has(month)) {
      const reset = resetMap.get(month);
      currentRate = Math.max(0, Math.min(100, reset.annual_rate_pct));
      if (reset.revised_emi_paise !== null && reset.revised_emi_paise > 0) {
        currentEmi = reset.revised_emi_paise;
      }
    }

    const opening = balance;
    const interest = computeMonthlyInterestPaise(opening, currentRate);
    const totalDueBeforeExtra = opening + interest;

    // Regular EMI at month end (capped at remaining dues)
    const regularPayment = Math.min(currentEmi, totalDueBeforeExtra);
    const principalFromRegular = regularPayment - interest;

    // Detect negative amortisation when no extra payment resolves it
    const extraThisMonthPlanned =
      (month === extraStartMonth ? extraOncePaise : 0) +
      (month >= extraStartMonth ? extraMonthlyPaise : 0);

    if (principalFromRegular <= 0 && (regularPayment + extraThisMonthPlanned) <= interest) {
      return {
        ok: false,
        infeasible: true,
        reason: "negative_amortisation",
        month,
        monthly_interest_paise: interest,
        current_emi_paise: currentEmi,
        error: `Negative amortisation at month ${month}: monthly interest (${formatPaiseExact(interest)}) meets or exceeds payment (${formatPaiseExact(regularPayment + extraThisMonthPlanned)}). Loan will never pay off without a higher EMI.`,
      };
    }

    balance = totalDueBeforeExtra - regularPayment;

    // Apply extra payment AFTER regular payment at month end, capped at remaining principal
    const extraApplied = Math.min(extraThisMonthPlanned, balance);
    balance -= extraApplied;

    const monthTotalPaid = regularPayment + extraApplied;
    totalInterest += interest;
    totalPaid += monthTotalPaid;
    totalExtraPaid += extraApplied;

    if (balance === 0) {
      finalPaymentPaise = monthTotalPaid;
      const fullBudget = currentEmi + extraThisMonthPlanned;
      finalPaymentSurplusPaise = Math.max(0, fullBudget - monthTotalPaid);
    }

    if (includeSchedule) {
      schedule.push({
        month,
        payment_date: addMonthsIso(nextPaymentDate, month - 1),
        opening_principal_paise: opening,
        interest_paise: interest,
        regular_payment_paise: regularPayment,
        extra_payment_paise: extraApplied,
        closing_principal_paise: balance,
        annual_rate_pct: currentRate,
      });
    }
  }

  if (balance > 0) {
    return {
      ok: false,
      infeasible: true,
      reason: "exceeds_max_horizon",
      max_months: MAX_MONTHS,
      remaining_principal_paise: balance,
      error: `Loan does not pay off within ${MAX_MONTHS} months (100 years). Check EMI and interest rate.`,
    };
  }

  return {
    ok: true,
    infeasible: false,
    payoff_month: month,
    payoff_date: addMonthsIso(nextPaymentDate, Math.max(0, month - 1)),
    total_interest_paise: totalInterest,
    total_paid_paise: totalPaid,
    total_extra_paid_paise: totalExtraPaid,
    final_payment_paise: finalPaymentPaise,
    final_payment_surplus_paise: finalPaymentSurplusPaise,
    is_estimate: true,
    rounding_rule: "Monthly interest rounded half-up to nearest paise on opening principal; month-end payments; extras after regular EMI.",
    schedule: includeSchedule ? schedule : undefined,
  };
}

/**
 * Full Loan Payoff Preview comparing:
 *  - Baseline (existing EMI, no extra)
 *  - One-off prepayment (default when arriving from a spending decision!)
 *  - Recurring monthly extra payment (explicit opt-in switch)
 *  - Optional Floating-rate "What if the rate rises?" scenario
 */
export function buildLoanPayoffPreview(input = {}) {
  const fromSpendingDecision = Boolean(input.from_spending_decision);
  const oneOffPaise = Math.max(0, Math.round(Number(input.one_off_extra_paise ?? (Number(input.one_off_extra_inr ?? 280) * 100))));
  const recurringPaise = Math.max(0, Math.round(Number(input.recurring_extra_paise ?? (Number(input.recurring_extra_inr ?? 3000) * 100))));
  const repeatMonthlyEnabled = Boolean(input.repeat_monthly_enabled);

  const baseline = simulateLoanSchedule({
    ...input,
    extra_once_paise: 0,
    extra_monthly_paise: 0,
  });
  if (!baseline.ok) {
    return {
      ok: false,
      infeasible: true,
      unsupported_structure: Boolean(baseline.unsupported_structure),
      reason: baseline.reason,
      error: baseline.error,
      rbi_reference: RBI_PREPAYMENT_REFERENCE,
    };
  }

  const formatScenario = (label, sim, extraTotalForFee) => {
    if (!sim.ok) {
      return {
        label,
        ok: false,
        infeasible: true,
        reason: sim.reason,
        error: sim.error,
        suggestion: sim.suggestion || null,
        min_prepayment_paise: sim.min_prepayment_paise || 0,
      };
    }
    const interestAvoided = Math.max(0, baseline.total_interest_paise - sim.total_interest_paise);
    const monthsSaved = Math.max(0, baseline.payoff_month - sim.payoff_month);
    const feeInfo = assessRbiPrepaymentFees({
      rate_type: input.rate_type,
      borrower_category: input.borrower_category,
      prepayment_fee_bps: input.prepayment_fee_bps,
      prepayment_flat_fee_paise: input.prepayment_flat_fee_paise,
      extra_total_paise: extraTotalForFee,
    });
    const netBenefitBeforeOrAfterFees =
      feeInfo.fee_known && feeInfo.estimated_fee_paise !== null
        ? interestAvoided - feeInfo.estimated_fee_paise
        : interestAvoided;

    return {
      label,
      ok: true,
      infeasible: false,
      payoff_month: sim.payoff_month,
      payoff_date: sim.payoff_date,
      months_saved: monthsSaved,
      total_interest_paise: sim.total_interest_paise,
      total_interest_formatted: formatPaiseExact(sim.total_interest_paise),
      interest_avoided_paise: interestAvoided,
      interest_avoided_formatted: formatPaiseExact(interestAvoided),
      total_extra_paid_paise: sim.total_extra_paid_paise,
      estimated_fee_paise: feeInfo.estimated_fee_paise,
      fee_known: feeInfo.fee_known,
      fee_status: feeInfo.status,
      fee_note: feeInfo.note,
      net_interest_benefit_paise: netBenefitBeforeOrAfterFees,
      net_interest_benefit_label: feeInfo.fee_known
        ? "Estimated net interest benefit after fees"
        : "Estimated interest difference BEFORE fees (check loan documents)",
      lender_acceptance_note:
        "Estimate only — does not imply your lender has accepted this prepayment. Refresh outstanding balance from your actual lender statement.",
    };
  };

  const oneOffSim = simulateLoanSchedule({
    ...input,
    extra_once_paise: oneOffPaise,
    extra_monthly_paise: 0,
  });

  const recurringSim = simulateLoanSchedule({
    ...input,
    extra_once_paise: 0,
    extra_monthly_paise: recurringPaise,
  });

  // Floating-rate "What if the rate rises?" scenario
  let rateRiseScenario = null;
  const rateType = String(input.rate_type || "floating").toLowerCase();
  if (rateType === "floating") {
    const rateRisePct = Number(input.rate_rise_delta_pct ?? 1.0);
    const baseRate = Number(input.annual_rate_pct ?? (Number(input.annual_rate_bps || 0) / 100));
    const stressedRate = Math.min(100, Number((baseRate + rateRisePct).toFixed(4)));
    const revisedEmiPaise =
      input.revised_emi_paise !== undefined && input.revised_emi_paise !== null && input.revised_emi_paise !== ""
        ? Math.round(Number(input.revised_emi_paise))
        : null;
    const stressedSim = simulateLoanSchedule({
      ...input,
      annual_rate_pct: stressedRate,
      current_emi_paise: revisedEmiPaise || input.current_emi_paise,
      extra_once_paise: 0,
      extra_monthly_paise: 0,
    });
    rateRiseScenario = {
      visible_rate_assumption_pct: stressedRate,
      rate_delta_pct: rateRisePct,
      requires_user_revised_emi: revisedEmiPaise === null,
      revised_emi_paise: revisedEmiPaise,
      ok: stressedSim.ok,
      infeasible: !stressedSim.ok,
      reason: stressedSim.reason || null,
      error: stressedSim.error || null,
      payoff_month: stressedSim.ok ? stressedSim.payoff_month : null,
      payoff_date: stressedSim.ok ? stressedSim.payoff_date : null,
      extra_months_added: stressedSim.ok ? stressedSim.payoff_month - baseline.payoff_month : null,
      total_interest_paise: stressedSim.ok ? stressedSim.total_interest_paise : null,
      extra_interest_paise: stressedSim.ok ? stressedSim.total_interest_paise - baseline.total_interest_paise : null,
      note:
        revisedEmiPaise === null
          ? `Assumes rate rises by +${rateRisePct.toFixed(2)}% to ${stressedRate.toFixed(2)}% p.a. with EMI unchanged. Enter your lender's revised EMI to model an EMI reset.`
          : `Models ${stressedRate.toFixed(2)}% p.a. with your entered revised EMI of ${formatPaiseInr(revisedEmiPaise)}.`,
    };
  }

  return {
    ok: true,
    is_estimate: true,
    default_mode: fromSpendingDecision && !repeatMonthlyEnabled ? "one_off" : (repeatMonthlyEnabled ? "recurring" : "one_off"),
    default_strategy: "keep_emi_shorten_tenure",
    assumptions: {
      rounding: baseline.rounding_rule,
      statement_refresh_prompt: "Use your actual lender statement to refresh the real outstanding balance.",
      no_lender_initiation: "Lekha never initiates loan repayment or implies lender acceptance.",
      no_llm_arithmetic: true,
    },
    rbi_reference: RBI_PREPAYMENT_REFERENCE,
    baseline: {
      label: "Existing EMI (no extra)",
      payoff_month: baseline.payoff_month,
      payoff_date: baseline.payoff_date,
      total_interest_paise: baseline.total_interest_paise,
      total_interest_formatted: formatPaiseExact(baseline.total_interest_paise),
      interest_avoided_paise: 0,
      interest_avoided_formatted: "₹0.00",
    },
    one_off: formatScenario(`${formatPaiseInr(oneOffPaise)} once`, oneOffSim, oneOffSim.ok ? oneOffSim.total_extra_paid_paise : oneOffPaise),
    recurring: formatScenario(`${formatPaiseInr(recurringPaise)} monthly`, recurringSim, recurringSim.ok ? recurringSim.total_extra_paid_paise : recurringPaise),
    rate_rise: rateRiseScenario,
    game_rule_note:
      "Hypothetical interest avoided is NEVER converted into spendable money, deposits, XP, or completed milestones.",
  };
}

/**
 * Educational Prepay vs Build Savings comparison at a common horizon with identical monthly cash budgets.
 * Invariants:
 *  - Identical monthly cash outflow in both paths (EMI + extra_monthly_budget).
 *  - Prepay path: once loan pays off early, freed EMI + partial final payment surplus + extra budget are invested at the SAME assumed return.
 *  - Savings path: regular EMI paid to loan; extra budget invested every month at the assumed return.
 *  - Ending Net Worth = ending_liquid_assets_paise - remaining_loan_principal_paise.
 *  - NEVER adds "interest avoided" on top of ending assets (that would double-count!).
 *  - Protects the user's chosen emergency reserve before allocating extra funds to prepayment.
 */
export function comparePrepayVsSavings(input = {}) {
  const principalPaise = Math.round(Number(input.outstanding_principal_paise ?? (Number(input.outstanding_principal_inr || 0) * 100)));
  const loanRatePct = Number(input.annual_rate_pct ?? (Number(input.annual_rate_bps || 0) / 100));
  const emiPaise = Math.round(Number(input.current_emi_paise ?? (Number(input.current_emi_inr || 0) * 100)));
  const repeatMonthlyEnabled = input.repeat_monthly_enabled === undefined ? true : Boolean(input.repeat_monthly_enabled);
  const extraMonthlyPaise = repeatMonthlyEnabled
    ? Math.max(0, Math.round(Number(input.extra_monthly_paise ?? (Number(input.extra_monthly_inr || 0) * 100))))
    : 0;
  const extraOncePaise = Math.max(0, Math.round(Number(input.extra_once_paise ?? (Number(input.extra_once_inr || 0) * 100))));
  const minPrepaymentPaise = Math.max(0, Math.round(Number(input.min_prepayment_paise ?? (Number(input.min_prepayment_inr || 0) * 100))));
  const prepaymentFeeBps = Math.max(0, Number(input.prepayment_fee_bps || 0));
  const prepaymentFlatFeePaise = Math.max(0, Math.round(Number(input.prepayment_flat_fee_paise || 0)));
  const userReturnPct = Number(input.user_return_pct ?? 6.0);
  const adverseReturnPct = Number(input.adverse_return_pct ?? -4.0);
  const emergencyTargetPaise = Math.max(0, Math.round(Number(input.emergency_reserve_target_paise ?? (Number(input.emergency_reserve_target_inr || 0) * 100))));
  const currentLiquidPaise = Math.max(0, Math.round(Number(input.current_liquid_savings_paise ?? (Number(input.current_liquid_savings_inr || 0) * 100))));

  const baseline = simulateLoanSchedule({
    ...input,
    outstanding_principal_paise: principalPaise,
    annual_rate_pct: loanRatePct,
    current_emi_paise: emiPaise,
    extra_once_paise: 0,
    extra_monthly_paise: 0,
    min_prepayment_paise: 0,
  });
  if (!baseline.ok) {
    return { ok: false, error: baseline.error, reason: baseline.reason };
  }

  const horizonMonths = Math.max(
    1,
    Math.min(
      MAX_MONTHS,
      Math.round(Number(input.horizon_months || baseline.payoff_month))
    )
  );

  // Check if the requested extra prepayment is below the lender minimum (never silently apply an infeasible prepayment!)
  const oneOffBelowMin =
    minPrepaymentPaise > 0 &&
    extraOncePaise > 0 &&
    extraMonthlyPaise === 0 &&
    extraOncePaise < minPrepaymentPaise;

  // Protect chosen emergency reserve first (ring-fenced nominal cash, never exposed to risky return)
  const reserveGapPaise = Math.max(0, emergencyTargetPaise - currentLiquidPaise);
  const reserveProtected = reserveGapPaise > 0;

  function computeAffordablePrepayment(availableCash, remainingLoanBal) {
    if (availableCash <= 0 || remainingLoanBal <= 0) {
      return { principal: 0, fee: 0 };
    }
    if (prepaymentFeeBps === 0 && prepaymentFlatFeePaise === 0) {
      return { principal: Math.min(availableCash, remainingLoanBal), fee: 0 };
    }
    if (availableCash <= prepaymentFlatFeePaise) {
      return { principal: 0, fee: 0 };
    }
    const cashAfterFlat = availableCash - prepaymentFlatFeePaise;
    let maxPrincipal = Math.floor((cashAfterFlat * 10000) / (10000 + prepaymentFeeBps));
    let principal = Math.min(remainingLoanBal, Math.max(0, maxPrincipal));
    let fee = principal > 0 ? Math.round((principal * prepaymentFeeBps) / 10000) + prepaymentFlatFeePaise : 0;
    while (principal > 0 && principal + fee > availableCash) {
      principal -= 1;
      fee = principal > 0 ? Math.round((principal * prepaymentFeeBps) / 10000) + prepaymentFlatFeePaise : 0;
    }
    return { principal, fee };
  }

  function runReturnScenario(label, annualReturnPct) {
    // Path A: Prepay (ring-fenced emergency reserve in nominal cash; only surplus above reserve exposed to return)
    let prepayLoanBal = principalPaise;
    let prepayReserveCash = Math.min(currentLiquidPaise, emergencyTargetPaise);
    let prepayInvestable = Math.max(0, currentLiquidPaise - emergencyTargetPaise);
    let prepayFundCash = 0; // Held in nominal cash until lender minimum prepayment is met
    let prepayInterestPaid = 0;
    let prepayFeesPaid = 0;
    let prepayExtraAppliedTotal = 0;
    let prepayPayoffMonth = null;

    // Path B: Build Savings (same ring-fenced emergency reserve + investable surplus)
    let saveLoanBal = principalPaise;
    let saveReserveCash = Math.min(currentLiquidPaise, emergencyTargetPaise);
    let saveInvestable = Math.max(0, currentLiquidPaise - emergencyTargetPaise);
    let saveInterestPaid = 0;
    let savePayoffMonth = null;

    const monthlyReturn = (assetsPaise) => {
      if (assetsPaise <= 0 || annualReturnPct === 0) return 0;
      const aBig = BigInt(Math.round(assetsPaise));
      const rScaled = BigInt(Math.round(annualReturnPct * 10000));
      if (rScaled >= 0n) {
        return Number((aBig * rScaled + 6000000n) / 12000000n);
      }
      return -Number((aBig * (-rScaled) + 6000000n) / 12000000n);
    };

    for (let m = 1; m <= horizonMonths; m++) {
      const monthExtraBudget = extraMonthlyPaise + (m === 1 ? extraOncePaise : 0);
      const totalMonthBudget = emiPaise + monthExtraBudget;

      // --- Path A: Prepay ---
      // Only investable assets above the emergency reserve are exposed to the scenario's return
      prepayInvestable = Math.max(0, prepayInvestable + monthlyReturn(prepayInvestable));
      let prepayCashLeft = totalMonthBudget;

      if (prepayLoanBal > 0) {
        const interest = computeMonthlyInterestPaise(prepayLoanBal, loanRatePct);
        prepayInterestPaid += interest;
        const due = prepayLoanBal + interest;
        const regPay = Math.min(emiPaise, due);
        prepayLoanBal = due - regPay;
        prepayCashLeft -= regPay;

        // Protect emergency reserve first before directing extra cash to loan prepayment
        const currentGap = Math.max(0, emergencyTargetPaise - prepayReserveCash);
        if (currentGap > 0 && prepayCashLeft > 0) {
          const toReserve = Math.min(currentGap, prepayCashLeft);
          prepayReserveCash += toReserve;
          prepayCashLeft -= toReserve;
        }

        // Remaining extra goes into prepayment fund and applies ONLY when >= minPrepaymentPaise (or clears loan)
        if (prepayLoanBal > 0 && prepayCashLeft > 0) {
          prepayFundCash += prepayCashLeft;
          prepayCashLeft = 0;

          const { principal: extraToLoan, fee } = computeAffordablePrepayment(prepayFundCash, prepayLoanBal);
          const meetsMinimum =
            minPrepaymentPaise === 0 ||
            extraToLoan >= minPrepaymentPaise ||
            extraToLoan >= prepayLoanBal;

          if (extraToLoan > 0 && meetsMinimum) {
            prepayLoanBal -= extraToLoan;
            prepayFundCash -= extraToLoan + fee;
            prepayFeesPaid += fee;
            prepayExtraAppliedTotal += extraToLoan;
          }
        }

        if (prepayLoanBal === 0 && prepayPayoffMonth === null) {
          prepayPayoffMonth = m;
        }
      }

      // If loan is paid off, release any leftover prepayment fund + freed EMI surplus to reserve then investable
      if (prepayLoanBal === 0 && prepayFundCash > 0) {
        prepayCashLeft += prepayFundCash;
        prepayFundCash = 0;
      }
      if (prepayCashLeft > 0) {
        const gap = Math.max(0, emergencyTargetPaise - prepayReserveCash);
        if (gap > 0) {
          const toRes = Math.min(gap, prepayCashLeft);
          prepayReserveCash += toRes;
          prepayCashLeft -= toRes;
        }
        prepayInvestable += prepayCashLeft;
      }

      // --- Path B: Build Savings ---
      saveInvestable = Math.max(0, saveInvestable + monthlyReturn(saveInvestable));
      let saveCashLeft = totalMonthBudget;

      if (saveLoanBal > 0) {
        const interest = computeMonthlyInterestPaise(saveLoanBal, loanRatePct);
        saveInterestPaid += interest;
        const due = saveLoanBal + interest;
        const regPay = Math.min(emiPaise, due);
        saveLoanBal = due - regPay;
        saveCashLeft -= regPay;
        if (saveLoanBal === 0 && savePayoffMonth === null) {
          savePayoffMonth = m;
        }
      }
      if (saveCashLeft > 0) {
        const gap = Math.max(0, emergencyTargetPaise - saveReserveCash);
        if (gap > 0) {
          const toRes = Math.min(gap, saveCashLeft);
          saveReserveCash += toRes;
          saveCashLeft -= toRes;
        }
        saveInvestable += saveCashLeft;
      }
    }

    const prepayLiquidAssets = prepayReserveCash + prepayFundCash + prepayInvestable;
    const saveLiquidAssets = saveReserveCash + saveInvestable;

    // Ending Net Worth = ending assets MINUS remaining loan balance (NEVER add interest avoided again!)
    const prepayNetWorth = prepayLiquidAssets - prepayLoanBal;
    const saveNetWorth = saveLiquidAssets - saveLoanBal;

    return {
      label,
      annual_return_pct: annualReturnPct,
      horizon_months: horizonMonths,
      prepay: {
        payoff_month: prepayPayoffMonth,
        ending_liquid_assets_paise: prepayLiquidAssets,
        ending_emergency_reserve_paise: prepayReserveCash,
        ending_investable_assets_paise: prepayInvestable,
        ending_prepayment_fund_paise: prepayFundCash,
        remaining_loan_balance_paise: prepayLoanBal,
        ending_net_worth_paise: prepayNetWorth,
        total_loan_interest_paid_paise: prepayInterestPaid,
        total_prepayment_fees_paise: prepayFeesPaid,
        total_extra_prepaid_paise: prepayExtraAppliedTotal,
      },
      build_savings: {
        payoff_month: savePayoffMonth,
        ending_liquid_assets_paise: saveLiquidAssets,
        ending_emergency_reserve_paise: saveReserveCash,
        ending_investable_assets_paise: saveInvestable,
        remaining_loan_balance_paise: saveLoanBal,
        ending_net_worth_paise: saveNetWorth,
        total_loan_interest_paid_paise: saveInterestPaid,
      },
      net_worth_advantage_prepay_paise: prepayNetWorth - saveNetWorth,
      liquidity_difference_savings_minus_prepay_paise: saveLiquidAssets - prepayLiquidAssets,
    };
  }

  return {
    ok: true,
    educational_only: true,
    disclaimer:
      "Educational illustration only — no product rankings, guaranteed yields, trade execution, or personalised securities recommendations. Both paths use the exact same monthly cash budget and compare ending assets minus liabilities without double-counting interest avoided.",
    horizon_months: horizonMonths,
    prepayment_constraints: {
      min_prepayment_paise: minPrepaymentPaise,
      prepayment_fee_bps: prepaymentFeeBps,
      prepayment_flat_fee_paise: prepaymentFlatFeePaise,
      infeasible_below_minimum: oneOffBelowMin,
      suggestion: oneOffBelowMin ? "accumulate_prepayment_fund" : null,
      note: oneOffBelowMin
        ? `One-off extra (${formatPaiseInr(extraOncePaise)}) is below the lender minimum (${formatPaiseInr(minPrepaymentPaise)}), so it was held in a prepayment fund instead of applied to the loan.`
        : null,
    },
    emergency_reserve_protection: {
      target_paise: emergencyTargetPaise,
      current_liquid_paise: currentLiquidPaise,
      ring_fenced_reserve_paise: Math.min(currentLiquidPaise, emergencyTargetPaise),
      investable_surplus_paise: Math.max(0, currentLiquidPaise - emergencyTargetPaise),
      gap_paise: reserveGapPaise,
      protected_before_prepay: reserveProtected,
      note: reserveProtected
        ? `Your chosen emergency reserve is short by ${formatPaiseInr(reserveGapPaise)}. Extra monthly cash fills your ring-fenced cash reserve first before prepaying or investing.`
        : "Your chosen emergency reserve target is met and held in ring-fenced nominal cash separate from risky returns.",
    },
    scenarios: {
      adverse: runReturnScenario(`Adverse (${adverseReturnPct}% p.a.)`, adverseReturnPct),
      zero: runReturnScenario("Zero return (0% p.a.)", 0),
      user_assumed: runReturnScenario(`Your assumption (${userReturnPct}% p.a. after tax & fees)`, userReturnPct),
    },
  };
}

/**
 * Debt-free sunrise game model:
 *  - Preview stage shows payoff date moving closer.
 *  - Permanent sunrise stage reflects ONLY actual recorded principal progress (NEVER hypothetical interest!).
 */
export function computeDebtFreeSunrise(loanProfile, previewResult = null) {
  if (!loanProfile) {
    return {
      has_loan: false,
      permanent_stage: 0,
      permanent_label: "Add a loan to preview your Debt-Free Sunrise",
      permanent_progress_pct: 0,
      preview_months_closer: 0,
      source_note: "Permanent sunrise reflects actual recorded principal progress only — never hypothetical interest.",
    };
  }
  const initialP = Math.max(1, Number(loanProfile.initial_recorded_principal_paise || loanProfile.outstanding_principal_paise || 1));
  const paidP = Math.max(0, Number(loanProfile.recorded_principal_paid_paise || 0));
  const pct = Math.min(100, Math.round((paidP / initialP) * 100));
  let stage = 0;
  let label = "Pre-dawn · Loan tracked";
  if (pct >= 100) {
    stage = 4;
    label = "Full Sunrise · Principal cleared";
  } else if (pct >= 60) {
    stage = 3;
    label = "Golden Dawn · Over 60% principal reduced";
  } else if (pct >= 25) {
    stage = 2;
    label = "First Light · Over 25% principal reduced";
  } else if (paidP > 0) {
    stage = 1;
    label = "Horizon Glow · Principal reduction recorded";
  }

  const previewMonthsCloser = Number(previewResult?.recurring?.months_saved || previewResult?.one_off?.months_saved || 0);

  return {
    has_loan: true,
    loan_id: loanProfile.id,
    loan_name: loanProfile.loan_name,
    permanent_stage: stage,
    permanent_label: label,
    permanent_progress_pct: pct,
    recorded_principal_paid_paise: paidP,
    preview_months_closer: previewMonthsCloser,
    source_note:
      "Permanent sunrise reflects ONLY actual recorded principal progress. Hypothetical interest savings never create spendable money, XP, or completed milestones.",
  };
}

// --- D1 Loan Profile Storage (owner-scoped, zero balance mutation on buddy/set-aside) ---
const ensuredLoanDbs = new WeakSet();

export async function ensureLoanTables(db) {
  if (!db || ensuredLoanDbs.has(db)) return;
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS loan_profiles (
        id TEXT PRIMARY KEY,
        user_key TEXT NOT NULL,
        loan_name TEXT NOT NULL DEFAULT 'Home / Term Loan',
        structure_type TEXT NOT NULL DEFAULT 'reducing_balance_term',
        outstanding_principal_paise INTEGER NOT NULL CHECK(outstanding_principal_paise >= 0),
        initial_recorded_principal_paise INTEGER NOT NULL CHECK(initial_recorded_principal_paise >= 0),
        recorded_principal_paid_paise INTEGER NOT NULL DEFAULT 0 CHECK(recorded_principal_paid_paise >= 0),
        annual_rate_bps INTEGER NOT NULL CHECK(annual_rate_bps >= 0),
        current_emi_paise INTEGER NOT NULL CHECK(current_emi_paise >= 0),
        next_payment_date TEXT NOT NULL DEFAULT '',
        rate_type TEXT NOT NULL DEFAULT 'floating' CHECK(rate_type IN ('fixed', 'floating', 'unknown')),
        borrower_category TEXT NOT NULL DEFAULT 'individual_non_business' CHECK(borrower_category IN ('individual_non_business', 'business', 'unknown')),
        prepayment_fee_bps INTEGER DEFAULT NULL,
        prepayment_flat_fee_paise INTEGER NOT NULL DEFAULT 0,
        min_prepayment_paise INTEGER NOT NULL DEFAULT 0,
        prepayment_restrictions TEXT NOT NULL DEFAULT '',
        lender_statement_date TEXT DEFAULT NULL,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now'))
      )`
    )
    .run()
    .catch(() => {});
  ensuredLoanDbs.add(db);
}

export async function listUserLoans(db, userKey) {
  await ensureLoanTables(db);
  const res = await db
    .prepare("SELECT * FROM loan_profiles WHERE user_key = ? ORDER BY updated_at DESC LIMIT 20")
    .bind(userKey)
    .all()
    .catch(() => ({ results: [] }));
  return (res?.results || []).map((r) => ({
    ...r,
    annual_rate_pct: Number((Number(r.annual_rate_bps || 0) / 100).toFixed(4)),
    debt_free_sunrise: computeDebtFreeSunrise(r),
  }));
}

export async function saveUserLoan(db, userKey, body = {}) {
  await ensureLoanTables(db);
  const structureType = String(body.structure_type || "reducing_balance_term").trim().toLowerCase();
  if (UNSUPPORTED_LOAN_STRUCTURES.has(structureType)) {
    return {
      ok: false,
      status: 400,
      unsupported_structure: true,
      error: `Loan structure "${structureType}" is unsupported. Only plain monthly reducing-balance term loans are supported.`,
    };
  }
  const principalPaise = Math.round(Number(body.outstanding_principal_paise ?? (Number(body.outstanding_principal_inr || 0) * 100)));
  const annualRatePct = Number(body.annual_rate_pct ?? (Number(body.annual_rate_bps || 0) / 100));
  const emiPaise = Math.round(Number(body.current_emi_paise ?? (Number(body.current_emi_inr || 0) * 100)));
  if (!Number.isFinite(principalPaise) || principalPaise < 0 || principalPaise > MAX_PRINCIPAL_PAISE) {
    return { ok: false, status: 400, error: "Invalid outstanding principal." };
  }
  if (!Number.isFinite(annualRatePct) || annualRatePct < 0 || annualRatePct > 100) {
    return { ok: false, status: 400, error: "Invalid annual interest rate." };
  }
  if (!Number.isFinite(emiPaise) || emiPaise < 0) {
    return { ok: false, status: 400, error: "Invalid current EMI." };
  }

  const id = String(body.id || `loan_${crypto.randomUUID().slice(0, 12)}`).trim();
  const loanName = String(body.loan_name || "Home / Term Loan").trim().slice(0, 80);
  const rateType = ["fixed", "floating", "unknown"].includes(String(body.rate_type || "").toLowerCase())
    ? String(body.rate_type).toLowerCase()
    : "floating";
  const borrowerCategory = ["individual_non_business", "business", "unknown"].includes(String(body.borrower_category || "").toLowerCase())
    ? String(body.borrower_category).toLowerCase()
    : "individual_non_business";
  const feeBps =
    body.prepayment_fee_bps !== undefined && body.prepayment_fee_bps !== null && body.prepayment_fee_bps !== ""
      ? Math.max(0, Math.round(Number(body.prepayment_fee_bps)))
      : null;
  const flatFeePaise = Math.max(0, Math.round(Number(body.prepayment_flat_fee_paise ?? (Number(body.prepayment_flat_fee_inr || 0) * 100))));
  const minPrepayPaise = Math.max(0, Math.round(Number(body.min_prepayment_paise ?? (Number(body.min_prepayment_inr || 0) * 100))));
  const restrictions = String(body.prepayment_restrictions || "").trim().slice(0, 300);
  const nextDate = String(body.next_payment_date || "").trim().slice(0, 20);
  const stmtDate = body.lender_statement_date ? String(body.lender_statement_date).trim().slice(0, 20) : null;
  const rateBps = Math.round(annualRatePct * 100);

  const existing = await db
    .prepare("SELECT * FROM loan_profiles WHERE id = ? AND user_key = ?")
    .bind(id, userKey)
    .first()
    .catch(() => null);

  if (existing) {
    // If refreshed from lender statement with lower principal, record actual principal reduction
    const prevPrincipal = Number(existing.outstanding_principal_paise || 0);
    const deltaReduced = Math.max(0, prevPrincipal - principalPaise);
    const newPaid = Number(existing.recorded_principal_paid_paise || 0) + deltaReduced;
    await db
      .prepare(
        `UPDATE loan_profiles
         SET loan_name = ?, structure_type = ?, outstanding_principal_paise = ?, recorded_principal_paid_paise = ?,
             annual_rate_bps = ?, current_emi_paise = ?, next_payment_date = ?, rate_type = ?, borrower_category = ?,
             prepayment_fee_bps = ?, prepayment_flat_fee_paise = ?, min_prepayment_paise = ?,
             prepayment_restrictions = ?, lender_statement_date = ?, updated_at = datetime('now')
         WHERE id = ? AND user_key = ?`
      )
      .bind(
        loanName, structureType, principalPaise, newPaid,
        rateBps, emiPaise, nextDate, rateType, borrowerCategory,
        feeBps, flatFeePaise, minPrepayPaise, restrictions, stmtDate, id, userKey
      )
      .run();
  } else {
    await db
      .prepare(
        `INSERT INTO loan_profiles (
          id, user_key, loan_name, structure_type, outstanding_principal_paise,
          initial_recorded_principal_paise, recorded_principal_paid_paise,
          annual_rate_bps, current_emi_paise, next_payment_date, rate_type, borrower_category,
          prepayment_fee_bps, prepayment_flat_fee_paise, min_prepayment_paise,
          prepayment_restrictions, lender_statement_date
        ) VALUES (?, ?, ?, ?, ?, ?, 0, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .bind(
        id, userKey, loanName, structureType, principalPaise,
        principalPaise, rateBps, emiPaise, nextDate, rateType, borrowerCategory,
        feeBps, flatFeePaise, minPrepayPaise, restrictions, stmtDate
      )
      .run();
  }

  const row = await db.prepare("SELECT * FROM loan_profiles WHERE id = ? AND user_key = ?").bind(id, userKey).first();
  return {
    ok: true,
    loan: {
      ...row,
      annual_rate_pct: Number((Number(row.annual_rate_bps || 0) / 100).toFixed(4)),
      debt_free_sunrise: computeDebtFreeSunrise(row),
    },
  };
}
