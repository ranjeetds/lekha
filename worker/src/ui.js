// Lekha — Paste SMS/Bill -> Spot Leaks & Scams -> AI Voice Negotiator & Parent Voice Shield
// Pure minimal light fintech aesthetic (Apple / Wise / Monarch Money / Linear-light)

export const SAAS_HTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover" />
  <title>Lekha — Your Household Money Shield</title>
  <meta name="theme-color" content="#FFFFFF" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="https://unpkg.com/lucide@latest"></script>
  <style>
    :root {
      --bg: #F8FAFC;
      --surface: #FFFFFF;
      --ink: #0F172A;
      --muted: #475569;
      --line: #E2E8F0;
      --emerald: #059669;
      --emerald-hover: #047857;
      --crimson: #E11D48;
    }
    html, body {
      background: var(--bg);
      color: var(--ink);
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
    }
    .font-mono-num {
      font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
      font-variant-numeric: tabular-nums;
    }
    .tabular { font-variant-numeric: tabular-nums; }
    .card {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      box-shadow: 0 1px 2px rgba(15, 23, 42, 0.03), 0 10px 28px -18px rgba(15, 23, 42, 0.07);
      transition: transform 0.22s cubic-bezier(.16,1,.3,1), box-shadow 0.22s cubic-bezier(.16,1,.3,1), border-color 0.2s ease;
    }
    .card-lift:hover {
      transform: translateY(-1.5px);
      box-shadow: 0 8px 24px -12px rgba(15, 23, 42, 0.11);
    }
    button {
      transition: transform 0.15s cubic-bezier(.16,1,.3,1), background-color 0.16s ease, border-color 0.16s ease, color 0.16s ease, box-shadow 0.16s ease;
    }
    button:active { transform: scale(0.98); }
    .nav-active {
      background: #ECFDF5;
      color: #047857;
      font-weight: 700;
    }
    .mobile-dock {
      background: rgba(255, 255, 255, 0.92);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid rgba(226, 232, 240, 0.95);
      box-shadow: 0 14px 36px -12px rgba(15, 23, 42, 0.16);
    }
    .mnav-active { color: #059669 !important; }
    .mnav-active .mnav-pill { background: #ECFDF5; }

    @keyframes tabEnter {
      from { opacity: 0; transform: translateY(10px) scale(0.996); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .tab-enter { animation: tabEnter 0.34s cubic-bezier(.16,1,.3,1) both; }

    @keyframes staggerIn {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .stagger-item { animation: staggerIn 0.32s cubic-bezier(.16,1,.3,1) both; }

    @keyframes sheetUp {
      from { opacity: 0; transform: translateY(24px) scale(0.985); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .sheet-up { animation: sheetUp 0.32s cubic-bezier(.16,1,.3,1) both; }

    @keyframes sheetRight {
      from { opacity: 0; transform: translateX(28px); }
      to { opacity: 1; transform: translateX(0); }
    }
    .sheet-right { animation: sheetRight 0.32s cubic-bezier(.16,1,.3,1) both; }

    @keyframes backdropIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    .backdrop-in { animation: backdropIn 0.2s ease-out both; }

    @keyframes wavePulse {
      0%, 100% { transform: scaleY(0.28); }
      50% { transform: scaleY(1); }
    }
    .wave { display: inline-flex; align-items: center; gap: 3px; height: 18px; }
    .wave span {
      width: 2.5px; height: 100%; border-radius: 999px;
      background: currentColor; transform: scaleY(0.28); transition: transform .2s ease;
    }
    .wave.playing span { animation: wavePulse 0.8s ease-in-out infinite; }
    .wave.playing span:nth-child(2) { animation-delay: .1s; }
    .wave.playing span:nth-child(3) { animation-delay: .2s; }
    .wave.playing span:nth-child(4) { animation-delay: .3s; }
    .wave.playing span:nth-child(5) { animation-delay: .4s; }
    .wave.playing span:nth-child(6) { animation-delay: .5s; }

    @keyframes livePing {
      0% { transform: scale(1); opacity: 0.9; }
      70% { transform: scale(2.1); opacity: 0; }
      100% { transform: scale(2.1); opacity: 0; }
    }
    .live-dot { position: relative; display: inline-flex; width: 8px; height: 8px; }
    .live-dot::before {
      content: ""; position: absolute; inset: 0; border-radius: 999px;
      background: #059669; animation: livePing 1.6s cubic-bezier(0,0,.2,1) infinite;
    }
    .live-dot::after {
      content: ""; position: relative; width: 8px; height: 8px; border-radius: 999px; background: #059669;
    }

    .scan-stage { position: relative; overflow: hidden; }
    @keyframes scanSweep {
      0% { transform: translateY(-100%); opacity: 0; }
      20% { opacity: 1; }
      80% { opacity: 1; }
      100% { transform: translateY(420%); opacity: 0; }
    }
    .scan-stage.scanning::after {
      content: "";
      position: absolute; left: 0; right: 0; top: 0; height: 56px;
      background: linear-gradient(180deg, rgba(5,150,105,0) 0%, rgba(5,150,105,0.14) 70%, rgba(5,150,105,0.65) 100%);
      pointer-events: none;
      animation: scanSweep 1.1s cubic-bezier(.4,0,.2,1) infinite;
    }

    .wf-bar {
      width: 0%;
      transition: width 0.78s cubic-bezier(.16,1,.3,1);
    }
    .gauge-arc {
      transition: stroke-dashoffset 0.85s cubic-bezier(.16,1,.3,1), stroke 0.35s ease;
    }

    /* Tactile 3D-lite button press */
    .btn-3d {
      box-shadow: 0 3px 0 rgba(4, 120, 87, 0.25), 0 6px 14px -6px rgba(5, 150, 105, 0.35);
    }
    .btn-3d:active {
      transform: translateY(2px) scale(0.985) !important;
      box-shadow: 0 1px 0 rgba(4, 120, 87, 0.25);
    }
    .btn-3d-rose {
      box-shadow: 0 3px 0 rgba(190, 18, 60, 0.25), 0 6px 14px -6px rgba(225, 29, 72, 0.35);
    }
    .btn-3d-rose:active {
      transform: translateY(2px) scale(0.985) !important;
      box-shadow: 0 1px 0 rgba(190, 18, 60, 0.25);
    }

    /* Animated XP bar shimmer */
    .xp-fill {
      position: relative;
      overflow: hidden;
      transition: width 0.75s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    @keyframes xpShimmer {
      0% { transform: translateX(-100%); }
      100% { transform: translateX(220%); }
    }
    .xp-fill::after {
      content: "";
      position: absolute;
      inset: 0;
      width: 45%;
      background: linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.55), rgba(255,255,255,0));
      animation: xpShimmer 2.4s ease-in-out infinite;
    }

    /* Floating +XP / +Rs Reward Pop */
    @keyframes xpFloatUp {
      0% { opacity: 0; transform: translate(-50%, 16px) scale(0.82); }
      18% { opacity: 1; transform: translate(-50%, 0) scale(1.06); }
      32% { transform: translate(-50%, -4px) scale(1); }
      80% { opacity: 1; transform: translate(-50%, -26px) scale(1); }
      100% { opacity: 0; transform: translate(-50%, -48px) scale(0.95); }
    }
    .xp-pop {
      position: fixed;
      top: 76px;
      left: 50%;
      z-index: 60;
      pointer-events: none;
      animation: xpFloatUp 2.1s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
    }

    /* Bouncy badge unlock pop */
    @keyframes badgePop {
      0% { transform: scale(0.88); }
      55% { transform: scale(1.08); }
      100% { transform: scale(1); }
    }
    .badge-pop { animation: badgePop 0.48s cubic-bezier(0.34, 1.56, 0.64, 1) both; }
    .badge-unlocked {
      background: #ECFDF5;
      border-color: #6EE7B7;
      box-shadow: 0 6px 20px -10px rgba(5, 150, 105, 0.4);
    }

    /* Triple concentric SVG rings */
    .ring-arc {
      transition: stroke-dashoffset 0.95s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    /* Boss Resistance Meter bar */
    .boss-bar {
      transition: width 0.72s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.45s ease;
    }

    /* Concentric pulsing radar waves behind Scam Shield gauge */
    @keyframes radarExpand {
      0% { transform: scale(0.75); opacity: 0.65; }
      100% { transform: scale(1.55); opacity: 0; }
    }
    .radar-ring {
      position: absolute;
      inset: 6px;
      border-radius: 999px;
      border: 2px solid rgba(225, 29, 72, 0.35);
      pointer-events: none;
      opacity: 0;
    }
    .radar-active .radar-ring { animation: radarExpand 1.8s cubic-bezier(0.16, 1, 0.3, 1) infinite; }
    .radar-active .radar-ring.r2 { animation-delay: 0.6s; }
    .radar-active .radar-ring.r3 { animation-delay: 1.2s; }

    /* 7-bar dancing audio equalizer */
    .wave span:nth-child(7) { animation-delay: .6s; }

    /* Animated emerald liquid-wave Savings Goal Jar */
    .jar-shell {
      position: relative;
      overflow: hidden;
      background: #F8FAFC;
      border: 2px solid #E2E8F0;
      box-shadow: inset 0 2px 8px rgba(15, 23, 42, 0.04);
    }
    .jar-liquid {
      position: absolute;
      left: 0; right: 0; bottom: 0;
      background: linear-gradient(180deg, #10B981 0%, #059669 100%);
      transition: height 0.85s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    @keyframes liquidWaveSlide {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }
    .jar-wave-svg {
      position: absolute;
      top: -11px;
      left: 0;
      width: 200%;
      height: 14px;
      animation: liquidWaveSlide 3.6s linear infinite;
    }
    .spend-bar-fill {
      transition: width 0.65s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.35s ease;
    }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
      }
      button:active { transform: none !important; }
    }
  </style>
</head>
<body class="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
  <canvas id="confettiCanvas" class="fixed inset-0 z-50 pointer-events-none"></canvas>

  <!-- ========================================================= -->
  <!-- DESKTOP LEFT RAIL (CLEAN MINIMAL FINTECH NAVIGATION)      -->
  <!-- ========================================================= -->
  <aside class="hidden lg:flex lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 bg-white border-r border-slate-200 flex-col justify-between p-5 z-30">
    <div>
      <a href="/" class="flex items-center gap-3 px-2 py-1.5 rounded-2xl hover:bg-slate-50 transition">
        <div class="w-9 h-9 rounded-xl bg-[#059669] text-white flex items-center justify-center font-extrabold text-sm shadow-sm">L</div>
        <div>
          <div class="text-sm font-extrabold tracking-tight text-slate-900">Lekha</div>
          <div class="text-[11px] text-slate-500">Household money shield</div>
        </div>
      </a>

      <nav class="mt-7 space-y-1">
        <button data-tab="home" class="tab-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 text-left">
          <i data-lucide="shield-check" class="w-4 h-4"></i>
          <span>Home</span>
        </button>
        <button data-tab="xray" class="tab-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 text-left">
          <i data-lucide="scan-line" class="w-4 h-4"></i>
          <span>Leak X-Ray</span>
        </button>
        <button data-tab="negotiator" class="tab-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 text-left">
          <i data-lucide="phone-call" class="w-4 h-4"></i>
          <span>Negotiator</span>
        </button>
        <button data-tab="shield" class="tab-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 text-left">
          <i data-lucide="shield-alert" class="w-4 h-4"></i>
          <span class="flex-1">Scam Shield</span>
          <span id="navShieldDot" class="hidden w-2 h-2 rounded-full bg-[#E11D48]"></span>
        </button>
      </nav>
    </div>

    <div class="pt-4 border-t border-slate-200">
      <button id="sidebarAccountBtn" type="button" class="w-full flex items-center gap-3 p-2.5 rounded-2xl hover:bg-slate-50 text-left">
        <div id="sidebarAvatar" class="w-9 h-9 rounded-full bg-emerald-50 border border-emerald-200 text-[#047857] flex items-center justify-center font-bold text-xs shrink-0">R</div>
        <div class="min-w-0 flex-1">
          <div id="sidebarUserName" class="text-xs font-bold text-slate-900 truncate">Your Account</div>
          <div id="sidebarUserEmail" class="text-[11px] text-slate-500 truncate">Account &amp; export</div>
        </div>
        <i data-lucide="chevron-right" class="w-4 h-4 text-slate-400"></i>
      </button>
    </div>
  </aside>

  <!-- ========================================================= -->
  <!-- MAIN APP SHELL                                            -->
  <!-- ========================================================= -->
  <div class="lg:pl-64 min-h-screen flex flex-col">

    <!-- Clean Minimal Sticky Header -->
    <header class="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <div class="flex items-center gap-2.5 min-w-0">
          <div class="lg:hidden w-8 h-8 rounded-xl bg-[#059669] text-white flex items-center justify-center font-extrabold text-xs shrink-0">L</div>
          <h1 id="headerTitle" class="text-base sm:text-lg font-extrabold tracking-tight text-slate-900 truncate">Namaste</h1>
        </div>

        <div class="flex items-center gap-2.5 shrink-0">
          <label class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F8FAFC] border border-slate-200 text-xs font-semibold text-slate-700">
            <i data-lucide="languages" class="w-3.5 h-3.5 text-[#059669]"></i>
            <select id="langSelect" class="bg-transparent focus:outline-none text-xs font-semibold text-slate-800 cursor-pointer">
              <option value="hi-IN">हिंदी (Hindi)</option>
              <option value="en-IN" selected>English</option>
              <option value="mr-IN">मराठी (Marathi)</option>
              <option value="ta-IN">தமிழ் (Tamil)</option>
              <option value="te-IN">తెలుగు (Telugu)</option>
              <option value="kn-IN">ಕನ್ನಡ (Kannada)</option>
              <option value="bn-IN">বাংলা (Bengali)</option>
              <option value="gu-IN">ગુજરાતી (Gujarati)</option>
            </select>
          </label>

          <button id="topAccountBtn" type="button" title="Account & Settings" class="w-9 h-9 rounded-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-[#047857] flex items-center justify-center font-bold text-xs">
            <span id="topAvatarInitial">R</span>
          </button>
        </div>
      </div>
      <!-- Compact Gamified Streak & Shield XP Bar -->
      <div class="border-t border-slate-100 bg-[#F8FAFC]/90">
        <div class="max-w-5xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-3 text-xs">
          <div class="flex items-center gap-2 shrink-0">
            <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 font-extrabold">
              <i data-lucide="flame" class="w-3.5 h-3.5 text-amber-500"></i>
              <span id="gameStreakText">5-day streak</span>
            </span>
            <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#047857] font-extrabold">
              <i data-lucide="award" class="w-3.5 h-3.5 text-[#059669]"></i>
              <span id="gameLevelBadge">Lv.1 Aware Saver</span>
            </span>
          </div>
          <div class="flex items-center gap-2.5 flex-1 max-w-xs">
            <div class="flex-1 h-2 rounded-full bg-slate-200 overflow-hidden">
              <div id="gameXpBar" class="xp-fill h-full rounded-full bg-[#059669]" style="width:15%"></div>
            </div>
            <span id="gameXpLabel" class="font-mono-num text-[11px] font-bold text-slate-600 shrink-0">0 / 200 XP</span>
          </div>
        </div>
      </div>
    </header>

    <main class="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 pt-6 pb-28 lg:pb-12">

      <!-- ========================================================= -->
      <!-- TAB 1: HOME (YOUR HOUSEHOLD MONEY SHIELD)                 -->
      <!-- ========================================================= -->
      <section id="tab-home" class="tab-panel space-y-6">

        <!-- Hero Impact Card + 3-Bar Mini Leak Waterfall -->
        <div class="card rounded-3xl p-6 sm:p-8 space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
            <div>
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-xs font-semibold text-[#047857]">
                <span class="live-dot"></span>
                <span>Household Money Shield Active</span>
              </div>
              <div class="mt-4 text-xs sm:text-sm font-medium text-slate-500">Total protected &amp; recovered</div>
              <div id="homeHeroTotal" class="mt-1 font-mono-num text-4xl sm:text-5xl font-bold tracking-tight text-slate-900">₹0</div>
              <div class="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-slate-600">
                <span>Scams blocked: <strong id="homeStatScams" class="font-mono-num text-[#E11D48]">₹0</strong></span>
                <span>Refunds claimed: <strong id="homeStatClaimed" class="font-mono-num text-[#059669]">₹0</strong></span>
                <span>Negotiable savings: <strong id="homeStatNegotiable" class="font-mono-num text-slate-900">₹0</strong></span>
              </div>
            </div>

            <div class="flex flex-col items-stretch sm:items-end gap-2 shrink-0">
              <button id="weeklyBriefBtn" type="button" class="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-[#047857] text-xs sm:text-sm font-bold">
                <i data-lucide="volume-2" class="w-4 h-4"></i>
                <span id="weeklyBriefLabel">Listen to Weekly Family Audio Brief</span>
                <span id="weeklyWave" class="wave text-[#059669]"><span></span><span></span><span></span><span></span><span></span></span>
              </button>
              <span class="text-[11px] text-slate-400 sm:text-right">Spoken in your selected language</span>
            </div>
          </div>

          <!-- 3-Bar Mini Household Leak Waterfall -->
          <div class="pt-5 border-t border-slate-100 space-y-3">
            <div class="flex items-center justify-between text-xs">
              <span class="font-bold text-slate-700">Household Leak Waterfall</span>
              <span class="text-slate-400">Live protection breakdown</span>
            </div>
            <div class="grid sm:grid-cols-3 gap-3">
              <div class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 space-y-2">
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-slate-600">Scams Blocked</span>
                  <span id="miniWfScamVal" class="font-mono-num font-bold text-[#E11D48]">₹14,999</span>
                </div>
                <div class="h-2 rounded-full bg-slate-200 overflow-hidden">
                  <div id="miniWfScamBar" class="wf-bar h-full rounded-full bg-[#E11D48]" data-pct="78"></div>
                </div>
              </div>
              <div class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 space-y-2">
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-slate-600">Negotiable Fees</span>
                  <span id="miniWfNegVal" class="font-mono-num font-bold text-[#059669]">₹1,884</span>
                </div>
                <div class="h-2 rounded-full bg-slate-200 overflow-hidden">
                  <div id="miniWfNegBar" class="wf-bar h-full rounded-full bg-[#059669]" data-pct="42"></div>
                </div>
              </div>
              <div class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 space-y-2">
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-slate-600">Silent Auto-Pays</span>
                  <span id="miniWfSubVal" class="font-mono-num font-bold text-amber-600">₹5,988/yr</span>
                </div>
                <div class="h-2 rounded-full bg-slate-200 overflow-hidden">
                  <div id="miniWfSubBar" class="wf-bar h-full rounded-full bg-amber-500" data-pct="56"></div>
                </div>
              </div>
            </div>
          </div>

          <!-- Spoken Weekly Brief Box -->
          <div id="weeklyBriefBox" class="hidden p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 text-sm text-slate-700 leading-relaxed">
            <div class="flex items-center justify-between mb-1">
              <span class="text-xs font-bold text-[#047857]">Weekly Family Audio Brief</span>
              <button id="closeWeeklyBrief" type="button" class="text-xs text-slate-400 hover:text-slate-700">Hide</button>
            </div>
            <p id="weeklyBriefText"></p>
          </div>
        </div>

        <!-- Apple-Fitness-Style Triple Protection Rings + 4 Achievement Badges -->
        <div class="grid lg:grid-cols-12 gap-4 items-stretch">
          <!-- Triple Concentric SVG Rings Card -->
          <div class="lg:col-span-5 card rounded-3xl p-5 flex items-center gap-5">
            <div class="relative w-32 h-32 shrink-0 flex items-center justify-center">
              <svg class="w-32 h-32 -rotate-90" viewBox="0 0 128 128">
                <!-- Outer Emerald Track & Ring (r=54, C=339.29) -->
                <circle cx="64" cy="64" r="54" fill="none" stroke="#ECFDF5" stroke-width="9"></circle>
                <circle id="ringLeaks" class="ring-arc" cx="64" cy="64" r="54" fill="none" stroke="#059669" stroke-width="9" stroke-linecap="round" stroke-dasharray="339.29" stroke-dashoffset="339.29"></circle>
                <!-- Middle Amber Track & Ring (r=41, C=257.61) -->
                <circle cx="64" cy="64" r="41" fill="none" stroke="#FFFBEB" stroke-width="9"></circle>
                <circle id="ringNeg" class="ring-arc" cx="64" cy="64" r="41" fill="none" stroke="#F59E0B" stroke-width="9" stroke-linecap="round" stroke-dasharray="257.61" stroke-dashoffset="257.61"></circle>
                <!-- Inner Coral/Rose Track & Ring (r=28, C=175.93) -->
                <circle cx="64" cy="64" r="28" fill="none" stroke="#FFF1F2" stroke-width="9"></circle>
                <circle id="ringShield" class="ring-arc" cx="64" cy="64" r="28" fill="none" stroke="#F43F5E" stroke-width="9" stroke-linecap="round" stroke-dasharray="175.93" stroke-dashoffset="175.93"></circle>
              </svg>
              <div class="absolute inset-0 flex flex-col items-center justify-center">
                <span id="ringsPctLabel" class="font-mono-num text-sm font-extrabold text-slate-900">0%</span>
                <span class="text-[9px] font-bold uppercase tracking-wider text-slate-400">Shield</span>
              </div>
            </div>
            <div class="space-y-2 text-xs flex-1 min-w-0">
              <div class="text-sm font-extrabold text-slate-900">Daily Shield Rings</div>
              <div class="flex items-center justify-between gap-2">
                <span class="flex items-center gap-1.5 text-slate-600"><span class="w-2 h-2 rounded-full bg-[#059669]"></span>Leaks Caught</span>
                <strong id="ringLeaksCount" class="font-mono-num text-slate-900">0/3</strong>
              </div>
              <div class="flex items-center justify-between gap-2">
                <span class="flex items-center gap-1.5 text-slate-600"><span class="w-2 h-2 rounded-full bg-amber-500"></span>Bills Negotiated</span>
                <strong id="ringNegCount" class="font-mono-num text-slate-900">0/2</strong>
              </div>
              <div class="flex items-center justify-between gap-2">
                <span class="flex items-center gap-1.5 text-slate-600"><span class="w-2 h-2 rounded-full bg-rose-500"></span>Parents Shielded</span>
                <strong id="ringShieldCount" class="font-mono-num text-slate-900">0/2</strong>
              </div>
            </div>
          </div>

          <!-- 4 Interactive Achievement Badges -->
          <div class="lg:col-span-7 card rounded-3xl p-5 flex flex-col justify-between gap-3">
            <div class="flex items-center justify-between">
              <div>
                <div class="text-sm font-extrabold text-slate-900">Household Achievements</div>
                <div class="text-xs text-slate-500">Tap any badge to unlock it &amp; earn bonus Shield XP</div>
              </div>
              <span id="badgesUnlockedCount" class="font-mono-num text-xs font-bold text-[#059669]">0 / 4 unlocked</span>
            </div>
            <div id="badgesGrid" class="grid grid-cols-2 sm:grid-cols-4 gap-2.5"></div>
          </div>
        </div>

        <!-- Real-Time Expenditure & Live "Skip & Save" Gamification Card -->
        <div class="grid lg:grid-cols-12 gap-4 items-stretch">
          <!-- Left: Real-Time Expenditure & Safe-to-Spend Today -->
          <div class="lg:col-span-6 card rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div class="space-y-3">
              <div class="flex items-start justify-between gap-3">
                <div>
                  <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Real-Time Expenditure</div>
                  <h2 class="text-base font-extrabold text-slate-900 mt-0.5">Safe to spend today</h2>
                </div>
                <div class="text-right">
                  <div id="safeTodayAmt" class="font-mono-num text-2xl sm:text-3xl font-extrabold text-[#059669]">₹0</div>
                  <div id="daysLeftLabel" class="text-[11px] text-slate-400">per day left this month</div>
                </div>
              </div>

              <!-- Live Monthly Spend vs Budget Progress Bar -->
              <div class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-2">
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-slate-600">Monthly Spend</span>
                  <span class="font-mono-num font-bold text-slate-900">
                    <span id="liveSpentAmt">₹0</span>
                    <span class="text-slate-400 font-normal"> / </span>
                    <span id="liveBudgetAmt">₹35,000</span>
                  </span>
                </div>
                <div class="h-2.5 rounded-full bg-slate-200 overflow-hidden">
                  <div id="liveSpendBar" class="spend-bar-fill h-full rounded-full bg-[#059669]" style="width:0%"></div>
                </div>
              </div>
            </div>

            <!-- 1-Tap Quick-Log Chips + Custom Spend Input -->
            <div class="space-y-2.5">
              <div class="text-[11px] font-bold text-slate-500">Quick-log a spend (updates Safe-to-Spend live)</div>
              <div class="flex flex-wrap gap-1.5">
                <button type="button" data-spend-amt="120" data-spend-cat="Coffee" class="quick-spend-btn px-3 py-1.5 rounded-full bg-slate-100 hover:bg-rose-50 hover:text-[#E11D48] border border-slate-200 text-xs font-bold text-slate-700">Coffee ₹120</button>
                <button type="button" data-spend-amt="380" data-spend-cat="Food Delivery" class="quick-spend-btn px-3 py-1.5 rounded-full bg-slate-100 hover:bg-rose-50 hover:text-[#E11D48] border border-slate-200 text-xs font-bold text-slate-700">Food Delivery ₹380</button>
                <button type="button" data-spend-amt="210" data-spend-cat="Cab" class="quick-spend-btn px-3 py-1.5 rounded-full bg-slate-100 hover:bg-rose-50 hover:text-[#E11D48] border border-slate-200 text-xs font-bold text-slate-700">Cab ₹210</button>
              </div>
              <form id="customSpendForm" class="flex gap-2">
                <input id="customSpendAmt" type="number" min="1" placeholder="₹ Amount" required class="w-24 sm:w-28 rounded-xl bg-[#F8FAFC] border border-slate-200 focus:bg-white focus:border-[#059669] focus:outline-none px-3 py-2 font-mono-num text-xs font-bold text-slate-900" />
                <input id="customSpendCat" placeholder="Category (e.g. Groceries)" class="flex-1 rounded-xl bg-[#F8FAFC] border border-slate-200 focus:bg-white focus:border-[#059669] focus:outline-none px-3 py-2 text-xs text-slate-900" />
                <button type="submit" class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-extrabold text-slate-800">Log</button>
              </form>
              <div id="todaySpendTicker" class="text-[11px] text-slate-500 truncate">No quick spends logged yet today.</div>
            </div>
          </div>

          <!-- Right: Real-Time "Skip Impulse & Bank It!" + Animated Liquid-Wave Savings Jar -->
          <div class="lg:col-span-6 card rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div class="flex items-center gap-4 sm:gap-5">
              <!-- Animated Emerald Liquid-Wave Savings Goal Jar -->
              <div class="jar-shell w-24 h-32 sm:w-28 sm:h-36 rounded-3xl shrink-0 flex flex-col items-center justify-center">
                <div id="jarLiquid" class="jar-liquid" style="height:56%">
                  <svg class="jar-wave-svg" viewBox="0 0 240 16" preserveAspectRatio="none">
                    <path d="M0,8 C30,16 60,0 90,8 C120,16 150,0 180,8 C210,16 240,0 240,8 L240,16 L0,16 Z" fill="#10B981"></path>
                  </svg>
                </div>
                <div class="relative z-10 text-center px-2 py-1 rounded-xl bg-white/85 backdrop-blur-xs border border-white/80 shadow-xs">
                  <div id="jarPctText" class="font-mono-num text-sm font-extrabold text-[#047857]">57%</div>
                  <div class="text-[9px] font-bold uppercase tracking-wider text-slate-500">Goal Jar</div>
                </div>
              </div>

              <div class="min-w-0 flex-1 space-y-1.5">
                <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-extrabold text-[#047857]">
                  <i data-lucide="piggy-bank" class="w-3.5 h-3.5"></i>
                  <span>Saved today: <span id="savedTodayAmt" class="font-mono-num">₹0</span></span>
                </div>
                <h2 class="text-base font-extrabold text-slate-900">Skip impulse &amp; bank it!</h2>
                <div class="text-xs text-slate-600">
                  Household Savings Goal:
                  <strong id="jarSavedAmt" class="font-mono-num text-slate-900">₹14,200</strong>
                  <span class="text-slate-400"> / </span>
                  <span id="jarGoalAmt" class="font-mono-num text-slate-500">₹25,000</span>
                </div>
              </div>
            </div>

            <!-- 3 Tactile 1-Tap Skip & Bank Challenge Chips -->
            <div class="space-y-2">
              <div class="text-[11px] font-bold text-slate-500">Tap any temptation you skipped to fill your jar (+120 XP)</div>
              <div class="grid gap-2">
                <button type="button" data-skip-amt="350" data-skip-label="Cooked instead of Zomato" class="skip-save-btn btn-3d w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-xs font-bold text-[#047857]">
                  <span>Cooked instead of Zomato</span>
                  <span class="font-mono-num px-2 py-0.5 rounded-lg bg-white text-[#059669] font-extrabold">+₹350</span>
                </button>
                <button type="button" data-skip-amt="180" data-skip-label="Skipped café coffee" class="skip-save-btn btn-3d w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-xs font-bold text-[#047857]">
                  <span>Skipped café coffee</span>
                  <span class="font-mono-num px-2 py-0.5 rounded-lg bg-white text-[#059669] font-extrabold">+₹180</span>
                </button>
                <button type="button" data-skip-amt="500" data-skip-label="Skipped impulse cart" class="skip-save-btn btn-3d w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-xs font-bold text-[#047857]">
                  <span>Skipped impulse cart</span>
                  <span class="font-mono-num px-2 py-0.5 rounded-lg bg-white text-[#059669] font-extrabold">+₹500</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- 3 Direct Action Launchers (The Unified 3-Step Loop) -->
        <div class="grid sm:grid-cols-3 gap-3.5">
          <button type="button" data-launch="xray" class="launcher-btn card card-lift rounded-3xl p-5 text-left flex flex-col justify-between gap-4">
            <div class="flex items-center justify-between">
              <div class="w-10 h-10 rounded-2xl bg-emerald-50 text-[#059669] flex items-center justify-center">
                <i data-lucide="scan-line" class="w-5 h-5"></i>
              </div>
              <span class="font-mono-num text-[11px] font-bold text-slate-400">STEP 01</span>
            </div>
            <div>
              <div class="text-sm font-extrabold text-slate-900">X-Ray SMS or Bill</div>
              <p class="text-xs text-slate-500 mt-1 leading-relaxed">Paste bank SMS or bills to surface hidden fees, auto-pays, and UPI traps instantly.</p>
            </div>
            <div class="inline-flex items-center gap-1 text-xs font-bold text-[#059669]">Open Leak X-Ray <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i></div>
          </button>

          <button type="button" data-launch="negotiator" class="launcher-btn card card-lift rounded-3xl p-5 text-left flex flex-col justify-between gap-4">
            <div class="flex items-center justify-between">
              <div class="w-10 h-10 rounded-2xl bg-emerald-50 text-[#059669] flex items-center justify-center">
                <i data-lucide="phone-call" class="w-5 h-5"></i>
              </div>
              <span class="font-mono-num text-[11px] font-bold text-slate-400">STEP 02</span>
            </div>
            <div>
              <div class="text-sm font-extrabold text-slate-900">Negotiate a Bill by Voice</div>
              <p class="text-xs text-slate-500 mt-1 leading-relaxed">Let Lekha talk to your bank, broadband, or restaurant in Hindi, Marathi, or Tamil.</p>
            </div>
            <div class="inline-flex items-center gap-1 text-xs font-bold text-[#059669]">Launch Voice Negotiator <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i></div>
          </button>

          <button type="button" data-launch="shield" class="launcher-btn card card-lift rounded-3xl p-5 text-left flex flex-col justify-between gap-4">
            <div class="flex items-center justify-between">
              <div class="w-10 h-10 rounded-2xl bg-rose-50 text-[#E11D48] flex items-center justify-center">
                <i data-lucide="shield-alert" class="w-5 h-5"></i>
              </div>
              <span class="font-mono-num text-[11px] font-bold text-slate-400">STEP 03</span>
            </div>
            <div>
              <div class="text-sm font-extrabold text-slate-900">Check a Scam &amp; Warn Parents</div>
              <p class="text-xs text-slate-500 mt-1 leading-relaxed">Score any suspicious UPI/KYC text, send Aai or Papa a voice warning, and prep 1930 kit.</p>
            </div>
            <div class="inline-flex items-center gap-1 text-xs font-bold text-[#E11D48]">Open Scam Shield <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i></div>
          </button>
        </div>

        <!-- Open Claims & Alerts (Live from GET /api/disputes) -->
        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <h2 class="text-base font-extrabold text-slate-900">Open claims &amp; saved refunds</h2>
            <span id="homeClaimsCount" class="font-mono-num text-xs font-semibold text-slate-500">0 items</span>
          </div>
          <div id="homeClaimsList" class="space-y-2.5"></div>
        </div>
      </section>

      <!-- ========================================================= -->
      <!-- TAB 2: LEAK X-RAY (SMS & BILL X-RAY -> 1-TAP HANDOFFS)    -->
      <!-- ========================================================= -->
      <section id="tab-xray" class="tab-panel hidden space-y-6">
        <div class="grid lg:grid-cols-12 gap-6 items-start">

          <!-- Left: Input Stage -->
          <div class="lg:col-span-5 card rounded-3xl p-5 sm:p-6 space-y-4">
            <div>
              <h2 class="text-lg font-extrabold text-slate-900">Money-Leak X-Ray</h2>
              <p class="text-xs text-slate-500 mt-0.5">Paste a month of bank/UPI SMS alerts or upload any receipt to surface every rupee leaking out.</p>
            </div>

            <!-- 3 Instant Realistic Indian Household Sample Packs -->
            <div class="space-y-1.5">
              <div class="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Instant Indian Household Packs</div>
              <div class="flex flex-wrap gap-1.5">
                <button type="button" data-xray-sample="sms" class="xray-sample px-3 py-1.5 rounded-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-[#047857] text-xs font-bold">1 Month Bank &amp; UPI SMS</button>
                <button type="button" data-xray-sample="bills" class="xray-sample px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-semibold">Restaurant &amp; Hospital Bills</button>
                <button type="button" data-xray-sample="scam" class="xray-sample px-3 py-1.5 rounded-full bg-rose-50 hover:bg-rose-100 border border-rose-200 text-[#E11D48] text-xs font-semibold">Suspicious UPI / KYC Messages</button>
              </div>
            </div>

            <textarea id="xrayInput" rows="7" placeholder="Paste bank SMS alerts, UPI notifications, or itemized bill text here..." class="w-full rounded-2xl bg-[#F8FAFC] border border-slate-200 focus:bg-white focus:border-[#059669] focus:outline-none p-3.5 text-xs sm:text-sm text-slate-900 leading-relaxed"></textarea>

            <!-- Optional Photo / PDF Receipt Upload -->
            <label class="flex items-center justify-between gap-3 p-3 rounded-2xl border border-dashed border-slate-300 hover:border-[#059669] bg-[#F8FAFC] cursor-pointer">
              <span class="flex items-center gap-2.5 min-w-0">
                <i data-lucide="upload-cloud" class="w-4 h-4 text-[#059669] shrink-0"></i>
                <span id="xrayFileName" class="text-xs font-semibold text-slate-600 truncate">Or attach a receipt photo / PDF</span>
              </span>
              <span class="text-[11px] font-bold text-[#059669] shrink-0">Browse</span>
              <input id="xrayFileInput" type="file" accept="image/*,.pdf" class="hidden" />
            </label>

            <button id="runXrayBtn" type="button" class="btn-3d w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#059669] hover:bg-[#047857] text-white text-sm font-bold shadow-sm">
              <i data-lucide="sparkles" class="w-4 h-4"></i>
              <span id="runXrayLabel">Run Money-Leak X-Ray</span>
            </button>
          </div>

          <!-- Right: Animated Waterfall + Actionable Leak & Threat Cards -->
          <div id="xrayStageCard" class="lg:col-span-7 card scan-stage rounded-3xl p-5 sm:p-6 space-y-5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 class="text-base font-extrabold text-slate-900">Money-Leak Waterfall &amp; Actions</h3>
                <p id="xraySubtitle" class="text-xs text-slate-500 mt-0.5">Pick a sample pack or paste your own messages to run a live X-Ray.</p>
              </div>
              <span id="xrayTotalBadge" class="hidden px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 font-mono-num text-xs font-bold text-[#047857]">₹0 at stake</span>
            </div>

            <!-- Visual Proportional Waterfall Bars -->
            <div id="xrayWaterfall" class="hidden p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-3">
              <div class="space-y-1.5">
                <div class="flex justify-between text-xs">
                  <span class="font-bold text-[#E11D48]">Scams Blocked</span>
                  <span id="wfScamsAmt" class="font-mono-num font-bold text-slate-900">₹0</span>
                </div>
                <div class="h-2.5 rounded-full bg-slate-200 overflow-hidden">
                  <div id="wfScamsBar" class="wf-bar h-full rounded-full bg-[#E11D48]" data-pct="0"></div>
                </div>
              </div>
              <div class="space-y-1.5">
                <div class="flex justify-between text-xs">
                  <span class="font-bold text-[#059669]">Negotiable Fees &amp; Overcharges</span>
                  <span id="wfNegAmt" class="font-mono-num font-bold text-slate-900">₹0</span>
                </div>
                <div class="h-2.5 rounded-full bg-slate-200 overflow-hidden">
                  <div id="wfNegBar" class="wf-bar h-full rounded-full bg-[#059669]" data-pct="0"></div>
                </div>
              </div>
              <div class="space-y-1.5">
                <div class="flex justify-between text-xs">
                  <span class="font-bold text-amber-700">Silent Auto-Pays</span>
                  <span id="wfAutoAmt" class="font-mono-num font-bold text-slate-900">₹0</span>
                </div>
                <div class="h-2.5 rounded-full bg-slate-200 overflow-hidden">
                  <div id="wfAutoBar" class="wf-bar h-full rounded-full bg-amber-500" data-pct="0"></div>
                </div>
              </div>
            </div>

            <!-- Actionable Leak Cards with 1-Tap Handoffs -->
            <div id="xrayCardsList" class="space-y-3">
              <div class="p-8 rounded-2xl bg-[#F8FAFC] border border-dashed border-slate-200 text-center text-xs text-slate-500">
                Every spotted leak or scam appears here with a direct 1-tap handoff to <strong>Voice Negotiator</strong> or <strong>Parent Scam Shield</strong>.
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ========================================================= -->
      <!-- TAB 3: NEGOTIATOR (LIVE INDIAN-LANGUAGE VOICE NEGOTIATOR) -->
      <!-- ========================================================= -->
      <section id="tab-negotiator" class="tab-panel hidden space-y-6">
        <div class="grid lg:grid-cols-12 gap-6 items-start">

          <!-- Left: Scenario Setup -->
          <div class="lg:col-span-5 card rounded-3xl p-5 sm:p-6 space-y-4">
            <div>
              <h2 class="text-lg font-extrabold text-slate-900">AI Voice Negotiator</h2>
              <p class="text-xs text-slate-500 mt-0.5">Choose a bill or bank fee and hear Lekha negotiate a waiver live in your Indian language.</p>
            </div>

            <div class="space-y-1.5">
              <div class="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Quick Scenarios</div>
              <div class="flex flex-wrap gap-1.5">
                <button type="button" data-neg-preset="hdfc" class="neg-preset px-3 py-1.5 rounded-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-[#047857] text-xs font-bold">HDFC ₹590 Card Fee Waiver</button>
                <button type="button" data-neg-preset="airtel" class="neg-preset px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-semibold">Airtel Broadband 30% Off</button>
                <button type="button" data-neg-preset="restaurant" class="neg-preset px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-semibold">Restaurant ₹295 Service Charge</button>
                <button type="button" data-neg-preset="hospital" class="neg-preset px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-semibold">Hospital ₹650 Overbill</button>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-[11px] font-bold text-slate-600 mb-1">Merchant / Bank</label>
                <input id="negMerchant" value="HDFC Bank Credit Card" class="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 focus:bg-white focus:border-[#059669] focus:outline-none px-3 py-2.5 text-xs sm:text-sm font-semibold text-slate-900" />
              </div>
              <div>
                <label class="block text-[11px] font-bold text-slate-600 mb-1">Amount (₹)</label>
                <input id="negAmount" type="number" value="590" class="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 focus:bg-white focus:border-[#059669] focus:outline-none px-3 py-2.5 font-mono-num text-xs sm:text-sm font-bold text-slate-900" />
              </div>
            </div>

            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Issue / Scenario</label>
              <input id="negScenario" value="Annual credit card fee ₹590 charged despite regular usage — request full waiver" class="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 focus:bg-white focus:border-[#059669] focus:outline-none px-3 py-2.5 text-xs text-slate-900" />
            </div>

            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Call Language</label>
              <select id="negLang" class="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3 py-2.5 text-xs sm:text-sm font-semibold text-slate-800">
                <option value="hi-IN" selected>हिंदी (Hindi)</option>
                <option value="mr-IN">मराठी (Marathi)</option>
                <option value="ta-IN">தமிழ் (Tamil)</option>
                <option value="te-IN">తెలుగు (Telugu)</option>
                <option value="en-IN">English</option>
              </select>
            </div>

            <button id="startNegBtn" type="button" class="btn-3d w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#059669] hover:bg-[#047857] text-white text-sm font-bold shadow-sm">
              <i data-lucide="phone-call" class="w-4 h-4"></i>
              <span id="startNegLabel">Start Live AI Negotiation</span>
            </button>
          </div>

          <!-- Right: Sleek Minimal Light Live Call Stage -->
          <div class="lg:col-span-7 card rounded-3xl p-5 sm:p-6 space-y-5">
            <!-- Live Call Header -->
            <div class="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-200 text-[#059669] flex items-center justify-center">
                  <i data-lucide="headset" class="w-5 h-5"></i>
                </div>
                <div>
                  <div class="flex items-center gap-2">
                    <span id="callStatusDot" class="live-dot hidden"></span>
                    <span id="callStageTitle" class="text-sm font-extrabold text-slate-900">Live Voice Call Stage</span>
                  </div>
                  <div id="callStageSub" class="text-xs text-slate-500">Tap "Start Live AI Negotiation" to hear Turn 1</div>
                </div>
              </div>

              <!-- Dual-Speaker Animated Waveform Bars -->
              <div class="flex items-center gap-3 px-3.5 py-2 rounded-2xl bg-[#F8FAFC] border border-slate-200">
                <div class="flex items-center gap-1.5 text-[11px] font-bold text-slate-500">
                  <span>Merchant</span>
                  <span id="merchantWave" class="wave text-slate-400"><span></span><span></span><span></span><span></span></span>
                </div>
                <span class="text-slate-300">|</span>
                <div class="flex items-center gap-1.5 text-[11px] font-bold text-[#059669]">
                  <span>Lekha</span>
                  <span id="lekhaWave" class="wave text-[#059669]"><span></span><span></span><span></span><span></span><span></span><span></span><span></span></span>
                </div>
              </div>
            </div>

            <!-- Gamified "Beat the Bank Desk" Boss Resistance Meter -->
            <div class="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-2.5">
              <div class="flex items-center justify-between gap-2 text-xs">
                <span class="font-extrabold text-slate-800 flex items-center gap-1.5">
                  <i data-lucide="swords" class="w-3.5 h-3.5 text-[#E11D48]"></i>
                  <span>Bank Desk Resistance</span>
                </span>
                <span id="bossStatusPill" class="font-mono-num text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-[#E11D48]">100% Stubborn</span>
              </div>
              <div class="h-3 rounded-full bg-slate-200 overflow-hidden">
                <div id="bossMeterBar" class="boss-bar h-full rounded-full bg-[#E11D48]" style="width:100%"></div>
              </div>
            </div>

            <!-- Victory Celebration Banner (reveals when Boss hits 0%) -->
            <div id="negVictoryBanner" class="hidden badge-pop p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-300 flex flex-wrap items-center justify-between gap-3">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-2xl bg-[#059669] text-white flex items-center justify-center shrink-0">
                  <i data-lucide="trophy" class="w-5 h-5"></i>
                </div>
                <div>
                  <div class="text-sm font-extrabold text-[#047857]">FEE WAIVED — YOU BEAT THE DESK!</div>
                  <div id="negVictorySub" class="text-xs font-semibold text-slate-700">+₹590 Won · +250 Shield XP earned</div>
                </div>
              </div>
              <span class="px-3 py-1 rounded-full bg-white border border-emerald-200 font-mono-num text-xs font-extrabold text-[#059669]">0% Resistance</span>
            </div>

            <!-- Live Transcript Feed -->
            <div id="negFeed" class="space-y-3 min-h-[210px] max-h-[340px] overflow-y-auto pr-1">
              <div class="p-6 rounded-2xl bg-[#F8FAFC] border border-dashed border-slate-200 text-center text-xs text-slate-500">
                Lekha speaks politely, cites RBI / CCPA rules when needed, and adapts live to merchant pushback.
              </div>
            </div>

            <!-- Interactive Counter-Move Chips -->
            <div id="negPushbackWrap" class="hidden space-y-2">
              <div class="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Simulate Merchant Pushback (Next Turn)</div>
              <div id="negPushbackChips" class="flex flex-wrap gap-2"></div>
            </div>

            <!-- Audio Replay + Follow-up & Log Saved Actions -->
            <div id="negActionsBar" class="hidden pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5">
              <button id="replayNegAudioBtn" type="button" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-[#047857] text-xs font-bold">
                <i data-lucide="play" class="w-3.5 h-3.5"></i> Replay Voice
              </button>
              <div class="flex flex-wrap gap-2">
                <button id="copyFollowupBtn" type="button" class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold">Copy WhatsApp / Email Follow-up</button>
                <button id="logSavedBtn" type="button" class="px-4 py-2 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold shadow-sm">Log ₹ Saved to My Claims</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ========================================================= -->
      <!-- TAB 4: SCAM SHIELD (ELDER SCAM & PARENT VOICE SHIELD)     -->
      <!-- ========================================================= -->
      <section id="tab-shield" class="tab-panel hidden space-y-6">
        <div class="grid lg:grid-cols-12 gap-6 items-start">

          <!-- Left: Paste Suspicious Message + Scam Packs -->
          <div class="lg:col-span-5 card rounded-3xl p-5 sm:p-6 space-y-4">
            <div>
              <h2 class="text-lg font-extrabold text-slate-900">Elder Scam &amp; Voice Shield</h2>
              <p class="text-xs text-slate-500 mt-0.5">Check any suspicious UPI collect, KYC link, or bank SMS and warn Aai or Papa in their own language.</p>
            </div>

            <div class="space-y-1.5">
              <div class="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Instant Indian Scam Packs</div>
              <div class="flex flex-wrap gap-1.5">
                <button type="button" data-scam-sample="upi" class="scam-sample px-3 py-1.5 rounded-full bg-rose-50 hover:bg-rose-100 border border-rose-200 text-[#E11D48] text-xs font-bold">₹14,999 "Refund" UPI Collect Trap</button>
                <button type="button" data-scam-sample="kyc" class="scam-sample px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-semibold">Fake Electricity Disconnect / KYC</button>
                <button type="button" data-scam-sample="ins" class="scam-sample px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-semibold">Predatory Auto-Debit Insurance</button>
              </div>
            </div>

            <textarea id="scamInput" rows="5" placeholder="Paste suspicious SMS, WhatsApp forward, or UPI collect request here..." class="w-full rounded-2xl bg-[#F8FAFC] border border-slate-200 focus:bg-white focus:border-[#E11D48] focus:outline-none p-3.5 text-xs sm:text-sm text-slate-900 leading-relaxed"></textarea>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-[11px] font-bold text-slate-600 mb-1">Parent / Elder Name</label>
                <input id="scamParentName" value="Aai" class="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-900" />
              </div>
              <div>
                <label class="block text-[11px] font-bold text-slate-600 mb-1">Voice Warning Language</label>
                <select id="scamLang" class="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-900">
                  <option value="mr-IN" selected>मराठी (Marathi)</option>
                  <option value="hi-IN">हिंदी (Hindi)</option>
                  <option value="ta-IN">தமிழ் (Tamil)</option>
                  <option value="te-IN">తెలుగు (Telugu)</option>
                  <option value="en-IN">English</option>
                </select>
              </div>
            </div>

            <button id="runScamBtn" type="button" class="btn-3d-rose w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#E11D48] hover:bg-rose-700 text-white text-sm font-bold shadow-sm">
              <i data-lucide="shield-alert" class="w-4 h-4"></i>
              <span id="runScamLabel">Check Threat &amp; Generate Parent Warning</span>
            </button>

            <!-- Compact Family Circle Card -->
            <div class="pt-4 border-t border-slate-100 space-y-3">
              <div class="flex items-center justify-between">
                <span class="text-xs font-extrabold text-slate-900">Family Circle</span>
                <button id="toggleAddFamBtn" type="button" class="text-xs font-bold text-[#059669] hover:underline">+ Add member</button>
              </div>
              <form id="addFamForm" class="hidden grid grid-cols-3 gap-2 text-xs">
                <input id="famName" placeholder="Aai / Papa" required class="rounded-xl bg-[#F8FAFC] border border-slate-200 px-2.5 py-2" />
                <select id="famLang" class="rounded-xl bg-[#F8FAFC] border border-slate-200 px-2 py-2">
                  <option value="mr-IN">Marathi</option>
                  <option value="hi-IN">Hindi</option>
                  <option value="ta-IN">Tamil</option>
                  <option value="te-IN">Telugu</option>
                  <option value="en-IN">English</option>
                </select>
                <button type="submit" class="rounded-xl bg-[#059669] text-white font-bold">Add</button>
              </form>
              <div id="familyCircleList" class="space-y-2 text-xs"></div>
            </div>
          </div>

          <!-- Right: Threat Risk Gauge + Parent Voice Warning + 1930 Emergency Kit -->
          <div class="lg:col-span-7 space-y-5">
            <!-- Threat Risk Gauge Card -->
            <div class="card rounded-3xl p-5 sm:p-6">
              <div class="flex flex-col sm:flex-row items-center gap-6">
                <!-- Animated SVG Gauge 0-100 with Concentric Pulsing Radar Waves -->
                <div id="scamRadarWrap" class="relative w-36 h-36 shrink-0 flex items-center justify-center">
                  <span class="radar-ring"></span>
                  <span class="radar-ring r2"></span>
                  <span class="radar-ring r3"></span>
                  <svg class="w-32 h-32 -rotate-90" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="50" fill="none" stroke="#E2E8F0" stroke-width="10"></circle>
                    <circle id="gaugeArc" class="gauge-arc" cx="60" cy="60" r="50" fill="none" stroke="#059669" stroke-width="10" stroke-linecap="round" stroke-dasharray="314.16" stroke-dashoffset="314.16"></circle>
                  </svg>
                  <div class="absolute inset-0 flex flex-col items-center justify-center">
                    <span id="gaugeScore" class="font-mono-num text-3xl font-bold text-slate-900">0</span>
                    <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Risk / 100</span>
                  </div>
                </div>

                <div class="flex-1 min-w-0 space-y-2.5 text-center sm:text-left">
                  <div class="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                    <span id="scamVerdictPill" class="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-extrabold tracking-wide">READY TO CHECK</span>
                    <span id="scamCategoryLabel" class="text-xs text-slate-500">Paste any SMS or pick a scam pack</span>
                  </div>
                  <div id="scamRedFlags" class="space-y-1.5 text-xs text-slate-700">
                    <p class="text-slate-500">Red flags and clear plain-language explanations appear here immediately.</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Warm Parent Voice Warning Card -->
            <div id="parentWarningCard" class="hidden card rounded-3xl p-5 sm:p-6 space-y-3.5 border-emerald-200 bg-emerald-50/30">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                  <div class="w-8 h-8 rounded-xl bg-emerald-100 text-[#047857] flex items-center justify-center">
                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                  </div>
                  <div>
                    <div class="text-sm font-extrabold text-slate-900">Warm Parent Voice Warning</div>
                    <div id="parentWarningLang" class="text-[11px] text-[#047857] font-semibold">Localized audio note ready</div>
                  </div>
                </div>
                <div class="flex items-center gap-2">
                  <span id="scamWave" class="wave text-[#059669]"><span></span><span></span><span></span><span></span><span></span></span>
                  <button id="playParentVoiceBtn" type="button" class="px-3.5 py-2 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold">Play Voice Note</button>
                </div>
              </div>

              <div id="parentWarningLocal" class="p-3.5 rounded-2xl bg-white border border-emerald-200 text-sm font-semibold text-slate-900 leading-relaxed"></div>
              <div id="parentWarningEng" class="text-xs text-slate-600 leading-relaxed"></div>

              <div class="flex flex-wrap gap-2 pt-1">
                <button id="sendFamilyCircleBtn" type="button" class="px-4 py-2 rounded-xl bg-white hover:bg-emerald-50 border border-emerald-200 text-[#047857] text-xs font-bold">Send to Family Circle</button>
                <button id="copyParentMsgBtn" type="button" class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold">Copy Warning Text</button>
              </div>
            </div>

            <!-- Emergency 1930 Cybercrime & Bank Freeze Kit -->
            <div id="kit1930Card" class="hidden card rounded-3xl p-5 sm:p-6 space-y-4 border-rose-200">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div class="text-xs font-extrabold text-[#E11D48] uppercase tracking-wider">Emergency 1930 &amp; Bank Freeze Kit</div>
                  <h3 class="text-base font-extrabold text-slate-900 mt-0.5">Act within the Golden Hour</h3>
                </div>
                <div class="flex items-center gap-2">
                  <a href="tel:1930" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#E11D48] hover:bg-rose-700 text-white text-xs font-bold">
                    <i data-lucide="phone" class="w-3.5 h-3.5"></i> Call 1930
                  </a>
                  <a href="https://cybercrime.gov.in" target="_blank" rel="noopener" class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold">cybercrime.gov.in</a>
                </div>
              </div>

              <ul id="kit1930Checklist" class="space-y-1.5 text-xs text-slate-700"></ul>

              <div>
                <div class="flex items-center justify-between mb-1">
                  <span class="text-xs font-bold text-slate-700">Pre-filled 1930 Incident Report</span>
                  <button id="copy1930Btn" type="button" class="text-xs font-bold text-[#059669] hover:underline">Copy report</button>
                </div>
                <textarea id="kit1930Report" rows="4" readonly class="w-full rounded-2xl bg-[#F8FAFC] border border-slate-200 p-3 text-xs text-slate-800 leading-relaxed"></textarea>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>

  <!-- ========================================================= -->
  <!-- FLOATING MOBILE BOTTOM NAV (4 CRISP ICONS)                -->
  <!-- ========================================================= -->
  <nav class="lg:hidden fixed bottom-3 inset-x-3 z-30 mobile-dock rounded-2xl px-2 py-1.5">
    <div class="grid grid-cols-4 gap-1">
      <button data-tab="home" class="mnav-btn flex flex-col items-center justify-center py-1 text-slate-500">
        <span class="mnav-pill px-3.5 py-1 rounded-xl"><i data-lucide="shield-check" class="w-4 h-4"></i></span>
        <span class="text-[10px] font-bold mt-0.5">Home</span>
      </button>
      <button data-tab="xray" class="mnav-btn flex flex-col items-center justify-center py-1 text-slate-500">
        <span class="mnav-pill px-3.5 py-1 rounded-xl"><i data-lucide="scan-line" class="w-4 h-4"></i></span>
        <span class="text-[10px] font-bold mt-0.5">X-Ray</span>
      </button>
      <button data-tab="negotiator" class="mnav-btn flex flex-col items-center justify-center py-1 text-slate-500">
        <span class="mnav-pill px-3.5 py-1 rounded-xl"><i data-lucide="phone-call" class="w-4 h-4"></i></span>
        <span class="text-[10px] font-bold mt-0.5">Negotiate</span>
      </button>
      <button data-tab="shield" class="mnav-btn flex flex-col items-center justify-center py-1 text-slate-500">
        <span class="mnav-pill px-3.5 py-1 rounded-xl"><i data-lucide="shield-alert" class="w-4 h-4"></i></span>
        <span class="text-[10px] font-bold mt-0.5">Shield</span>
      </button>
    </div>
  </nav>

  <!-- ========================================================= -->
  <!-- CLAIM MESSAGE DRAWER                                      -->
  <!-- ========================================================= -->
  <div id="claimModal" class="hidden fixed inset-0 z-50 bg-slate-500/20 backdrop-blur-xs backdrop-in flex items-end sm:items-center justify-center p-0 sm:p-4">
    <div class="sheet-up w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-3xl border border-slate-200 shadow-2xl p-6 space-y-4 max-h-[88vh] overflow-y-auto">
      <div class="flex items-start justify-between gap-3">
        <div>
          <h3 id="claimModalTitle" class="text-lg font-extrabold text-slate-900">Refund Claim Message</h3>
          <p id="claimModalMeta" class="text-xs text-slate-500 mt-0.5"></p>
        </div>
        <button id="closeClaimModal" type="button" class="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <textarea id="claimModalText" rows="6" readonly class="w-full rounded-2xl bg-[#F8FAFC] border border-slate-200 p-3.5 text-xs text-slate-800 leading-relaxed"></textarea>
      <div class="flex justify-end gap-2">
        <button id="copyClaimModalBtn" type="button" class="px-4 py-2 rounded-xl bg-[#059669] text-white text-xs font-bold">Copy Message</button>
      </div>
    </div>
  </div>

  <!-- ========================================================= -->
  <!-- ACCOUNT & SETTINGS DRAWER (DISCREET DEV TOOLS INSIDE)     -->
  <!-- ========================================================= -->
  <div id="accountSheet" class="hidden fixed inset-0 z-50 bg-slate-500/20 backdrop-blur-xs backdrop-in flex justify-end">
    <div class="sheet-right w-full max-w-md bg-white h-full border-l border-slate-200 shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
      <div class="space-y-6">
        <div class="flex items-center justify-between">
          <h3 class="text-lg font-extrabold text-slate-900">Account &amp; Settings</h3>
          <button id="closeAccountSheet" type="button" class="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>

        <div class="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 flex items-center gap-3.5">
          <div id="sheetAvatar" class="w-11 h-11 rounded-full bg-emerald-50 border border-emerald-200 text-[#047857] flex items-center justify-center font-extrabold text-sm">R</div>
          <div class="min-w-0">
            <div id="sheetUserName" class="text-sm font-extrabold text-slate-900 truncate">Your Account</div>
            <div id="sheetUserEmail" class="text-xs text-slate-500 truncate"></div>
          </div>
        </div>

        <div class="space-y-2">
          <a href="/api/export/csv" download="lekha-records.csv" class="w-full flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 hover:bg-slate-50 text-sm font-semibold text-slate-800">
            <span class="flex items-center gap-2.5"><i data-lucide="download" class="w-4 h-4 text-[#059669]"></i> Export CSV</span>
            <i data-lucide="chevron-right" class="w-4 h-4 text-slate-400"></i>
          </a>
          <button id="logoutBtn" type="button" class="w-full flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 hover:bg-rose-50 hover:border-rose-200 text-sm font-semibold text-[#E11D48]">
            <span class="flex items-center gap-2.5"><i data-lucide="log-out" class="w-4 h-4"></i> Sign out</span>
            <i data-lucide="chevron-right" class="w-4 h-4 text-slate-400"></i>
          </button>
        </div>

        <details class="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4">
          <summary class="text-xs font-bold text-slate-600 cursor-pointer select-none">Advanced / Developer Tools</summary>
          <div class="mt-4 space-y-4 text-xs">
            <div class="flex flex-wrap gap-2">
              <a href="/.well-known/mcp.json" target="_blank" class="px-3 py-1.5 rounded-xl bg-white border border-slate-200 font-semibold text-slate-700">MCP Manifest</a>
              <a href="/api/voice-agents/spec" target="_blank" class="px-3 py-1.5 rounded-xl bg-white border border-slate-200 font-semibold text-slate-700">Voice Agent Spec</a>
            </div>
            <div class="space-y-2 pt-2 border-t border-slate-200">
              <div class="font-bold text-slate-700">API Keys</div>
              <form id="createKeyForm" class="flex gap-2">
                <input id="keyNameInput" placeholder="Label" required class="flex-1 rounded-xl bg-white border border-slate-200 px-3 py-2 text-xs" />
                <button type="submit" class="px-3.5 py-2 rounded-xl bg-[#059669] text-white font-bold">Create</button>
              </form>
              <div id="newKeyBox" class="hidden p-3 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1.5">
                <div class="font-bold text-[#047857]">Copy your key (shown once):</div>
                <div class="flex gap-1.5">
                  <input id="newKeyVal" readonly class="flex-1 rounded-lg bg-white border border-emerald-200 px-2.5 py-1.5 font-mono-num text-[11px]" />
                  <button id="copyKeyBtn" type="button" class="px-2.5 py-1.5 rounded-lg bg-[#059669] text-white font-bold">Copy</button>
                </div>
              </div>
              <div id="keysList" class="space-y-1.5"></div>
            </div>
          </div>
        </details>
      </div>
      <div class="pt-6 text-[11px] text-slate-400">Lekha · Household Money Shield</div>
    </div>
  </div>

  <!-- Clean Toast -->
  <div id="toast" class="hidden fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 px-4 py-2.5 rounded-2xl bg-white border border-slate-200 shadow-lg text-xs font-bold text-slate-900"></div>

  <script>
  (function () {
    "use strict";

    var STATE = {
      user: null,
      bills: [],
      disputes: [],
      disputeSummary: { count: 0, total_claimed_inr: 0, total_recovered_inr: 0, pending_inr: 0 },
      family: [],
      keys: [],
      activeTab: "home",
      xrayTotals: { scams: 14999, negotiable: 1884, autopays: 5988 },
      negState: { turn: 0, lastAudio: "", lastFollowup: "", merchant: "", amount: 0, scenario: "" },
      scamState: { lastAudio: "", lastLocal: "", lastEng: "", lastRisk: 0, lastReport: "" }
    };

    var XRAY_SAMPLES = {
      sms: [
        "HDFC Bank: Annual fee of Rs 590 debited on Credit Card xx4821. Call care for queries.",
        "Airtel Xstream Fiber: Monthly rental revised to Rs 999 + GST starting this cycle.",
        "UPI AutoPay: Rs 499 debited towards Hotstar VIP Recurring Mandate (unused 4 months).",
        "Bawarchi Kitchen Pune: Bill Rs 3,245 paid including Mandatory 10% Service Charge Rs 295.",
        "UPI Collect Request of Rs 14,999 from 'Govt-Refund-Desk@ybl' — Enter UPI PIN immediately to RECEIVE refund!"
      ].join("\\n\\n"),
      bills: [
        "Bawarchi Spice Pune — Subtotal Rs 2,950 + Mandatory Service Charge 10% Rs 295 + GST on SC Rs 15 = Total Rs 3,260.",
        "CityCare Hospital & Pharmacy — Duplicate Consumables & Gloves Kit Rs 650 billed twice on discharge invoice."
      ].join("\\n\\n"),
      scam: [
        "URGENT: Your MSEB electricity meter will disconnect tonight at 9:30 PM. Pay Rs 12 verification fee via QuickSupport link immediately.",
        "UPI Collect Request Rs 14,999 from 'Cashback-Refund-Support@okicici': Approve & enter UPI PIN to receive Rs 14,999 refund."
      ].join("\\n\\n")
    };

    var NEG_PRESETS = {
      hdfc: { merchant: "HDFC Bank Credit Card", amount: 590, scenario: "Annual credit card fee ₹590 charged despite loyal usage — request full waiver" },
      airtel: { merchant: "Airtel Xstream Broadband", amount: 999, scenario: "Monthly plan hiked to ₹999 — request 30% loyalty retention discount" },
      restaurant: { merchant: "Bawarchi Kitchen Pune", amount: 295, scenario: "Illegal mandatory 10% service charge ₹295 added to restaurant bill (CCPA 2022)" },
      hospital: { merchant: "CityCare Hospital", amount: 650, scenario: "Duplicate consumables & gloves kit ₹650 billed twice on discharge summary" }
    };

    var SCAM_SAMPLES = {
      upi: "UPI Collect Request of Rs 14,999 from 'Refund-Helpdesk-24x7@ybl'. Message: Your electricity refund of Rs 14,999 is ready. Tap PAY and enter your UPI PIN within 5 minutes to receive money in your bank account.",
      kyc: "DEAR CUSTOMER your SBI YONO & electricity KYC is suspended today. Your power will disconnect at 9:30 PM tonight. Call 98XXXX1122 and install AnyDesk to update KYC immediately.",
      ins: "Congratulations! Your bank account has been auto-enrolled in Suraksha Gold Shield Policy for Rs 4,999/year. Reply STOP or share OTP 482910 to cancel auto-debit immediately."
    };

    var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function esc(s) {
      return String(s == null ? "" : s)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function inr(n) {
      var num = Number(n || 0);
      if (!isFinite(num)) num = 0;
      return "₹" + Math.round(num).toLocaleString("en-IN");
    }

    function toast(msg) {
      var t = document.getElementById("toast");
      t.textContent = msg;
      t.classList.remove("hidden");
      clearTimeout(toast._tm);
      toast._tm = setTimeout(function () { t.classList.add("hidden"); }, 3000);
    }

    function getLang() {
      return document.getElementById("langSelect").value || "en-IN";
    }

    function animateCurrency(el, target) {
      if (!el) return;
      var to = Math.max(0, Math.round(Number(target || 0)));
      var from = Number(el.getAttribute("data-val") || 0);
      el.setAttribute("data-val", String(to));
      if (prefersReduced || from === to) { el.textContent = inr(to); return; }
      var start = performance.now();
      var dur = 720;
      function tick(now) {
        var p = Math.min(1, (now - start) / dur);
        var e = 1 - Math.pow(1 - p, 3);
        el.textContent = inr(from + (to - from) * e);
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = inr(to);
      }
      requestAnimationFrame(tick);
    }

    function animateWaterfallBars(scope) {
      (scope || document).querySelectorAll(".wf-bar[data-pct]").forEach(function (bar) {
        var pct = bar.getAttribute("data-pct") || "0";
        if (prefersReduced) { bar.style.width = pct + "%"; return; }
        bar.style.width = "0%";
        requestAnimationFrame(function () {
          requestAnimationFrame(function () { bar.style.width = pct + "%"; });
        });
      });
    }

    var activeAudio = null;
    function playAudioB64(b64, mime, waveEl) {
      if (!b64) return;
      try {
        if (activeAudio) { activeAudio.pause(); activeAudio = null; }
        var src = b64.indexOf("data:") === 0 ? b64 : ("data:" + (mime || "audio/wav") + ";base64," + b64);
        var a = new Audio(src);
        activeAudio = a;
        if (waveEl) waveEl.classList.add("playing");
        a.onended = function () { if (waveEl) waveEl.classList.remove("playing"); };
        a.onerror = function () { if (waveEl) waveEl.classList.remove("playing"); };
        a.play().catch(function () { if (waveEl) waveEl.classList.remove("playing"); });
      } catch (e) {}
    }


    // ---------------------------------------------------------
    // PERSISTENT GAMIFICATION ENGINE (XP, LEVELS, RINGS, BADGES, CONFETTI)
    // ---------------------------------------------------------
    var GAME_KEY = "lekha_game_v1";
    var LEVELS = [
      { lv: 1, name: "Aware Saver", min: 0, next: 200 },
      { lv: 2, name: "Bill Hawk", min: 200, next: 500 },
      { lv: 3, name: "Fee Slayer", min: 500, next: 900 },
      { lv: 4, name: "Family Guardian", min: 900, next: 1500 },
      { lv: 5, name: "Money Master", min: 1500, next: 2500 }
    ];
    var BADGE_DEFS = [
      { id: "xray", name: "X-Ray Hunter", icon: "scan-line", tab: "xray", desc: "Run Money-Leak X-Ray" },
      { id: "slayer", name: "Fee Slayer", icon: "swords", tab: "negotiator", desc: "Negotiate a fee live" },
      { id: "scam", name: "Scam Blocker", icon: "shield-alert", tab: "shield", desc: "Block an Indian scam" },
      { id: "parent", name: "Aai's Protector", icon: "heart-handshake", tab: "shield", desc: "Send parent voice alert" }
    ];

    function loadGame() {
      try {
        var raw = localStorage.getItem(GAME_KEY);
        if (raw) return JSON.parse(raw);
      } catch (e) {}
      return { xp: 80, streak: 5, leaksCaught: 1, billsNeg: 0, parentsShielded: 0, badges: {} };
    }
    var GAME = loadGame();
    function saveGame() {
      try { localStorage.setItem(GAME_KEY, JSON.stringify(GAME)); } catch (e) {}
    }

    function getLevelInfo(xp) {
      var cur = LEVELS[0];
      for (var i = 0; i < LEVELS.length; i++) {
        if (xp >= LEVELS[i].min) cur = LEVELS[i];
      }
      return cur;
    }

    function fireConfetti() {
      if (prefersReduced) return;
      var canvas = document.getElementById("confettiCanvas");
      if (!canvas) return;
      var ctx = canvas.getContext("2d");
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      var colors = ["#059669", "#10B981", "#F59E0B", "#F43F5E", "#3B82F6", "#34D399"];
      var parts = [];
      for (var i = 0; i < 64; i++) {
        var angle = (Math.random() * Math.PI * 2);
        var speed = 4 + Math.random() * 8;
        parts.push({
          x: canvas.width * 0.5,
          y: canvas.height * 0.32,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 4,
          size: 5 + Math.random() * 5,
          rot: Math.random() * 360,
          vr: (Math.random() - 0.5) * 12,
          color: colors[i % colors.length],
          alpha: 1
        });
      }
      var frame = 0;
      function step() {
        frame++;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        var alive = false;
        parts.forEach(function (pt) {
          pt.x += pt.vx;
          pt.y += pt.vy;
          pt.vy += 0.28;
          pt.rot += pt.vr;
          pt.alpha = Math.max(0, pt.alpha - 0.015);
          if (pt.alpha > 0.02) {
            alive = true;
            ctx.save();
            ctx.globalAlpha = pt.alpha;
            ctx.translate(pt.x, pt.y);
            ctx.rotate((pt.rot * Math.PI) / 180);
            ctx.fillStyle = pt.color;
            ctx.fillRect(-pt.size / 2, -pt.size / 2, pt.size, pt.size * 0.65);
            ctx.restore();
          }
        });
        if (alive && frame < 110) requestAnimationFrame(step);
        else ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
      requestAnimationFrame(step);
    }

    function spawnXpPop(label) {
      var el = document.createElement("div");
      el.className = "xp-pop px-4 py-2 rounded-full bg-white border-2 border-[#059669] shadow-lg text-xs sm:text-sm font-extrabold text-[#047857]";
      el.textContent = label;
      document.body.appendChild(el);
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 2150);
    }

    function renderGameUI(justUnlockedId) {
      var info = getLevelInfo(GAME.xp);
      var span = Math.max(1, info.next - info.min);
      var pct = Math.min(100, Math.round(((GAME.xp - info.min) / span) * 100));
      document.getElementById("gameStreakText").textContent = GAME.streak + "-day streak";
      document.getElementById("gameLevelBadge").textContent = "Lv." + info.lv + " " + info.name;
      document.getElementById("gameXpBar").style.width = Math.max(6, pct) + "%";
      document.getElementById("gameXpLabel").textContent = GAME.xp + " / " + info.next + " XP";

      // Triple SVG Rings
      var p1 = Math.min(1, GAME.leaksCaught / 3);
      var p2 = Math.min(1, GAME.billsNeg / 2);
      var p3 = Math.min(1, GAME.parentsShielded / 2);
      var r1 = document.getElementById("ringLeaks");
      var r2 = document.getElementById("ringNeg");
      var r3 = document.getElementById("ringShield");
      if (r1) r1.style.strokeDashoffset = String(339.29 * (1 - p1));
      if (r2) r2.style.strokeDashoffset = String(257.61 * (1 - p2));
      if (r3) r3.style.strokeDashoffset = String(175.93 * (1 - p3));
      var overall = Math.round(((p1 + p2 + p3) / 3) * 100);
      var pctEl = document.getElementById("ringsPctLabel");
      if (pctEl) pctEl.textContent = overall + "%";
      var c1 = document.getElementById("ringLeaksCount");
      if (c1) c1.textContent = Math.min(3, GAME.leaksCaught) + "/3";
      var c2 = document.getElementById("ringNegCount");
      if (c2) c2.textContent = Math.min(2, GAME.billsNeg) + "/2";
      var c3 = document.getElementById("ringShieldCount");
      if (c3) c3.textContent = Math.min(2, GAME.parentsShielded) + "/2";

      // 4 Achievement Badges
      var unlockedTotal = BADGE_DEFS.filter(function (b) { return !!GAME.badges[b.id]; }).length;
      var bc = document.getElementById("badgesUnlockedCount");
      if (bc) bc.textContent = unlockedTotal + " / 4 unlocked";
      var grid = document.getElementById("badgesGrid");
      if (grid) {
        grid.innerHTML = BADGE_DEFS.map(function (b) {
          var on = !!GAME.badges[b.id];
          var cls = on
            ? ("badge-unlocked " + (justUnlockedId === b.id ? "badge-pop " : ""))
            : "bg-[#F8FAFC] border-slate-200 opacity-75 hover:opacity-100";
          return '<button type="button" data-badge-tab="' + b.tab + '" class="badge-tile p-3 rounded-2xl border text-left flex flex-col gap-1.5 ' + cls + '">'
            + '<div class="flex items-center justify-between">'
            + '<span class="w-7 h-7 rounded-xl flex items-center justify-center ' + (on ? 'bg-[#059669] text-white' : 'bg-white border border-slate-200 text-slate-400') + '"><i data-lucide="' + b.icon + '" class="w-3.5 h-3.5"></i></span>'
            + '<span class="text-[10px] font-extrabold ' + (on ? 'text-[#047857]' : 'text-slate-400') + '">' + (on ? 'UNLOCKED' : 'LOCKED') + '</span>'
            + '</div>'
            + '<div class="text-xs font-extrabold text-slate-900 leading-tight">' + b.name + '</div>'
            + '<div class="text-[10px] text-slate-500 leading-snug">' + b.desc + '</div>'
            + '</button>';
        }).join("");
        grid.querySelectorAll(".badge-tile").forEach(function (btn) {
          btn.addEventListener("click", function () { switchTab(btn.getAttribute("data-badge-tab")); });
        });
        if (window.lucide) lucide.createIcons();
      }
    }

    function awardAction(opts) {
      var prevLv = getLevelInfo(GAME.xp).lv;
      GAME.xp += Number(opts.xp || 0);
      if (opts.ring === "leaks") GAME.leaksCaught += 1;
      if (opts.ring === "neg") GAME.billsNeg += 1;
      if (opts.ring === "shield") GAME.parentsShielded += 1;
      var newlyUnlocked = "";
      if (opts.badge && !GAME.badges[opts.badge]) {
        GAME.badges[opts.badge] = true;
        newlyUnlocked = opts.badge;
      }
      saveGame();
      renderGameUI(newlyUnlocked);
      var newLv = getLevelInfo(GAME.xp).lv;
      var popMsg = opts.label || ("+" + opts.xp + " Shield XP");
      if (newLv > prevLv) popMsg += " · LEVEL UP!";
      spawnXpPop(popMsg);
      if (opts.confetti !== false) fireConfetti();
    }

    function updateBossMeter(turn, pushback, amount) {
      var bar = document.getElementById("bossMeterBar");
      var pill = document.getElementById("bossStatusPill");
      var vic = document.getElementById("negVictoryBanner");
      if (!bar || !pill) return;
      var agreed = /agree|waive|full|accept/i.test(String(pushback || "")) || turn >= 3;
      if (agreed) {
        bar.style.width = "0%";
        bar.style.backgroundColor = "#059669";
        pill.textContent = "0% FEE WAIVED!";
        pill.className = "font-mono-num text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#047857]";
        if (vic) {
          document.getElementById("negVictorySub").textContent = "+" + inr(amount || 590) + " Won · +250 Shield XP earned";
          vic.classList.remove("hidden");
        }
        awardAction({ xp: 250, ring: "neg", badge: "slayer", label: "+250 XP · " + inr(amount || 590) + " Won!", confetti: true });
      } else if (turn === 2) {
        bar.style.width = "20%";
        bar.style.backgroundColor = "#D97706";
        pill.textContent = "20% Cornered";
        pill.className = "font-mono-num text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700";
        if (vic) vic.classList.add("hidden");
        awardAction({ xp: 100, label: "+100 XP · Boss Cornered!", confetti: false });
      } else {
        bar.style.width = "55%";
        bar.style.backgroundColor = "#F59E0B";
        pill.textContent = "55% Softening";
        pill.className = "font-mono-num text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700";
        if (vic) vic.classList.add("hidden");
        awardAction({ xp: 100, ring: "neg", badge: "slayer", label: "+100 XP · Resistance Down!", confetti: true });
      }
    }

    // ---------------------------------------------------------
    // NAVIGATION
    // ---------------------------------------------------------
    function switchTab(tab) {
      STATE.activeTab = tab;
      document.querySelectorAll(".tab-panel").forEach(function (p) { p.classList.add("hidden"); });
      var active = document.getElementById("tab-" + tab);
      if (active) {
        active.classList.remove("hidden", "tab-enter");
        void active.offsetWidth;
        active.classList.add("tab-enter");
        animateWaterfallBars(active);
      }
      document.querySelectorAll(".tab-btn").forEach(function (b) {
        b.classList.toggle("nav-active", b.getAttribute("data-tab") === tab);
      });
      document.querySelectorAll(".mnav-btn").forEach(function (b) {
        b.classList.toggle("mnav-active", b.getAttribute("data-tab") === tab);
      });
      var firstName = STATE.user && STATE.user.name ? STATE.user.name.split(" ")[0] : "";
      var titles = {
        home: firstName ? ("Namaste, " + firstName) : "Namaste",
        xray: "Leak X-Ray",
        negotiator: "AI Voice Negotiator",
        shield: "Elder Scam & Voice Shield"
      };
      document.getElementById("headerTitle").textContent = titles[tab] || "Lekha";
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    document.querySelectorAll(".tab-btn, .mnav-btn").forEach(function (b) {
      b.addEventListener("click", function () { switchTab(b.getAttribute("data-tab")); });
    });
    document.querySelectorAll(".launcher-btn").forEach(function (b) {
      b.addEventListener("click", function () { switchTab(b.getAttribute("data-launch")); });
    });

    // ---------------------------------------------------------
    // DATA LOADERS
    // ---------------------------------------------------------
    async function loadMe() {
      var r = await fetch("/api/me");
      if (r.status === 401) { window.location.href = "/login"; return; }
      var d = await r.json();
      STATE.user = d.user || {};
      STATE.bills = d.bills || [];
      var name = STATE.user.name || "Friend";
      var initial = name.charAt(0).toUpperCase() || "L";
      document.getElementById("topAvatarInitial").textContent = initial;
      document.getElementById("sidebarAvatar").textContent = initial;
      document.getElementById("sheetAvatar").textContent = initial;
      document.getElementById("sidebarUserName").textContent = name;
      document.getElementById("sheetUserName").textContent = name;
      document.getElementById("sidebarUserEmail").textContent = STATE.user.email || "Account & export";
      document.getElementById("sheetUserEmail").textContent = STATE.user.email || "";
      if (STATE.activeTab === "home") {
        document.getElementById("headerTitle").textContent = "Namaste, " + name.split(" ")[0];
      }
      if (d.budgets && d.budgets.length) {
        var sumB = d.budgets.reduce(function (a, b) { return a + Number(b.monthly_limit_inr || b.limit_inr || 0); }, 0);
        if (sumB >= 5000) { EXP.monthlyBudget = sumB; saveExp(); }
      }
      renderSpendAndJar();
      renderHome();
    }

    async function loadDisputes() {
      var r = await fetch("/api/disputes");
      if (!r.ok) return;
      var d = await r.json();
      STATE.disputes = d.disputes || [];
      STATE.disputeSummary = d.summary || { count: STATE.disputes.length, total_claimed_inr: 0, total_recovered_inr: 0, pending_inr: 0 };
      renderHome();
    }

    async function loadFamily() {
      var r = await fetch("/api/family");
      if (!r.ok) return;
      var d = await r.json();
      STATE.family = d.members || [];
      renderFamilyCircle();
    }

    async function loadKeys() {
      var r = await fetch("/api/keys");
      if (!r.ok) return;
      var d = await r.json();
      STATE.keys = d.keys || [];
      renderKeys();
    }

    // ---------------------------------------------------------
    // TAB 1: HOME
    // ---------------------------------------------------------
    function renderHome() {
      var claimed = Number(STATE.disputeSummary.total_claimed_inr || 0);
      var recovered = Number(STATE.disputeSummary.total_recovered_inr || 0);
      var scams = STATE.xrayTotals.scams;
      var neg = STATE.xrayTotals.negotiable;
      var totalProtected = scams + Math.max(claimed, recovered) + neg;

      animateCurrency(document.getElementById("homeHeroTotal"), totalProtected);
      document.getElementById("homeStatScams").textContent = inr(scams);
      document.getElementById("homeStatClaimed").textContent = inr(Math.max(claimed, recovered));
      document.getElementById("homeStatNegotiable").textContent = inr(neg);

      document.getElementById("miniWfScamVal").textContent = inr(scams);
      document.getElementById("miniWfNegVal").textContent = inr(neg);
      document.getElementById("miniWfSubVal").textContent = inr(STATE.xrayTotals.autopays) + "/yr";

      var el = document.getElementById("homeClaimsList");
      document.getElementById("homeClaimsCount").textContent = STATE.disputes.length + " item" + (STATE.disputes.length === 1 ? "" : "s");
      if (!STATE.disputes.length) {
        el.innerHTML = '<div class="card rounded-2xl p-5 text-xs text-slate-500 text-center">No open claims yet — run a quick <strong>Leak X-Ray</strong> or <strong>Voice Negotiation</strong> to log your first savings.</div>';
        return;
      }

      el.innerHTML = STATE.disputes.slice(0, 6).map(function (c, idx) {
        var st = c.status || "flagged";
        var label = st === "recovered" ? "Saved" : st === "disputed" ? "In Progress" : "Open";
        var pillCls = st === "recovered"
          ? "bg-emerald-50 border-emerald-200 text-[#047857]"
          : st === "disputed"
            ? "bg-amber-50 border-amber-200 text-amber-700"
            : "bg-rose-50 border-rose-200 text-[#E11D48]";
        return '<div class="card card-lift stagger-item rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3" style="animation-delay:' + (idx * 45) + 'ms">'
          + '<div class="min-w-0">'
          + '<div class="flex items-center gap-2 flex-wrap">'
          + '<span class="text-sm font-bold text-slate-900 truncate">' + esc(c.merchant || "Claim") + '</span>'
          + '<span class="px-2 py-0.5 rounded-full border text-[10px] font-bold ' + pillCls + '">' + label + '</span>'
          + '</div>'
          + '<div class="text-xs text-slate-500 truncate mt-0.5">' + esc(c.leak_reason || "Billing overcharge") + ' · <strong class="font-mono-num text-slate-800">' + inr(c.claim_inr) + '</strong></div>'
          + '</div>'
          + '<div class="flex items-center gap-2 shrink-0">'
          + '<button type="button" data-pkt-id="' + esc(c.id) + '" class="home-pkt-btn px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700">Get Message</button>'
          + (st !== "recovered"
              ? '<button type="button" data-rec-id="' + esc(c.id) + '" data-rec-amt="' + Number(c.claim_inr || 0) + '" class="home-rec-btn px-3 py-1.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold">Mark Saved</button>'
              : '')
          + '</div></div>';
      }).join("");

      el.querySelectorAll(".home-pkt-btn").forEach(function (btn) {
        btn.addEventListener("click", async function () {
          var r = await fetch("/api/disputes/" + encodeURIComponent(btn.getAttribute("data-pkt-id")) + "/packet");
          if (!r.ok) { toast("Could not load claim message."); return; }
          var d = await r.json();
          document.getElementById("claimModalTitle").textContent = (d.opposite_party && d.opposite_party.merchant ? d.opposite_party.merchant : "Merchant") + " · Claim Message";
          document.getElementById("claimModalMeta").textContent = "Amount " + inr(d.claim_amount_inr) + " · Ref " + (d.packet_id || "");
          document.getElementById("claimModalText").value = d.whatsapp_demand_text || d.summary || "";
          document.getElementById("claimModal").classList.remove("hidden");
        });
      });
      el.querySelectorAll(".home-rec-btn").forEach(function (btn) {
        btn.addEventListener("click", async function () {
          var amt = Number(btn.getAttribute("data-rec-amt") || 0);
          var r = await fetch("/api/disputes/" + encodeURIComponent(btn.getAttribute("data-rec-id")), {
            method: "PATCH",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ status: "recovered", recovered_inr: amt })
          });
          if (r.ok) { awardAction({ xp: 200, label: "+200 XP · " + inr(amt) + " Saved!", confetti: true }); await loadDisputes(); }
        });
      });
    }

    document.getElementById("weeklyBriefBtn").addEventListener("click", async function () {
      var lbl = document.getElementById("weeklyBriefLabel");
      lbl.textContent = "Preparing audio brief...";
      try {
        var r = await fetch("/api/cowork/weekly-brief", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ language: getLang() })
        });
        var d = await r.json();
        document.getElementById("weeklyBriefText").textContent = d.localized_brief || d.localized_message || d.brief || "Your household money shield is active this week.";
        document.getElementById("weeklyBriefBox").classList.remove("hidden");
        if (d.audio_base64 || d.audio_b64) {
          playAudioB64(d.audio_base64 || d.audio_b64, d.content_type || "audio/wav", document.getElementById("weeklyWave"));
        }
      } catch (e) {
        toast("Could not load weekly audio brief.");
      }
      lbl.textContent = "Listen to Weekly Family Audio Brief";
    });
    document.getElementById("closeWeeklyBrief").addEventListener("click", function () {
      document.getElementById("weeklyBriefBox").classList.add("hidden");
    });

    // ---------------------------------------------------------
    // TAB 2: LEAK X-RAY (POST /api/xray + 1-TAP HANDOFFS)
    // ---------------------------------------------------------
    document.querySelectorAll(".xray-sample").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-xray-sample");
        if (!XRAY_SAMPLES[key]) return;
        document.getElementById("xrayInput").value = XRAY_SAMPLES[key];
        runXray();
      });
    });

    document.getElementById("xrayFileInput").addEventListener("change", function (ev) {
      var f = ev.target.files[0];
      document.getElementById("xrayFileName").textContent = f ? ("Selected: " + f.name) : "Or attach a receipt photo / PDF";
    });

    async function runXray() {
      var text = (document.getElementById("xrayInput").value || "").trim();
      var file = document.getElementById("xrayFileInput").files && document.getElementById("xrayFileInput").files[0];
      if (!text && !file) { toast("Paste SMS/bill text or pick a sample pack."); return; }

      var stage = document.getElementById("xrayStageCard");
      var lbl = document.getElementById("runXrayLabel");
      stage.classList.add("scanning");
      lbl.textContent = "Scanning for leaks & scams...";

      try {
        var items = [];
        if (file && !text) {
          var fd = new FormData();
          fd.append("file", file);
          fd.append("language", getLang());
          var ra = await fetch("/api/audit", { method: "POST", body: fd });
          var da = await ra.json();
          var b = da.bill || da;
          items.push({
            category: "negotiate",
            merchant: b.merchant || file.name,
            amount_inr: Number(b.recoverable_inr || 295),
            title: b.summary || "Possible overcharge detected on uploaded bill",
            action: "negotiate",
            raw_text: b.summary || ""
          });
        } else {
          var r = await fetch("/api/xray", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ text: text, language: getLang() })
          });
          if (r.ok) {
            var d = await r.json();
            items = d.items || d.leaks || d.findings || [];
          } else {
            // Graceful fallback to /api/annotate if /api/xray is still deploying
            var r2 = await fetch("/api/annotate", {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({ text: text })
            });
            var d2 = await r2.json();
            (d2.lines || []).forEach(function (ln) {
              if (ln.severity === "danger" || ln.severity === "warn") {
                var m = String(ln.text || "").match(/(?:rs\.?|₹)\s*([0-9,]+)/i);
                var amt = m ? Number(m[1].replace(/,/g, "")) : 295;
                var isScam = /collect|pin|kyc|disconnect|scam|anydesk|otp/i.test(ln.text);
                var isAuto = /autopay|mandate|hotstar|ott|recurring/i.test(ln.text);
                items.push({
                  category: isScam ? "scam_shield" : isAuto ? "cancel" : "negotiate",
                  action: isScam ? "scam_shield" : isAuto ? "cancel" : "negotiate",
                  merchant: (ln.text || "Alert").split(/[:—-]/)[0].trim().slice(0, 36),
                  amount_inr: amt,
                  title: ln.tag || ln.text,
                  raw_text: ln.text
                });
              }
            });
          }
        }

        renderXrayResults(items);
        if (items.length) awardAction({ xp: 150, ring: "leaks", badge: "xray", label: "+150 XP · " + items.length + " Leaks Spotted!", confetti: true });
      } catch (e) {
        toast("X-Ray could not finish right now. Please try again.");
      }

      stage.classList.remove("scanning");
      lbl.textContent = "Run Money-Leak X-Ray";
    }

    function renderXrayResults(items) {
      var scamsSum = 0, negSum = 0, autoSum = 0;
      items.forEach(function (it) {
        var amt = Number(it.amount_inr || it.amount || 0);
        var act = String(it.action || it.category || "negotiate").toLowerCase();
        if (act.indexOf("scam") !== -1) scamsSum += amt;
        else if (act.indexOf("cancel") !== -1 || act.indexOf("auto") !== -1 || act.indexOf("sub") !== -1) autoSum += amt;
        else negSum += amt;
      });

      var grand = scamsSum + negSum + autoSum;
      STATE.xrayTotals = { scams: scamsSum || STATE.xrayTotals.scams, negotiable: negSum || STATE.xrayTotals.negotiable, autopays: autoSum || STATE.xrayTotals.autopays };
      renderHome();

      var badge = document.getElementById("xrayTotalBadge");
      badge.textContent = inr(grand) + " at stake";
      badge.classList.remove("hidden");
      document.getElementById("xraySubtitle").textContent = items.length + " actionable leak" + (items.length === 1 ? "" : "s") + " & threat" + (items.length === 1 ? "" : "s") + " detected";

      var wf = document.getElementById("xrayWaterfall");
      wf.classList.remove("hidden");
      var denom = Math.max(1, grand);
      document.getElementById("wfScamsAmt").textContent = inr(scamsSum);
      document.getElementById("wfNegAmt").textContent = inr(negSum);
      document.getElementById("wfAutoAmt").textContent = inr(autoSum);
      document.getElementById("wfScamsBar").setAttribute("data-pct", String(scamsSum ? Math.max(8, Math.round((scamsSum / denom) * 100)) : 0));
      document.getElementById("wfNegBar").setAttribute("data-pct", String(negSum ? Math.max(8, Math.round((negSum / denom) * 100)) : 0));
      document.getElementById("wfAutoBar").setAttribute("data-pct", String(autoSum ? Math.max(8, Math.round((autoSum / denom) * 100)) : 0));
      animateWaterfallBars(wf);

      var list = document.getElementById("xrayCardsList");
      if (!items.length) {
        list.innerHTML = '<div class="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-[#047857] text-center">No hidden fees or scam threats spotted in these messages.</div>';
        return;
      }

      list.innerHTML = items.map(function (it, idx) {
        var act = String(it.action || it.category || "negotiate").toLowerCase();
        var isScam = act.indexOf("scam") !== -1;
        var isCancel = !isScam && (act.indexOf("cancel") !== -1 || act.indexOf("auto") !== -1 || act.indexOf("sub") !== -1);
        var toneCard = isScam ? "border-rose-200 bg-rose-50/40" : isCancel ? "border-amber-200 bg-amber-50/35" : "border-slate-200 bg-white";
        var pill = isScam
          ? '<span class="px-2 py-0.5 rounded-full bg-rose-100 text-[#E11D48] text-[10px] font-extrabold">SCAM THREAT</span>'
          : isCancel
            ? '<span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-extrabold">SILENT AUTO-PAY</span>'
            : '<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-[#047857] text-[10px] font-extrabold">NEGOTIABLE FEE</span>';
        var ctaBtn = isScam
          ? '<button type="button" data-idx="' + idx + '" class="handoff-scam px-3.5 py-2 rounded-xl bg-[#E11D48] hover:bg-rose-700 text-white text-xs font-bold shrink-0">Warn Parents &amp; 1930 Kit →</button>'
          : isCancel
            ? '<button type="button" data-idx="' + idx + '" class="handoff-claim px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shrink-0">Save to Claims</button>'
            : '<button type="button" data-idx="' + idx + '" class="handoff-neg px-3.5 py-2 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold shrink-0">Negotiate by Voice →</button>';

        return '<div class="stagger-item rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ' + toneCard + '" style="animation-delay:' + (idx * 55) + 'ms">'
          + '<div class="min-w-0 space-y-1">'
          + '<div class="flex items-center gap-2 flex-wrap">' + pill
          + '<span class="text-sm font-extrabold text-slate-900 truncate">' + esc(it.merchant || "Detected Item") + '</span>'
          + '<span class="font-mono-num text-sm font-bold ' + (isScam ? 'text-[#E11D48]' : 'text-slate-900') + '">' + inr(it.amount_inr || it.amount) + '</span>'
          + '</div>'
          + '<p class="text-xs text-slate-600 leading-relaxed">' + esc(it.reason || it.title || it.summary || "") + '</p>'
          + '</div>'
          + ctaBtn
          + '</div>';
      }).join("");

      list.querySelectorAll(".handoff-neg").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var it = items[Number(btn.getAttribute("data-idx"))];
          document.getElementById("negMerchant").value = it.merchant || "Merchant";
          document.getElementById("negAmount").value = Number(it.amount_inr || it.amount || 500);
          document.getElementById("negScenario").value = it.reason || it.title || "Request fee waiver / refund";
          switchTab("negotiator");
          startNegotiation(1, "");
        });
      });

      list.querySelectorAll(".handoff-scam").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var it = items[Number(btn.getAttribute("data-idx"))];
          document.getElementById("scamInput").value = it.raw_text || it.reason || it.title || SCAM_SAMPLES.upi;
          switchTab("shield");
          runScamShield();
        });
      });

      list.querySelectorAll(".handoff-claim").forEach(function (btn) {
        btn.addEventListener("click", async function () {
          var it = items[Number(btn.getAttribute("data-idx"))];
          var r = await fetch("/api/disputes", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({
              merchant: it.merchant || "Recurring Auto-Pay",
              claim_inr: Number(it.amount_inr || it.amount || 499),
              leak_reason: it.reason || it.title || "Silent recurring auto-pay spotted in X-Ray",
              channel: "whatsapp"
            })
          });
          if (r.ok) {
            btn.textContent = "Saved ✓";
            btn.disabled = true;
            toast("Saved to your Claims!");
            await loadDisputes();
          }
        });
      });
    }

    document.getElementById("runXrayBtn").addEventListener("click", runXray);

    // ---------------------------------------------------------
    // TAB 3: LIVE VOICE NEGOTIATOR (POST /api/negotiate)
    // ---------------------------------------------------------
    document.querySelectorAll(".neg-preset").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var p = NEG_PRESETS[btn.getAttribute("data-neg-preset")];
        if (!p) return;
        document.getElementById("negMerchant").value = p.merchant;
        document.getElementById("negAmount").value = p.amount;
        document.getElementById("negScenario").value = p.scenario;
        startNegotiation(1, "");
      });
    });

    async function startNegotiation(turn, pushback) {
      var merchant = (document.getElementById("negMerchant").value || "Merchant").trim();
      var amount = Number(document.getElementById("negAmount").value || 0);
      var scenario = (document.getElementById("negScenario").value || "Request waiver or refund").trim();
      var language = document.getElementById("negLang").value || "hi-IN";

      var feed = document.getElementById("negFeed");
      var lbl = document.getElementById("startNegLabel");
      var mWave = document.getElementById("merchantWave");
      var lWave = document.getElementById("lekhaWave");

      if (turn === 1) feed.innerHTML = "";
      STATE.negState = { turn: turn, lastAudio: "", lastFollowup: "", merchant: merchant, amount: amount, scenario: scenario };

      document.getElementById("callStatusDot").classList.remove("hidden");
      document.getElementById("callStageTitle").textContent = "On Call · " + merchant;
      document.getElementById("callStageSub").textContent = "Turn " + turn + " · Negotiating " + inr(amount) + " waiver";
      lbl.textContent = "Negotiating live...";
      mWave.classList.add("playing");

      try {
        var r = await fetch("/api/negotiate", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            merchant: merchant,
            amount_inr: amount,
            scenario: scenario,
            language: language,
            turn: turn,
            merchant_pushback: pushback || "",
            message: pushback || scenario
          })
        });
        var d = await r.json();
        mWave.classList.remove("playing");

        var merchantLine = d.merchant_line || pushback || ("Hello, this is " + merchant + " support. This charge of " + inr(amount) + " is applied as per our standard billing policy.");
        var lekhaReply = d.lekha_reply || d.reply || ("Namaste, I am a regular customer of " + merchant + ". Please waive this " + inr(amount) + " fee today as a goodwill retention gesture so I can continue my account.");
        var subtitle = d.english_subtitle || d.coach_tip || "";
        var tactic = d.tactic || (turn === 1 ? "Polite Retention Anchor" : "Firm Counter-Offer");
        var audio = d.audio_base64 || d.audio_b64 || "";
        var pushbacks = d.next_pushback_options || [
          "Merchant says: 'Spend ₹50,000 first'",
          "Merchant offers 50% off",
          "Merchant agrees to full waiver!"
        ];
        STATE.negState.lastAudio = audio;
        STATE.negState.lastFollowup = d.followup_text || d.whatsapp_followup || ("Hi " + merchant + " team, following up on our call regarding the " + inr(amount) + " fee waiver (" + scenario + "). Please confirm the reversal reference number.");

        var turnHtml = '<div class="stagger-item space-y-2.5">'
          + '<div class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200 max-w-[88%]">'
          + '<div class="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">' + esc(merchant) + ' · Turn ' + turn + '</div>'
          + '<div class="text-xs sm:text-sm text-slate-700 leading-relaxed">' + esc(merchantLine) + '</div>'
          + '</div>'
          + '<div class="ml-auto p-4 rounded-2xl bg-emerald-50 border border-emerald-200 max-w-[92%] space-y-1.5">'
          + '<div class="flex items-center justify-between gap-2">'
          + '<span class="text-[10px] font-extrabold uppercase tracking-wider text-[#047857]">Lekha Voice Reply</span>'
          + '<span class="px-2 py-0.5 rounded-full bg-white border border-emerald-200 text-[10px] font-bold text-[#047857]">' + esc(tactic) + '</span>'
          + '</div>'
          + '<div class="text-xs sm:text-sm font-semibold text-slate-900 leading-relaxed">' + esc(lekhaReply) + '</div>'
          + (subtitle ? ('<div class="text-[11px] text-slate-600 italic">' + esc(subtitle) + '</div>') : '')
          + '</div></div>';

        feed.insertAdjacentHTML("beforeend", turnHtml);
        feed.scrollTop = feed.scrollHeight;

        if (audio) playAudioB64(audio, d.content_type || "audio/wav", lWave);
        updateBossMeter(turn, pushback, amount);

        var pbWrap = document.getElementById("negPushbackWrap");
        var pbChips = document.getElementById("negPushbackChips");
        pbWrap.classList.remove("hidden");
        pbChips.innerHTML = pushbacks.map(function (opt) {
          return '<button type="button" class="pb-chip px-3 py-1.5 rounded-full bg-slate-100 hover:bg-emerald-50 hover:text-[#047857] border border-slate-200 text-xs font-semibold text-slate-700">' + esc(opt) + '</button>';
        }).join("");
        pbChips.querySelectorAll(".pb-chip").forEach(function (c) {
          c.addEventListener("click", function () {
            startNegotiation(STATE.negState.turn + 1, c.textContent);
          });
        });

        document.getElementById("negActionsBar").classList.remove("hidden");
      } catch (e) {
        mWave.classList.remove("playing");
        toast("Could not reach voice negotiator right now.");
      }
      lbl.textContent = "Start Live AI Negotiation";
    }

    document.getElementById("startNegBtn").addEventListener("click", function () { startNegotiation(1, ""); });
    document.getElementById("replayNegAudioBtn").addEventListener("click", function () {
      if (STATE.negState.lastAudio) playAudioB64(STATE.negState.lastAudio, "audio/wav", document.getElementById("lekhaWave"));
      else toast("Start a call turn to play audio.");
    });
    document.getElementById("copyFollowupBtn").addEventListener("click", function () {
      navigator.clipboard.writeText(STATE.negState.lastFollowup || "");
      toast("WhatsApp / Email follow-up copied!");
    });
    document.getElementById("logSavedBtn").addEventListener("click", async function () {
      var r = await fetch("/api/disputes", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          merchant: STATE.negState.merchant || "Merchant",
          claim_inr: STATE.negState.amount || 500,
          leak_reason: STATE.negState.scenario || "Negotiated via Lekha Voice Negotiator",
          channel: "voice_negotiator"
        })
      });
      if (r.ok) {
        toast("Logged " + inr(STATE.negState.amount) + " to your Claims!");
        await loadDisputes();
      }
    });

    // ---------------------------------------------------------
    // TAB 4: SCAM SHIELD (POST /api/scam-shield + FAMILY CIRCLE)
    // ---------------------------------------------------------
    document.querySelectorAll(".scam-sample").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var k = btn.getAttribute("data-scam-sample");
        if (!SCAM_SAMPLES[k]) return;
        document.getElementById("scamInput").value = SCAM_SAMPLES[k];
        runScamShield();
      });
    });

    function animateGauge(score) {
      var s = Math.max(0, Math.min(100, Math.round(Number(score || 0))));
      var arc = document.getElementById("gaugeArc");
      var num = document.getElementById("gaugeScore");
      var circ = 314.16;
      var offset = circ - (circ * s) / 100;
      arc.style.stroke = s >= 70 ? "#E11D48" : s >= 35 ? "#D97706" : "#059669";
      arc.style.strokeDashoffset = String(offset);
      num.textContent = String(s);
    }

    async function runScamShield() {
      var text = (document.getElementById("scamInput").value || "").trim();
      if (!text) { toast("Paste a suspicious message or pick a scam pack."); return; }
      var parentName = (document.getElementById("scamParentName").value || "Aai").trim();
      var lang = document.getElementById("scamLang").value || "mr-IN";
      var lbl = document.getElementById("runScamLabel");
      lbl.textContent = "Checking threat & crafting voice warning...";
      var radarEl = document.getElementById("scamRadarWrap");
      if (radarEl) radarEl.classList.add("radar-active");

      try {
        var r = await fetch("/api/scam-shield", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ text: text, language: lang, parent_name: parentName })
        });
        var d = r.ok ? await r.json() : {};

        var score = Number(d.risk_score != null ? d.risk_score : (/pin|collect|anydesk|disconnect|otp|kyc/i.test(text) ? 94 : 22));
        var verdict = d.verdict || (score >= 70 ? "SCAM ALERT" : score >= 35 ? "SUSPICIOUS" : "SAFE");
        var flags = d.red_flags || (score >= 70 ? [
          "You NEVER need to enter a UPI PIN to receive money or a refund.",
          "Urgent countdown / disconnection threats are classic Indian social-engineering tactics.",
          "Unverified handle or screen-sharing app request."
        ] : ["No obvious scam patterns detected, still verify sender before paying."]);
        var localWarn = d.parent_warning_localized || d.localized_message || (parentName + ", please do NOT tap Pay or enter your UPI PIN! Money is never received by entering a UPI PIN — this is a scam.");
        var engWarn = d.parent_warning_english || d.english_message || "";
        var audio = d.audio_base64 || d.audio_b64 || "";
        var checklist = d.checklist || [
          "Do NOT enter your UPI PIN, share OTP, or install AnyDesk / QuickSupport.",
          "If money was debited, call National Cybercrime Helpline 1930 immediately.",
          "Block the UPI handle and freeze your bank debit channel via your bank app."
        ];
        var report = d.cybercrime_1930_report || d.incident_report || ("INCIDENT REPORT (1930 / cybercrime.gov.in)\\nThreat Type: " + verdict + " (Risk " + score + "/100)\\nSuspicious Message: " + text + "\\nAction Requested: Block fraudster UPI handle / phone number and protect bank account.");

        STATE.scamState = { lastAudio: audio, lastLocal: localWarn, lastEng: engWarn, lastRisk: score, lastReport: report };

        animateGauge(score);
        var pill = document.getElementById("scamVerdictPill");
        pill.textContent = verdict;
        pill.className = score >= 70
          ? "px-3 py-1 rounded-full bg-rose-100 text-[#E11D48] text-xs font-extrabold tracking-wide"
          : score >= 35
            ? "px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-extrabold tracking-wide"
            : "px-3 py-1 rounded-full bg-emerald-100 text-[#047857] text-xs font-extrabold tracking-wide";
        document.getElementById("scamCategoryLabel").textContent = d.scam_type || (score >= 70 ? "High-risk financial fraud pattern" : "Threat analysis complete");
        document.getElementById("navShieldDot").classList.toggle("hidden", score < 70);

        document.getElementById("scamRedFlags").innerHTML = flags.map(function (f, i) {
          return '<div class="stagger-item flex items-start gap-2" style="animation-delay:' + (i * 45) + 'ms">'
            + '<span class="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ' + (score >= 70 ? 'bg-[#E11D48]' : 'bg-[#059669]') + '"></span>'
            + '<span>' + esc(f) + '</span></div>';
        }).join("");

        document.getElementById("parentWarningCard").classList.remove("hidden");
        document.getElementById("parentWarningLang").textContent = "Prepared for " + parentName + " (" + lang + ")";
        document.getElementById("parentWarningLocal").textContent = localWarn;
        document.getElementById("parentWarningEng").textContent = engWarn;
        if (audio) playAudioB64(audio, d.content_type || "audio/wav", document.getElementById("scamWave"));

        document.getElementById("kit1930Card").classList.remove("hidden");
        document.getElementById("kit1930Checklist").innerHTML = checklist.map(function (c) {
          return '<li class="flex items-start gap-2"><span class="text-[#E11D48] font-bold">•</span><span>' + esc(c) + '</span></li>';
        }).join("");
        document.getElementById("kit1930Report").value = report;
        if (radarEl && score < 70) radarEl.classList.remove("radar-active");
        awardAction({ xp: 300, ring: "shield", badge: "scam", label: "+300 XP · Scam Blocked!", confetti: true });
      } catch (e) {
        toast("Could not run scam check right now.");
      }
      lbl.textContent = "Check Threat & Generate Parent Warning";
    }

    document.getElementById("runScamBtn").addEventListener("click", runScamShield);
    document.getElementById("playParentVoiceBtn").addEventListener("click", function () {
      if (STATE.scamState.lastAudio) playAudioB64(STATE.scamState.lastAudio, "audio/wav", document.getElementById("scamWave"));
      else toast("Run a check first to generate the voice note.");
    });
    document.getElementById("copyParentMsgBtn").addEventListener("click", function () {
      navigator.clipboard.writeText(STATE.scamState.lastLocal || "");
      toast("Parent warning copied!");
    });
    document.getElementById("copy1930Btn").addEventListener("click", function () {
      navigator.clipboard.writeText(document.getElementById("kit1930Report").value || "");
      toast("1930 incident report copied!");
    });

    function renderFamilyCircle() {
      var el = document.getElementById("familyCircleList");
      if (!STATE.family.length) {
        el.innerHTML = '<div class="text-slate-400">No family members added yet.</div>';
        return;
      }
      el.innerHTML = STATE.family.map(function (m) {
        return '<div class="p-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-center justify-between gap-2">'
          + '<span class="font-bold text-slate-800 truncate">' + esc(m.name) + ' <span class="font-normal text-slate-400">· ' + esc(m.language || "mr-IN") + '</span></span>'
          + '<button type="button" data-fam-alert="' + esc(m.id) + '" class="fam-alert-btn text-[#059669] font-bold hover:underline shrink-0">Send Alert</button>'
          + '</div>';
      }).join("");

      el.querySelectorAll(".fam-alert-btn").forEach(function (btn) {
        btn.addEventListener("click", async function () {
          var id = btn.getAttribute("data-fam-alert");
          btn.textContent = "Sending...";
          var r = await fetch("/api/family/alert", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({
              member_id: id,
              merchant: "Scam Shield Alert",
              amount_inr: 14999,
              issue: STATE.scamState.lastEng || "Suspicious UPI collect scam blocked — do not enter UPI PIN"
            })
          });
          var d = await r.json();
          if (d.audio_base64) playAudioB64(d.audio_base64, d.content_type || "audio/wav", document.getElementById("scamWave"));
          awardAction({ xp: 200, ring: "shield", badge: "parent", label: "+200 XP · Parent Protected!", confetti: true });
          toast("Voice alert sent to family member!");
          btn.textContent = "Sent ✓";
        });
      });
    }

    document.getElementById("sendFamilyCircleBtn").addEventListener("click", async function () {
      if (!STATE.family.length) {
        toast("Add Aai or Papa in Family Circle on the left first.");
        return;
      }
      var m = STATE.family[0];
      var r = await fetch("/api/family/alert", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          member_id: m.id,
          merchant: "Scam Shield Warning",
          amount_inr: 14999,
          issue: STATE.scamState.lastEng || "Do not enter UPI PIN for refund requests"
        })
      });
      var d = await r.json();
      if (d.audio_base64) playAudioB64(d.audio_base64, d.content_type || "audio/wav", document.getElementById("scamWave"));
      awardAction({ xp: 200, ring: "shield", badge: "parent", label: "+200 XP · " + m.name + " Protected!", confetti: true });
      toast("Voice warning sent to " + m.name + "!");
    });

    document.getElementById("toggleAddFamBtn").addEventListener("click", function () {
      document.getElementById("addFamForm").classList.toggle("hidden");
    });
    document.getElementById("addFamForm").addEventListener("submit", async function (ev) {
      ev.preventDefault();
      var name = document.getElementById("famName").value.trim();
      var language = document.getElementById("famLang").value;
      var r = await fetch("/api/family", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: name, relation: "Parent", language: language, channel: "whatsapp" })
      });
      if (r.ok) {
        document.getElementById("addFamForm").reset();
        document.getElementById("addFamForm").classList.add("hidden");
        toast(name + " added to Family Circle");
        await loadFamily();
      }
    });

    // ---------------------------------------------------------
    // MODALS & ACCOUNT SHEET
    // ---------------------------------------------------------
    document.getElementById("closeClaimModal").addEventListener("click", function () {
      document.getElementById("claimModal").classList.add("hidden");
    });
    document.getElementById("copyClaimModalBtn").addEventListener("click", function () {
      navigator.clipboard.writeText(document.getElementById("claimModalText").value || "");
      toast("Claim message copied!");
    });

    function openAccountSheet() {
      document.getElementById("accountSheet").classList.remove("hidden");
      loadKeys();
    }
    document.getElementById("topAccountBtn").addEventListener("click", openAccountSheet);
    document.getElementById("sidebarAccountBtn").addEventListener("click", openAccountSheet);
    document.getElementById("closeAccountSheet").addEventListener("click", function () {
      document.getElementById("accountSheet").classList.add("hidden");
    });
    document.getElementById("logoutBtn").addEventListener("click", async function () {
      await fetch("/api/auth/logout", { method: "POST" });
      window.location.href = "/";
    });

    function renderKeys() {
      var el = document.getElementById("keysList");
      if (!STATE.keys.length) { el.innerHTML = '<div class="text-slate-400">No API keys created.</div>'; return; }
      el.innerHTML = STATE.keys.map(function (k) {
        return '<div class="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-2">'
          + '<span class="font-semibold text-slate-800 truncate">' + esc(k.name || "Key") + '</span>'
          + '<button type="button" data-del-key="' + esc(k.id) + '" class="del-key-btn text-[#E11D48] font-bold">Revoke</button>'
          + '</div>';
      }).join("");
      el.querySelectorAll(".del-key-btn").forEach(function (btn) {
        btn.addEventListener("click", async function () {
          await fetch("/api/keys/" + encodeURIComponent(btn.getAttribute("data-del-key")), { method: "DELETE" });
          await loadKeys();
        });
      });
    }

    document.getElementById("createKeyForm").addEventListener("submit", async function (ev) {
      ev.preventDefault();
      var r = await fetch("/api/keys", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: document.getElementById("keyNameInput").value.trim() })
      });
      var d = await r.json();
      if (d.key || d.api_key) {
        document.getElementById("newKeyVal").value = d.key || d.api_key;
        document.getElementById("newKeyBox").classList.remove("hidden");
      }
      document.getElementById("createKeyForm").reset();
      await loadKeys();
    });
    document.getElementById("copyKeyBtn").addEventListener("click", function () {
      navigator.clipboard.writeText(document.getElementById("newKeyVal").value || "");
      toast("API key copied");
    });


    // ---------------------------------------------------------
    // REAL-TIME EXPENDITURE & LIVE "SKIP & SAVE" JAR ENGINE
    // ---------------------------------------------------------
    var EXP_KEY = "lekha_expenditure_v1";
    function loadExp() {
      try {
        var raw = localStorage.getItem(EXP_KEY);
        if (raw) return JSON.parse(raw);
      } catch (e) {}
      return {
        monthlyBudget: 35000,
        quickSpent: 12450,
        jarSaved: 14200,
        jarGoal: 25000,
        savedToday: 0,
        lastSpendNote: ""
      };
    }
    var EXP = loadExp();
    function saveExp() {
      try { localStorage.setItem(EXP_KEY, JSON.stringify(EXP)); } catch (e) {}
    }

    function renderSpendAndJar() {
      var now = new Date();
      var daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
      var daysLeft = Math.max(1, daysInMonth - now.getDate() + 1);
      var billsSpend = (STATE.bills || []).reduce(function (a, b) { return a + Number(b.total_inr || 0); }, 0);
      var totalSpent = EXP.quickSpent + billsSpend;
      var remaining = Math.max(0, EXP.monthlyBudget - totalSpent);
      var safeToday = Math.round(remaining / daysLeft);
      var spendPct = Math.min(100, Math.round((totalSpent / Math.max(1, EXP.monthlyBudget)) * 100));

      animateCurrency(document.getElementById("safeTodayAmt"), safeToday);
      document.getElementById("daysLeftLabel").textContent = daysLeft + " day" + (daysLeft === 1 ? "" : "s") + " left this month";
      document.getElementById("liveSpentAmt").textContent = inr(totalSpent);
      document.getElementById("liveBudgetAmt").textContent = inr(EXP.monthlyBudget);
      var sBar = document.getElementById("liveSpendBar");
      if (sBar) {
        sBar.style.width = spendPct + "%";
        sBar.style.backgroundColor = spendPct >= 90 ? "#E11D48" : spendPct >= 70 ? "#F59E0B" : "#059669";
      }
      if (EXP.lastSpendNote) {
        document.getElementById("todaySpendTicker").textContent = "Latest: " + EXP.lastSpendNote;
      }

      // Liquid-Wave Savings Goal Jar
      var jarPct = Math.min(100, Math.round((EXP.jarSaved / Math.max(1, EXP.jarGoal)) * 100));
      var liq = document.getElementById("jarLiquid");
      if (liq) liq.style.height = Math.max(12, jarPct) + "%";
      document.getElementById("jarPctText").textContent = jarPct + "%";
      animateCurrency(document.getElementById("savedTodayAmt"), EXP.savedToday);
      document.getElementById("jarSavedAmt").textContent = inr(EXP.jarSaved);
      document.getElementById("jarGoalAmt").textContent = inr(EXP.jarGoal);
    }

    function logQuickSpend(amt, cat) {
      var val = Math.max(1, Math.round(Number(amt || 0)));
      if (!val) return;
      EXP.quickSpent += val;
      EXP.lastSpendNote = (cat || "Spend") + " · " + inr(val) + " logged just now";
      saveExp();
      renderSpendAndJar();
      toast("Logged " + inr(val) + " (" + (cat || "Spend") + ") — Safe-to-Spend updated!");
    }

    document.querySelectorAll(".quick-spend-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        logQuickSpend(btn.getAttribute("data-spend-amt"), btn.getAttribute("data-spend-cat"));
      });
    });

    document.getElementById("customSpendForm").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var amt = document.getElementById("customSpendAmt").value;
      var cat = (document.getElementById("customSpendCat").value || "General").trim();
      logQuickSpend(amt, cat);
      document.getElementById("customSpendForm").reset();
    });

    document.querySelectorAll(".skip-save-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var amt = Number(btn.getAttribute("data-skip-amt") || 0);
        var label = btn.getAttribute("data-skip-label") || "Skipped impulse";
        EXP.jarSaved += amt;
        EXP.savedToday += amt;
        saveExp();
        GAME.streak += 1;
        renderSpendAndJar();
        awardAction({
          xp: 120,
          label: "+120 XP · +" + inr(amt) + " Banked (" + label + ")!",
          confetti: true
        });
      });
    });

    // Boot
    renderGameUI("");
    renderSpendAndJar();
    switchTab("home");
    if (window.lucide) lucide.createIcons();
    Promise.all([loadMe(), loadDisputes(), loadFamily()]);
  })();
  </script>
</body>
</html>`;
