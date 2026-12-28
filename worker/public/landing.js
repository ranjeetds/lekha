(() => {
  const $ = (id) => document.getElementById(id);

  // ===== MOBILE DRAWER =====
  const drawer = $("mobileDrawer");
  const backdrop = $("drawerBackdrop");
  const openBtn = $("openDrawerBtn");
  const closeBtn = $("closeDrawerBtn");

  function setDrawer(open) {
    if (!drawer || !backdrop) return;
    drawer.classList.toggle("open", open);
    backdrop.classList.toggle("open", open);
    if (openBtn) openBtn.setAttribute("aria-expanded", open ? "true" : "false");
  }

  openBtn?.addEventListener("click", () => setDrawer(true));
  closeBtn?.addEventListener("click", () => setDrawer(false));
  backdrop?.addEventListener("click", () => setDrawer(false));
  document.querySelectorAll(".drawer-link").forEach((a) => a.addEventListener("click", () => setDrawer(false)));

  // ===== INTERACTIVE SAVINGS CALCULATOR & EVOLVING ISLAND =====
  const state = {
    goalName: "Goa trip",
    goalTarget: 10000,
    months: 1,
    habits: {
      cook: { count: 8, rate: 250, max: 30 },
      cafe: { count: 3, rate: 200, max: 30 },
      bus: { count: 0, rate: 280, max: 30 },
      subs: { count: 0, rate: 500, max: 10 },
    },
  };

  function formatINR(n) {
    return "₹" + Math.round(n).toLocaleString("en-IN");
  }

  const previewKey = "demo:" + crypto.getRandomValues(new Uint32Array(4)).join("-");
  const {items, art} = window.LekhaGoals;
  let world = items[0];
  const presets = document.querySelector(".goal-presets");
  presets.replaceChildren(...items.map(g => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "pill-tab" + (g === world ? " active" : "");
    b.setAttribute("aria-pressed", String(g === world));
    b.dataset.goalName = g.name;
    b.textContent = g.label + " · " + formatINR(g.target);
    return b;
  }));

  function renderCalculator() {
    const monthly = Object.values(state.habits).reduce((sum, h) => sum + h.count * h.rate, 0);
    const projected = monthly * state.months;
    const annual = monthly * 12;
    const pctRaw = state.goalTarget > 0 ? Math.round((projected / state.goalTarget) * 100) : 0;
    const pctBar = Math.min(100, Math.max(0, pctRaw));

    const eyebrow = $("calcEyebrow");
    if (eyebrow) {
      eyebrow.textContent = state.goalName.toUpperCase() + " • " + formatINR(state.goalTarget) + " GOAL";
    }

    const amountEl = $("calcAmount");
    if (amountEl) amountEl.textContent = formatINR(projected);

    const subEl = $("calcSub");
    if (subEl) {
      subEl.textContent = state.months === 1
        ? "potential savings per month"
        : "potential savings over " + state.months + (state.months === 12 ? " months (1 year)" : " months");
    }

    const fill = $("calcProgressFill");
    const pctEl = $("calcPct");
    const aria = $("calcProgressAria");
    if (fill) fill.style.width = pctBar + "%";
    if (pctEl) pctEl.textContent = pctRaw + "%";
    if (aria) aria.setAttribute("aria-valuenow", String(pctBar));

    const sentence = $("calcSentence");
    if (sentence) {
      if (monthly <= 0) {
        sentence.textContent = "Bump any habit above to see your " + state.goalName + " come to life.";
      } else if (projected >= state.goalTarget) {
        const monthsNeeded = state.goalTarget / monthly;
        const mLabel = monthsNeeded <= 1
          ? "under a month"
          : monthsNeeded < 2.2
            ? "about " + monthsNeeded.toFixed(1).replace(/\.0$/, "") + " months"
            : "just over " + Math.floor(monthsNeeded) + " months";
        sentence.textContent = "You could fully fund your " + formatINR(state.goalTarget) + " " + state.goalName + " in " + mLabel + "!";
      } else if (state.months === 1) {
        sentence.textContent = pctRaw + "% of your " + state.goalName + " in one month.";
      } else {
        sentence.textContent = pctRaw + "% of your " + state.goalName + " in " + state.months + " months.";
      }
    }

    const annualEl = $("calcAnnualNote");
    if (annualEl) {
      annualEl.innerHTML = "Annual pace: <strong>" + formatINR(annual) + "/year</strong>";
    }

    const ratio = projected / state.goalTarget;
    const img = $("calcIslandImg");
    const badge = $("islandStageBadge");
    const frame = $("islandFrame");
    const beach = world.id === "goa";
    const stage = ratio >= 1 ? "Goa Sailboat" : ratio >= .85 ? "Coconut Café" : ratio >= .7 ? "Sunset Hammock" : ratio >= .5 ? "Beach Hut" : "Sandy Shore";
    if (img) {
      const src = art(world.id, ratio);
      if (img.getAttribute("src") !== src) img.src = src;
      img.classList.remove("stage-cay");
      img.alt = world.name + " illustration";
    }
    if (badge) badge.textContent = beach ? stage : ratio >= 1 ? "Target reached" : world.label;
    if (frame) frame.classList.toggle("evolved",ratio >= .5);

    // Update deep-link to onboarding
    const lockBtn = $("calcLockBtn");
    if (lockBtn) {
      const q = new URLSearchParams({ world: world.id, goal: state.goalName, target: String(state.goalTarget) });
      lockBtn.setAttribute("href", "/onboarding?" + q.toString());
    }
  }

  document.querySelectorAll(".habit-card").forEach((card) => {
    const key = card.getAttribute("data-habit");
    if (!key || !state.habits[key]) return;
    const valEl = $("val-" + key);
    card.querySelector(".step-dec")?.addEventListener("click", () => {
      if (state.habits[key].count > 0) {
        state.habits[key].count -= 1;
        if (valEl) valEl.textContent = String(state.habits[key].count);
        renderCalculator();
      }
    });
    card.querySelector(".step-inc")?.addEventListener("click", () => {
      if (state.habits[key].count < state.habits[key].max) {
        state.habits[key].count += 1;
        if (valEl) valEl.textContent = String(state.habits[key].count);
        renderCalculator();
      }
    });
  });

  document.querySelectorAll("[data-goal-name]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-goal-name]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.goalName = btn.getAttribute("data-goal-name") || "Goa trip";
      world = items.find(g => g.name === state.goalName);
      state.goalTarget = world.target;
      for (const b of presets.children) b.setAttribute("aria-pressed", String(b === btn));
      renderCalculator();
    });
  });

  document.querySelectorAll("[data-months]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-months]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.months = Number(btn.getAttribute("data-months") || 1);
      renderCalculator();
    });
  });

  renderCalculator();

  // ===== LIVE ASK BUDDY PREVIEW (REAL /api/buddy/ask) =====
  let activeAskLang = "en-IN";
  let lastAudioUrl = null;
  let activeAudio = null;

  function playBase64Audio(b64) {
    if (!b64) return;
    try {
      if (activeAudio) {
        activeAudio.pause();
        activeAudio = null;
      }
      const src = b64.startsWith("data:") ? b64 : "data:audio/wav;base64," + b64;
      lastAudioUrl = src;
      activeAudio = new Audio(src);
      activeAudio.play().catch(() => {});
    } catch (_) {}
  }

  document.querySelectorAll("[data-ask-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-ask-lang]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeAskLang = btn.getAttribute("data-ask-lang") || "en-IN";
    });
  });

  document.querySelectorAll("[data-ask-prompt]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const prompt = btn.getAttribute("data-ask-prompt") || "";
      const lang = btn.getAttribute("data-prompt-lang") || "en-IN";
      activeAskLang = lang;
      document.querySelectorAll("[data-ask-lang]").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-ask-lang") === lang);
      });
      const input = $("landingAskInput");
      if (input) input.value = prompt;
      runLandingAsk(prompt, lang, "hype");
    });
  });

  async function runLandingAsk(text, lang, persona) {
    const replyEl = $("landingAskReply");
    const metaEl = $("landingAskMeta");
    const saveEl = $("landingMathSave");
    const totalEl = $("landingMathTotal");
    const playBtn = $("landingPlayAudioBtn");
    const askBtn = $("landingAskBtn");

    if (!text.trim()) return;
    if (askBtn) askBtn.disabled = true;
    if (replyEl) replyEl.textContent = "Asking Sarvam 105B + Bulbul v3…";

    try {
      const t0 = performance.now();
      const resp = await fetch("/api/buddy/ask", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-buddy-key": previewKey,
        },
        body: JSON.stringify({ text, language: lang, persona: persona || "hype" }),
      });
      if (!resp.ok) throw Error("Please try again.");
      const data = await resp.json();
      const ms = Math.round(performance.now() - t0);

      if (replyEl) replyEl.textContent = data.reply_text || "Buddy calculated your savings!";
      if (metaEl) {
        const model = data.sarvam_live ? data.sarvam_model || "Sarvam 105B" : "Local estimate";
        metaEl.textContent = model + " · " + ms + "ms · " + (data.language || lang);
      }
      if (saveEl) saveEl.textContent = data.is_saving ? "Potential difference " + formatINR(data.save_amount) : "No saving recorded";
      if (totalEl) totalEl.textContent = "Example only · No money moved";
      if (playBtn) {
        if (data.audio_base64) {
          lastAudioUrl = data.audio_base64.startsWith("data:") ? data.audio_base64 : "data:audio/wav;base64," + data.audio_base64;
          playBtn.style.display = "inline-flex";
        } else {
          playBtn.style.display = "none";
        }
      }
    } catch (err) {
      if (replyEl) replyEl.textContent = "Could not reach Buddy right now. Open /demo to try the full app.";
    } finally {
      if (askBtn) askBtn.disabled = false;
    }
  }

  $("landingAskForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = $("landingAskInput")?.value || "";
    runLandingAsk(text, activeAskLang, "hype");
  });

  $("landingPlayAudioBtn")?.addEventListener("click", () => {
    if (lastAudioUrl) playBase64Audio(lastAudioUrl);
  });

  // ===== MEET BACHAT BUDDY PERSONALITY SWITCHER =====
  const personas = {
    hype: {
      desc: "High-energy encouragement that turns every skipped cab or café into a milestone celebration.",
      quote: '"Taking the ₹40 bus instead of the ₹320 cab banks ₹280 straight into Goa — that puts you at ₹5,030 and unlocks your Beach Hut!"',
      tag: "Hype Coach · Sample response on ₹320 cab vs ₹40 bus",
    },
    aai: {
      desc: "Loving, no-nonsense Indian mom wisdom who remembers you have fresh sabzi at home and a Goa ticket to book.",
      quote: '"Beta, ₹320 cab for a 20-minute ride? Take the ₹40 bus, save ₹280 for your Goa trip, and reach ₹5,030 today."',
      tag: "Strict Aai · Sample response on ₹320 cab vs ₹40 bus",
    },
    calm: {
      desc: "Calm, practical daily companion that lays out the exact math with zero guilt.",
      quote: '"Switching to the ₹40 bus saves ₹280 today. Set it aside and your Goa fund moves from ₹4,750 to ₹5,030."',
      tag: "Friendly Buddy · Sample response on ₹320 cab vs ₹40 bus",
    },
    roast: {
      desc: "Playful roast mode for when you need a witty nudge to close the food-delivery app.",
      quote: '"Paying ₹320 to sit in traffic when the ₹40 bus exists? Save the ₹280 — your ₹5,030 Goa Beach Hut is waiting."',
      tag: "Roast Mode · Sample response on ₹320 cab vs ₹40 bus",
    },
  };

  let activePersona = "hype";
  document.querySelectorAll("[data-persona]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-persona]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activePersona = btn.getAttribute("data-persona") || "hype";
      const p = personas[activePersona] || personas.hype;
      if ($("personaDesc")) $("personaDesc").textContent = p.desc;
      if ($("personaQuote")) $("personaQuote").textContent = p.quote;
      if ($("personaTag")) $("personaTag").textContent = p.tag;
      if ($("personaChooseLink")) $("personaChooseLink").setAttribute("href", "/onboarding?persona=" + encodeURIComponent(activePersona));
    });
  });

  $("personaVoiceBtn")?.addEventListener("click", async () => {
    const btn = $("personaVoiceBtn");
    if (btn) btn.textContent = "🔊 Generating voice…";
    try {
      const resp = await fetch("/api/buddy/ask", {
        method: "POST",
        headers: { "content-type": "application/json", "x-buddy-key": previewKey },
        body: JSON.stringify({ text: "₹320 cab versus ₹40 bus", language: "en-IN", persona: activePersona }),
      });
      if (!resp.ok) throw Error("Please try again.");
      const data = await resp.json();
      if (data.reply_text && $("personaQuote")) $("personaQuote").textContent = '"' + data.reply_text + '"';
      if (data.audio_base64) playBase64Audio(data.audio_base64);
    } catch (_) {}
    if (btn) btn.textContent = "🔊 Hear live Bulbul v3 voice";
  });

  // ===== 11-LANGUAGE SARVAM SHOWCASE =====
  const languages = [
    { code: "mr-IN", native: "मराठी", name: "Marathi", sample: "बसने गेलात तर ₹२८० वाचतील. गोव्यासाठी तुमची एकूण बचत ₹५,०३० होईल." },
    { code: "hi-IN", native: "हिंदी", name: "Hindi", sample: "₹40 की बस लेने से ₹280 बचेंगे और आपकी गोवा बचत ₹5,030 हो जाएगी।" },
    { code: "en-IN", native: "English", name: "Indian English", sample: "Taking the ₹40 bus over the ₹320 cab saves ₹280, bringing your Goa total to ₹5,030." },
    { code: "ta-IN", native: "தமிழ்", name: "Tamil", sample: "₹40 பேருந்தில் சென்றால் ₹280 சேமிக்கலாம்; உங்கள் கோவா சேமிப்பு ₹5,030 ஆகும்." },
    { code: "te-IN", native: "తెలుగు", name: "Telugu", sample: "₹40 బస్సులో వెళ్తే ₹280 ఆదా అవుతుంది; మీ గోవా పొదుపు ₹5,030కి చేరుతుంది." },
    { code: "kn-IN", native: "ಕನ್ನಡ", name: "Kannada", sample: "₹40 ಬಸ್ ಆಯ್ಕೆ ಮಾಡಿದರೆ ₹280 ಉಳಿತಾಯ; ನಿಮ್ಮ ಗೋವಾ ಉಳಿತಾಯ ₹5,030 ಆಗುತ್ತದೆ." },
    { code: "bn-IN", native: "বাংলা", name: "Bengali", sample: "₹40 বাসে গেলে ₹280 বাঁচবে, আর আপনার গোয়া সঞ্চয় ₹5,030 হবে।" },
    { code: "gu-IN", native: "ગુજરાતી", name: "Gujarati", sample: "₹40 બસમાં જશો તો ₹280 બચશે અને તમારી ગોવા બચત ₹5,030 થશે." },
    { code: "ml-IN", native: "മലയാളം", name: "Malayalam", sample: "₹40 ബസ് എടുത്താൽ ₹280 ലാഭിക്കാം; നിങ്ങളുടെ ഗോവ സമ്പാദ്യം ₹5,030 ആകും." },
    { code: "pa-IN", native: "ਪੰਜਾਬੀ", name: "Punjabi", sample: "₹40 ਦੀ ਬੱਸ ਲੈਣ ਨਾਲ ₹280 ਬਚਣਗੇ ਅਤੇ ਤੁਹਾਡੀ ਗੋਆ ਬਚਤ ₹5,030 ਹੋ ਜਾਵੇਗੀ।" },
    { code: "od-IN", native: "ଓଡ଼ିଆ", name: "Odia", sample: "₹40 ବସରେ ଗଲେ ₹280 ସଞ୍ଚୟ ହେବ ଏବଂ ଆପଣଙ୍କ ଗୋଆ ସଞ୍ଚୟ ₹5,030 ହେବ।" },
  ];

  const langGrid = $("langGrid");
  if (langGrid) {
    languages.forEach((l, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lang-tile" + (idx === 0 ? " active" : "");
      btn.innerHTML = '<span class="lang-native">' + l.native + '</span><span class="lang-name">' + l.name + ' · ' + l.code + '</span>';
      btn.addEventListener("click", () => {
        langGrid.querySelectorAll(".lang-tile").forEach((t) => t.classList.remove("active"));
        btn.classList.add("active");
        if ($("langSampleLabel")) $("langSampleLabel").textContent = l.name + " (" + l.code + ") · Sarvam AI native support";
        if ($("langSampleText")) $("langSampleText").textContent = l.sample;
      });
      langGrid.appendChild(btn);
    });
  }
})();
