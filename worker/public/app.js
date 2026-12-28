(() => {
  const $ = (id) => document.getElementById(id);
  const fmtInr = (n) => "₹" + Math.round(Number(n || 0)).toLocaleString("en-IN");

  const isDemoMode = document.body.dataset.lekhaMode === "demo";

  // Strictly isolated storage keys: /demo uses demo:*, /app uses user:*
  function getGuestKey() {
    const storageKey = isDemoMode ? "lekha_demo_key" : "lekha_app_key";
    const prefix = isDemoMode ? "demo:" : "user:";
    let k = localStorage.getItem(storageKey);
    if (!k || !k.startsWith(prefix)) {
      const rand =
        window.crypto && typeof window.crypto.randomUUID === "function"
          ? window.crypto.randomUUID().replace(/-/g, "").slice(0, 12)
          : Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
      k = prefix + rand;
      localStorage.setItem(storageKey, k);
    }
    return k;
  }

  async function api(path, opts = {}) {
    const headers = { "x-buddy-key": getGuestKey(), ...(opts.headers || {}) };
    if (opts.body && !(opts.body instanceof FormData) && !headers["content-type"]) {
      headers["content-type"] = "application/json";
    }
    const resp = await fetch(path, { ...opts, headers, credentials: "same-origin" });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) throw new Error(data.error || "Request failed");
    return data;
  }

  const LANG_PRESETS = {
    "hi-IN": {
      utterance: "₹500 ka order karun?",
      cta: "आज घर पर खाना बनाऊँगा",
      prompts: [
        { label: "₹500 का ऑर्डर करूँ?", text: "₹500 ka order karun?" },
        { label: "₹320 कैब या ₹40 बस?", text: "₹320 की कैब लूँ या ₹40 की बस?" },
        { label: "₹4,999 हेडफ़ोन?", text: "₹4,999 के हेडफ़ोन लूँ?" },
      ],
      defaultReply: (s) => {
        const nextTotal = (s?.saved_amount ?? 0) + 250;
        const ms = s?.next_milestone;
        const msText = ms && nextTotal >= ms.threshold_inr
          ? `और ${ms.title} अनलॉक हो जाएगा!`
          : ms
            ? `जिससे ${ms.title} के और करीब पहुँचेंगे!`
            : "और " + (s?.goal_name || "आपका लक्ष्य") + " पूरा हो गया!";
        return `घर पर खाना बनाने से ₹250 बचेंगे। कुल बचत ${fmtInr(nextTotal)} हो जाएगी ${msText}`;
      },
    },
    "mr-IN": {
      utterance: "कॅबने जायला ₹३२० लागतील, बसने ₹४०. बसने गेलो तर किती वाचतील?",
      cta: "बसने जाऊन ₹280 वाचवा",
      prompts: [
        { label: "₹३२० कॅब की ₹४० बस?", text: "कॅबने जायला ₹३२० लागतील, बसने ₹४०. बसने गेलो तर किती वाचतील?" },
        { label: "₹५०० चे जेवण ऑर्डर करू?", text: "₹५०० चे जेवण ऑर्डर करू की घरी बनवू?" },
        { label: "₹४,९९९ हेडफोन्स घेऊ?", text: "₹४,९९९ चे हेडफोन्स घेऊ का?" },
      ],
      defaultReply: (s) => {
        const nextTotal = (s?.saved_amount ?? 0) + 280;
        const ms = s?.next_milestone;
        const msText = ms && nextTotal >= ms.threshold_inr
          ? `आणि ${ms.title} अनलॉक होईल!`
          : ms
            ? `आणि ${ms.title} च्या जवळ पोहोचाल!`
            : "";
        return `बसने गेलात तर ₹280 वाचतील. ते ${s?.goal_name || 'तुमच्या ध्येया'}साठी बाजूला ठेवलेत तर तुमची एकूण बचत ${fmtInr(nextTotal)} होईल ${msText}`.trim();
      },
    },
    "en-IN": {
      utterance: "₹320 cab versus ₹40 bus — how much do I save?",
      cta: "Take the bus & save ₹280",
      prompts: [
        { label: "₹320 cab vs ₹40 bus", text: "₹320 cab versus ₹40 bus" },
        { label: "₹500 dinner order?", text: "Should I order ₹500 dinner or cook at home?" },
        { label: "₹4,999 headphones?", text: "Should I buy ₹4,999 headphones right now?" },
      ],
      defaultReply: (s) => {
        const nextTotal = (s?.saved_amount ?? 0) + 280;
        const ms = s?.next_milestone;
        const msText = ms && nextTotal >= ms.threshold_inr
          ? `and unlocks ${ms.title}!`
          : ms
            ? `bringing you closer to ${ms.title}.`
            : "— 100% funded!";
        return `Taking the ₹40 bus instead of the ₹320 cab saves ₹280, lifting your total to ${fmtInr(nextTotal)} ${msText}`;
      },
    },
  };

  let appState = null;
  let selectedStagePreview = null;
  let pendingConfirmAction = null;
  let currentAsk = {
    utterance: "₹500 ka order karun?",
    persona: "hype",
    language: "hi-IN",
    save_amount: 250,
    spend_amount: 500,
    primary_cta_label: "आज घर पर खाना बनाऊँगा",
    reply_text: "",
    spoken_audio_base64: "",
    has_live_response: false,
  };
  let currentAudioUrl = null;
  let currentAudioEl = null;
  let mediaRecorder = null;
  let recordedChunks = [];
  let isRecording = false;
  let quizQuestions = [];
  let quizAnswers = [];
  let authMode = "login";

  const telemetry = {
    chat: null,
    tts: null,
    stt: null,
    doc: null,
    mcp: null,
  };

  function renderTelemetry() {
    let verifiedCount = 0;
    if (telemetry.chat) {
      verifiedCount++;
      $("proofChatVal").textContent = telemetry.chat;
    }
    if (telemetry.tts) {
      verifiedCount++;
      $("proofTtsVal").textContent = telemetry.tts;
    }
    if (telemetry.stt) {
      verifiedCount++;
      $("proofSttVal").textContent = telemetry.stt;
    }
    if (telemetry.doc) {
      verifiedCount++;
      $("proofDocVal").textContent = telemetry.doc;
    }
    if (telemetry.mcp) {
      verifiedCount++;
      $("proofMcpVal").textContent = telemetry.mcp;
    }
    $("proofStatusBadge").textContent = verifiedCount > 0 ? verifiedCount + " Live Verified" : "Ready";
  }

  function showToast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.remove("hidden");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.add("hidden"), 2800);
  }

  function switchTab(tab) {
    document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
    const target = $("screen-" + tab);
    if (target) {
      target.classList.add("active");
      target.querySelector(".screen-scroll")?.scrollTo(0,0);
      target.tabIndex = -1;
      target.focus({preventScroll:true});
    }
    if (tab === "activity") loadEntries();
    document.querySelectorAll(".nav-item").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === tab);
      if (b.dataset.tab === tab) b.setAttribute("aria-current","page");
      else b.removeAttribute("aria-current");
    });
    if (tab === "ask" && !currentAsk.has_live_response) {
      syncAskDefaultsForLanguage($("askLangSelect").value || "hi-IN");
    }
  }

  function formatCountdown(iso) {
    const ms = new Date(iso).getTime() - Date.now();
    if (isNaN(ms) || ms <= 0) return "Ready to bank!";
    const hrs = Math.floor(ms / 3600000);
    const mins = Math.floor((ms % 3600000) / 60000);
    return hrs + "h " + mins + "m left";
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Preset decisions can bypass /ask. Keep the explicit demo language across
  // reloads of this tab, without affecting a new demo or personal profile.
  const demoLanguageKey = isDemoMode ? "lekha_lang_" + getGuestKey() : "";
  let selectedAskLanguage = "";
  if (demoLanguageKey) {
    try {
      const stored = sessionStorage.getItem(demoLanguageKey);
      if ([...$("askLangSelect").options].some(opt => opt.value === stored)) selectedAskLanguage = stored;
    } catch {}
  }
  function syncAskDefaultsForLanguage(lang) {
    const preset = LANG_PRESETS[lang] || LANG_PRESETS["en-IN"];
    currentAsk.language = lang;
    currentAsk.utterance = preset.utterance;
    currentAsk.save_amount = lang === "hi-IN" ? 250 : 280;
    currentAsk.spend_amount = lang === "hi-IN" ? 500 : 320;
    currentAsk.decision_type = "saving";
    currentAsk.primary_cta_label = preset.cta;

    $("askUtteranceText").textContent = "“" + preset.utterance + "”";
    if (!appState) {
      $("buddyReplyText").textContent = "Loading your goal progress…";
      $("buddyImpactPill").textContent = "Syncing your goal…";
      $("askPrimaryCta").textContent = preset.cta;
      $("askPrimaryCta").disabled = true;
      return;
    }

    $("buddyReplyText").textContent = preset.defaultReply(appState);
    $("askPrimaryCta").textContent = preset.cta;
    $("askPrimaryCta").disabled = false;

    const curSaved = Number.isFinite(Number(appState.saved_amount))
      ? Math.max(0, Math.round(Number(appState.saved_amount)))
      : 0;
    const ms = appState.next_milestone;
    if (ms) {
      const nextTotal = curSaved + currentAsk.save_amount;
      $("buddyImpactPill").textContent =
        nextTotal >= ms.threshold_inr
          ? "Unlocks " + ms.title + " (" + fmtInr(ms.threshold_inr) + ")!"
          : fmtInr(Math.max(0, ms.threshold_inr - nextTotal)) + " to " + ms.title;
    } else {
      $("buddyImpactPill").textContent = "100% Goal Funded!";
    }

    if (appState.set_aside_enabled) {
      const dinner = lang === "hi-IN";
      currentAsk.is_saving = true;
      currentAsk.comparison_meta = dinner ? {is_comparison:false} : {is_comparison:true,cheap_amount:40};
      $("buddyReplyText").textContent = dinner ? "घर पर खाने से ₹250 कम खर्च हो सकते हैं। आप तय करें कि कितने अलग रखने हैं।"
        : lang === "mr-IN" ? "कॅबऐवजी बसने गेल्यास ₹280 कमी खर्च होतील. किती बाजूला ठेवायचे ते तुम्ही ठरवा."
        : "The bus costs ₹280 less than the cab. You choose how much to set aside.";
      $("buddyImpactPill").textContent = fmtInr(curSaved);
      window.LekhaSetAside?.onAskResult?.(currentAsk);
    }
    const pillsWrap = document.querySelector(".quick-prompts");
    if (pillsWrap) {
      pillsWrap.innerHTML = "";
      preset.prompts.forEach((p, idx) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "prompt-pill" + (idx === 0 ? " active" : "");
        b.dataset.prompt = p.text;
        b.textContent = p.label;
        b.addEventListener("click", () => {
          pillsWrap.querySelectorAll(".prompt-pill").forEach((x) => x.classList.remove("active"));
          b.classList.add("active");
          askBuddy(p.text, true);
        });
        pillsWrap.appendChild(b);
      });
    }
  }

  function renderState(s) {
    if (!s) return;
    appState = s;
    document.dispatchEvent(new CustomEvent("lekha:state"));

    document.body.classList.add("ready");
    $("homeProgressFill").parentElement.setAttribute("aria-valuenow",String(Math.min(100,s.progress_pct)));
    if ($("screen-activity").classList.contains("active")) loadEntries();
    // Header & Home
    $("streakCount").textContent = s.streak_days + (s.streak_days === 1 ? " day" : " days");
    $("homeGoalName").textContent = s.goal_name;
    $("homeSavedAmt").textContent = fmtInr(s.saved_amount);
    $("homeTargetAmt").textContent = "of " + fmtInr(s.goal_target);
    $("homeProgressFill").style.width = Math.min(100, s.progress_pct) + "%";
    $("homeXpTag").textContent = s.xp + " XP";

    const curStage = s.current_island || s.milestones?.[0];
    if (curStage) {
      $("homeHeroImg").src = curStage.image;
      $("homeHeroImg").alt = curStage.title + " · " + s.goal_name;
      $("homeStageChip").textContent = "Stage " + curStage.stage + " · " + curStage.title;
    }

    if ($("islandTabLabel")) {
      $("islandTabLabel").textContent = "Goals";
    }
    if ($("celebVisitIslandBtn")) {
      $("celebVisitIslandBtn").textContent = "Visit " + (s.world_nav_label || "My World").toLowerCase();
    }

    if (s.next_milestone) {
      $("homeNextUnlockHint").innerHTML =
        "<strong>" + fmtInr(s.next_milestone.remaining_inr) + "</strong> more to unlock <strong>" + escapeHtml(s.next_milestone.title) + "</strong>";
    } else {
      $("homeNextUnlockHint").innerHTML = "<strong>100% funded!</strong> " + escapeHtml(s.goal_name) + " unlocked!";
    }

    // Active Mission (persists completion cleanly — never resurrects completed mission)
    const m = s.active_mission;
    if (m) {
      $("missionTitle").textContent = m.title;
      $("missionDesc").textContent = m.description;
      $("takeChallengeBtn").textContent = "Take the challenge (" + fmtInr(m.save_amount) + ")";
      $("takeChallengeBtn").dataset.completedState = "0";
      $("rerollMissionBtn").textContent = "Give me another";
    } else {
      $("missionTitle").textContent = "Today's missions completed ✓";
      $("missionDesc").textContent =
        "You finished " + (s.completed_missions_count || 1) + " mission" + ((s.completed_missions_count || 1) === 1 ? "" : "s") + " towards " + s.goal_name + "!";
      $("takeChallengeBtn").textContent = "Generate next mission";
      $("takeChallengeBtn").dataset.completedState = "1";
      $("rerollMissionBtn").textContent = "Pick a fresh mission";
    }

    // Pending Commitments (₹0 credited until explicitly confirmed)
    const pending = s.pending_commitments || [];
    const pWrap = $("pendingCommitmentsWrap");
    const pList = $("pendingCommitmentsList");
    if (pending.length > 0) {
      pWrap.classList.remove("hidden");
      pList.innerHTML = "";
      pending.forEach((c) => {
        const card = document.createElement("div");
        card.className = "pending-commit-card";
        card.innerHTML =
          '<div class="pending-commit-info">' +
          '<div class="pending-commit-title">' + escapeHtml(c.source) + "</div>" +
          '<div class="pending-commit-sub">' + fmtInr(c.amount) + " · ₹0 credited yet</div>" +
          "</div>" +
          '<div class="pending-commit-actions">' +
          '<button type="button" class="mini-pill-btn cmt-confirm-btn">Confirm</button>' +
          '<button type="button" class="wish-bought-btn cmt-dismiss-btn" style="padding:5px 9px">✕</button>' +
          "</div>";
        card.querySelector(".cmt-confirm-btn").addEventListener("click", () => {
          openConfirmSaveModal({
            amount: Number(c.amount),
            source: c.source,
            missionId: c.mission_id || null,
            commitmentId: c.id,
          });
        });
        card.querySelector(".cmt-dismiss-btn").addEventListener("click", async () => {
          try {
            const res = await api("/api/buddy/commitment/" + encodeURIComponent(c.id), { method: "DELETE" });
            if (res.state) renderState(res.state);
            showToast("Reminder dismissed");
          } catch (e) {
            showToast(e.message);
          }
        });
        pList.appendChild(card);
      });
    } else {
      pWrap.classList.add("hidden");
      pList.innerHTML = "";
    }

    // Sync Ask Buddy preferences & dynamic milestone hint
    const activeLang = selectedAskLanguage || s.language;
    if (activeLang && $("askLangSelect").value !== activeLang) {
      $("askLangSelect").value = activeLang;
      currentAsk.language = activeLang;
    }
    if (!currentAsk.has_live_response) {
      syncAskDefaultsForLanguage($("askLangSelect").value || s.language || "hi-IN");
    }

    // My Island
    $("islandSubhead").textContent = s.goal_name + " · Stage " + (curStage?.stage || 1);
    $("islandXpPill").textContent = s.xp + " XP";
    $("islandPctLabel").textContent = s.progress_pct + "% funded";

    if (selectedStagePreview && !(s.milestones || []).some((ms) => ms.id === selectedStagePreview.id && ms.unlocked === selectedStagePreview.unlocked)) {
      selectedStagePreview = null;
    }
    const preview = selectedStagePreview || curStage;
    if (preview) {
      $("islandPreviewImg").src = preview.image;
      $("islandPreviewBadge").textContent = preview.unlocked !== false ? preview.badge : "Locked · " + fmtInr(preview.remaining_inr) + " to go";
      $("islandPreviewTitle").textContent = preview.title;
      $("islandPreviewDesc").textContent = preview.description;
    }

    const track = $("milestoneTrack");
    track.innerHTML = "";
    (s.milestones || []).forEach((ms) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "milestone-card " + (ms.unlocked ? "unlocked" : "locked");
      btn.innerHTML =
        '<div class="milestone-pct">' + (ms.unlocked ? "✓ UNLOCKED" : ms.pct + "% GOAL") + "</div>" +
        '<div class="milestone-name">' + escapeHtml(ms.title) + "</div>" +
        '<div class="milestone-sub">' + (ms.unlocked ? "Tap to view" : fmtInr(ms.remaining_inr) + " left") + "</div>";
      btn.addEventListener("click", () => {
        selectedStagePreview = ms;
        $("islandPreviewImg").src = ms.image;
        $("islandPreviewBadge").textContent = ms.unlocked ? ms.badge : "Locked · " + fmtInr(ms.remaining_inr) + " to go";
        $("islandPreviewTitle").textContent = ms.title;
        $("islandPreviewDesc").textContent = ms.description;
      });
      track.appendChild(btn);
    });

    // Update personalised /app desktop sidebar when present
    if ($("sidebarGoalName")) {
      $("sidebarGoalName").textContent = s.goal_name;
      $("sidebarWorldBadge").textContent = (s.world_emoji || "🌰") + " " + (s.world_label || "Savings World");
      $("sidebarGoalSummary").textContent =
        fmtInr(s.saved_amount) + " of " + fmtInr(s.goal_target) + " (" + s.progress_pct + "%) · " + s.xp + " XP · " + s.streak_days + "-day streak";
    }
    if ($("islandTrackHeading")) {
      $("islandTrackHeading").textContent = (s.world_label || "Goal") + " Evolution";
    }

    // Searchable Savings History Ledger
    renderSavingsHistory(s);

    // Stamp Passport
    const stamps = s.stamps || [];
    const unlockedCount = stamps.filter((st) => st.unlocked).length;
    $("stampCountLabel").textContent = unlockedCount + " / " + stamps.length + " collected";
    const sGrid = $("stampGrid");
    sGrid.innerHTML = "";
    stamps.forEach((st) => {
      const div = document.createElement("div");
      div.className = "stamp-tile " + (st.unlocked ? "unlocked" : "locked");
      div.title = st.desc;
      div.innerHTML = '<span class="stamp-ico">' + st.icon + '</span><span class="stamp-name">' + escapeHtml(st.name) + "</span>";
      sGrid.appendChild(div);
    });

    // 48h Wishlist Vault
    const wList = $("wishlistList");
    wList.innerHTML = "";
    const wishes = s.wishlist || [];
    if (wishes.length === 0) {
      wList.innerHTML = '<div class="wish-card"><div class="wish-item">No impulses parked yet. Ask Buddy before buying!</div></div>';
    } else {
      wishes.forEach((w) => {
        const card = document.createElement("div");
        card.className = "wish-card";
        if (w.status === "cooling") {
          card.innerHTML =
            '<div class="wish-top"><div><div class="wish-item">' + escapeHtml(w.item) + '</div><div class="milestone-sub">' + fmtInr(w.amount_inr) + '</div></div><span class="wish-timer">⏳ ' + formatCountdown(w.expires_at) + "</span></div>" +
            '<div class="wish-actions"><button type="button" class="wish-bank-btn">Didn\'t Buy — Bank ' + fmtInr(w.amount_inr) + '</button><button type="button" class="wish-bought-btn">Bought it</button></div>';
          card.querySelector(".wish-bank-btn").addEventListener("click", () => {
            openConfirmSaveModal({
              amount: Number(w.amount_inr),
              source: "48h Wishlist win: " + w.item,
              wishlistId: w.id,
            });
          });
          card.querySelector(".wish-bought-btn").addEventListener("click", () => resolveWishlist(w.id, "bought", false));
        } else {
          card.innerHTML =
            '<div class="wish-top"><div class="wish-item">' + escapeHtml(w.item) + " (" + fmtInr(w.amount_inr) + ')</div><span class="wish-status-done">' + (w.status === "banked" ? "✅ Banked to " + escapeHtml(s.goal_name) : "Bought") + "</span></div>";
        }
        wList.appendChild(card);
      });
    }

    // Play & Hub: Quiz & Garden & Account
    $("quizBestBadge").textContent = s.quiz_attempts > 0 ? "Best: " + s.quiz_best + "/5" : "Best: —";
    $("gardenTotalBadge").textContent = fmtInr(s.garden_total_inr);
    const gList = $("gardenList");
    gList.innerHTML = "";
    (s.garden || []).forEach((g) => {
      const row = document.createElement("div");
      row.className = "garden-row";
      row.innerHTML = "<span>" + escapeHtml(g.emoji_plant || "🌱") + " " + escapeHtml(g.member_name) + "</span><span>" + fmtInr(g.contributed_amount) + "</span>";
      gList.appendChild(row);
    });

    if (s.authenticated_user) {
      $("accountStatusLine").textContent = "Signed in as " + s.authenticated_user.name + " (" + s.authenticated_user.email + ") · Synced in Cloudflare D1.";
      $("accountSignedInBox").classList.remove("hidden");
      $("accountSignedInText").textContent = "Signed in as " + s.authenticated_user.name + " (" + s.authenticated_user.email + ").";
      $("authForm").classList.add("hidden");
    } else {
      $("accountStatusLine").textContent = "Playing in instant cloud-synced guest mode (persisted in Cloudflare D1).";
      $("accountSignedInBox").classList.add("hidden");
      $("authForm").classList.remove("hidden");
    }
    window.LekhaSetAside?.onStateRendered?.(s);
    window.dispatchEvent(new CustomEvent("lekha:state-updated", {detail:s}));
  }

  function renderSavingsHistory(s) {
    const list = $("savingsHistoryList");
    const cnt = $("historyCountLabel");
    if (!list) return;
    const all = (s?.saves_history || []).filter((r) => !r.undone);
    const q = ($("historySearchInput")?.value || "").trim().toLowerCase();
    const filtered = q
      ? all.filter((r) => (r.source || "").toLowerCase().includes(q) || (r.goal_name || "").toLowerCase().includes(q))
      : all;
    if (cnt) cnt.textContent = filtered.length + (filtered.length === 1 ? " entry" : " entries");
    list.innerHTML = "";
    if (filtered.length === 0) {
      list.innerHTML =
        '<div class="empty-note">' +
        (q ? "No matching savings entries." : "No confirmed savings yet — confirm a mission or Ask Buddy win to record your first entry.") +
        "</div>";
      return;
    }
    filtered.forEach((row) => {
      const el = document.createElement("div");
      el.className = "history-row";
      const dateStr = row.created_at ? String(row.created_at).slice(0, 10) : "Today";
      el.innerHTML =
        '<div class="history-info">' +
        '<div class="history-title">' + escapeHtml(row.source || "Confirmed saving") + "</div>" +
        '<div class="history-meta">' + escapeHtml(dateStr) + " · " + escapeHtml(row.goal_name || s.goal_name) + "</div>" +
        "</div>" +
        '<div class="history-right">' +
        '<span class="history-amt">+' + fmtInr(row.amount_inr) + "</span>" +
        '<button type="button" class="history-act-btn edit-hist-btn" title="Edit amount">Edit</button>' +
        '<button type="button" class="history-act-btn undo-btn undo-hist-btn" title="Undo saving">Undo</button>' +
        "</div>";
      el.querySelector(".edit-hist-btn").addEventListener("click", async () => {
        const nextStr = window.prompt("Edit confirmed saving amount (₹):", String(row.amount_inr));
        if (nextStr === null) return;
        const nextAmt = Math.round(Number(nextStr));
        if (!Number.isFinite(nextAmt) || nextAmt < 1) {
          showToast("Please enter a valid rupee amount");
          return;
        }
        try {
          const res = await api("/api/buddy/history/" + encodeURIComponent(row.id), {
            method: "PATCH",
            body: JSON.stringify({ amount: nextAmt }),
          });
          if (res.state) renderState(res.state);
          showToast("Updated entry to " + fmtInr(nextAmt));
        } catch (err) {
          showToast(err.message);
        }
      });
      el.querySelector(".undo-hist-btn").addEventListener("click", async () => {
        try {
          const res = await api("/api/buddy/history/" + encodeURIComponent(row.id) + "/undo", {
            method: "POST",
          });
          if (res.state) renderState(res.state);
          showToast("Undid " + fmtInr(row.amount_inr) + " saving");
        } catch (err) {
          showToast(err.message);
        }
      });
      list.appendChild(el);
    });
  }

  function computeWrappedStats(s) {
    const w = s?.weekly_wrapped;
    const allTimeSaved = Number.isFinite(Number(s?.saved_amount)) ? Math.max(0, Math.round(Number(s.saved_amount))) : 0;
    const target = Number.isFinite(Number(s?.goal_target)) ? Math.max(500, Math.round(Number(s.goal_target))) : 10000;
    if (w && typeof w === "object") {
      return {
        weekRangeLabel: w.week_range_label || "This week",
        weeklySaved: Math.max(0, Math.round(Number(w.weekly_saved_inr ?? 0))),
        weeklyDecisions: Math.max(0, Math.round(Number(w.weekly_decisions ?? 0))),
        allTimeSaved: Math.max(0, Math.round(Number(w.all_time_saved_inr ?? allTimeSaved))),
        allTimeDecisions: Math.max(0, Math.round(Number(w.all_time_decisions ?? 0))),
        topHabit: w.weekly_top_habit || "Start your first confirmed saving",
        projectedDays: w.projected_days || "Log your first confirmed saving to unlock your pace forecast",
        target,
      };
    }

    // Fallback IST week boundary calculation if weekly_wrapped is absent
    const IST_MS = 5.5 * 3600 * 1000;
    const nowIst = new Date(Date.now() + IST_MS);
    const daysSinceMon = (nowIst.getUTCDay() + 6) % 7;
    const monMs = Date.UTC(nowIst.getUTCFullYear(), nowIst.getUTCMonth(), nowIst.getUTCDate() - daysSinceMon);
    const sunMs = monMs + 6 * 86400000;
    const weekStart = new Date(monMs).toISOString().slice(0, 10);
    const weekEnd = new Date(sunMs).toISOString().slice(0, 10);
    const activeSaves = (s?.saves_history || []).filter((r) => !r.undone);
    const weekRows = activeSaves.filter((r) => {
      const raw = String(r.created_at || "");
      const dt = new Date(raw.includes("T") ? raw : raw.replace(" ", "T") + "Z");
      if (Number.isNaN(dt.getTime())) return false;
      const d = new Date(dt.getTime() + IST_MS).toISOString().slice(0, 10);
      return d >= weekStart && d <= weekEnd;
    });
    const weeklySaved = weekRows.reduce((a, r) => a + Math.max(0, Math.round(Number(r.amount_inr || 0))), 0);
    const weeklyDecisions = weekRows.length;
    const rem = Math.max(0, target - allTimeSaved);
    const sorted = [...weekRows].sort((a, b) => Number(b.amount_inr || 0) - Number(a.amount_inr || 0));
    const topHabit =
      weeklyDecisions > 0
        ? String(sorted[0].source || "Smart saving")
        : activeSaves.length > 0
          ? "No confirmed savings yet this week"
          : "Start your first confirmed saving";
    const projectedDays =
      activeSaves.length === 0 || allTimeSaved <= 0
        ? "Log your first confirmed saving to unlock your pace forecast"
        : rem === 0
          ? "Goal 100% funded!"
          : "Keep recording savings for a pace estimate";
    return {
      weekRangeLabel: weekStart + " – " + weekEnd,
      weeklySaved,
      weeklyDecisions,
      allTimeSaved,
      allTimeDecisions: activeSaves.length,
      topHabit,
      projectedDays,
      target,
    };
  }

  // Use the same redacted fields for the modal and downloaded PNG.
  function storyFields(s,show) {
    const stats = computeWrappedStats(s);
    const week = s.set_aside_enabled && s.set_aside?.weekly;
    const total = week ? week.all_time_set_aside_inr ?? s.saved_amount : stats.allTimeSaved;
    const amount = week ? week.moved_inr : stats.weeklySaved;
    const mask = n => show ? fmtInr(n) : "Hidden";
    return { ...stats, weekAmount:mask(amount), progress:mask(total),
      heading:s.is_demo ? "My demo week" : "My week with Lekha",
      subtitle:show ? mask(total) + " of " + fmtInr(s.goal_target) : "Amounts hidden",
      habit:"Everyday choices", pace:week ? "Review the money you still have set aside." : stats.projectedDays };
  }

  function openWrappedModal() {
    if (!appState) return;
    $("wrappedShowAmountsChk").checked = false;
    renderStory();
    $("wrappedModal").classList.remove("hidden");
  }
  function renderStory(){
    const s = appState;
    if (!s) return;
    const show = $("wrappedShowAmountsChk").checked;
    const stats = storyFields(s,show);
    const curStage = s.current_island || s.milestones?.[0];
    $("wrappedPrivacyToggleWrap").classList.remove("hidden");
    window.LekhaSetAside?.enhanceWrappedModal?.(s,show);
    if ($("wrappedHeroImg") && curStage?.image) {
      $("wrappedHeroImg").src = curStage.image;
      $("wrappedHeroImg").alt = (s.world_label || "Savings World") + " illustration";
    }
    $("wrappedWorldPill").textContent = s.world_label || "Savings World";
    if ($("wrappedEyebrow")) {
      $("wrappedEyebrow").textContent = "WEEKLY POSTCARD · " + stats.weekRangeLabel;
    }
    $("wrappedPostcardTitle").textContent = stats.heading;
    $("wrappedTotalSaved").textContent = stats.weekAmount;
    $("wrappedProgressPct").textContent = stats.progress;
    $("wrappedGoalLine").textContent = stats.subtitle;
    $("wrappedDecisionsCount").textContent = String(stats.weeklyDecisions);
    $("wrappedStreakVal").textContent = s.streak_days + (s.streak_days === 1 ? " day" : " days");
    $("wrappedTopHabit").textContent = stats.habit;
    $("wrappedProjectedDays").textContent = stats.pace;
  }

  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 2) {
    const words = String(text || "").split(/\s+/);
    let line = "";
    let lines = 0;
    for (let i = 0; i < words.length; i++) {
      const test = line ? line + " " + words[i] : words[i];
      if (ctx.measureText(test).width > maxWidth && line) {
        ctx.fillText(line, x, y + lines * lineHeight);
        lines++;
        if (lines >= maxLines - 1) {
          line = words.slice(i).join(" ");
          break;
        }
        line = words[i];
      } else {
        line = test;
      }
    }
    if (line && lines < maxLines) {
      ctx.fillText(line, x, y + lines * lineHeight);
    }
  }

  async function downloadWrappedPng() {
    const s = appState;
    if (!s) return;
    const stats = storyFields(s, $("wrappedShowAmountsChk").checked);
    const curStage = s.current_island || s.milestones?.[0];
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext("2d");

    // Warm ivory postcard canvas
    ctx.fillStyle = "#FEF6EC";
    ctx.fillRect(0, 0, 1080, 1350);

    // Outer postcard frame
    ctx.fillStyle = "#FFFFFF";
    ctx.strokeStyle = "#E8D5BC";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.roundRect(56, 56, 968, 1238, 44);
    ctx.fill();
    ctx.stroke();

    // Draw actual world squirrel illustration in top banner
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(80, 80, 920, 480, 32);
    ctx.clip();
    try {
      const img = new Image();
      img.crossOrigin = "anonymous";
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = curStage?.image || "/assets/buddy/hero-goa.jpg";
      });
      const scale = Math.max(920 / img.width, 480 / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, 80 + (920 - dw) / 2, 80 + (480 - dh) / 2, dw, dh);
    } catch {
      ctx.fillStyle = "#E7F6E8";
      ctx.fillRect(80, 80, 920, 480);
    }
    const grad = ctx.createLinearGradient(0, 360, 0, 560);
    grad.addColorStop(0, "rgba(254, 246, 236, 0)");
    grad.addColorStop(1, "rgba(255, 255, 255, 0.96)");
    ctx.fillStyle = grad;
    ctx.fillRect(80, 360, 920, 200);
    ctx.restore();

    // Pills on banner
    ctx.fillStyle = "rgba(254,246,236,0.95)";
    ctx.beginPath();
    ctx.roundRect(108, 108, 310, 52, 26);
    ctx.fill();
    ctx.fillStyle = "#0E6B5E";
    ctx.font = "bold 24px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("lekha · bachat buddy", 136, 142);

    ctx.fillStyle = "#0E6B5E";
    ctx.beginPath();
    ctx.roundRect(690, 108, 282, 52, 26);
    ctx.fill();
    ctx.fillStyle = "#FEF6EC";
    ctx.font = "bold 22px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(String(s.world_label || "Savings World").slice(0, 20), 716, 141);

    // Eyebrow & Title
    ctx.fillStyle = "#EE7B24";
    ctx.font = "bold 24px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("WEEKLY POSTCARD · " + String(stats.weekRangeLabel || "THIS WEEK").toUpperCase(), 96, 610);

    ctx.fillStyle = "#0E6B5E";
    ctx.font = "bold 56px 'Fredoka', sans-serif";
    ctx.fillText(stats.heading, 96, 678);

    ctx.fillStyle = "#496961";
    ctx.font = "600 28px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(stats.subtitle, 96, 728);

    // 4 Editorial metrics
    const metrics = [
      { label: "RECORDED THIS WEEK", val: stats.weekAmount },
      { label: "ALL-TIME PROGRESS", val: stats.progress },
      { label: "DECISIONS THIS WEEK", val: String(stats.weeklyDecisions) },
      { label: "ACTIVE STREAK", val: s.streak_days + (s.streak_days === 1 ? " day" : " days") },
    ];
    metrics.forEach((m, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const bx = 96 + col * 452;
      const by = 768 + row * 144;
      ctx.fillStyle = "#FEF6EC";
      ctx.strokeStyle = "#EBDCC8";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(bx, by, 436, 124, 24);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#5C7670";
      ctx.font = "bold 20px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(m.label, bx + 26, by + 44);
      ctx.fillStyle = "#0E6B5E";
      ctx.font = "bold 42px 'Fredoka', sans-serif";
      ctx.fillText(m.val, bx + 26, by + 98);
    });

    // Seafoam highlight band
    ctx.fillStyle = "#E7F6E8";
    ctx.beginPath();
    ctx.roundRect(96, 1072, 888, 150, 26);
    ctx.fill();
    ctx.fillStyle = "#496961";
    ctx.font = "bold 20px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("WEEKLY REFLECTION", 126, 1112);
    ctx.fillStyle = "#0E6B5E";
    ctx.font = "bold 26px 'Plus Jakarta Sans', sans-serif";
    wrapCanvasText(ctx, stats.habit + " · " + stats.pace, 126, 1154, 828, 34, 2);

    ctx.fillStyle = "#5C7670";
    ctx.font = "600 22px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("Little saves. Big dreams. · lekha.ranjeetrdhumal.workers.dev", 96, 1268);

    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = "lekha-money-wrapped-postcard.png";
    a.click();
    showToast("Downloaded Illustrated Postcard PNG!");
  }

  // 2-Step Savings Confirmation Modal (Visual Comparison + Editable Amount)
  function validDecisionAmount(){
    const amount = $("confirmAmountInput").valueAsNumber;
    return Number.isSafeInteger(amount) && amount >= 1 && amount <= 1000000;
  }

  function syncConfirmModalAmount(rawAmt) {
    $("confirmSaveCheckbox").checked = false;
    $("confirmSaveSubmitBtn").disabled = true;
    $("savePendingCommitmentBtn").disabled = !validDecisionAmount();
    const cleanAmt = Math.max(1, Math.min(1000000, Math.round(Number(rawAmt || 1))));
    if (pendingConfirmAction) pendingConfirmAction.amount = cleanAmt;
    const goalName = appState?.goal_name || "your savings goal";
    const curSaved = Math.max(0, Math.round(Number(appState?.saved_amount || 0)));
    const target = Math.max(500, Math.round(Number(appState?.goal_target || 10000)));
    const nextSaved = curSaved + cleanAmt;
    const nextPct = Math.min(100, Math.round((nextSaved / target) * 1000) / 10);

    $("confirmSavePrompt").innerHTML =
      "Have you actually set aside <strong>" + fmtInr(cleanAmt) + "</strong> towards <strong>" + escapeHtml(goalName) + "</strong>?";
    $("confirmSaveCheckLabel").textContent =
      "Yes, I actually set aside " + fmtInr(cleanAmt);
    $("confirmSaveSubmitBtn").textContent = "Confirm " + fmtInr(cleanAmt) + " saved ✓";

    if (appState?.set_aside_enabled) {
      $("confirmSaveTitle").textContent = "Review your choice";
      $("confirmSavePrompt").textContent = "How much less did you spend? You can record money set aside separately.";
      document.querySelector('label[for="confirmAmountInput"]').textContent = "Amount spent less (₹)";
      document.querySelector(".confirm-amount-wrap small").textContent = "Logging this decision does not change the balance.";
      $("confirmSaveCheckLabel").textContent = "I spent " + fmtInr(cleanAmt) + " less";
      $("confirmSaveSubmitBtn").textContent = "Log decision";
    }
    if ($("confirmCompareDeltaVal")) {
      $("confirmCompareDeltaVal").textContent = "+" + fmtInr(cleanAmt);
    }
    if ($("confirmPreviewBalance")) {
      $("confirmPreviewBalance").textContent =
        (appState?.set_aside_enabled ? "If set aside: " : "Balance: ") + fmtInr(curSaved) + " → " + fmtInr(nextSaved) + " (" + nextPct + "%)";
    }
    if ($("confirmPreviewBarFill")) {
      $("confirmPreviewBarFill").style.width = Math.max(4, Math.min(100, nextPct)) + "%";
    }
    if ($("confirmPreviewMilestone")) {
      const milestones = appState?.milestones || [];
      const nextMs = milestones.find((m) => m.pct > 0 && nextSaved < m.threshold_inr);
      if (nextMs) {
        const rem = Math.max(0, nextMs.threshold_inr - nextSaved);
        $("confirmPreviewMilestone").textContent = fmtInr(rem) + " left to " + nextMs.title;
      } else {
        $("confirmPreviewMilestone").textContent = goalName + " 100% funded!";
      }
    }
  }

  function openConfirmSaveModal({ amount, source, missionId = null, wishlistId = null, commitmentId = null, comparison = null }) {
    const cleanAmt = Number(amount);
    if (!Number.isSafeInteger(cleanAmt) || cleanAmt < 1 || cleanAmt > 1000000) {
      showToast("Enter a positive whole amount up to ₹10,00,000.");
      return;
    }
    pendingConfirmAction = { amount: cleanAmt, source, missionId, wishlistId, commitmentId };
    $("confirmSaveSource").textContent = source || "Confirmed saving";

    const cmpBox = $("confirmCompareBox");
    if (cmpBox) {
      if (comparison && comparison.expensive_amount > 0) {
        cmpBox.classList.remove("hidden");
        $("confirmCompareLeftKicker").textContent = comparison.is_comparison ? "Skipped option" : "Planned spend";
        $("confirmCompareLeftVal").textContent = comparison.expensive_label || fmtInr(comparison.expensive_amount);
        $("confirmCompareRightKicker").textContent = comparison.is_comparison ? "Smarter choice" : "Alternative";
        $("confirmCompareRightVal").textContent = comparison.cheap_label || fmtInr(comparison.cheap_amount);
        $("confirmCompareDeltaVal").textContent = "+" + fmtInr(cleanAmt);
      } else {
        cmpBox.classList.add("hidden");
      }
    }

    if ($("confirmAmountInput")) {
      $("confirmAmountInput").value = String(cleanAmt);
    }
    syncConfirmModalAmount(cleanAmt);
    $("confirmSaveCheckbox").checked = false;
    $("confirmSaveSubmitBtn").disabled = true;
    $("savePendingCommitmentBtn").classList.toggle("hidden", Boolean(commitmentId || wishlistId));
    $("confirmSaveModal").classList.remove("hidden");
  }

  function launchConfetti() {
    const canvas = $("confettiCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
    const colors = ["#0E6B5E", "#F48C37", "#F25F5C", "#48B5A3", "#FFD166", "#FF9F68"];
    const pieces = Array.from({ length: 65 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      w: 6 + Math.random() * 6,
      h: 10 + Math.random() * 6,
      vx: (Math.random() - 0.5) * 3.2,
      vy: 2.6 + Math.random() * 3.4,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
    let frames = 0;
    function tick() {
      frames++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (frames < 130) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(tick);
  }

  function showCelebration(res) {
    if (!res || !res.state) return;
    const s = res.state;
    if (s.set_aside_enabled && res.save_id) {
      currentAsk.has_live_response = false;
      renderState(s);
      window.LekhaSetAside?.openSetAsideConfirmSheet({ decisionId:res.save_id, amount:res.amount_saved, goalName:s.goal_name });
      return;
    }
    selectedStagePreview = res.unlocked_milestone || s.current_island;
    currentAsk.has_live_response = false;
    renderState(s);

    $("celebHeadline").textContent = res.celebration_headline || "Awesome save!";
    $("celebSubhead").textContent = res.celebration_subhead || fmtInr(res.amount_saved) + " confirmed";
    $("celebIslandImg").src = res.island_image || s.current_island?.image || "/assets/buddy/island-hut.jpg";
    $("celebBadge").textContent = res.badge_text || "Milestone progress";
    $("celebSavedAmt").textContent = fmtInr(s.saved_amount);
    $("celebTargetAmt").textContent = "of " + fmtInr(s.goal_target);
    $("celebPctLabel").textContent = Math.round(s.progress_pct) + "%";

    const stampEl = $("celebStampToast");
    if (res.stamp_earned) {
      stampEl.textContent = res.stamp_earned.icon + " Stamp unlocked: " + res.stamp_earned.name + "!";
      stampEl.classList.remove("hidden");
    } else {
      stampEl.classList.add("hidden");
    }

    const nextEl = $("celebNextMilestoneNote");
    if (nextEl) {
      nextEl.textContent = s.next_milestone
        ? "Next milestone: " + s.next_milestone.title + " at " + fmtInr(s.next_milestone.threshold_inr) + " (" + fmtInr(s.next_milestone.remaining_inr) + " to go)"
        : "🎉 All " + (s.goal_name || "goal") + " milestones unlocked!";
    }

    const bar = $("celebProgressFill");
    bar.style.transition = "none";
    bar.style.width = Math.min(100, res.previous_pct ?? s.progress_pct) + "%";

    $("celebrationModal").classList.remove("hidden");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        bar.style.transition = "width 0.85s cubic-bezier(0.22, 1, 0.36, 1)";
        bar.style.width = Math.min(100, s.progress_pct) + "%";
      });
    });
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) launchConfetti();
  }

  async function executeConfirmedSave(action) {
    try {
      if (action.wishlistId) {
        await resolveWishlist(action.wishlistId, "banked", true);
        return;
      }
      const res = await api("/api/buddy/save", {
        method: "POST",
        body: JSON.stringify({
          confirmed: true,
          amount: action.amount,
          source: action.source,
          mission_id: action.missionId,
          commitment_id: action.commitmentId,
        }),
      });
      showCelebration(res);
    } catch (e) {
      showToast("Could not confirm save: " + e.message);
    }
  }

  async function resolveWishlist(id, status, confirmed = false) {
    try {
      const res = await api("/api/buddy/wishlist/" + encodeURIComponent(id), {
        method: "PATCH",
        body: JSON.stringify({ status, confirmed }),
      });
      if (status === "banked" && res.celebration_headline) {
        showCelebration(res);
      } else if (res.state) {
        renderState(res.state);
        showToast("Updated wishlist item");
      }
    } catch (e) {
      showToast(e.message);
    }
  }

  // Ask Buddy audio playback (real Sarvam Bulbul v3 base64 WAV)
  function playBuddyAudio(b64, fallbackText) {
    const wave = $("soundwave");
    if (currentAudioEl) {
      try { currentAudioEl.pause(); } catch {}
    }
    if (currentAudioUrl) {
      URL.revokeObjectURL(currentAudioUrl);
      currentAudioUrl = null;
    }

    if (b64 && b64.length > 40) {
      try {
        const bin = atob(b64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        const blob = new Blob([bytes], { type: "audio/wav" });
        currentAudioUrl = URL.createObjectURL(blob);
        currentAudioEl = new Audio(currentAudioUrl);
        wave.classList.add("active");
        currentAudioEl.onended = () => wave.classList.remove("active");
        currentAudioEl.onerror = () => wave.classList.remove("active");
        currentAudioEl.play().catch(() => wave.classList.remove("active"));
        return;
      } catch {}
    }

    if ("speechSynthesis" in window && fallbackText) {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(fallbackText);
        u.lang = currentAsk.language || "en-IN";
        u.onstart = () => wave.classList.add("active");
        u.onend = () => wave.classList.remove("active");
        window.speechSynthesis.speak(u);
      } catch {}
    }
  }

  function setAskLoading(loading) {
    const cta = $("askPrimaryCta");
    const park = $("askLockWishlistBtn");
    const later = $("askDecideLaterBtn");
    const langSel = $("askLangSelect");
    const sendBtn = document.querySelector("#askTextForm .btn-send");
    if (cta) cta.disabled = loading;
    if (park) park.disabled = loading;
    if (later) later.disabled = loading;
    if (langSel) langSel.disabled = loading;
    if (sendBtn) sendBtn.disabled = loading;
    document.querySelectorAll(".persona-chip").forEach((b) => { b.disabled = loading; });
    if (loading) {
      if (cta) cta.textContent = "Buddy is calculating…";
      if ($("buddyExtraCostBadge")) $("buddyExtraCostBadge").classList.add("hidden");
    }
  }

  async function askBuddy(utterance, autoSpeak = false) {
    const clean = String(utterance || currentAsk.utterance).trim();
    if (!clean) return;
    if (window.lekhaRoute?.(clean, "ask",autoSpeak)) return;
    currentAsk.utterance = clean;
    $("askUtteranceText").textContent = "“" + clean + "”";
    $("buddyReplyText").textContent = "Buddy is thinking with Sarvam AI…";
    $("buddyImpactPill").textContent = "…";
    $("buddyLiveBadge").classList.add("hidden");
    $("soundwave").classList.add("active");
    setAskLoading(true);

    try {
      const res = await api("/api/buddy/ask", {
        method: "POST",
        body: JSON.stringify({
          text: clean,
          persona: currentAsk.persona,
          explicit_language: Boolean(selectedAskLanguage),
          language: $("askLangSelect").value || "en-IN",
        }),
      });
      currentAsk = { ...currentAsk, ...res, has_live_response: true };
      if (res.language && $("askLangSelect").value !== res.language) {
        $("askLangSelect").value = res.language;
      }
      $("buddyReplyText").textContent = res.reply_text;
      $("buddyImpactPill").textContent = res.goal_impact_text || "Save " + fmtInr(res.save_amount);
      $("askPrimaryCta").textContent = res.primary_cta_label || "Save " + fmtInr(res.save_amount);
      window.LekhaSetAside?.onAskResult?.(res);

      const extraBadge = $("buddyExtraCostBadge");
      if (extraBadge) {
        if (res.decision_type === "extra_cost" && res.extra_cost_amount > 0) {
          extraBadge.textContent = "⚠️ Extra spend: " + fmtInr(res.extra_cost_amount) + " (not a saving)";
          extraBadge.classList.remove("hidden");
        } else {
          extraBadge.classList.add("hidden");
        }
      }

      const badge = $("buddyLiveBadge");
      if (res.sarvam_live) {
        badge.textContent = "⚡ Sarvam 105B · " + res.chat_latency_ms + "ms";
        badge.classList.remove("hidden");
        telemetry.chat = "✓ Live (" + res.chat_latency_ms + "ms · " + res.language + ")";
      } else {
        badge.textContent = "Fallback (" + (res.fallback_reason || "offline") + ")";
        badge.classList.remove("hidden");
      }
      if (res.audio_bytes_len > 0) {
        telemetry.tts = "✓ " + Math.round(res.audio_bytes_len / 1024) + " KB WAV (" + res.tts_latency_ms + "ms)";
      }
      renderTelemetry();

      if (autoSpeak && res.spoken_audio_base64) {
        playBuddyAudio(res.spoken_audio_base64, res.reply_text);
      }
    } catch (e) {
      $("buddyReplyText").textContent = "Couldn't reach Sarvam right now — please tap Ask again.";
      $("askPrimaryCta").textContent = "Try asking Buddy again";
      showToast("Error: " + e.message);
    } finally {
      $("soundwave").classList.remove("active");
      setAskLoading(false);
      const canRecord =
        Number(currentAsk.save_amount) > 0 &&
        currentAsk.decision_type !== "no_difference" &&
        currentAsk.decision_type !== "needs_clarification";
      if ($("askPrimaryCta")) $("askPrimaryCta").disabled = !canRecord;
    }
  }

  // Mic Recording -> /api/stt (Sarvam Saaras)
  async function toggleMic() {
    const btn = $("askMicBtn");
    const lbl = $("askMicLabel");
    if (isRecording && mediaRecorder) {
      mediaRecorder.stop();
      isRecording = false;
      btn.classList.remove("recording");
      lbl.textContent = "Transcribing…";
      $("soundwave").classList.remove("active");
      return;
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      showToast("Mic not supported here — tap Type or a quick prompt!");
      $("askTextForm").classList.remove("hidden");
      $("askTextInput").focus();
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recordedChunks = [];
      const mimeType = MediaRecorder.isTypeSupported("audio/webm") ? "audio/webm" : "audio/mp4";
      mediaRecorder = new MediaRecorder(stream, { mimeType });
      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) recordedChunks.push(e.data);
      };
      mediaRecorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(recordedChunks, { type: mimeType });
        const fd = new FormData();
        fd.append("audio", blob, mimeType.includes("mp4") ? "voice.m4a" : "voice.webm");
        const t0 = Date.now();
        try {
          const stt = await api("/api/stt", { method: "POST", body: fd });
          lbl.textContent = "Tap to speak";
          if (stt.transcript) {
            telemetry.stt = "✓ Transcribed (" + (Date.now() - t0) + "ms)";
            renderTelemetry();
            await askBuddy(stt.transcript, true);
          } else {
            showToast("Didn't catch that — try again or tap a prompt");
          }
        } catch {
          lbl.textContent = "Tap to speak";
          showToast("Voice transcription busy — try typing!");
        }
      };
      mediaRecorder.start();
      isRecording = true;
      btn.classList.add("recording");
      lbl.textContent = "Stop & ask";
      $("soundwave").classList.add("active");
    } catch {
      showToast("Mic permission denied — tap Type or a quick prompt");
      $("askTextForm").classList.remove("hidden");
    }
  }

  // Weekly Money IQ Quiz
  async function startQuiz() {
    try {
      const res = await api("/api/buddy/quiz/generate", { method: "POST" });
      quizQuestions = res.questions || [];
      quizAnswers = new Array(quizQuestions.length).fill(-1);
      renderQuizStep(0);
    } catch (e) {
      showToast(e.message);
    }
  }

  function renderQuizStep(idx) {
    const box = $("quizBody");
    const q = quizQuestions[idx];
    if (!q) return;
    box.innerHTML =
      '<div class="section-note" style="margin-bottom:6px">Question ' + (idx + 1) + " of " + quizQuestions.length + "</div>" +
      '<p class="quiz-q">' + escapeHtml(q.question) + "</p>" +
      '<div class="quiz-options" id="quizOpts"></div>';
    const opts = box.querySelector("#quizOpts");
    q.options.forEach((opt, oi) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "quiz-opt-btn";
      b.textContent = opt;
      b.addEventListener("click", async () => {
        quizAnswers[idx] = oi;
        if (idx + 1 < quizQuestions.length) {
          renderQuizStep(idx + 1);
        } else {
          await submitQuiz();
        }
      });
      opts.appendChild(b);
    });
  }

  async function submitQuiz() {
    try {
      const res = await api("/api/buddy/quiz/submit", {
        method: "POST",
        body: JSON.stringify({ answers: quizAnswers }),
      });
      if (res.state) renderState(res.state);
      const box = $("quizBody");
      box.innerHTML =
        '<div style="background:#fff;border-radius:16px;padding:12px;margin-bottom:10px">' +
        "<strong>You scored " + res.score + "/" + res.total + " · +" + res.xp_earned + " XP!</strong>" +
        (res.stamp_earned ? '<div style="color:#0E6B5E;font-weight:700;margin-top:4px">' + res.stamp_earned.icon + " Unlocked " + escapeHtml(res.stamp_earned.name) + " stamp!</div>" : "") +
        "</div>" +
        '<button type="button" class="btn-primary btn-full" id="retakeQuizBtn">Play Again</button>';
      box.querySelector("#retakeQuizBtn").addEventListener("click", startQuiz);
      showToast("Money IQ Quiz: " + res.score + "/" + res.total + "!");
    } catch (e) {
      showToast(e.message);
    }
  }

  function resetDemo() {
    if (!isDemoMode) return;
    if (!confirm("Start a new sample at ₹4,750? This browser will leave the current demo. Your personal goal stays unchanged.")) return;
    localStorage.setItem("lekha_demo_key","demo:" + crypto.randomUUID());
    location.reload();
  }

  let entryRequest = 0;
  async function loadEntries(){
    const version = ++entryRequest;
    const rows = $("recentRows");
    $("recentVoice").classList.toggle("hidden",!appState?.voice_entries_enabled);
    rows.replaceChildren();
    if (!appState?.voice_entries_enabled) return;
    rows.textContent = "Loading entries…";
    try {
      const entries = appState.voice_entries ?? (await api("/api/voice/entries")).entries;
      if (version !== entryRequest) return;
      rows.textContent = entries.length ? "" : "Add your first entry from Today.";
      for (const entry of entries){
        const row = document.createElement("div");
        row.className = "entry-row";
        const label = document.createElement("span"), price = document.createElement("strong");
        label.textContent = [entry.entry_date,entry.category,entry.entry_type].filter(Boolean).join(" · ").replaceAll("_"," ");
        price.textContent = (entry.amount_paise / 100).toLocaleString("en-IN",{style:"currency",currency:"INR"});
        row.append(label,price);
        rows.append(row);
      }
    } catch { if (version === entryRequest) rows.textContent = "Couldn’t load recent entries. Tap Activity to retry."; }
  }

  function bindEvents() {
    $("openBuddy").onclick = () => switchTab("ask");
    $("typeBuddy").onclick = () => {
      switchTab("ask");
      $("askTextForm").classList.remove("hidden");
      $("askTextInput").focus();
    };
    $("wrappedShowAmountsChk").onchange = renderStory;
    $("activityWeekly").onclick = openWrappedModal;
    $("freshDemo")?.addEventListener("click",resetDemo);
    $("retryLoad").onclick = loadInitial;
    for (const b of document.querySelectorAll(".scoped-export")) b.onclick = async () => {
      try {
        const r = await fetch("/api/buddy/export.csv",{headers:{"x-buddy-key":getGuestKey()},cache:"no-store"});
        if (!r.ok || !r.headers.get("content-type")?.includes("csv")) throw Error();
        const a = document.createElement("a");
        a.href = URL.createObjectURL(await r.blob());
        a.download = isDemoMode ? "lekha-demo.csv" : "lekha.csv";
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href),3000);
      } catch {showToast("Couldn’t export entries. Try again.");}
    };
    document.querySelectorAll(".nav-item").forEach((b) => {
      b.addEventListener("click", () => switchTab(b.dataset.tab));
    });

    $("askBackBtn").addEventListener("click", () => switchTab("home"));
    $("homeJumpScannerBtn").addEventListener("click", () => {
      switchTab("play");
      $("statementInput").focus();
    });

    // Home Mission (2-step confirmation!)
    $("takeChallengeBtn").addEventListener("click", async () => {
      const m = appState?.active_mission;
      if (!m || $("takeChallengeBtn").dataset.completedState === "1") {
        $("rerollMissionBtn").click();
        return;
      }
      openConfirmSaveModal({
        amount: m.save_amount || 250,
        source: m.title,
        missionId: m.id,
      });
    });

    $("rerollMissionBtn").addEventListener("click", async () => {
      $("rerollMissionBtn").textContent = "Finding another…";
      try {
        const res = await api("/api/buddy/mission/reroll", { method: "POST" });
        if (res.state) renderState(res.state);
        showToast("Fresh mission loaded!");
      } catch (e) {
        showToast(e.message);
      } finally {
        $("rerollMissionBtn").textContent = "Give me another";
      }
    });

    // Quick Swear Jar (2-step confirmation!)
    document.querySelectorAll(".swear-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        openConfirmSaveModal({
          amount: Number(chip.dataset.amount || 200),
          source: chip.dataset.source || "Swear Jar Win",
        });
      });
    });

    // Confirmation Modal handlers
    $("confirmSaveCheckbox").addEventListener("change", (e) => {
      $("confirmSaveSubmitBtn").disabled = !e.target.checked || !validDecisionAmount();
    });
    if ($("confirmAmountInput")) {
      $("confirmAmountInput").addEventListener("input", (e) => {
        const val = Number(e.target.value);
        if (validDecisionAmount()) syncConfirmModalAmount(val);
        else {
          $("confirmSaveCheckbox").checked = false;
          $("savePendingCommitmentBtn").disabled = true;
          $("confirmSaveSubmitBtn").disabled = true;
        }
      });
    }
    if ($("confirmDec50")) {
      $("confirmDec50").addEventListener("click", () => {
        if (!validDecisionAmount()) return $("confirmAmountInput").reportValidity();
        const cur = $("confirmAmountInput").valueAsNumber;
        const next = Math.max(1, cur - 50);
        if ($("confirmAmountInput")) $("confirmAmountInput").value = String(next);
        syncConfirmModalAmount(next);
      });
    }
    if ($("confirmInc50")) {
      $("confirmInc50").addEventListener("click", () => {
        if (!validDecisionAmount()) return $("confirmAmountInput").reportValidity();
        const cur = $("confirmAmountInput").valueAsNumber;
        const next = Math.min(1000000, cur + 50);
        if ($("confirmAmountInput")) $("confirmAmountInput").value = String(next);
        syncConfirmModalAmount(next);
      });
    }
    if ($("historySearchInput")) {
      $("historySearchInput").addEventListener("input", () => {
        if (appState) renderSavingsHistory(appState);
      });
    }
    if ($("homeOpenWrappedBtn")) $("homeOpenWrappedBtn").addEventListener("click", openWrappedModal);
    if ($("playOpenWrappedBtn")) $("playOpenWrappedBtn").addEventListener("click", openWrappedModal);
    if ($("sidebarWrappedBtn")) $("sidebarWrappedBtn").addEventListener("click", openWrappedModal);
    if ($("downloadWrappedBtn")) $("downloadWrappedBtn").addEventListener("click", downloadWrappedPng);
    if ($("sidebarHistoryBtn")) {
      $("sidebarHistoryBtn").addEventListener("click", () => {
        switchTab("activity");
        setTimeout(() => $("savingsHistoryCard")?.scrollIntoView({ behavior: "smooth" }), 120);
      });
    }

    $("confirmSaveSubmitBtn").addEventListener("click", async () => {
      if (!pendingConfirmAction || !validDecisionAmount() || !$("confirmSaveCheckbox").checked) return;
      const act = pendingConfirmAction;
      pendingConfirmAction = null;
      $("confirmSaveModal").classList.add("hidden");
      await executeConfirmedSave(act);
    });

    $("savePendingCommitmentBtn").addEventListener("click", async () => {
      if (!pendingConfirmAction) return;
      const act = pendingConfirmAction;
      pendingConfirmAction = null;
      $("confirmSaveModal").classList.add("hidden");
      try {
        const res = await api("/api/buddy/commitment", {
          method: "POST",
          body: JSON.stringify({
            amount: act.amount,
            source: act.source,
            mission_id: act.missionId,
          }),
        });
        if (res.state) renderState(res.state);
        showToast("Saved as pending reminder (₹0 credited yet)");
      } catch (e) {
        showToast(e.message);
      }
    });

    // Ask Buddy
    document.querySelectorAll(".persona-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll(".persona-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        currentAsk.persona = chip.dataset.persona;
        askBuddy(currentAsk.utterance, false);
      });
    });

    $("askLangSelect").addEventListener("change", () => {
      const lang = $("askLangSelect").value;
      selectedAskLanguage = lang;
      if (demoLanguageKey) {
        try { sessionStorage.setItem(demoLanguageKey, lang); } catch {}
      }
      currentAsk.language = lang;
      if (!currentAsk.has_live_response) {
        syncAskDefaultsForLanguage(lang);
      } else {
        askBuddy(currentAsk.utterance, false);
      }
    });

    $("replayVoiceBtn").addEventListener("click", () => {
      playBuddyAudio(currentAsk.spoken_audio_base64, $("buddyReplyText").textContent);
    });

    $("askPrimaryCta").addEventListener("click", () => {
      if (appState?.set_aside_enabled && window.LekhaSetAside?.handleAskConfirmDecision) {
        window.LekhaSetAside.handleAskConfirmDecision(currentAsk);
        return;
      }
      const amt = Math.round(Number(currentAsk.save_amount ?? 0));
      if (
        amt <= 0 ||
        currentAsk.decision_type === "no_difference" ||
        currentAsk.decision_type === "needs_clarification"
      ) {
        showToast("Share two different fares so Buddy can calculate a positive saving.");
        return;
      }
      const src =
        currentAsk.decision_type === "extra_cost"
          ? currentAsk.alternative_action || currentAsk.primary_cta_label || "Switched to cheaper alternative"
          : "Ask Buddy: " + currentAsk.utterance;
      openConfirmSaveModal({
        amount: amt,
        source: src,
        comparison: currentAsk.comparison_meta || null,
      });
    });

    $("askLockWishlistBtn").addEventListener("click", async () => {
      try {
        const res = await api("/api/buddy/wishlist", {
          method: "POST",
          body: JSON.stringify({
            item: currentAsk.utterance,
            amount_inr: currentAsk.spend_amount || 500,
            persona: currentAsk.persona,
          }),
        });
        if (res.state) renderState(res.state);
        showToast("Locked in 48h Wishlist Vault ⏳");
      } catch (e) {
        showToast(e.message);
      }
    });

    $("askDecideLaterBtn").addEventListener("click", () => {
      showToast("No rush — Buddy will remind you later 🐿️");
      switchTab("home");
    });

    $("askMicBtn").addEventListener("click", toggleMic);
    $("askKbdBtn").addEventListener("click", () => {
      $("askTextForm").classList.toggle("hidden");
      if (!$("askTextForm").classList.contains("hidden")) $("askTextInput").focus();
    });

    $("askTextForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const val = $("askTextInput").value.trim();
      if (!val) return;
      $("askTextInput").value = "";
      askBuddy(val, true);
    });

    // Celebration Modal
    const closeCeleb = () => $("celebrationModal").classList.add("hidden");
    $("celebCloseBtn").addEventListener("click", closeCeleb);
    $("celebBackHomeBtn").addEventListener("click", () => {
      closeCeleb();
      switchTab("home");
    });
    $("celebVisitIslandBtn").addEventListener("click", () => {
      closeCeleb();
      switchTab("island");
    });

    // Goal Modal
    $("openGoalModalBtn").addEventListener("click", () => {
      if (appState) {
        $("goalNameInput").value = appState.goal_name;
        $("goalTargetInput").value = appState.goal_target;
      }
      $("goalModal").classList.remove("hidden");
    });
    document.querySelectorAll(".preset-chip").forEach((c) => {
      c.addEventListener("click", () => {
        $("goalNameInput").value = c.dataset.gname;
        $("goalTargetInput").value = c.dataset.gtarget;
      });
    });
    $("goalForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      try {
        const res = await api("/api/buddy/goal", {
          method: "POST",
          body: JSON.stringify({
            goal_name: $("goalNameInput").value.trim(),
            goal_target: Number($("goalTargetInput").value),
          }),
        });
        if (res.state) renderState(res.state);
        $("goalModal").classList.add("hidden");
        showToast("Savings goal updated!");
      } catch (err) {
        showToast(err.message);
      }
    });

    // Wishlist Modal
    $("openWishlistModalBtn").addEventListener("click", () => $("wishlistModal").classList.remove("hidden"));
    $("wishlistForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      try {
        const res = await api("/api/buddy/wishlist", {
          method: "POST",
          body: JSON.stringify({
            item: $("wishItemInput").value.trim(),
            amount_inr: Number($("wishAmtInput").value),
            persona: currentAsk.persona,
          }),
        });
        if (res.state) renderState(res.state);
        $("wishItemInput").value = "";
        $("wishAmtInput").value = "";
        $("wishlistModal").classList.add("hidden");
        showToast("Parked in 48h Wishlist Vault ⏳");
      } catch (err) {
        showToast(err.message);
      }
    });

    // Play & Hub: Quiz, Scanner, Live MCP Ping, Garden, Reset
    $("startQuizBtn").addEventListener("click", startQuiz);
    $("fillSampleBillBtn").addEventListener("click", () => {
      $("statementInput").value =
        "Bawarchi Bistro Biryani ₹680\nService Charge 10% ₹250\nGST on Service Charge 18% ₹45\nOTT Bundle UPI Autopay ₹699\nUber Surge Cab ₹320";
    });
    // Live Cowork MCP Ping
    $("pingMcpBtn").addEventListener("click", async () => {
      $("pingMcpBtn").textContent = "Pinging /mcp…";
      const t0 = Date.now();
      try {
        const resp = await fetch("/mcp", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
        });
        const data = await resp.json();
        const ms = Date.now() - t0;
        const tools = data?.result?.tools || [];
        telemetry.mcp = "✓ " + tools.length + " MCP tools (" + ms + "ms)";
        renderTelemetry();
        const pre = $("mcpPingOutput");
        pre.classList.remove("hidden");
        pre.textContent = JSON.stringify(
          { status: resp.status, latency_ms: ms, tools: tools.map((t) => t.name) },
          null,
          2,
        );
        showToast("Cowork MCP live: " + tools.length + " tools");
      } catch (e) {
        showToast("MCP ping failed: " + e.message);
      } finally {
        $("pingMcpBtn").textContent = "Ping Live Cowork MCP";
      }
    });

    $("gardenForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      try {
        const res = await api("/api/buddy/garden/contribute", {
          method: "POST",
          body: JSON.stringify({
            member_name: $("gardenNameInput").value.trim(),
            amount: Number($("gardenAmtInput").value),
            emoji_plant: "🌻",
          }),
        });
        if (res.state) renderState(res.state);
        $("gardenNameInput").value = "";
        showToast("Planted in Shared Savings Garden 🌱");
      } catch (err) {
        showToast(err.message);
      }
    });

    if ($("playResetDemoBtn")) $("playResetDemoBtn").addEventListener("click", resetDemo);
    const deskReset = $("desktopResetBtn");
    if (deskReset) deskReset.addEventListener("click", resetDemo);

    // Account Auth Modal
    const openAcc = () => $("accountModal").classList.remove("hidden");
    $("openAccountBtn").addEventListener("click", openAcc);
    $("hubAccountBtn").addEventListener("click", openAcc);

    document.querySelectorAll(".auth-tab").forEach((t) => {
      t.addEventListener("click", () => {
        document.querySelectorAll(".auth-tab").forEach((x) => x.classList.remove("active"));
        t.classList.add("active");
        authMode = t.dataset.authmode;
        $("authNameWrap").classList.toggle("hidden", authMode !== "signup");
        $("authSubmitBtn").textContent = authMode === "signup" ? "Create Account" : "Sign In";
      });
    });

    $("authForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      $("authErrorMsg").classList.add("hidden");
      try {
        const endpoint = authMode === "signup" ? "/api/auth/signup" : "/api/auth/login";
        await api(endpoint, {
          method: "POST",
          body: JSON.stringify({
            name: $("authNameInput").value.trim(),
            email: $("authEmailInput").value.trim(),
            password: $("authPassInput").value,
          }),
        });
        $("accountModal").classList.add("hidden");
        await loadInitial();
        showToast("Signed in!");
      } catch (err) {
        $("authErrorMsg").textContent = err.message;
        $("authErrorMsg").classList.remove("hidden");
      }
    });

    $("demoLoginBtn").addEventListener("click", async () => {
      try {
        await api("/api/auth/demo", { method: "POST" });
        $("accountModal").classList.add("hidden");
        await loadInitial();
        showToast("Signed into Demo Household!");
      } catch (err) {
        showToast(err.message);
      }
    });

    $("logoutBtn").addEventListener("click", async () => {
      await api("/api/auth/logout", { method: "POST" }).catch(() => {});
      $("accountModal").classList.add("hidden");
      await loadInitial();
      showToast("Signed out");
    });

    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => $(btn.dataset.closeModal).classList.add("hidden"));
    });
  }

  async function loadInitial() {
    $("loadNote").textContent = "Opening your goal…";
    $("retryLoad").hidden = true;
    try {
      const s = await api("/api/buddy/state");
      if (!s?.ok || Boolean(s.is_demo) !== isDemoMode) throw Error();
      renderState(s);
    } catch (e) {
      $("loadNote").textContent = "Couldn’t open your goal. Check your connection.";
      $("retryLoad").hidden = false;
      showToast("Offline mode — retry shortly");
    }
  }

  window.__lekhaBridge = {
    getGuestKey,
    loadState: loadInitial,
    getState: () => appState,
    setState: (s) => { appState = s; renderState(s); },
    api,
    showToast,
    switchTab,
    askBuddy,
    fmtInr,
    getCurrentAsk: () => currentAsk,
    openLegacyConfirm: openConfirmSaveModal,
  };
  bindEvents();
  loadInitial();
})();
