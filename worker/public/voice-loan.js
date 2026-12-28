(() => {
  "use strict";

  const DEMO_MARATHI_UTTERANCE =
    "आज बसला चाळीस रुपये आणि जेवणाला दीडशे रुपये खर्च केले. कॅब घेतली असती तर तीनशे वीस रुपये लागले असते.";

  let currentState = null;
  let currentDraft = null;
  let revision = 0;
  function resetReview(){
    revision++;
    currentDraft = null;
    document.getElementById('voiceNextStep').hidden=true;
    for(const id of ['voiceReviewContainer','voicePostConfirmBox']) document.getElementById(id)?.classList.add('hidden');
  }
  let currentBatchId = null;
  let mediaRecorder = null;
  let mediaStream = null;
  let audioChunks = [];
  let recordTimer = null;
  let recordSecondsLeft = 20;
  let recordStartedAt = 0;

  function bridge() {
    return window.__lekhaBridge || {};
  }

  function getScopedBuddyKey() {
    const b = bridge();
    if (typeof b.getGuestKey === "function") return b.getGuestKey();
    const isDemo = document.body?.dataset?.lekhaMode === "demo" || window.location.pathname.startsWith("/demo");
    const storageKey = isDemo ? "lekha_demo_key" : "lekha_app_key";
    const prefix = isDemo ? "demo:" : "user:";
    let k = localStorage.getItem(storageKey);
    if (!k || !k.startsWith(prefix)) {
      k = prefix + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
      localStorage.setItem(storageKey, k);
    }
    return k;
  }

  function buddyHeaders() {
    return {
      "content-type": "application/json",
      "x-buddy-key": getScopedBuddyKey(),
    };
  }

  function fmtInr(paise) {
    const rupees = Math.round(Number(paise || 0) / 100);
    return "₹" + rupees.toLocaleString("en-IN");
  }

  function fmtExact(paise) {
    const p = Math.round(Number(paise || 0));
    const neg = p < 0;
    const abs = Math.abs(p);
    return (neg ? "-₹" : "₹") + Math.floor(abs / 100).toLocaleString("en-IN") + "." + String(abs % 100).padStart(2, "0");
  }

  function detectSupportedAudioMime() {
    if (typeof window === "undefined" || typeof window.MediaRecorder === "undefined") return "";
    // Android Chrome prefers webm/opus; iPhone Safari prefers mp4/aac
    const candidates = [
      "audio/webm;codecs=opus",
      "audio/webm",
      "audio/mp4;codecs=mp4a.40.2",
      "audio/mp4",
      "audio/ogg;codecs=opus",
    ];
    for (const mime of candidates) {
      try {
        if (window.MediaRecorder.isTypeSupported(mime)) return mime;
      } catch {}
    }
    return "";
  }

  async function refreshState() {
    const b = bridge();
    if (typeof b.loadState === "function") {
      await b.loadState();
      return;
    }
    const resp = await fetch("/api/buddy/state", { headers: buddyHeaders() });
    if (resp.ok) {
      const data = await resp.json();
      renderVoiceAndLoanState(data);
    }
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // --- 1. Render Feature-Flagged Cards (Voice Mic, Sapling, Weekly Story, Loan Accordion) ---
  function renderVoiceAndLoanState(state) {
    if (!state) return;
    currentState = state;

    const voiceOn = Boolean(state.voice_entries_enabled);
    const loanOn = Boolean(state.loan_preview_enabled);

    const homeVoiceCard = document.getElementById("homeVoiceEntryCard");
    if (homeVoiceCard) homeVoiceCard.classList.toggle("hidden", !voiceOn);

    const askVoiceBtn = document.getElementById("askVoiceEntryBtn");
    if (askVoiceBtn) askVoiceBtn.classList.toggle("hidden", !voiceOn);

    // Bus-stop sapling
    const saplingCard = document.getElementById("busStopSaplingCard");
    if (saplingCard && state.bus_stop_sapling) {
      saplingCard.classList.toggle("hidden", !state.set_aside_enabled && !voiceOn);
      const sp = state.bus_stop_sapling;
      const icons = ["🌱", "🌿", "💧🌿", "🍃🌿"];
      const iconEl = document.getElementById("saplingStageIcon");
      const titleEl = document.getElementById("saplingStageLabel");
      const srcEl = document.getElementById("saplingSourceLabel");
      if (iconEl) iconEl.textContent = icons[sp.stage] || "🌱";
      if (titleEl) titleEl.textContent = "Bus-stop sapling · " + sp.stage_label;
      if (srcEl) srcEl.textContent = sp.source_label;
    }

    // Weekly Story card
    const storyCard = document.getElementById("weeklyStoryCard");
    if (storyCard && state.weekly_story) {
      storyCard.classList.toggle("hidden", !state.set_aside_enabled && !voiceOn);
      const ws = state.weekly_story;
      const rangeEl = document.getElementById("weeklyStoryRange");
      const decEl = document.getElementById("weeklyStoryDecisions");
      const saEl = document.getElementById("weeklyStorySetAside");
      const heldEl = document.getElementById("weeklyStoryHeld");
      const nextEl = document.getElementById("weeklyStoryNextAction");
      const claimBtn = document.getElementById("weeklyStoryClaimBtn");
      if (rangeEl) rangeEl.textContent = ws.week_range_label || "This week";
      if (decEl) decEl.textContent = ws.decisions_this_week + " · ₹" + Number(ws.spent_less_this_week_inr || 0).toLocaleString("en-IN");
      if (saEl) saEl.textContent = "₹" + Number(ws.money_set_aside_this_week_inr || 0).toLocaleString("en-IN");
      if (heldEl) heldEl.textContent = ws.retention_label || "Unknown";
      if (nextEl) nextEl.textContent = ws.next_voluntary_action || "";
      if (claimBtn) {
        claimBtn.disabled = Boolean(ws.review_rewarded_this_week);
        claimBtn.textContent = ws.review_rewarded_this_week
          ? "Weekly review logged (+25 XP this week)"
          : "Log weekly review (+25 XP · max 1/week)";
      }
    }

    // Collapsed Loan Payoff accordion under Goals / My World
    const loanAcc = document.getElementById("loanPayoffAccordion");
    if (loanAcc) {
      loanAcc.classList.toggle("hidden", !loanOn);
      if (loanOn && state.debt_free_sunrise) {
        renderSunrise(state.debt_free_sunrise);
      }
    }
  }

  function renderSunrise(sunrise, previewMonths = 0) {
    const labelEl = document.getElementById("loanSunriseLabel");
    const noteEl = document.getElementById("loanSunriseNote");
    const barEl = document.getElementById("loanSunriseBar");
    if (!sunrise) return;
    const previewTxt = previewMonths > 0 ? " · " + previewMonths + (previewMonths === 1 ? " month" : " months") + " closer in this estimate" : "";
    if (labelEl) labelEl.textContent = "🌅 Debt-free sunrise" + (previewTxt || " · " + sunrise.permanent_label);
    if (noteEl) noteEl.textContent = sunrise.source_note;
    if (barEl) barEl.style.width = Math.max(4, Number(sunrise.permanent_progress_pct || 0)) + "%";
  }

  // --- 2. Voice Entries Modal (Saaras v4 + 20s limit + Typed Fallback + Editable Review Sheet) ---
  function openVoiceModal() {
    const modal = document.getElementById("voiceEntryModal");
    if (!modal) return;
    modal.classList.remove("hidden");
    const statusEl = document.getElementById("voiceStatusNote");
    if (statusEl) {
      const codec = detectSupportedAudioMime();
      statusEl.textContent = codec
        ? "Try “I paid my EMI of ₹10,000” or “Plan my monthly budget”. Review before saving."
        : "Microphone codec unavailable in this browser — use typed entry or demo utterance below.";
    }
  }

  function closeVoiceModal() {
    resetReview();
    stopRecording(true);
    const modal = document.getElementById("voiceEntryModal");
    if (modal) modal.classList.add("hidden");
  }

  async function startRecording() {
    const statusEl = document.getElementById("voiceStatusNote");
    const recBtn = document.getElementById("voiceRecToggleBtn");
    const cancelBtn = document.getElementById("voiceRecCancelBtn");
    const timerEl = document.getElementById("voiceRecTimer");

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof window.MediaRecorder === "undefined") {
      if (statusEl) statusEl.textContent = "Microphone unavailable — please type below or tap the demo utterance.";
      return;
    }

    try {
      resetReview();
      const request=revision;
      const stream=await navigator.mediaDevices.getUserMedia({ audio: true });
      if(request!==revision){stream.getTracks().forEach(track=>track.stop());return}
      mediaStream=stream;
      const mime = detectSupportedAudioMime();
      audioChunks = [];
      mediaRecorder = mime ? new MediaRecorder(mediaStream, { mimeType: mime }) : new MediaRecorder(mediaStream);
      mediaRecorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) audioChunks.push(ev.data);
      };
      mediaRecorder.onstop = async () => {
        const elapsed = (Date.now() - recordStartedAt) / 1000;
        const blob = new Blob(audioChunks, { type: mime || "audio/webm" });
        audioChunks = [];
        cleanupStream();
        if (blob.size === 0 || request!==revision) return;
        await sendAudioToSaaras(blob, elapsed);
      };
      recordStartedAt = Date.now();
      recordSecondsLeft = 20;
      mediaRecorder.start();
      if (recBtn) {
        recBtn.textContent = "⏹ Tap to finish";
        recBtn.classList.add("is-recording");
      }
      if (cancelBtn) cancelBtn.classList.remove("hidden");
      if (timerEl) {
        timerEl.classList.remove("hidden");
        timerEl.textContent = "● Recording · 0:20 left";
      }
      recordTimer = setInterval(() => {
        recordSecondsLeft -= 1;
        if (timerEl) timerEl.textContent = "● Recording · 0:" + String(Math.max(0, recordSecondsLeft)).padStart(2, "0") + " left";
        if (recordSecondsLeft <= 0) stopRecording(false);
      }, 1000);
    } catch {
      cleanupStream();
      if (statusEl) statusEl.textContent = "Microphone permission denied or unavailable — use typed fallback below.";
    }
  }

  function cleanupStream() {
    if (recordTimer) {
      clearInterval(recordTimer);
      recordTimer = null;
    }
    if (mediaStream) {
      mediaStream.getTracks().forEach((t) => t.stop());
      mediaStream = null;
    }
    const recBtn = document.getElementById("voiceRecToggleBtn");
    const cancelBtn = document.getElementById("voiceRecCancelBtn");
    const timerEl = document.getElementById("voiceRecTimer");
    if (recBtn) {
      recBtn.textContent = "🎙 Tap to start (20s max)";
      recBtn.classList.remove("is-recording");
    }
    if (cancelBtn) cancelBtn.classList.add("hidden");
    if (timerEl) timerEl.classList.add("hidden");
  }

  function stopRecording(cancelled) {
    if (mediaRecorder && mediaRecorder.state === "recording") {
      if (cancelled) {
        mediaRecorder.onstop = () => {
          audioChunks = [];
          cleanupStream();
        };
      }
      try {
        mediaRecorder.stop();
      } catch {
        cleanupStream();
      }
    } else {
      cleanupStream();
    }
  }

  async function sendAudioToSaaras(blob, durationSec) {
    const statusEl = document.getElementById("voiceStatusNote");
    const generation=++revision;
    const langSel = document.getElementById("voiceLangSelect");
    const lang = langSel ? langSel.value : "unknown";
    if (statusEl) statusEl.textContent = "Transcribing with Sarvam Saaras v4 (audio discarded immediately)…";
    try {
      const fd = new FormData();
      fd.append("audio", blob, blob.type.includes("mp4") ? "clip.m4a" : "clip.webm");
      fd.append("language_code", lang);
      fd.append("duration_sec", String(durationSec.toFixed(1)));
      const hdrs = buddyHeaders();
      delete hdrs["content-type"];
      const resp = await fetch("/api/voice/transcribe", { method: "POST", headers: hdrs, body: fd });
      const data = await resp.json();
      if(generation!==revision)return;
      if (!resp.ok || !data.ok) {
        if (statusEl) statusEl.textContent = data.error || "Transcription failed — please type below.";
        return;
      }
      if (data.demo_fallback || !data.transcript) {
        if (statusEl) statusEl.textContent = data.note || "Use typed input or preset demo utterance below.";
        return;
      }
      const inputEl = document.getElementById("voiceTypedInput");
      if (inputEl) inputEl.value = data.transcript;
      if (statusEl) statusEl.textContent = "Transcribed via Saaras v4 (raw audio discarded). Reviewing draft…";
      await parseVoiceText(data.transcript);
    } catch {
      if (statusEl) statusEl.textContent = "Offline or timeout — use typed fallback below.";
    }
  }

  async function parseVoiceText(text) {
    const statusEl = document.getElementById("voiceStatusNote");
    resetReview();
    const generation=revision;
    let clean = String(text || "").trim();
    if(clean && window.lekhaRoute?.(clean,"talk"))return;
    if(clean)clean=window.lekhaEntryText?.(clean) ?? clean;
    if (!clean) {
      if (statusEl) statusEl.textContent = "Enter or dictate a sentence first.";
      return;
    }
    if (statusEl) statusEl.textContent = "Drafting structured entries (no balance changed yet)…";
    try {
      const resp = await fetch("/api/voice/parse", {
        method: "POST",
        headers: buddyHeaders(),
        body: JSON.stringify({ text: clean }),
      });
      const draft = await resp.json();
      if(generation!==revision)return;
      currentDraft = draft;
      currentBatchId = "vbatch_" + Math.random().toString(36).slice(2, 12) + Date.now().toString(36);
      renderVoiceReviewSheet(draft);
      document.getElementById("voiceReviewContainer")?.scrollIntoView({block:"start"});
      if (statusEl) {
        statusEl.textContent = draft.needs_clarification
          ? "Clarification needed — no balance changed."
          : "Draft ready. Review, edit or remove items before confirming.";
      }
    } catch {
      if (statusEl) statusEl.textContent = "Could not parse draft — check connection and try again.";
    }
  }

  function renderVoiceReviewSheet(draft) {
    const box = document.getElementById("voiceReviewContainer");
    const postCta = document.getElementById("voicePostConfirmBox");
    if (postCta) postCta.classList.add("hidden");
    if (!box) return;
    box.classList.remove("hidden");

    if (draft.needs_clarification) {
      box.innerHTML =
        '<div class="vl-clarify-box"><strong>Quick clarification needed</strong><p>' +
        escapeHtml(draft.clarification_question || "Please clarify the amount or date.") +
        "</p><small>No balance or ledger changed.</small></div>";
      return;
    }

    const entries = draft.entries || [];
    const alts = draft.hypothetical_alternatives || [];
    const sum = draft.summary || {};

    let html = '<div class="vl-summary-strip">';
    html += '<div><span>Total spent</span><strong>' + fmtInr(sum.total_spent_paise) + "</strong></div>";
    html += '<div><span>Amount moved</span><strong>' + fmtInr(sum.amount_moved_paise) + "</strong></div>";
    html += '<div><span>Reported diff</span><strong>' + fmtInr(sum.avoided_spend_paise) + "</strong></div>";
    html += "</div>";

    if (!currentState?.set_aside_enabled && entries.some(e=>['goal_contribution','goal_withdrawal'].includes(e.type))) {
      html += '<p class="vl-note-banner">Recorded in Activity only. Personal goal progress is tracked separately.</p>';
    }
    if (draft.factual_note) {
      html += '<p class="vl-note-banner">' + escapeHtml(draft.factual_note) + "</p>";
    }

    html += '<div class="vl-entry-list">';
    entries.forEach((e, idx) => {
      const flowClass = e.cash_flow_effect === "inflow" ? "vl-pill-in" : (e.cash_flow_effect === "outflow" ? "vl-pill-out" : "vl-pill-none");
      html +=
        '<div class="vl-entry-row" data-idx="' + idx + '">' +
        '<div class="vl-entry-top">' +
        '<label class="vl-check"><input type="checkbox" class="vl-entry-chk" data-idx="' + idx + '" ' + (e.selected !== false ? "checked" : "") + ' /> ' +
        '<span class="vl-type-tag">' + escapeHtml(e.type.replace(/_/g, " ")) + "</span></label>" +
        '<span class="vl-flow-pill ' + flowClass + '">' + escapeHtml(e.cash_flow_effect) + "</span>" +
        '<button type="button" class="vl-remove-btn" data-remove-idx="' + idx + '" aria-label="Remove entry">✕</button>' +
        "</div>" +
        (e.supporting_span ? '<q class="entry-source">' + escapeHtml(e.supporting_span) + '</q>' : '') +
        '<div class="vl-entry-edit">' +
        '<input type="number" class="vl-amt-input" data-amt-idx="' + idx + '" value="' + ((e.amount_paise || 0) / 100) + '" min="0.01" step="0.01" max="1000000" aria-label="Amount in INR" />' +
        '<input type="text" class="vl-cat-input" data-cat-idx="' + idx + '" value="' + escapeHtml(e.category || "General") + '" aria-label="Category" />' +
        '<span class="vl-date-pill">' + escapeHtml(e.date || "") + "</span>" +
        "</div>" +
        "</div>";
    });
    html += "</div>";

    if (alts.length > 0) {
      html += '<div class="vl-alt-card">';
      html += '<span class="vl-alt-kicker">HYPOTHETICAL ALTERNATIVE · NOT AN EXPENSE</span>';
      alts.forEach((a) => {
        html +=
          "<p><strong>" + escapeHtml(a.label || "Alternative") + ": " + fmtInr(a.amount_paise) + "</strong>" +
          (draft.avoided_spend_summary
            ? " · Reported difference: <strong>" + fmtInr(draft.avoided_spend_summary.amount_paise) + "</strong>"
            : "") +
          "</p>";
      });
      html += "</div>";
    }

    if (draft.can_commit) {
      html +=
        '<div class="vl-commit-actions">' +
        '<button type="button" class="btn-primary btn-full" id="voiceCommitBtn">Confirm &amp; save selected</button>' +
        "</div>";
    } else if (draft.suggested_tool === "loan_payoff_preview") {
      html +=
        '<div class="vl-commit-actions">' +
        '<button type="button" class="btn-primary btn-full" id="voiceOpenLoanPreviewBtn">Open Loan Payoff Preview →</button>' +
        "</div>";
    }

    box.innerHTML = html;

    // Keep totals aligned with the review selection. An edited comparison needs a new draft.
    const refreshReview = () => {
      let spent = 0, moved = 0, edited = false;
      box.querySelectorAll('.vl-entry-row').forEach((row,i) => {
        const entry = entries[i], checked = row.querySelector('.vl-entry-chk').checked;
        const amount = Math.round(Number(row.querySelector('.vl-amt-input').value) * 100);
        if (!checked || entry.amount_paise !== amount) edited = true;
        if (!checked || entry.factual_status !== 'completed' || !(amount > 0)) return;
        if (['expense','emi_payment','extra_principal_payment'].includes(entry.type)) spent += amount;
        if (['goal_contribution','own_account_transfer'].includes(entry.type)) moved += amount;
      });
      const strip = box.querySelectorAll('.vl-summary-strip strong');
      strip[0].textContent = fmtInr(spent);
      strip[1].textContent = fmtInr(moved);
      if (alts.length) {
        const valid = !edited && draft.avoided_spend_summary;
        strip[2].textContent = valid ? fmtInr(valid.amount_paise) : '—';
        box.querySelectorAll('.vl-alt-card p').forEach((p,i)=>{
          p.textContent = alts[i].label + ' · ' + fmtInr(alts[i].amount_paise) + (valid ? ' · Difference ' + fmtInr(valid.amount_paise) : ' · No matched difference');
        });
      }
    };
    box.oninput = refreshReview;
    refreshReview();
    // Bind edit / remove / commit handlers
    box.querySelectorAll(".vl-remove-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.getAttribute("data-remove-idx"));
        if (currentDraft && Array.isArray(currentDraft.entries)) {
          box.querySelectorAll('.vl-entry-row').forEach((row,j) => {
            const entry=currentDraft.entries[j];
            entry.selected=row.querySelector('.vl-entry-chk').checked;
            entry.amount_paise=Math.round(Number(row.querySelector('.vl-amt-input').value)*100);
            entry.category=row.querySelector('.vl-cat-input').value;
          });
          currentDraft.entries.splice(i, 1);
          currentDraft.avoided_spend_summary = null;
          renderVoiceReviewSheet(currentDraft);
        }
      });
    });

    const commitBtn = document.getElementById("voiceCommitBtn");
    if (commitBtn) {
      commitBtn.addEventListener("click", () => commitReviewedVoiceDraft(false));
    }
    const openLoanBtn = document.getElementById("voiceOpenLoanPreviewBtn");
    if (openLoanBtn) {
      openLoanBtn.addEventListener("click", () => {
        closeVoiceModal();
        const tab = document.querySelector('.nav-item[data-tab="play"]');
        if (tab) tab.click();
        const acc = document.getElementById("loanPayoffAccordion");
        if (acc) {
          acc.open = true;
          acc.scrollIntoView({ behavior: "smooth" });
        }
      });
    }
  }

  async function commitReviewedVoiceDraft(allowDuplicate) {
    if (!currentDraft) return;
    const statusEl = document.getElementById("voiceStatusNote");
    const box = document.getElementById("voiceReviewContainer");

    const updatedEntries = (currentDraft.entries || []).map((e, idx) => {
      const chk = box?.querySelector('.vl-entry-chk[data-idx="' + idx + '"]');
      const amtEl = box?.querySelector('.vl-amt-input[data-amt-idx="' + idx + '"]');
      const catEl = box?.querySelector('.vl-cat-input[data-cat-idx="' + idx + '"]');
      const inr = amtEl ? Number(amtEl.value || 0) : ((e.amount_paise || 0) / 100);
      return {
        ...e,
        selected: chk ? chk.checked : true,
        amount_paise: Math.round(inr * 100),
        category: catEl ? catEl.value.trim() || e.category : e.category,
      };
    });

    if (!updatedEntries.some(e => e.selected) || updatedEntries.some(e => e.selected && (!Number.isSafeInteger(e.amount_paise) || e.amount_paise <= 0))) {
      if (statusEl) statusEl.textContent = "Select an entry with a positive amount to continue.";
      return;
    }
    const changed = updatedEntries.some((e,i) => !e.selected || e.amount_paise !== currentDraft.entries[i].amount_paise);
    const resp = await fetch("/api/voice/commit", {
      method: "POST",
      headers: buddyHeaders(),
      body: JSON.stringify({
        batch_id: currentBatchId,
        entries: updatedEntries,
        avoided_spend_paise: changed ? 0 : currentDraft.avoided_spend_summary?.amount_paise || 0,
        allow_duplicate: Boolean(allowDuplicate),
      }),
    });
    const data = await resp.json();

    if (resp.status === 409 && data.duplicate_warning) {
      if (statusEl) {
        statusEl.innerHTML =
          escapeHtml(data.error) +
          ' <button type="button" class="mini-pill-btn" id="voiceAllowDupBtn">Save intentional repeat</button>';
        const dupBtn = document.getElementById("voiceAllowDupBtn");
        if (dupBtn) dupBtn.addEventListener("click", () => commitReviewedVoiceDraft(true));
      }
      return;
    }

    if (!resp.ok || !data.ok) {
      if (statusEl) statusEl.textContent = data.error || "Could not save entries.";
      return;
    }

    if (statusEl) {
      statusEl.textContent = "Recorded. You can review these entries in Activity.";
    }
    if (box) box.classList.add("hidden");
    currentDraft = null;
    if (data.state) renderVoiceAndLoanState(data.state);
    await refreshState();

    document.dispatchEvent(new CustomEvent('lekha:logged'));
    // A comparison can lead to a separate simulated contribution.
    const postBox = document.getElementById("voicePostConfirmBox");
    const postBtn = document.getElementById("voiceSetAsideNowBtn");
    if (postBox && postBtn && currentState?.set_aside_enabled && Number(data.avoided_spend_paise || 0) > 0) {
      const upToInr = Math.round(data.avoided_spend_paise / 100);
      postBtn.textContent = "Set aside up to ₹" + upToInr.toLocaleString("en-IN") + " →";
      postBtn.onclick = () => {
        closeVoiceModal();
        if (window.LekhaSetAside && typeof window.LekhaSetAside.openHandoffSheet === "function") {
          window.LekhaSetAside.openHandoffSheet({ amount: upToInr, decisionIds: [] });
        }
      };
      postBox.classList.remove("hidden");
    }
  }

  // --- 3. Loan Payoff Preview & Prepay vs Build Savings (Read-Only Deterministic) ---
  function readLoanFormInputs() {
    const val = (id, def) => {
      const el = document.getElementById(id);
      return el ? el.value : def;
    };
    const num = (id, def) => {
      const n = Number(val(id, def));
      return Number.isFinite(n) ? n : def;
    };
    const feeRaw = val("loanFeePctInput", "");
    const revisedEmiRaw = val("loanRevisedEmiInput", "");
    return {
      loan_name: val("loanNameInput", "Home / Term Loan"),
      structure_type: val("loanStructureSelect", "reducing_balance_term"),
      outstanding_principal_paise: Math.round(num("loanPrincipalInput", 3000000) * 100),
      annual_rate_pct: num("loanRateInput", 8.5),
      current_emi_paise: Math.round(num("loanEmiInput", 30000) * 100),
      next_payment_date: val("loanNextDateInput", "2027-01-05"),
      rate_type: val("loanRateTypeSelect", "floating"),
      borrower_category: val("loanBorrowerSelect", "individual_non_business"),
      prepayment_fee_bps: feeRaw !== "" ? Math.round(Number(feeRaw) * 100) : null,
      min_prepayment_paise: Math.round(num("loanMinPrepayInput", 0) * 100),
      prepayment_restrictions: val("loanRestrictionsInput", ""),
      one_off_extra_paise: Math.round(num("loanOneOffInput", 280) * 100),
      recurring_extra_paise: Math.round(num("loanRecurringInput", 3000) * 100),
      repeat_monthly_enabled: Boolean(document.getElementById("loanRepeatMonthlyToggle")?.checked),
      revised_emi_paise: revisedEmiRaw !== "" ? Math.round(Number(revisedEmiRaw) * 100) : null,
      from_spending_decision: true,
    };
  }

  async function runLoanPreview() {
    const out = document.getElementById("loanPreviewOutput");
    if (!out) return;
    out.classList.remove("hidden");
    out.innerHTML = "<p class='section-note'>Calculating month-by-month schedule in integer paise…</p>";

    const payload = readLoanFormInputs();
    const resp = await fetch("/api/loans/preview", {
      method: "POST",
      headers: buddyHeaders(),
      body: JSON.stringify(payload),
    });
    const data = await resp.json();
    if(JSON.stringify(payload)!==JSON.stringify(readLoanFormInputs()))return;
    if (!resp.ok || !data.ok) {
      out.innerHTML =
        '<div class="vl-clarify-box"><strong>Cannot simulate this loan</strong><p>' +
        escapeHtml(data.error || "Check your inputs.") +
        "</p></div>";
      return;
    }

    const rowHtml = (s) => {
      if (!s) return "";
      if (s.infeasible) {
        return (
          "<tr><td><strong>" + escapeHtml(s.label) + '</strong></td><td colspan="3"><span class="vl-infeasible">' +
          escapeHtml(s.error) + "</span></td></tr>"
        );
      }
      return (
        "<tr>" +
        "<td><strong>" + escapeHtml(s.label) + "</strong></td>" +
        "<td>Month " + s.payoff_month + (s.months_saved ? " <small>(-" + s.months_saved + "m)</small>" : "") + "</td>" +
        "<td>" + escapeHtml(s.total_interest_formatted) + "</td>" +
        "<td><strong>" + escapeHtml(s.interest_avoided_formatted) + "</strong></td>" +
        "</tr>"
      );
    };

    let html =
      '<div class="vl-estimate-badge">Estimate only · No balance changed</div>' +
      '<p><strong>Current payoff · '+escapeHtml(data.baseline.payoff_date)+'</strong></p>' +
      [data.one_off,data.recurring].filter(s=>s?.ok&&s.total_extra_paid_paise>0).map(s=>'<p>'+escapeHtml(s.label)+' → '+escapeHtml(s.payoff_date)+' · '+(s.months_saved===0?'Same payoff month':s.months_saved+(s.months_saved===1?' month':' months')+' earlier')+'</p>').join('') +
      '<table class="vl-loan-table"><thead><tr><th>Scenario</th><th>Payoff</th><th>Total interest</th><th>Interest avoided</th></tr></thead><tbody>' +
      rowHtml(data.baseline) +
      rowHtml(data.one_off) +
      rowHtml(data.recurring) +
      "</tbody></table>";

    if (data.one_off?.fee_note) {
      html += '<p class="vl-rbi-note"><strong>RBI &amp; fee note:</strong> ' + escapeHtml(data.one_off.fee_note) + "</p>";
    }

    if (data.rate_rise) {
      const rr = data.rate_rise;
      html +=
        '<div class="vl-rate-rise-box"><strong>What if the floating rate rises (+' +
        rr.rate_delta_pct + "% → " + rr.visible_rate_assumption_pct + "% p.a.)?</strong><p>" +
        (rr.ok
          ? "Payoff extends to Month " + rr.payoff_month + " (+" + rr.extra_months_added + " months, +" + fmtExact(rr.extra_interest_paise) + " interest). " + escapeHtml(rr.note)
          : escapeHtml(rr.error)) +
        "</p></div>";
    }

    html +=
      '<p class="section-note" style="margin-top:8px;">' +
      escapeHtml(data.assumptions.statement_refresh_prompt + " " + data.game_rule_note) +
      "</p>";

    out.innerHTML = html;

    document.dispatchEvent(new CustomEvent("lekha:estimated"));
    if (currentState?.debt_free_sunrise) {
      renderSunrise(currentState.debt_free_sunrise, data.recurring?.months_saved || data.one_off?.months_saved || 0);
    }
  }

  function buildLoanComparePayload(base, userRet, reserveTarget, emergencyCashInr) {
    const repeatOn = Boolean(base.repeat_monthly_enabled);
    return {
      ...base,
      repeat_monthly_enabled: repeatOn,
      extra_monthly_paise: repeatOn ? base.recurring_extra_paise : 0,
      extra_once_paise: repeatOn ? 0 : base.one_off_extra_paise,
      user_return_pct: userRet,
      emergency_reserve_target_paise: Math.round(Math.max(0, Number(reserveTarget || 0)) * 100),
      // Never auto-classify an active goal pot (e.g. Goa) as available emergency cash; use explicit emergency cash only
      current_liquid_savings_paise: Math.round(Math.max(0, Number(emergencyCashInr || 0)) * 100),
    };
  }
  window.__lekhaBuildLoanComparePayload = buildLoanComparePayload;

  async function runPrepayVsSavings() {
    const out = document.getElementById("loanCompareOutput");
    if (!out) return;
    out.classList.remove("hidden");
    const base = readLoanFormInputs();
    const userRet = Number(document.getElementById("loanUserReturnInput")?.value ?? 6.0);
    const reserveTarget = Number(document.getElementById("loanEmergencyReserveInput")?.value ?? 50000);
    const emergencyCashInput = document.getElementById("loanCurrentReserveInput");
    const emergencyCashInr = emergencyCashInput ? Number(emergencyCashInput.value || 0) : 0;
    const payload = buildLoanComparePayload(base, userRet, reserveTarget, emergencyCashInr);
    const resp = await fetch("/api/loans/compare-savings", {
      method: "POST",
      headers: buddyHeaders(),
      body: JSON.stringify(payload),
    });
    const data = await resp.json();
    if (!resp.ok || !data.ok) {
      out.innerHTML = "<p class='vl-infeasible'>" + escapeHtml(data.error || "Could not compare.") + "</p>";
      return;
    }

    const sc = data.scenarios;
    const renderCol = (s) =>
      "<tr><td><strong>" + escapeHtml(s.label) + "</strong></td>" +
      "<td>" + fmtInr(s.prepay.ending_net_worth_paise) +
      "<br/><small>Reserve: " + fmtInr(s.prepay.ending_emergency_reserve_paise) +
      " · Investable: " + fmtInr(s.prepay.ending_investable_assets_paise) + "</small></td>" +
      "<td>" + fmtInr(s.build_savings.ending_net_worth_paise) +
      "<br/><small>Reserve: " + fmtInr(s.build_savings.ending_emergency_reserve_paise) +
      " · Investable: " + fmtInr(s.build_savings.ending_investable_assets_paise) + "</small></td></tr>";

    out.innerHTML =
      '<div class="vl-estimate-badge">Educational only · Identical monthly cash budget · Month ' + data.horizon_months + " horizon</div>" +
      '<p class="section-note">' + escapeHtml(data.emergency_reserve_protection.note) + "</p>" +
      '<table class="vl-loan-table"><thead><tr><th>Return assumption</th><th>Prepay net worth</th><th>Build savings net worth</th></tr></thead><tbody>' +
      renderCol(sc.adverse) +
      renderCol(sc.zero) +
      renderCol(sc.user_assumed) +
      "</tbody></table>" +
      '<p class="section-note">' + escapeHtml(data.disclaimer) + "</p>";
  }

  // --- 4. Wire Events on DOM Ready ---
  function init() {
    window.addEventListener("lekha:state-updated", (ev) => {
      if (ev.detail) renderVoiceAndLoanState(ev.detail);
    });

    document.getElementById("homeVoiceMicBtn")?.addEventListener("click", openVoiceModal);
    document.getElementById("askVoiceEntryBtn")?.addEventListener("click", openVoiceModal);
    document.getElementById("voiceCloseBtn")?.addEventListener("click", closeVoiceModal);

    document.getElementById("voiceRecToggleBtn")?.addEventListener("click", () => {
      if (mediaRecorder && mediaRecorder.state === "recording") {
        stopRecording(false);
      } else {
        startRecording();
      }
    });
    document.getElementById("voiceRecCancelBtn")?.addEventListener("click", () => stopRecording(true));

    document.getElementById("voiceTypedInput")?.addEventListener("input",resetReview);
    document.getElementById("voiceParseBtn")?.addEventListener("click", () => {
      const val = document.getElementById("voiceTypedInput")?.value || "";
      parseVoiceText(val);
    });

    document.getElementById("voiceDemoPresetBtn")?.addEventListener("click", () => {
      const input = document.getElementById("voiceTypedInput");
      if (input) input.value = DEMO_MARATHI_UTTERANCE;
      parseVoiceText(DEMO_MARATHI_UTTERANCE);
    });

    document.getElementById("weeklyStoryClaimBtn")?.addEventListener("click", async () => {
      const resp = await fetch("/api/buddy/weekly-review-claim", {
        method: "POST",
        headers: buddyHeaders(),
      });
      const data = await resp.json();
      if (data.state) renderVoiceAndLoanState(data.state);
      await refreshState();
    });

    function validTerms(){
      const missing=['loanPrincipalInput','loanRateInput','loanEmiInput','loanNextDateInput'].map(id=>document.getElementById(id)).find(el=>!el.value||!el.checkValidity());
      if(missing){missing.required=true;missing.reportValidity();return false}
      return true;
    }
    document.getElementById("loanRunPreviewBtn")?.addEventListener("click", () => {
      if(!validTerms())return;
      runLoanPreview().catch(()=>bridge().showToast("Estimate unavailable. Try again.")).finally(()=>document.getElementById("loanPreviewOutput").scrollIntoView({block:"nearest"}));
    });
    document.getElementById("loanRunCompareBtn")?.addEventListener("click", ()=>{if(validTerms())runPrepayVsSavings().catch(()=>bridge().showToast("Comparison unavailable. Try again."))});

    // Initial state hydrate if already loaded
    const b = bridge();
    if (b.getState && b.getState()) {
      renderVoiceAndLoanState(b.getState());
    } else if (!b.loadState) {
      fetch("/api/buddy/state", { headers: buddyHeaders() })
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => d && renderVoiceAndLoanState(d))
        .catch(() => {});
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.LekhaVoiceLoan = {
    openVoiceModal, closeVoiceModal,
    parseVoiceText,
    runLoanPreview,
    runPrepayVsSavings,
    detectSupportedAudioMime,
  };
})();
