(() => {
  const $ = (id) => document.getElementById(id);
  const fmtInr = (n) => "₹" + Math.round(Number(n || 0)).toLocaleString("en-IN");

  // Persistent guest key per browser so every visitor gets an isolated D1 game state
  function getGuestKey() {
    let k = localStorage.getItem("lekha_buddy_key");
    if (!k) {
      k = "bdy_" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
      localStorage.setItem("lekha_buddy_key", k);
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

  let appState = null;
  let selectedStagePreview = null;
  let currentAsk = {
    utterance: "₹500 ka order karun?",
    persona: "hype",
    language: "hi-IN",
    save_amount: 250,
    spend_amount: 500,
    primary_cta_label: "I'll cook tonight",
    reply_text: "Dinner at home costs ₹250. Save the other ₹250 and you’re halfway to Goa.",
    spoken_audio_base64: "",
  };
  let currentAudioUrl = null;
  let currentAudioEl = null;
  let mediaRecorder = null;
  let recordedChunks = [];
  let isRecording = false;
  let quizQuestions = [];
  let quizAnswers = [];
  let authMode = "login";

  function showToast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.remove("hidden");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.add("hidden"), 2600);
  }

  function switchTab(tab) {
    document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
    const target = $("screen-" + tab);
    if (target) target.classList.add("active");
    document.querySelectorAll(".nav-item").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === tab);
    });
  }

  function formatCountdown(iso) {
    const ms = new Date(iso).getTime() - Date.now();
    if (isNaN(ms) || ms <= 0) return "Ready to bank!";
    const hrs = Math.floor(ms / 3600000);
    const mins = Math.floor((ms % 3600000) / 60000);
    return hrs + "h " + mins + "m left";
  }

  function renderState(s) {
    if (!s) return;
    appState = s;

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
      $("homeStageChip").textContent = "Stage " + curStage.stage + " · " + curStage.title;
    }

    if (s.next_milestone) {
      $("homeNextUnlockHint").innerHTML =
        "<strong>" + fmtInr(s.next_milestone.remaining_inr) + "</strong> more to unlock <strong>" + s.next_milestone.title + "</strong> 🏝️";
    } else {
      $("homeNextUnlockHint").innerHTML = "🎉 <strong>100% funded!</strong> Full Goa paradise unlocked!";
    }

    // Active Mission
    const m = s.active_mission;
    if (m) {
      $("missionTitle").textContent = m.title;
      $("missionDesc").textContent = m.description;
      $("takeChallengeBtn").textContent = "Take the challenge";
    }

    // Sync Ask Buddy preferences
    if (s.language && $("askLangSelect").value !== s.language) {
      $("askLangSelect").value = s.language;
      currentAsk.language = s.language;
    }

    // My Island
    $("islandSubhead").textContent = s.goal_name + " · Stage " + (curStage?.stage || 1);
    $("islandXpPill").textContent = s.xp + " XP";
    $("islandPctLabel").textContent = s.progress_pct + "% funded";

    const preview = selectedStagePreview || curStage || s.milestones?.[0];
    if (preview) {
      $("islandPreviewImg").src = preview.image;
      $("islandPreviewBadge").textContent = preview.badge;
      $("islandPreviewTitle").textContent = preview.title;
      $("islandPreviewDesc").textContent = preview.description;
    }

    // Milestone Track
    const track = $("milestoneTrack");
    track.innerHTML = "";
    (s.milestones || []).forEach((ms) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "milestone-card " + (ms.unlocked ? "unlocked" : "locked");
      btn.innerHTML =
        '<div class="milestone-pct">' + (ms.unlocked ? "✓ UNLOCKED" : ms.pct + "% GOAL") + "</div>" +
        '<div class="milestone-name">' + ms.title + "</div>" +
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
      div.innerHTML = '<span class="stamp-ico">' + st.icon + '</span><span class="stamp-name">' + st.name + "</span>";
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
            '<div class="wish-top"><div><div class="wish-item">' + escapeHtml(w.item) + '</div><div class="milestone-sub">' + fmtInr(w.amount_inr) + '</div></div><span class="wish-timer">⏳ ' + formatCountdown(w.expires_at) + '</span></div>' +
            '<div class="wish-actions"><button type="button" class="wish-bank-btn">Didn\'t Buy — Bank ' + fmtInr(w.amount_inr) + '</button><button type="button" class="wish-bought-btn">Bought it</button></div>';
          card.querySelector(".wish-bank-btn").addEventListener("click", () => resolveWishlist(w.id, "banked"));
          card.querySelector(".wish-bought-btn").addEventListener("click", () => resolveWishlist(w.id, "bought"));
        } else {
          card.innerHTML =
            '<div class="wish-top"><div class="wish-item">' + escapeHtml(w.item) + ' (' + fmtInr(w.amount_inr) + ')</div><span class="wish-status-done">' + (w.status === "banked" ? "✅ Banked to " + escapeHtml(s.goal_name) : "Bought") + "</span></div>";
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
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Confetti burst animation on Celebration Modal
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
    selectedStagePreview = res.unlocked_milestone || s.current_island;
    renderState(s);

    $("celebHeadline").textContent = res.celebration_headline || "Awesome save!";
    $("celebSubhead").textContent = res.celebration_subhead || fmtInr(res.amount_saved) + " set aside";
    $("celebIslandImg").src = res.island_image || s.current_island?.image || "/assets/buddy/island-hut.jpg";
    $("celebBadge").textContent = res.badge_text || "Beach hut unlocked";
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
    launchConfetti();
  }

  async function confirmSave(amount, source, missionId = null) {
    try {
      const res = await api("/api/buddy/save", {
        method: "POST",
        body: JSON.stringify({ amount, source, mission_id: missionId }),
      });
      showCelebration(res);
    } catch (e) {
      showToast("Could not save: " + e.message);
    }
  }

  async function resolveWishlist(id, status) {
    try {
      const res = await api("/api/buddy/wishlist/" + encodeURIComponent(id), {
        method: "PATCH",
        body: JSON.stringify({ status }),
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

  // Ask Buddy flow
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
        const audio = new Audio(currentAudioUrl);
        currentAudioEl = audio;
        wave.classList.add("active");
        audio.onended = () => wave.classList.remove("active");
        audio.onerror = () => wave.classList.remove("active");
        audio.play().catch(() => wave.classList.remove("active"));
        return;
      } catch {}
    }

    // Graceful Web Speech fallback if TTS unavailable
    if ("speechSynthesis" in window && fallbackText) {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(fallbackText);
        u.lang = currentAsk.language || "en-IN";
        wave.classList.add("active");
        u.onend = () => wave.classList.remove("active");
        u.onerror = () => wave.classList.remove("active");
        window.speechSynthesis.speak(u);
      } catch {}
    }
  }

  async function askBuddy(utterance, autoSpeak = false) {
    const clean = String(utterance || "").trim();
    if (!clean) return;
    currentAsk.utterance = clean;
    $("askUtteranceText").textContent = "“" + clean + "”";
    $("buddyReplyText").textContent = "Buddy is thinking… 🐿️";
    $("soundwave").classList.add("active");

    try {
      const res = await api("/api/buddy/ask", {
        method: "POST",
        body: JSON.stringify({
          text: clean,
          persona: currentAsk.persona,
          language: $("askLangSelect").value || "hi-IN",
        }),
      });
      currentAsk = { ...currentAsk, ...res };
      $("buddyReplyText").textContent = res.reply_text;
      $("buddyImpactPill").textContent = res.goal_impact_text || "Save " + fmtInr(res.save_amount);
      $("askPrimaryCta").textContent = res.primary_cta_label || "Save " + fmtInr(res.save_amount);
      $("soundwave").classList.remove("active");
      if (autoSpeak && res.spoken_audio_base64) {
        playBuddyAudio(res.spoken_audio_base64, res.reply_text);
      }
    } catch (e) {
      $("soundwave").classList.remove("active");
      $("buddyReplyText").textContent = "Dinner at home costs ₹250. Save the other ₹250 and you’re halfway to Goa.";
      showToast("Using offline Buddy response");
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
        try {
          const stt = await api("/api/stt", { method: "POST", body: fd });
          lbl.textContent = "Tap to speak";
          if (stt.transcript) {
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
        '<strong>You scored ' + res.score + "/" + res.total + " · +" + res.xp_earned + " XP!</strong>" +
        (res.stamp_earned ? '<div style="color:#0E6B5E;font-weight:700;margin-top:4px">' + res.stamp_earned.icon + " Unlocked " + res.stamp_earned.name + " stamp!</div>" : "") +
        "</div>" +
        '<button type="button" class="btn-primary btn-full" id="retakeQuizBtn">Play Again</button>';
      box.querySelector("#retakeQuizBtn").addEventListener("click", startQuiz);
      showToast("Money IQ Quiz: " + res.score + "/" + res.total + "!");
    } catch (e) {
      showToast(e.message);
    }
  }

  // Reset Demo Helper
  async function resetDemo() {
    try {
      const res = await api("/api/buddy/goal", {
        method: "POST",
        body: JSON.stringify({ reset_demo: true }),
      });
      selectedStagePreview = null;
      if (res.state) renderState(res.state);
      switchTab("home");
      showToast("Demo reset to ₹4,750 of ₹10,000!");
    } catch (e) {
      showToast(e.message);
    }
  }

  // Wire Event Listeners
  function bindEvents() {
    document.querySelectorAll(".nav-item").forEach((b) => {
      b.addEventListener("click", () => switchTab(b.dataset.tab));
    });

    $("askBackBtn").addEventListener("click", () => switchTab("home"));
    $("homeJumpScannerBtn").addEventListener("click", () => {
      switchTab("play");
      $("statementInput").focus();
    });

    // Home Mission
    $("takeChallengeBtn").addEventListener("click", () => {
      const m = appState?.active_mission;
      confirmSave(m?.save_amount || 250, m?.title || "Cook dinner at home", m?.id || null);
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

    // Quick Swear Jar
    document.querySelectorAll(".swear-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        confirmSave(Number(chip.dataset.amount || 200), chip.dataset.source || "Swear Jar Win");
      });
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
      currentAsk.language = $("askLangSelect").value;
      askBuddy(currentAsk.utterance, false);
    });

    document.querySelectorAll(".prompt-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        document.querySelectorAll(".prompt-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        askBuddy(pill.dataset.prompt, false);
      });
    });

    $("replayVoiceBtn").addEventListener("click", () => {
      playBuddyAudio(currentAsk.spoken_audio_base64, $("buddyReplyText").textContent);
    });

    $("askPrimaryCta").addEventListener("click", () => {
      confirmSave(currentAsk.save_amount || 250, "Ask Buddy: " + currentAsk.utterance);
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
        showToast("Goal updated!");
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
          }),
        });
        if (res.state) renderState(res.state);
        $("wishItemInput").value = "";
        $("wishAmtInput").value = "";
        $("wishlistModal").classList.add("hidden");
        showToast("Parked for 48 hours!");
      } catch (err) {
        showToast(err.message);
      }
    });

    // Play & Hub: Quiz, Scanner, Garden, Reset
    $("startQuizBtn").addEventListener("click", startQuiz);
    $("fillSampleBillBtn").addEventListener("click", () => {
      $("statementInput").value =
        "Bawarchi Bistro Biryani ₹680\nService Charge 10% ₹250\nGST on Service Charge 18% ₹45\nOTT Bundle UPI Autopay ₹699\nUber Surge Cab ₹320";
    });
    $("runScannerBtn").addEventListener("click", async () => {
      const txt = $("statementInput").value.trim();
      $("runScannerBtn").textContent = "Scanning…";
      try {
        const res = await api("/api/buddy/statement-missions", {
          method: "POST",
          body: JSON.stringify({ text: txt }),
        });
        if (res.state) renderState(res.state);
        const box = $("scannerResult");
        box.classList.remove("hidden");
        const flagged = res.flagged_lines || [];
        const missions = res.generated_missions || [];
        box.innerHTML =
          "<strong>Found " + flagged.length + " bill leaks (₹" + Math.round(res.summary?.estimated_recoverable_inr || 0) + " recoverable)</strong>" +
          "<div style='margin-top:6px;color:#0E6B5E;font-weight:700'>Added " + missions.length + " personalized missions (potential " + fmtInr(res.monthly_savings_potential_inr) + "/mo):</div>" +
          "<ul style='margin:6px 0 0;padding-left:18px'>" +
          missions.map((m) => "<li>" + escapeHtml(m.title) + " (" + fmtInr(m.save_amount) + ")</li>").join("") +
          "</ul>";
        showToast("3 personalized missions added!");
      } catch (e) {
        showToast(e.message);
      } finally {
        $("runScannerBtn").textContent = "Scan & Create Missions";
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
        showToast("Contribution planted in Shared Garden 🌻");
      } catch (err) {
        showToast(err.message);
      }
    });

    $("playResetDemoBtn").addEventListener("click", resetDemo);
    $("desktopResetBtn")?.addEventListener("click", resetDemo);

    // Account Modal
    const openAcc = () => $("accountModal").classList.remove("hidden");
    $("openAccountBtn").addEventListener("click", openAcc);
    $("hubAccountBtn").addEventListener("click", openAcc);
    document.querySelectorAll(".auth-tab").forEach((t) => {
      t.addEventListener("click", () => {
        authMode = t.dataset.authmode;
        document.querySelectorAll(".auth-tab").forEach((x) => x.classList.toggle("active", x === t));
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
    try {
      const s = await api("/api/buddy/state");
      renderState(s);
    } catch (e) {
      showToast("Offline mode — retry shortly");
    }
  }

  bindEvents();
  loadInitial();
})();
