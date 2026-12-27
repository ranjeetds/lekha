(() => {
  const $ = (id) => document.getElementById(id);
  const MARATHI_DEMO =
    "आज बसला चाळीस रुपये आणि जेवणाला दीडशे रुपये खर्च केले. कॅब घेतली असती तर तीनशे वीस रुपये लागले असते.";

  const state = {
    flags: { voice_entries: false, loan_scenarios: false },
    recorder: null,
    stream: null,
    chunks: [],
    recording: false,
    timer: null,
    startedAt: 0,
    draft: null,
    permissionExplained: false,
  };

  function fmtPaise(paise) {
    const n = Math.round(Number(paise || 0));
    const rupees = n / 100;
    const digits = n % 100 === 0 ? 0 : 2;
    return "₹" + rupees.toLocaleString("en-IN", { minimumFractionDigits: digits, maximumFractionDigits: 2 });
  }

  async function buddyApi(path, opts = {}) {
    if (typeof window.lekhaBuddyApi === "function") return window.lekhaBuddyApi(path, opts);
    const headers = { ...(opts.headers || {}) };
    if (opts.body && !(opts.body instanceof FormData) && !headers["content-type"]) headers["content-type"] = "application/json";
    const resp = await fetch(path, { ...opts, headers, credentials: "same-origin" });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) throw new Error(data.error || "Request failed");
    return data;
  }

  function pickMimeType() {
    const candidates = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/aac", "audio/ogg"];
    if (!window.MediaRecorder) return "";
    return candidates.find((t) => MediaRecorder.isTypeSupported(t)) || "";
  }

  function setIndicator(on, label) {
    document.querySelectorAll("[data-voice-indicator]").forEach((el) => {
      el.classList.toggle("hidden", !on);
      el.textContent = label || "Recording… tap to finish";
    });
    document.querySelectorAll("[data-voice-mic]").forEach((btn) => btn.classList.toggle("recording", on));
  }

  function showTypedFallback(reason) {
    $("voiceTypedFallback")?.classList.remove("hidden");
    if ($("voiceStatusLine")) $("voiceStatusLine").textContent = reason || "Type the entry instead.";
    $("voiceTypedInput")?.focus();
  }

  async function loadFlags() {
    try {
      const res = await buddyApi("/api/buddy/features");
      state.flags = res.flags || state.flags;
    } catch {
      state.flags = { voice_entries: true, loan_scenarios: false };
    }
    document.querySelectorAll("[data-voice-feature]").forEach((el) => {
      el.classList.toggle("hidden", !state.flags.voice_entries);
    });
  }

  function openExplainer() {
    $("voicePermissionModal")?.classList.remove("hidden");
  }

  function closeExplainer() {
    $("voicePermissionModal")?.classList.add("hidden");
  }

  async function startRecording() {
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      showTypedFallback("Microphone is unavailable. Type the entry or use the labelled demo preset.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = pickMimeType();
      const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
      state.stream = stream;
      state.recorder = recorder;
      state.chunks = [];
      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) state.chunks.push(e.data);
      };
      recorder.onstop = () => finishRecording(recorder.mimeType || mimeType || "audio/webm");
      recorder.start();
      state.recording = true;
      state.startedAt = Date.now();
      setIndicator(true, "Recording… tap to finish (20s max)");
      state.timer = setTimeout(() => stopRecording(false), 20000);
    } catch {
      showTypedFallback("Microphone permission denied. Type the entry instead.");
    }
  }

  function stopRecording(cancelled) {
    if (state.timer) clearTimeout(state.timer);
    state.timer = null;
    if (cancelled) {
      state.chunks = [];
      try { state.recorder?.stop(); } catch {}
      state.stream?.getTracks().forEach((t) => t.stop());
      state.recording = false;
      setIndicator(false);
      if ($("voiceStatusLine")) $("voiceStatusLine").textContent = "Recording cancelled. Nothing was saved.";
      return;
    }
    if (state.recorder && state.recording) {
      state.recording = false;
      state.recorder.stop();
      setIndicator(true, "Transcribing…");
    }
  }

  async function finishRecording(mimeType) {
    state.stream?.getTracks().forEach((t) => t.stop());
    const blob = new Blob(state.chunks, { type: mimeType });
    state.chunks = [];
    if (!blob.size) {
      setIndicator(false);
      showTypedFallback("No audio captured. Type the entry instead.");
      return;
    }
    const fd = new FormData();
    const ext = mimeType.includes("mp4") || mimeType.includes("aac") ? "voice.m4a" : "voice.webm";
    fd.append("audio", blob, ext);
    fd.append("language", $("voiceLangSelect")?.value || "unknown");
    try {
      const stt = await buddyApi("/api/buddy/voice/stt", { method: "POST", body: fd });
      setIndicator(false);
      if (!stt.transcript) {
        showTypedFallback(stt.demo_label || "Could not transcribe. Type the entry instead.");
        return;
      }
      if ($("voiceStatusLine")) {
        $("voiceStatusLine").textContent = stt.demo_fallback
          ? stt.demo_label
          : "Transcribed with Sarvam Saaras v4. Review before saving.";
      }
      await parseAndReview(stt.transcript);
    } catch (e) {
      setIndicator(false);
      showTypedFallback(e.message || "Voice service timed out or is offline. Type the entry instead.");
    }
  }

  async function parseAndReview(text) {
    const language = $("voiceLangSelect")?.value || "auto";
    const res = await buddyApi("/api/buddy/voice/parse", {
      method: "POST",
      body: JSON.stringify({ text, language }),
    });
    state.draft = res.draft;
    renderReview(res.draft, res);
  }

  function renderReview(draft, meta = {}) {
    const sheet = $("voiceReviewModal");
    if (!sheet || !draft) return;
    $("voiceReviewDemoLabel").textContent = draft.demo_label || "";
    $("voiceReviewFollowUp").textContent = draft.follow_up || "";
    $("voiceReviewFollowUp").classList.toggle("hidden", !draft.follow_up);
    $("voiceReviewDate").textContent = draft.resolved_date
      ? `Resolved date: ${draft.resolved_date} (${draft.date_certainty})`
      : "Date needs a quick clarification";
    $("voiceTotalSpent").textContent = fmtPaise(draft.totals?.total_spent_paise);
    $("voiceAmountMoved").textContent = fmtPaise(draft.totals?.amount_moved_paise);
    const alt = $("voiceAlternativeBox");
    if (draft.totals?.alternative_paise) {
      alt.classList.remove("hidden");
      $("voiceAltFare").textContent = fmtPaise(draft.totals.alternative_paise);
      $("voiceAltDiff").textContent = fmtPaise(draft.totals.reported_difference_paise);
    } else {
      alt.classList.add("hidden");
    }
    const list = $("voiceReviewList");
    list.innerHTML = "";
    (draft.events || []).forEach((ev, idx) => {
      const row = document.createElement("div");
      row.className = "voice-review-row" + (ev.factual_status === "hypothetical" ? " hypothetical" : "");
      row.innerHTML = `
        <label class="voice-keep"><input type="checkbox" data-keep="${idx}" ${ev.factual_status === "hypothetical" || ev.factual_status === "negated" || ev.type === "scenario_question" ? "" : "checked"} /> Keep</label>
        <div class="voice-review-main">
          <strong>${ev.type.replaceAll("_", " ")}</strong>
          <span>${ev.factual_status} · ${ev.category}</span>
          <span>${ev.cash_flow?.label || ""}</span>
          <span>Date: ${ev.date || "unclear"} (${ev.date_certainty})</span>
          <small>${ev.supporting_text_span || ""}</small>
        </div>
        <input class="voice-amt-input" data-amt="${idx}" type="number" min="0" step="0.01" value="${(ev.amount_paise || 0) / 100}" />
        <button type="button" class="subtle-link" data-remove="${idx}">Remove</button>
      `;
      list.appendChild(row);
    });
    const dup = $("voiceDupWarn");
    if (draft.duplicate_warnings?.length) {
      dup.classList.remove("hidden");
      dup.textContent = draft.duplicate_warnings.map((w) => w.message).join(" ");
    } else {
      dup.classList.add("hidden");
    }
    $("voiceConfirmBtn").disabled = Boolean(draft.needs_clarification && !(draft.events || []).length);
    sheet.classList.remove("hidden");
    $("voiceSetAsideOffer")?.classList.add("hidden");
  }

  function collectReviewedEntries() {
    const draft = state.draft;
    if (!draft) return [];
    const kept = [];
    (draft.events || []).forEach((ev, idx) => {
      const keep = document.querySelector(`[data-keep="${idx}"]`);
      if (keep && !keep.checked) return;
      const amtEl = document.querySelector(`[data-amt="${idx}"]`);
      const rupees = Number(amtEl?.value || 0);
      kept.push({ ...ev, amount_paise: Math.round(rupees * 100) });
    });
    return kept;
  }

  async function confirmReview() {
    const draft = state.draft;
    if (!draft) return;
    const entries = collectReviewedEntries();
    const batchId = "bat_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    const res = await buddyApi("/api/buddy/voice/commit", {
      method: "POST",
      body: JSON.stringify({
        confirmed: true,
        batch_id: batchId,
        entries,
        set_aside_offer_paise: draft.totals?.set_aside_offer_paise || 0,
      }),
    });
    $("voiceReviewModal").classList.add("hidden");
    if ($("voiceStatusLine")) {
      $("voiceStatusLine").textContent = res.replayed
        ? "This batch was already saved. Balance unchanged by replay."
        : "Reviewed entries saved. Goal balance is unchanged until you confirm a set-aside.";
    }
    const offer = draft.totals?.set_aside_offer_paise || 0;
    if (offer > 0 && $("voiceSetAsideOffer")) {
      $("voiceSetAsideOffer").classList.remove("hidden");
      $("voiceSetAsideBtn").textContent = "Set aside up to " + fmtPaise(offer);
      $("voiceSetAsideBtn").dataset.amount = String(offer / 100);
    }
  }

  function bind() {
    document.querySelectorAll("[data-voice-mic]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (state.recording) {
          stopRecording(false);
          return;
        }
        if (!state.permissionExplained) {
          openExplainer();
          return;
        }
        await startRecording();
      });
    });
    $("voicePermissionContinue")?.addEventListener("click", async () => {
      state.permissionExplained = true;
      closeExplainer();
      await startRecording();
    });
    $("voicePermissionCancel")?.addEventListener("click", () => {
      closeExplainer();
      showTypedFallback("You can type the entry without using the microphone.");
    });
    $("voiceCancelRecordBtn")?.addEventListener("click", () => stopRecording(true));
    $("voiceTypedForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const text = $("voiceTypedInput").value.trim();
      if (!text) return;
      await parseAndReview(text);
    });
    $("voiceDemoPresetBtn")?.addEventListener("click", async () => {
      if ($("voiceTypedInput")) $("voiceTypedInput").value = MARATHI_DEMO;
      if ($("voiceStatusLine")) $("voiceStatusLine").textContent = "Labelled demo preset — not a live microphone transcription.";
      await parseAndReview(MARATHI_DEMO);
    });
    $("voiceConfirmBtn")?.addEventListener("click", () => confirmReview().catch((e) => {
      if ($("voiceStatusLine")) $("voiceStatusLine").textContent = e.message;
    }));
    $("voiceReviewClose")?.addEventListener("click", () => $("voiceReviewModal").classList.add("hidden"));
    $("voiceReviewList")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-remove]");
      if (!btn || !state.draft) return;
      const idx = Number(btn.dataset.remove);
      state.draft.events.splice(idx, 1);
      renderReview(state.draft);
    });
    window.lekhaOnConfirmedSave = (action) => {
      if ($("voiceSetAsideOffer")) $("voiceSetAsideOffer").classList.add("hidden");
      if ($("voiceStatusLine")) {
        $("voiceStatusLine").textContent = "Partial or full set-aside confirmed. Review the savings ledger for the credited amount.";
      }
      if (typeof window.lekhaRefreshGame === "function") window.lekhaRefreshGame();
    };
    $("voiceSetAsideBtn")?.addEventListener("click", () => {
      const amt = Number($("voiceSetAsideBtn").dataset.amount || 0);
      if (typeof window.lekhaOpenConfirmSave === "function") {
        window.lekhaOpenConfirmSave({
          amount: amt,
          source: "Set aside after voice review",
          comparison: {
            is_comparison: true,
            expensive_amount: 320,
            cheap_amount: 40,
            expensive_label: "Cab ₹320",
            cheap_label: "Bus ₹40",
          },
        });
      }
    });
  }

  let booted = false;
  async function boot() {
    if (booted) return;
    booted = true;
    bind();
    await loadFlags();
  }
  window.lekhaVoiceUi = { loadFlags, parseAndReview };
  document.addEventListener("DOMContentLoaded", boot);
  if (document.readyState !== "loading") boot();
})();
