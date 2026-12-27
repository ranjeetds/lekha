(() => {
  const $ = (id) => document.getElementById(id);

  async function buddyApi(path, opts = {}) {
    if (typeof window.lekhaBuddyApi === "function") return window.lekhaBuddyApi(path, opts);
    const headers = { ...(opts.headers || {}) };
    if (opts.body && !(opts.body instanceof FormData) && !headers["content-type"]) headers["content-type"] = "application/json";
    const resp = await fetch(path, { ...opts, headers, credentials: "same-origin" });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) throw new Error(data.error || "Request failed");
    return data;
  }

  function fmt(paise) {
    return "₹" + (Math.round(Number(paise || 0)) / 100).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function readForm() {
    return {
      outstanding_principal_inr: Number($("loanPrincipal")?.value || 3000000),
      annual_rate_pct: Number($("loanRate")?.value || 8.5),
      current_emi_inr: Number($("loanEmi")?.value || 30000),
      next_payment_date: $("loanNextDate")?.value || "2026-01-31",
      rate_type: $("loanRateType")?.value || "fixed",
      current_fees_inr: $("loanFees")?.value === "" ? null : Number($("loanFees")?.value),
      fees_known: $("loanFees")?.value !== "",
      lender_min_prepay_inr: $("loanMinPrepay")?.value === "" ? null : Number($("loanMinPrepay")?.value),
      loan_structure: $("loanStructure")?.value || "reducing_balance_term",
      one_off_inr: Number($("loanOneOff")?.value || 280),
      monthly_extra_inr: Number($("loanMonthlyExtra")?.value || 3000),
      from_spending_decision: $("loanFromSpend")?.checked !== false,
      repeat_monthly: $("loanRepeatMonthly")?.checked === true,
      revised_emi_inr: $("loanRevisedEmi")?.value ? Number($("loanRevisedEmi").value) : null,
      after_tax_after_fee_return_pct: Number($("loanUserReturn")?.value || 6),
      emergency_reserve_inr: Number($("loanReserve")?.value || 25000),
    };
  }

  function renderPreview(data) {
    const box = $("loanPreviewResults");
    if (!box) return;
    if (!data.supported) {
      box.innerHTML = `<p>${data.message}</p>`;
      return;
    }
    const selected = data.selected_mode || data.default_mode || "one_off";
    const visibleKeys = selected === "recurring_extra"
      ? ["existing_emi", "one_off", "recurring_extra"]
      : ["existing_emi", "one_off"];
    const rows = visibleKeys.map((k) => data.scenarios[k]);
    box.innerHTML = `
      <p class="loan-estimate-note">Estimates only. ${data.refresh_with_lender_statement}</p>
      <p>${data.fee_prompt || ""}</p>
      <p>RBI: ${data.rbi.title}, issued ${data.rbi.issued}. Applies to loans sanctioned or renewed on or after ${data.rbi.applies_to_loans_sanctioned_or_renewed_on_or_after}.</p>
      <p>Selected path: <strong>${selected.replaceAll("_", " ")}</strong>. ${selected === "recurring_extra" ? "Monthly extra is included because you switched to repeat monthly." : "Recurring extra stays hidden until you switch to repeat monthly."}</p>
      <div class="loan-scenario-list">
          ${rows.map((r) => `<div class="loan-scenario-card ${r.id === selected ? "selected-scenario" : ""}">
            <strong>${r.id.replaceAll("_", " ")}${r.infeasible ? " · infeasible" : ""}</strong>
            <span>Payoff month ${r.payoff_month} · ${r.months_saved} months saved</span>
            <span>Total interest ${r.total_interest_label}</span>
            <span>Interest avoided ${r.interest_avoided_label}</span>
          </div>`).join("")}
      </div>
      ${rows.filter((r) => r.infeasible).map((r) => `<p>${r.infeasible_reason}</p>`).join("")}
      <p>Default keeps EMI unchanged and shortens tenure. Recurring extra needs the monthly switch.</p>
      <ul>${(data.assumptions || []).map((a) => `<li>${a}</li>`).join("")}</ul>
      ${data.rate_rise ? `<p>${data.rate_rise.assumption_label} ${data.rate_rise.message || ""}</p>` : ""}
    `;
    if ($("sunrisePreview")) {
      const previewMonth = data.scenarios[selected]?.payoff_month || data.scenarios.one_off.payoff_month;
      $("sunrisePreview").textContent = `Preview only: selected path payoff month ${previewMonth}. Permanent scene uses recorded principal progress only.`;
    }
  }

  async function loadFlags() {
    try {
      const res = await buddyApi("/api/buddy/features");
      const on = Boolean(res.flags?.loan_scenarios);
      document.querySelectorAll("[data-loan-feature]").forEach((el) => el.classList.toggle("hidden", !on));
    } catch {
      document.querySelectorAll("[data-loan-feature]").forEach((el) => el.classList.remove("hidden"));
    }
  }

  function defaultNextPaymentDate() {
    const now = new Date();
    const y = now.getUTCFullYear();
    const m = now.getUTCMonth();
    const last = new Date(Date.UTC(y, m + 1, 0));
    const iso = last.toISOString().slice(0, 10);
    if ($("loanNextDate") && (!$("loanNextDate").value || $("loanNextDate").value < now.toISOString().slice(0, 10))) {
      $("loanNextDate").value = iso;
    }
  }

  async function refreshGame() {
    try {
      const res = await buddyApi("/api/buddy/game/state");
      const g = res.game || {};
      if ($("saplingStatus")) {
        $("saplingStatus").textContent = g.sapling_planted
          ? `Sapling planted. Source: ${g.planted_source || "confirmed lower-cost choice"}. ${g.sapling_watered ? "Watered: " + (g.watered_source || "") : "Not watered yet."} ${g.sapling_leaf ? "Leaf: " + (g.leaf_source || "") : "No retention leaf yet."}`
          : "No sapling yet. Confirm a lower-cost choice to plant one.";
      }
      if ($("sunrisePermanent")) {
        $("sunrisePermanent").textContent = `Recorded principal progress: ${fmt(g.actual_principal_progress_paise || 0)}. Hypothetical interest savings are never spendable.`;
      }
    } catch {}
  }

  function bind() {
    $("loanToggleBtn")?.addEventListener("click", () => $("loanPayoffBody")?.classList.toggle("hidden"));
    $("loanPreviewBtn")?.addEventListener("click", async () => {
      const data = await buddyApi("/api/buddy/loan/preview", { method: "POST", body: JSON.stringify(readForm()) });
      renderPreview(data);
    });
    $("loanCompareBtn")?.addEventListener("click", async () => {
      const data = await buddyApi("/api/buddy/loan/compare-savings", { method: "POST", body: JSON.stringify(readForm()) });
      const box = $("loanCompareResults");
      if (!box) return;
      box.innerHTML = `<p>${data.note}</p>` + (data.paths || []).map((p) =>
        `<div class="loan-path"><strong>${p.id}</strong> net ${fmt(p.ending_net_worth_paise)} · liquidity ${fmt(p.liquidity_paise)} · return ${p.assumed_return_pct}%</div>`
      ).join("") + `<p>Emergency reserve protected. Educational comparison only — no product ranking or trade execution.</p>`;
    });
    $("saplingWaterBtn")?.addEventListener("click", async () => {
      await buddyApi("/api/buddy/game/water", { method: "POST", body: JSON.stringify({ source: "Reported contribution from voice review" }) });
      refreshGame();
    });
    $("saplingRetainBtn")?.addEventListener("click", async () => {
      const rupees = Number($("saplingRetainAmt")?.value || 0);
      await buddyApi("/api/buddy/game/retain", { method: "POST", body: JSON.stringify({ retained_paise: Math.round(rupees * 100) }) });
      refreshGame();
    });
    $("weeklyReviewBtn")?.addEventListener("click", async () => {
      const res = await buddyApi("/api/buddy/game/weekly-review", {
        method: "POST",
        body: JSON.stringify({
          decision: "Bus instead of cab",
          retained_inr: $("weeklyHeldInput")?.value === "" ? null : Number($("weeklyHeldInput").value),
          next_action: "Keep the bus habit if it still fits",
        }),
      });
      if ($("weeklyStoryBox")) {
        $("weeklyStoryBox").innerHTML = `
          <p>Decision: ${res.story.decision}</p>
          <p>Money set aside: ₹${res.story.money_set_aside_inr}</p>
          <p>Money still reported held: ${res.story.retention_unknown ? "Unknown — not reported" : "₹" + res.story.money_still_reported_held_inr}</p>
          <p>Next voluntary action: ${res.story.next_voluntary_action}</p>
          <p>${res.note}</p>`;
      }
    });
  }

  let booted = false;
  async function boot() {
    if (booted) return;
    booted = true;
    bind();
    defaultNextPaymentDate();
    await loadFlags();
    await refreshGame();
  }
  window.lekhaRefreshGame = refreshGame;
  document.addEventListener("DOMContentLoaded", boot);
  if (document.readyState !== "loading") boot();
})();
