(() => {
  "use strict";

  const I18N = {
    "en-IN": {
      demoBanner: "Demo · simulated money — no real bank transfers",
      spentLess: "Spent less",
      setAsideLabel: "Set aside · reported by you",
      setAsideDemoLabel: "Set aside · simulated",
      stillToSetAside: "Still to set aside",
      pendingBanner: (amt) => `${amt} transfer still pending`,
      checkStatus: "Check status",
      couldSpendLess: (amt) => `You could spend ${amt} less.`,
      didYouTake: (label) => `Did you choose ${label}?`,
      optionLabel: amt => amt ? "the " + amt + " option" : "the cheaper option",
      yesITook: (label) => `Yes, I chose ${label}`,
      confirmHeader: (amt) => `${amt} spent less`,
      confirmQuestion: (goal) => `How much would you like to set aside for your ${goal}?`,
      essentialsHint: "Choose an amount that leaves enough for essentials.",
      previewNote: "Preview only — no automatic debit or transfer.",
      laterBtn: "Later",
      otherBtn: "Other",
      handoffTitle: (amt) => `Move ${amt} between your own accounts`,
      demoHandoffTitle: (amt) => `Simulate moving ${amt}`,
      copyAmount: "Copy amount",
      copiedAmount: (digits) => `Copied ${digits}`,
      gpayStepsTitle: "Google Pay India (Self Transfer)",
      gpaySteps: "Bank Transfer → Self Transfer → choose your two linked accounts → check the destination and amount → approve in Google Pay.",
      bankPotBtn: "Use my bank's savings pot",
      remindLaterBtn: "Remind me later",
      safetyNote: "Verify the destination account is yours and check transaction history if status is unclear. No separate account yet? Keep it as a plan.",
      demoSafetyNote: "Demo mode uses simulated steps only. No real bank or UPI transfer happens here.",
      backFromBankBtn: "I'm back — record what I moved →",
      simulateMoveBtn: "Simulate moving now →",
      returnTitle: "How much did you move?",
      iMovedIt: "I moved it",
      stillPending: "Still pending",
      didntMove: "I didn't move it",
      movedConfirm: (amt) => `${amt} marked as set aside by you. Lekha can't see your bank balance.`,
      demoMovedConfirm: (amt) => `${amt} marked as simulated demo progress.`,
      weeklyReviewTitle: "Weekly review",
      weeklyReviewSub: "Group open amounts into one self-transfer.",
      bankScheduleAsk: "Did your bank schedule already run this week?",
      retentionTitle: "Check-in: still set aside?",
      retentionQuestion: "How much of this is still set aside?",
      allBtn: "All",
      someBtn: "Some",
      noneBtn: "None",
      skipBtn: "Skip",
      lastChecked: (d) => `Last checked: ${d}`,
      correctRecordTitle: "Correct record",
      correctRecordNotice: "Only updates Lekha's record — does not move money at your bank.",
      showAmountsLabel: "Show rupee amounts on share card",
      privateHidden: "Hidden (private)",
    },
    "hi-IN": {
      demoBanner: "डेमो · सिम्युलेटेड पैसे — कोई असली बैंक ट्रांसफर नहीं",
      spentLess: "कम खर्च किया",
      setAsideLabel: "अलग रखे · आपके द्वारा दर्ज",
      setAsideDemoLabel: "अलग रखे · सिम्युलेटेड",
      stillToSetAside: "अभी अलग रखना बाकी",
      pendingBanner: (amt) => `${amt} का ट्रांसफर अभी पेंडिंग है`,
      checkStatus: "स्थिति देखें",
      couldSpendLess: (amt) => `आप ${amt} कम खर्च कर सकते हैं।`,
      didYouTake: (label) => `क्या आपने ${label} चुना?`,
      optionLabel: amt => amt ? amt + " वाला विकल्प" : "सस्ता विकल्प",
      yesITook: (label) => `हाँ, मैंने ${label} चुना`,
      confirmHeader: (amt) => `${amt} कम खर्च हुए`,
      confirmQuestion: (goal) => `आप अपने ${goal} के लिए कितना अलग रखना चाहते हैं?`,
      essentialsHint: "उतनी ही राशि चुनें जिससे ज़रूरी खर्च आराम से चलें।",
      previewNote: "केवल प्रीव्यू — कोई ऑटोमैटिक डेबिट नहीं होगा।",
      laterBtn: "बाद में",
      otherBtn: "अन्य",
      handoffTitle: (amt) => `अपने ही खातों के बीच ${amt} ट्रांसफर करें`,
      demoHandoffTitle: (amt) => `${amt} अलग रखने का सिमुलेशन करें`,
      copyAmount: "राशि कॉपी करें",
      copiedAmount: (digits) => `कॉपी किया: ${digits}`,
      gpayStepsTitle: "Google Pay India (सेल्फ ट्रांसफर)",
      gpaySteps: "Bank Transfer → Self Transfer → अपने दो लिंक किए गए खाते चुनें → गंतव्य खाता और राशि जाँचें → Google Pay में मंज़ूरी दें।",
      bankPotBtn: "मेरे बैंक का सेविंग्स पॉट इस्तेमाल करें",
      remindLaterBtn: "बाद में याद दिलाएं",
      safetyNote: "सुनिश्चित करें कि गंतव्य खाता आपका ही है और स्थिति अस्पष्ट हो तो ट्रांज़ैक्शन हिस्ट्री देखें। अलग खाता नहीं है? इसे प्लान के रूप में रखें।",
      demoSafetyNote: "डेमो मोड में केवल सिम्युलेटेड चरण हैं। कोई असली बैंक ट्रांसफर नहीं होता।",
      backFromBankBtn: "मैं वापस आ गया — राशि दर्ज करें →",
      simulateMoveBtn: "अभी सिम्युलेट करें →",
      returnTitle: "आपने कितना ट्रांसफर किया?",
      iMovedIt: "मैंने ट्रांसफर कर दिया",
      stillPending: "अभी पेंडिंग है",
      didntMove: "मैंने ट्रांसफर नहीं किया",
      movedConfirm: (amt) => `${amt} आपके द्वारा अलग रखे के रूप में दर्ज। Lekha आपका बैंक बैलेंस नहीं देख सकता।`,
      demoMovedConfirm: (amt) => `${amt} डेमो सिम्युलेटेड प्रगति के रूप में दर्ज।`,
      weeklyReviewTitle: "साप्ताहिक समीक्षा",
      weeklyReviewSub: "बाकी राशियों को एक ही सेल्फ-ट्रांसफर में जोड़ें।",
      bankScheduleAsk: "क्या इस हफ्ते आपका बैंक ऑटो-ट्रांसफर पहले ही चल चुका है?",
      retentionTitle: "चेक-इन: क्या पैसे अभी भी अलग रखे हैं?",
      retentionQuestion: "इसमें से कितना अभी भी अलग रखा है?",
      allBtn: "पूरा",
      someBtn: "कुछ हिस्सा",
      noneBtn: "कुछ नहीं",
      skipBtn: "छोड़ें",
      lastChecked: (d) => `आखिरी जाँच: ${d}`,
      correctRecordTitle: "रिकॉर्ड सुधारें",
      correctRecordNotice: "यह केवल Lekha का रिकॉर्ड बदलता है — आपके बैंक में पैसे नहीं हिलते।",
      showAmountsLabel: "शेयर कार्ड पर रुपये दिखाएं",
      privateHidden: "छिपा हुआ (निजी)",
    },
    "mr-IN": {
      demoBanner: "डेमो · सिम्युलेटेड पैसे — कोणताही खरा बँक ट्रान्सफर नाही",
      spentLess: "कमी खर्च केला",
      setAsideLabel: "बाजूला ठेवले · तुम्ही नोंदवलेले",
      setAsideDemoLabel: "बाजूला ठेवले · सिम्युलेटेड",
      stillToSetAside: "अजून बाजूला ठेवणे बाकी",
      pendingBanner: (amt) => `${amt} चा ट्रान्सफर अजून पेंडिंग आहे`,
      checkStatus: "स्थिती पहा",
      couldSpendLess: (amt) => `तुम्ही ${amt} कमी खर्च करू शकता.`,
      didYouTake: (label) => `तुम्ही ${label} निवडला का?`,
      optionLabel: amt => amt ? amt + " चा पर्याय" : "स्वस्त पर्याय",
      yesITook: (label) => `हो, मी ${label} निवडला`,
      confirmHeader: (amt) => `${amt} कमी खर्च झाले`,
      confirmQuestion: (goal) => `तुमच्या ${goal} साठी किती रक्कम बाजूला ठेवायची आहे?`,
      essentialsHint: "जीवनावश्यक खर्चासाठी पुरेसे पैसे राहतील अशीच रक्कम निवडा.",
      previewNote: "फक्त प्रीव्ह्यू — कोणतेही ऑटोमॅटिक डेबिट होणार नाही.",
      laterBtn: "नंतर",
      otherBtn: "इतर",
      handoffTitle: (amt) => `तुमच्या स्वतःच्या खात्यांमध्ये ${amt} ट्रान्सफर करा`,
      demoHandoffTitle: (amt) => `${amt} बाजूला ठेवण्याचे सिम्युलेशन करा`,
      copyAmount: "रक्कम कॉपी करा",
      copiedAmount: (digits) => `कॉपी केले: ${digits}`,
      gpayStepsTitle: "Google Pay India (सेल्फ ट्रान्सफर)",
      gpaySteps: "Bank Transfer → Self Transfer → तुमची दोन लिंक केलेली खाती निवडा → खाते आणि रक्कम तपासा → Google Pay मध्ये मंजूर करा.",
      bankPotBtn: "माझ्या बँकेचा सेव्हिंग्ज पॉट वापरा",
      remindLaterBtn: "नंतर आठवण करा",
      safetyNote: "लक्ष्य खाते तुमचेच असल्याची खात्री करा आणि स्थिती अस्पष्ट असल्यास ट्रान्झॅक्शन हिस्ट्री पहा. वेगळे खाते नाही? योजना म्हणून ठेवा.",
      demoSafetyNote: "डेमो मोडमध्ये फक्त सिम्युलेटेड टप्पे आहेत. कोणताही खरा बँक ट्रान्सफर होत नाही.",
      backFromBankBtn: "मी परत आलो — रक्कम नोंदवा →",
      simulateMoveBtn: "आता सिम्युलेट करा →",
      returnTitle: "तुम्ही किती रक्कम ट्रान्सफर केली?",
      iMovedIt: "मी ट्रान्सफर केले",
      stillPending: "अजून पेंडिंग आहे",
      didntMove: "मी ट्रान्सफर केले नाही",
      movedConfirm: (amt) => `${amt} तुम्ही बाजूला ठेवले म्हणून नोंदवले. Lekha तुमचा बँक बॅलन्स पाहू शकत नाही.`,
      demoMovedConfirm: (amt) => `${amt} डेमो सिम्युलेटेड प्रगती म्हणून नोंदवले.`,
      weeklyReviewTitle: "साप्ताहिक आढावा",
      weeklyReviewSub: "बाकी रकमा एकाच सेल्फ-ट्रान्सफरमध्ये एकत्र करा.",
      bankScheduleAsk: "या आठवड्यात तुमचे बँक शेड्यूल आधीच पार पडले का?",
      retentionTitle: "चेक-इन: पैसे अजून बाजूला आहेत का?",
      retentionQuestion: "यातील किती रक्कम अजूनही बाजूला ठेवली आहे?",
      allBtn: "सर्व",
      someBtn: "काही रक्कम",
      noneBtn: "काहीच नाही",
      skipBtn: "वगळा",
      lastChecked: (d) => `शेवटची तपासणी: ${d}`,
      correctRecordTitle: "नोंद दुरुस्त करा",
      correctRecordNotice: "हे फक्त Lekha मधील नोंद बदलते — बँकेत पैसे हलवत नाही.",
      showAmountsLabel: "शेअर कार्डवर रुपये दाखवा",
      privateHidden: "लपवलेले (खाजगी)",
    },
  };

  function $(id) { return document.getElementById(id); }
  function bridge() { return window.__lekhaBridge || {}; }
  function getLang() {
    const s = bridge().getState?.();
    const l = $("askLangSelect")?.value || s?.language || "en-IN";
    return I18N[l] ? l : "en-IN";
  }
  function t() { return I18N[getLang()] || I18N["en-IN"]; }
  function fmtInr(n) { return "₹" + Math.max(0, Math.round(Number(n || 0))).toLocaleString("en-IN"); }
  function makeIdem(prefix) {
    return prefix + "_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 9);
  }

  // Active flow state
  let flow = {
    decisionId: null,
    decisionIds: [],
    decisionAmount: 0,
    plannedMoveAmount: 0,
    intentId: null,
    intentIdemKey: null,
    contribIdemKey: null,
    channel: "gpay_self_transfer",
    submitting: false,
    showWrappedAmounts: false, // private by default!
  };

  function openModal(id) {
    const el = $(id);
    if (el) el.classList.remove("hidden");
  }
  function closeModal(id) {
    const el = $(id);
    if (el) el.classList.add("hidden");
  }

  // ---- Render hooks called by app.js ----
  function onStateRendered(s) {
    if (!s) return;
    $("saLastConfirmBanner")?.classList.add("hidden");
    const enabled = Boolean(s.set_aside_enabled && s.set_aside);
    const sa = s.set_aside;
    const tr = t();

    // 1. Explicit "Demo · simulated money" banner on EVERY demo money screen
    const demoBanner = $("demoSimulatedBanner");
    if (demoBanner) {
      if (enabled && s.is_demo) {
        demoBanner.textContent = tr.demoBanner;
        demoBanner.classList.remove("hidden");
      } else {
        demoBanner.classList.add("hidden");
      }
    }

    // Toggle v2 sections cleanly
    ["homeSetAsidePanel", "islandSetAsidePanel"].forEach((id) => {
      const el = $(id);
      if (el) el.classList.toggle("hidden", !enabled);
    });

    if (!enabled) return;

    const netInr = sa.net_set_aside_inr;
    const spentLessInr = sa.spent_less_inr;
    const openInr = sa.open_to_set_aside_inr;
    const previewPct = Math.min(100, Math.max(0, Number(sa.preview_progress_pct ?? s.progress_pct ?? 0)));

    // 2. Dual-layer progress bar (solid fill for net set-aside, dotted preview for open amount)
    const homePreviewFill = $("homePreviewProgressFill");
    if (homePreviewFill) {
      homePreviewFill.style.width = previewPct + "%";
      homePreviewFill.classList.toggle("hidden", openInr <= 0);
    }
    const islandPreviewFill = $("islandPreviewProgressFill");
    if (islandPreviewFill) {
      islandPreviewFill.style.width = previewPct + "%";
      islandPreviewFill.classList.toggle("hidden", openInr <= 0);
    }
    const islandNetFill = $("islandNetProgressFill");
    if (islandNetFill) {
      islandNetFill.style.width = Math.min(100, Math.max(0, Number(s.progress_pct ?? 0))) + "%";
    }

    // 3. Separate "Spent less" vs "Set aside · reported by you" + "Still to set aside"
    const setAsideTitle = s.is_demo ? tr.setAsideDemoLabel : tr.setAsideLabel;
    if ($("homeSpentLessLabel")) $("homeSpentLessLabel").textContent = tr.spentLess;
    if ($("homeSpentLessVal")) $("homeSpentLessVal").textContent = fmtInr(spentLessInr);
    if ($("homeSetAsideLabel")) $("homeSetAsideLabel").textContent = setAsideTitle;
    if ($("homeSetAsideVal")) $("homeSetAsideVal").textContent = fmtInr(netInr);
    if ($("islandSpentLessLabel")) $("islandSpentLessLabel").textContent = tr.spentLess;
    if ($("islandSpentLessVal")) $("islandSpentLessVal").textContent = fmtInr(spentLessInr);
    if ($("islandSetAsideLabel")) $("islandSetAsideLabel").textContent = setAsideTitle;
    if ($("islandSetAsideVal")) $("islandSetAsideVal").textContent = fmtInr(netInr);

    // "Still to set aside" chip
    const openChipHome = $("homeOpenSetAsideBtn");
    const openChipIsland = $("islandOpenSetAsideBtn");
    [openChipHome, openChipIsland].forEach((btn) => {
      if (!btn) return;
      if (openInr > 0) {
        btn.textContent = `${tr.stillToSetAside}: ${fmtInr(openInr)} →`;
        btn.classList.remove("hidden");
      } else {
        btn.classList.add("hidden");
      }
    });

    // 4. Pending status banner ("Check status") — prevents duplicate transfer prompts
    const pending = sa.pending_intents || [];
    const pendingBanner = $("pendingStatusBanner");
    if (pendingBanner) {
      if (pending.length > 0) {
        const first = pending[0];
        $("pendingStatusText").textContent = tr.pendingBanner(fmtInr(first.amount_inr));
        $("pendingCheckStatusBtn").textContent = tr.checkStatus;
        $("pendingCheckStatusBtn").dataset.intentId = first.id;
        pendingBanner.classList.remove("hidden");
      } else {
        pendingBanner.classList.add("hidden");
      }
    }

    // 5. Legacy migration notice (personal accounts with decisions & 0 ledger rows)
    const legacyBanner = $("legacyMigrationBanner");
    if (legacyBanner) {
      legacyBanner.classList.toggle("hidden", !sa.legacy_migration_notice);
    }

    // 6. Retention check-in banner & last checked date
    const ret = sa.retention || {};
    const retBanner = $("retentionCheckinBanner");
    if (retBanner) {
      if (ret.due_milestone_day) {
        $("retentionBannerText").textContent = `Day ${ret.due_milestone_day} check-in: ${tr.retentionQuestion}`;
        retBanner.classList.remove("hidden");
      } else {
        retBanner.classList.add("hidden");
      }
    }
    const lastChkEl = $("islandLastCheckedLabel");
    if (lastChkEl) {
      if (ret.last_checked_date_ist) {
        lastChkEl.textContent = tr.lastChecked(ret.last_checked_date_ist);
        lastChkEl.classList.remove("hidden");
      } else {
        lastChkEl.classList.add("hidden");
      }
    }

    // Show/hide demo pills inside modals
    document.querySelectorAll(".sa-demo-pill").forEach((el) => {
      el.textContent = tr.demoBanner;
      el.classList.toggle("hidden", !s.is_demo);
    });
  }

  function onAskResult(res) {
    const s = bridge().getState?.();
    if (!s?.set_aside_enabled) return;
    const tr = t();
    const cta = $("askPrimaryCta");
    const impact = $("buddyImpactPill");
    if (!cta) return;

    const saveAmt = Math.max(0, Math.round(Number(res?.save_amount || 0)));
    const isValidSaving =
      res?.is_saving !== false &&
      res?.decision_type !== "extra_cost" &&
      res?.decision_type !== "no_difference" &&
      res?.decision_type !== "needs_clarification" &&
      saveAmt > 0;

    if (!isValidSaving) {
      cta.disabled = true;
      return;
    }

    // A bus can be the more expensive fare. Confirm the computed price, not a guessed vehicle.
    const meta = res.comparison_meta;
    const price = meta?.is_comparison && Number.isFinite(meta.cheap_amount)
      ? fmtInr(meta.cheap_amount) : "";
    const option = tr.optionLabel(price);
    if (impact) impact.textContent = tr.couldSpendLess(fmtInr(saveAmt)) + " " + tr.didYouTake(option);
    cta.disabled = false;
    cta.textContent = tr.yesITook(option);
  }

  // Step 1 → Step 2: Only clicking "Yes, I took the bus" logs the decision and opens Set Aside Confirmation
  async function handleAskConfirmDecision(currentAsk) {
    const s = bridge().getState?.();
    if (!s?.set_aside_enabled) return false;
    const amt = Math.max(0, Math.round(Number(currentAsk?.save_amount || 0)));
    if (
      amt <= 0 ||
      currentAsk?.is_saving === false ||
      ["extra_cost", "no_difference", "needs_clarification"].includes(currentAsk?.decision_type)
    ) {
      return true;
    }
    if (flow.submitting) return true;
    flow.submitting = true;
    try {
      const saveRes = await bridge().api("/api/buddy/save", {
        method: "POST",
        body: JSON.stringify({
          confirmed: true,
          amount: amt,
          source: currentAsk.utterance || currentAsk.cheaper_label || "Confirmed spending decision",
        }),
      });
      if (saveRes?.state) bridge().setState(saveRes.state);
      openSetAsideConfirmSheet({
        decisionId: saveRes.save_id,
        amount: amt,
        goalName: saveRes?.state?.goal_name || s.goal_name || "Emergency Buffer",
      });
    } catch (e) {
      bridge().showToast?.(e?.message || "Could not log decision");
    } finally {
      flow.submitting = false;
    }
    return true;
  }

  // ---- Step 2: Confirmation Sheet ----
  function openSetAsideConfirmSheet({ decisionId, amount, goalName }) {
    const s = bridge().getState?.();
    const tr = t();
    const full = Math.max(1, Math.round(Number(amount || 0)));
    const half = Math.max(1, Math.round(full / 2));

    flow.decisionId = decisionId;
    flow.decisionIds = decisionId ? [decisionId] : [];
    flow.decisionAmount = full;
    flow.plannedMoveAmount = full;

    $("saConfirmTitle").textContent = tr.confirmHeader(fmtInr(full));
    $("saConfirmQuestion").textContent = tr.confirmQuestion(goalName || s?.goal_name || "Emergency Buffer");
    $("saConfirmEssentials").textContent = tr.essentialsHint;
    $("saConfirmPreviewNote").textContent = tr.previewNote;

    $("saChoiceFullBtn").textContent = fmtInr(full);
    $("saChoiceFullBtn").dataset.amount = String(full);
    $("saChoiceHalfBtn").textContent = fmtInr(half);
    $("saChoiceHalfBtn").dataset.amount = String(half);
    $("saChoiceOtherBtn").textContent = tr.otherBtn;
    $("saChoiceLaterBtn").textContent = tr.laterBtn;
    $("saOtherWrap").classList.add("hidden");
    $("saOtherInput").value = String(full);
    $("saOtherInput").max = String(full);

    flow.contribIdemKey = makeIdem("demo");
    $("saChoiceHalfBtn").classList.toggle("hidden",half===full);
    selectAmount(null);
    openModal("saConfirmModal");
  }

  const choices = ["saChoiceFullBtn","saChoiceHalfBtn","saChoiceOtherBtn"];
  function selectAmount(id) {
    for (const key of choices) {
      $(key).classList.toggle("sa-choice-primary",key===id);
      $(key).setAttribute("aria-pressed",String(key===id));
    }
    const custom = id==="saChoiceOtherBtn";
    $("saOtherWrap").classList.toggle("hidden", !custom);
    const input = $("saOtherInput");
    input.value = custom || !id ? "" : $(id).dataset.amount;
    updateConfirmPreview(input.valueAsNumber);
    if (custom) input.focus();
  }

  function updateConfirmPreview(amount) {
    const s = bridge().getState?.();
    if (!s) return;
    const lang=getLang(), hi=lang==="hi-IN", mr=lang==="mr-IN";
    const valid=Number.isInteger(amount) && amount>0 && amount<=flow.decisionAmount;
    const net=Number(s.set_aside?.net_set_aside_inr ?? s.saved_amount ?? 0);
    const projected=net+(valid?amount:0);
    const pct=Math.min(100,Math.round(100*projected/Math.max(1,s.goal_target||25000)));
    const submit=$("saOtherContinueBtn");
    submit.disabled=!valid;
    submit.textContent=!valid ? (hi?"राशि चुनें":mr?"रक्कम निवडा":"Choose an amount")
      : !s.is_demo ? (hi?"आगे बढ़ें":mr?"पुढे जा":"Continue")
      : hi ? `डेमो में ${fmtInr(amount)} अलग रखें` : mr ? `डेमोमध्ये ${fmtInr(amount)} बाजूला ठेवा` : `Simulate setting aside ${fmtInr(amount)}`;
    const line=$("saConfirmPreviewLine");
    line.textContent=valid
      ? `${fmtInr(net)} → ${fmtInr(projected)} · ${fmtInr(flow.decisionAmount-amount)} ${hi?"बाकी":mr?"शिल्लक":"remaining"}`
      : Number.isFinite(amount) ? `₹1 – ${fmtInr(flow.decisionAmount)}`
      : `${hi?"अभी":mr?"सध्या":"Current goal balance"} · ${fmtInr(net)}`;
    $("saConfirmPreviewBar").style.width=pct+"%";
  }

  // Only explicit demo sessions can post a simulated contribution directly.
  async function confirmSelection() {
    const s=bridge().getState?.();
    const amount=$("saOtherInput").valueAsNumber;
    if (flow.submitting || !s?.set_aside_enabled || !flow.decisionId ||
        !Number.isInteger(amount) || amount<=0 || amount>flow.decisionAmount) return;
    if (!s.is_demo) return openHandoffSheet({amount,decisionIds:flow.decisionIds});
    const controls=[...choices,"saChoiceLaterBtn","saOtherInput","saOtherContinueBtn"];
    flow.submitting=true;
    controls.forEach(id=>$(id).disabled=true);
    const modalClose=$("saConfirmModal").querySelector(".sheet-close");
    if(modalClose)modalClose.disabled=true;
    try {
      const res=await bridge().api("/api/set-aside/contributions",{
        method:"POST",body:JSON.stringify({amount_inr:amount,decision_ids:[flow.decisionId],
          idempotency_key:flow.contribIdemKey,goal_id:s.goal_id})
      });
      if (!res?.state?.is_demo || !res.state.set_aside) throw new Error("Check your demo balance before retrying.");
      const full=fmtInr(flow.decisionAmount), moved=fmtInr(amount), left=fmtInr(flow.decisionAmount-amount);
      const total=fmtInr(res.state.set_aside.net_set_aside_inr ?? res.state.saved_amount);
      const goal=res.state.goal_name;
      const lang=getLang();
      const msg=lang==="hi-IN" ? `डेमो · ${full} कम खर्च हुए। ${moved} अलग रखे, ${left} बाकी। ${goal} · ${total}`
        : lang==="mr-IN" ? `डेमो · ${full} कमी खर्च झाले. ${moved} बाजूला ठेवले, ${left} शिल्लक. ${goal} · ${total}`
        : `Demo · You spent ${full} less, set aside ${moved} and have ${left} remaining. ${goal} balance · ${total}`;
      flow.decisionId=null;
      bridge().setState(res.state);
      closeModal("saConfirmModal");
      bridge().switchTab("home");
      const banner=$("saLastConfirmBanner");
      banner.textContent=msg;
      banner.classList.remove("hidden");
    } catch(e) {
      bridge().showToast?.(e?.message||"Could not record demo progress");
    } finally {
      flow.submitting=false;
      controls.forEach(id=>$(id).disabled=false);
      if(modalClose)modalClose.disabled=false;
    }
  }

  // ---- Step 3: Move It Yourself Handoff Sheet ----
  async function openHandoffSheet({ amount, decisionIds, channel = null }) {
    const s = bridge().getState?.();
    const tr = t();
    const cleanAmt = Math.max(1, Math.round(Number(amount || 0)));
    const isDemo = Boolean(s?.is_demo);

    flow.plannedMoveAmount = cleanAmt;
    flow.decisionIds = Array.isArray(decisionIds) ? decisionIds : [];
    flow.channel = isDemo ? "demo_simulated" : channel || "gpay_self_transfer";
    flow.intentIdemKey = makeIdem("intent");
    flow.contribIdemKey = makeIdem("contrib");
    flow.intentId = null;

    // Create pending intent on server (never credits balance!)
    try {
      const res = await bridge().api("/api/set-aside/intents", {
        method: "POST",
        body: JSON.stringify({
          amount_inr: cleanAmt,
          decision_ids: flow.decisionIds,
          channel: flow.channel,
          idempotency_key: flow.intentIdemKey,
          goal_id: s?.goal_id,
        }),
      });
      if (res?.intent?.id) flow.intentId = res.intent.id;
      if (res?.state) bridge().setState(res.state);
    } catch (e) {
      bridge().showToast?.(e?.message || "Could not create pending plan");
      return;
    }

    $("saHandoffTitle").textContent = isDemo ? tr.demoHandoffTitle(fmtInr(cleanAmt)) : tr.handoffTitle(fmtInr(cleanAmt));
    $("saHandoffAmountBig").textContent = fmtInr(cleanAmt);
    $("saCopyAmountBtn").textContent = tr.copyAmount;
    $("saCopyAmountBtn").dataset.digits = String(cleanAmt);

    // Personal vs Demo instructions (Demo uses simulated steps ONLY!)
    $("saPersonalStepsBox").classList.toggle("hidden", isDemo);
    $("saDemoStepsBox").classList.toggle("hidden", !isDemo);
    $("saCopyAmountBtn").classList.toggle("hidden", isDemo);
    $("saBankPotBtn").classList.toggle("hidden", isDemo);

    $("saGpayTitle").textContent = tr.gpayStepsTitle;
    $("saGpaySteps").textContent = tr.gpaySteps;
    $("saBankPotBtn").textContent = tr.bankPotBtn;
    $("saRemindLaterBtn").textContent = tr.remindLaterBtn;
    $("saSafetyNote").textContent = isDemo ? tr.demoSafetyNote : tr.safetyNote;
    $("saBackToReturnBtn").textContent = isDemo ? tr.simulateMoveBtn : tr.backFromBankBtn;

    closeModal("saConfirmModal");
    closeModal("saWeeklyReviewModal");
    openModal("saHandoffModal");
  }

  // ---- Step 4: On Return / Pending Sheet ----
  function openReturnSheet({ intentId = null, amount = 0, decisionIds = [] }) {
    const s = bridge().getState?.();
    const tr = t();
    flow.intentId = intentId;
    flow.decisionIds = decisionIds;
    flow.plannedMoveAmount = Math.max(1, Math.round(Number(amount || 0)));
    flow.contribIdemKey = makeIdem("contrib");

    $("saReturnTitle").textContent = tr.returnTitle;
    $("saReturnAmountInput").value = String(flow.plannedMoveAmount);
    $("saReturnMovedBtn").textContent = tr.iMovedIt;
    $("saReturnPendingBtn").textContent = tr.stillPending;
    $("saReturnNotMovedBtn").textContent = tr.didntMove;

    closeModal("saHandoffModal");
    openModal("saReturnModal");
  }

  async function submitReturnMoved() {
    if (flow.submitting) return;
    const s = bridge().getState?.();
    const tr = t();
    const amt = Math.round(Number($("saReturnAmountInput").value || 0));
    if (!Number.isFinite(amt) || amt <= 0) {
      bridge().showToast?.("Enter an amount greater than ₹0");
      return;
    }
    flow.submitting = true;
    $("saReturnMovedBtn").disabled = true;
    try {
      const res = await bridge().api("/api/set-aside/contributions", {
        method: "POST",
        body: JSON.stringify({
          amount_inr: amt,
          decision_ids: flow.decisionIds,
          intent_id: flow.intentId,
          idempotency_key: flow.contribIdemKey,
          goal_id: s?.goal_id,
        }),
      });
      if (!res?.state) throw new Error("Check your balance before retrying.");
      bridge().setState(res.state);
      closeModal("saReturnModal");
      flow.decisionId = null;
      bridge().switchTab("home");
      const msg = s?.is_demo ? tr.demoMovedConfirm(fmtInr(amt)) : tr.movedConfirm(fmtInr(amt));
      bridge().showToast?.(msg);
      const banner = $("saLastConfirmBanner");
      if (banner) {
        banner.textContent = msg;
        banner.classList.remove("hidden");
      }
    } catch (e) {
      bridge().showToast?.(e?.message || "Could not record move");
    } finally {
      flow.submitting = false;
      $("saReturnMovedBtn").disabled = false;
    }
  }

  async function submitReturnPending() {
    closeModal("saReturnModal");
    bridge().showToast?.("Kept as pending — tap Check status anytime.");
  }

  async function submitReturnNotMoved() {
    const s = bridge().getState?.();
    if (flow.intentId) {
      try {
        const res = await bridge().api("/api/set-aside/intents/" + encodeURIComponent(flow.intentId), {
          method: "PATCH",
          body: JSON.stringify({ status: "cancelled", goal_id: s?.goal_id }),
        });
        if (res?.state) bridge().setState(res.state);
      } catch {}
    }
    closeModal("saReturnModal");
    bridge().showToast?.("No problem — your spending decision is still saved.");
  }

  // ---- Step 6: Weekly Review Sheet + Private .ics Calendar Reminder ----
  function openWeeklyReviewSheet() {
    const s = bridge().getState?.();
    if (!s?.set_aside) return;
    const tr = t();
    const sa = s.set_aside;

    $("saWeeklyTitle").textContent = tr.weeklyReviewTitle;
    $("saWeeklySub").textContent = tr.weeklyReviewSub;
    $("saBankScheduleAskText").textContent = tr.bankScheduleAsk;

    const listEl = $("saWeeklyDecisionsList");
    const openDecs = (sa.open_decisions || []).filter((d) => !d.has_pending_intent);
    if (openDecs.length === 0) {
      listEl.innerHTML = '<p class="sa-empty-note">All confirmed decisions are covered or pending status check.</p>';
      $("saWeeklyTotalInput").value = "0";
      $("saWeeklyMoveTogetherBtn").disabled = true;
    } else {
      listEl.innerHTML = openDecs
        .map(
          (d) => `
          <label class="sa-weekly-item">
            <input type="checkbox" class="sa-weekly-chk" value="${d.id}" data-open="${d.open_inr}" checked />
            <span class="sa-weekly-item-name">${String(d.source || "Decision").replace(/</g, "&lt;")}</span>
            <strong class="sa-weekly-item-amt">${fmtInr(d.open_inr)}</strong>
          </label>`,
        )
        .join("");
      recalcWeeklyTotal();
      listEl.querySelectorAll(".sa-weekly-chk").forEach((chk) => {
        chk.addEventListener("change", recalcWeeklyTotal);
      });
    }

    // Show link button if unassigned bank-scheduled contribution exists
    const linkWrap = $("saWeeklyLinkExistingWrap");
    const unassigned = sa.unassigned_contributions || [];
    if (linkWrap) {
      if (unassigned.length > 0 && openDecs.length > 0) {
        const firstUn = unassigned[0];
        $("saWeeklyLinkBtn").dataset.entryId = firstUn.id;
        $("saWeeklyLinkBtn").textContent = `Cover open decisions with existing ${fmtInr(firstUn.available_inr)} move`;
        linkWrap.classList.remove("hidden");
      } else {
        linkWrap.classList.add("hidden");
      }
    }

    openModal("saWeeklyReviewModal");
  }

  function recalcWeeklyTotal() {
    const chks = Array.from(document.querySelectorAll(".sa-weekly-chk:checked"));
    const sum = chks.reduce((acc, el) => acc + Math.max(0, Math.round(Number(el.dataset.open || 0))), 0);
    $("saWeeklyTotalInput").value = String(sum);
    $("saWeeklyMoveTogetherBtn").disabled = sum <= 0;
  }

  function downloadPrivateCalendarReminder() {
    // Generic private title & NO rupee amounts!
    const nextSun = new Date(Date.now() + 7 * 86400000);
    const ymd = nextSun.toISOString().slice(0, 10).replace(/-/g, "");
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Lekha//Weekly Check-in//EN",
      "BEGIN:VEVENT",
      "UID:lekha-weekly-" + Date.now() + "@lekha.app",
      "DTSTAMP:" + ymd + "T090000Z",
      "DTSTART:" + ymd + "T100000",
      "DTEND:" + ymd + "T101500",
      "RRULE:FREQ=WEEKLY",
      "SUMMARY:Weekly check-in",
      "DESCRIPTION:Time for your weekly personal review.",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "weekly-checkin.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    bridge().showToast?.("Private calendar reminder downloaded (no amounts included).");
  }

  // ---- Step 7: Retention Check-in Sheet ----
  function openRetentionSheet(milestoneDay = 7) {
    const s = bridge().getState?.();
    if (!s?.set_aside) return;
    const tr = t();
    const net = s.set_aside.net_set_aside_inr;
    $("saRetentionModal").dataset.milestoneDay = String(milestoneDay);
    $("saRetentionTitle").textContent = tr.retentionTitle;
    $("saRetentionQuestion").textContent = `${tr.retentionQuestion} (Currently ${fmtInr(net)})`;
    $("saRetAllBtn").textContent = tr.allBtn;
    $("saRetSomeBtn").textContent = tr.someBtn;
    $("saRetNoneBtn").textContent = tr.noneBtn;
    $("saRetSkipBtn").textContent = tr.skipBtn;
    $("saRetSomeWrap").classList.add("hidden");
    $("saRetRemainingInput").value = "";
    $("saRetRemainingInput").max = String(net);
    openModal("saRetentionModal");
  }

  async function submitRetention(status) {
    if (flow.submitting) return;
    const s = bridge().getState?.();
    const milestoneDay = Number($("saRetentionModal").dataset.milestoneDay || 7);
    const payload = {
      milestone_day: milestoneDay,
      status,
      idempotency_key: makeIdem("ret"),
      goal_id: s?.goal_id,
    };
    if (status === "some") {
      const field = $("saRetRemainingInput");
      if (!field.value || !field.checkValidity() || field.valueAsNumber <= 0 || field.valueAsNumber >= Number(field.max)) {
        field.focus();
        bridge().showToast?.("Enter a remaining balance between zero and your current amount.");
        return;
      }
      payload.remaining_inr = field.valueAsNumber;
    }
    flow.submitting = true;
    try {
      const res = await bridge().api("/api/set-aside/retention-checkin", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      if (res?.state) bridge().setState(res.state);
      closeModal("saRetentionModal");
      bridge().showToast?.(
        status === "skip"
          ? "Check-in skipped (marked unknown)."
          : status === "all"
            ? "Check-in saved — great job keeping it separate!"
            : "Check-in saved — your goal balance is updated supportively.",
      );
    } catch (e) {
      bridge().showToast?.(e?.message || "Could not record check-in");
    } finally {
      flow.submitting = false;
    }
  }

  // ---- Separate "Correct record" Sheet ----
  function openCorrectRecordSheet() {
    const s = bridge().getState?.();
    if (!s?.set_aside) return;
    const tr = t();
    $("saCorrectTitle").textContent = tr.correctRecordTitle;
    $("saCorrectNotice").textContent = tr.correctRecordNotice;
    $("saCorrectNetInput").value = String(s.set_aside.net_set_aside_inr);
    $("saCorrectReasonInput").value = "";
    openModal("saCorrectModal");
  }

  async function submitCorrectRecord() {
    if (flow.submitting) return;
    const s = bridge().getState?.();
    const newNet = Math.round(Number($("saCorrectNetInput").value || 0));
    const reason = String($("saCorrectReasonInput").value || "Manual record correction").trim();
    if (!Number.isFinite(newNet) || newNet < 0) {
      bridge().showToast?.("Balance cannot be negative.");
      return;
    }
    flow.submitting = true;
    try {
      const res = await bridge().api("/api/set-aside/correct", {
        method: "POST",
        body: JSON.stringify({
          new_net_inr: newNet,
          reason,
          idempotency_key: makeIdem("cor"),
          goal_id: s?.goal_id,
        }),
      });
      if (res?.state) bridge().setState(res.state);
      closeModal("saCorrectModal");
      bridge().showToast?.(res?.notice || "Record updated in Lekha.");
    } catch (e) {
      bridge().showToast?.(e?.message || "Could not correct record");
    } finally {
      flow.submitting = false;
    }
  }

  // ---- Honest Weekly Money Wrapped + Private-by-default Share Preview ----
  function enhanceWrappedModal(s,visible) {
    if (typeof visible === "boolean") flow.showWrappedAmounts = visible;
    if (!s?.set_aside_enabled || !s?.set_aside) return;
    const tr = t();
    const w = s.set_aside.weekly || {};
    const show = Boolean(flow.showWrappedAmounts);
    const mask = (v) => (show ? fmtInr(v) : tr.privateHidden);

    if ($("wrappedPrivacyToggleWrap")) $("wrappedPrivacyToggleWrap").classList.remove("hidden");
    if ($("wrappedShowAmountsChk")) $("wrappedShowAmountsChk").checked = show;
    if ($("wrappedShowAmountsLabel")) $("wrappedShowAmountsLabel").textContent = tr.showAmountsLabel;

    if ($("wrappedTotalSaved")) $("wrappedTotalSaved").textContent = mask(w.moved_inr || 0);
    if ($("wrappedProgressPct")) {
      $("wrappedProgressPct").textContent = show
        ? `${fmtInr(w.all_time_set_aside_inr || 0)} (${s.progress_pct}%)`
        : tr.privateHidden;
    }
    if ($("wrappedSaBreakdown")) {
      $("wrappedSaBreakdown").classList.remove("hidden");
      $("wrappedSpentLessVal").textContent = mask(w.spent_less_inr || 0);
      $("wrappedMovedVal").textContent = mask(w.moved_inr || 0);
      $("wrappedTakenBackVal").textContent = mask(w.taken_back_inr || 0);
      $("wrappedNetChangeVal").textContent = show
        ? (w.net_change_inr < 0 ? "-" : "") + fmtInr(Math.abs(w.net_change_inr || 0))
        : tr.privateHidden;
    }
    const demoBadge = $("wrappedDemoPill");
    if (demoBadge) {
      demoBadge.textContent = tr.demoBanner;
      demoBadge.classList.toggle("hidden", !s.is_demo);
    }
  }

  // ---- Bind all Set Aside UI events ----
  function bindSetAsideEvents() {
    // Step 2 buttons
    choices.forEach(id=>$(id)?.addEventListener("click",()=>selectAmount(id)));
    $("saOtherInput")?.addEventListener("input", e=>updateConfirmPreview(e.target.valueAsNumber));
    $("saOtherContinueBtn")?.addEventListener("click",confirmSelection);
    $("saChoiceLaterBtn")?.addEventListener("click", () => {
      closeModal("saConfirmModal");
      bridge().showToast?.("Decision saved — your streak is safe. Move money whenever ready.");
    });

    // Step 3 handoff buttons
    $("saCopyAmountBtn")?.addEventListener("click", async (e) => {
      const digits = String(e.currentTarget.dataset.digits || flow.plannedMoveAmount);
      try {
        await navigator.clipboard?.writeText(digits);
      } catch {}
      e.currentTarget.textContent = t().copiedAmount(digits);
      bridge().showToast?.(`Copied digits only: ${digits}`);
    });
    $("saBankPotBtn")?.addEventListener("click", () => {
      $("saBankPotGuide")?.classList.toggle("hidden");
    });
    $("saRemindLaterBtn")?.addEventListener("click", () => {
      closeModal("saHandoffModal");
      bridge().showToast?.("Saved as pending — tap Check status when you're ready.");
    });
    $("saBackToReturnBtn")?.addEventListener("click", () => {
      openReturnSheet({
        intentId: flow.intentId,
        amount: flow.plannedMoveAmount,
        decisionIds: flow.decisionIds,
      });
    });

    // Step 4 return buttons
    $("saReturnMovedBtn")?.addEventListener("click", submitReturnMoved);
    $("saReturnPendingBtn")?.addEventListener("click", submitReturnPending);
    $("saReturnNotMovedBtn")?.addEventListener("click", submitReturnNotMoved);

    // Pending banner "Check status"
    $("pendingCheckStatusBtn")?.addEventListener("click", () => {
      const s = bridge().getState?.();
      const first = s?.set_aside?.pending_intents?.[0];
      if (!first) return;
      openReturnSheet({
        intentId: first.id,
        amount: first.amount_inr,
        decisionIds: first.decision_ids || [],
      });
    });

    // Open "Still to set aside" chips & Weekly Review entry buttons
    ["homeOpenSetAsideBtn", "islandOpenSetAsideBtn", "homeWeeklyReviewBtn", "islandWeeklyReviewBtn"].forEach((id) => {
      $(id)?.addEventListener("click", openWeeklyReviewSheet);
    });

    // Weekly Review actions
    $("saWeeklyMoveTogetherBtn")?.addEventListener("click", () => {
      const chks = Array.from(document.querySelectorAll(".sa-weekly-chk:checked"));
      const ids = chks.map((el) => el.value);
      const amt = Math.round(Number($("saWeeklyTotalInput").value || 0));
      if (ids.length === 0 || amt <= 0) return;
      openHandoffSheet({ amount: amt, decisionIds: ids });
    });
    $("saWeeklySkipBtn")?.addEventListener("click", () => closeModal("saWeeklyReviewModal"));
    $("saDownloadIcsBtn")?.addEventListener("click", downloadPrivateCalendarReminder);
    $("saBankSchedYesBtn")?.addEventListener("click", async () => {
      const s = bridge().getState?.();
      const amt = Math.round(Number($("saWeeklyTotalInput").value || 0));
      if (amt <= 0) return;
      try {
        const res = await bridge().api("/api/set-aside/contributions", {
          method: "POST",
          body: JSON.stringify({
            amount_inr: amt,
            source: "bank_schedule",
            decision_ids: Array.from(document.querySelectorAll(".sa-weekly-chk:checked")).map((el) => el.value),
            idempotency_key: makeIdem("bsched"),
            goal_id: s?.goal_id,
            note: "Bank recurring self-transfer reported moved",
          }),
        });
        if (res?.state) bridge().setState(res.state);
        closeModal("saWeeklyReviewModal");
        bridge().showToast?.(t().movedConfirm(fmtInr(amt)));
      } catch (e) {
        bridge().showToast?.(e?.message || "Could not record scheduled move");
      }
    });
    $("saWeeklyLinkBtn")?.addEventListener("click", async (e) => {
      const s = bridge().getState?.();
      const entryId = e.currentTarget.dataset.entryId;
      const ids = Array.from(document.querySelectorAll(".sa-weekly-chk:checked")).map((el) => el.value);
      if (!entryId || ids.length === 0) return;
      try {
        const res = await bridge().api("/api/set-aside/link", {
          method: "POST",
          body: JSON.stringify({
            ledger_entry_id: entryId,
            decision_ids: ids,
            goal_id: s?.goal_id,
          }),
        });
        if (res?.state) bridge().setState(res.state);
        closeModal("saWeeklyReviewModal");
        bridge().showToast?.("Covered open decisions using your existing move — no duplicate transfer!");
      } catch (e2) {
        bridge().showToast?.(e2?.message || "Could not link contribution");
      }
    });

    // Retention check-in actions
    $("openRetentionCheckinBtn")?.addEventListener("click", () => {
      const due = bridge().getState?.()?.set_aside?.retention?.due_milestone_day || 7;
      openRetentionSheet(due);
    });
    $("islandRetentionBtn")?.addEventListener("click", () => openRetentionSheet(7));
    $("saRetAllBtn")?.addEventListener("click", () => submitRetention("all"));
    $("saRetSomeBtn")?.addEventListener("click", () => $("saRetSomeWrap")?.classList.remove("hidden"));
    $("saRetSomeSubmitBtn")?.addEventListener("click", () => submitRetention("some"));
    $("saRetNoneBtn")?.addEventListener("click", () => submitRetention("none"));
    $("saRetSkipBtn")?.addEventListener("click", () => submitRetention("skip"));

    // Legacy self-report button
    $("legacySelfReportBtn")?.addEventListener("click", async () => {
      const s = bridge().getState?.();
      const amt = Math.round(Number($("legacySelfReportInput")?.value || 0));
      if (amt <= 0) return;
      try {
        const res = await bridge().api("/api/set-aside/contributions", {
          method: "POST",
          body: JSON.stringify({
            amount_inr: amt,
            source: "legacy_self_report",
            idempotency_key: makeIdem("legacy"),
            goal_id: s?.goal_id,
            note: "Existing savings reported by user",
          }),
        });
        if (res?.state) bridge().setState(res.state);
        bridge().showToast?.(t().movedConfirm(fmtInr(amt)));
      } catch (e) {
        bridge().showToast?.(e?.message || "Could not save amount");
      }
    });

    // Correct record
    $("islandCorrectRecordBtn")?.addEventListener("click", openCorrectRecordSheet);
    $("saCorrectSubmitBtn")?.addEventListener("click", submitCorrectRecord);

    // Wrapped privacy toggle
    $("wrappedShowAmountsChk")?.addEventListener("change", (e) => {
      flow.showWrappedAmounts = Boolean(e.target.checked);
      enhanceWrappedModal(bridge().getState?.());
    });
  }

  window.LekhaSetAside = {
    onStateRendered,
    onAskResult,
    handleAskConfirmDecision,
    openSetAsideConfirmSheet,
    openHandoffSheet,
    openReturnSheet,
    openWeeklyReviewSheet,
    openRetentionSheet,
    openCorrectRecordSheet,
    enhanceWrappedModal,
    isWrappedAmountsVisible: () => Boolean(flow.showWrappedAmounts),
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindSetAsideEvents);
  } else {
    bindSetAsideEvents();
  }
})();
