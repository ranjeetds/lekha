export const SAAS_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<meta name="theme-color" content="#ffffff" />
<title>Lekha v3 — Autonomous Money Recovery &amp; Family CFO</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
<script src="https://cdn.tailwindcss.com"></script>
<script src="https://unpkg.com/lucide@latest"></script>
<script>
tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
    },
  },
};
</script>
<style>
  * { box-sizing: border-box; }
  html, body {
    font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
    background: #F8FAFC;
    color: #0F172A;
    overflow-x: hidden;
  }
  h1, h2, h3 { letter-spacing: -0.028em; }
  .tabular { font-variant-numeric: tabular-nums; }
  .surface {
    background: #FFFFFF;
    border: 1px solid #E2E8F0;
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.03);
    transition: border-color 180ms ease-out, box-shadow 180ms ease-out;
  }
  .surface:hover {
    border-color: #CBD5E1;
    box-shadow: 0 8px 24px -16px rgba(15, 23, 42, 0.08);
  }
  .nav-link {
    color: #475569;
    transition: all 160ms ease-out;
  }
  .nav-link:hover {
    background: #F1F5F9;
    color: #0F172A;
  }
  .nav-link.active {
    background: #ECFDF5;
    color: #047857;
    border-color: #A7F3D0;
    font-weight: 700;
  }
  .mob-link {
    color: #64748B;
    transition: all 160ms ease-out;
  }
  .mob-link.active {
    color: #059669;
    font-weight: 700;
  }
  .mob-link.active .mob-pill {
    background: #ECFDF5;
  }
  .view-panel {
    animation: fadeUp 240ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }
  /* Receipt X-Ray Animated Laser Scanline */
  .xray-stage {
    position: relative;
    overflow: hidden;
  }
  .xray-laser {
    position: absolute;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, transparent, #059669 25%, #10B981 50%, #059669 75%, transparent);
    box-shadow: 0 0 14px rgba(5, 150, 105, 0.45);
    top: -10px;
    opacity: 0;
    pointer-events: none;
  }
  .xray-stage.scanning .xray-laser {
    opacity: 1;
    animation: scanSweep 1.15s ease-in-out infinite;
  }
  @keyframes scanSweep {
    0% { top: 4%; }
    50% { top: 92%; }
    100% { top: 4%; }
  }
  /* Live Audio Waveform Bars */
  .wave-bars {
    display: inline-flex;
    align-items: center;
    gap: 2.5px;
    height: 16px;
  }
  .wave-bars span {
    width: 2.5px;
    height: 5px;
    border-radius: 99px;
    background: currentColor;
    transition: height 140ms ease;
  }
  .wave-bars.playing span:nth-child(1) { animation: waveBounce 0.65s ease-in-out infinite 0.0s; }
  .wave-bars.playing span:nth-child(2) { animation: waveBounce 0.65s ease-in-out infinite 0.12s; }
  .wave-bars.playing span:nth-child(3) { animation: waveBounce 0.65s ease-in-out infinite 0.24s; }
  .wave-bars.playing span:nth-child(4) { animation: waveBounce 0.65s ease-in-out infinite 0.36s; }
  .wave-bars.playing span:nth-child(5) { animation: waveBounce 0.65s ease-in-out infinite 0.18s; }
  @keyframes waveBounce {
    0%, 100% { height: 4px; }
    50% { height: 15px; }
  }
  /* Floating Glassmorphic Mobile Nav */
  .mobile-dock {
    background: rgba(255, 255, 255, 0.88);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    border: 1px solid rgba(226, 232, 240, 0.95);
    box-shadow: 0 12px 32px -10px rgba(15, 23, 42, 0.14);
  }
</style>
</head>
<body class="bg-[#F8FAFC] text-[#0F172A] antialiased selection:bg-emerald-100 selection:text-emerald-900">

<div class="min-h-screen flex flex-col lg:flex-row">
  <!-- Clean Minimal White Desktop Sidebar -->
  <aside class="hidden lg:flex lg:w-64 bg-white border-r border-slate-200 flex-col shrink-0 sticky top-0 h-screen">
    <div class="p-5 border-b border-slate-200 flex items-center justify-between">
      <a href="/" class="flex items-center gap-2.5">
        <div class="w-9 h-9 rounded-xl bg-[#059669] flex items-center justify-center text-white font-extrabold text-base shadow-sm">ले</div>
        <div>
          <div class="font-extrabold text-slate-900 tracking-tight leading-none text-base">Lekha <span class="text-[#059669] font-mono text-xs">v3</span></div>
          <div class="text-[10px] font-mono uppercase tracking-wider text-slate-500 mt-1">Recovery Autopilot</div>
        </div>
      </a>
    </div>

    <nav class="flex-1 p-3 space-y-1 text-xs font-semibold overflow-y-auto">
      <div class="px-3 pt-1 pb-1.5 text-[10px] font-mono uppercase tracking-widest text-slate-400">Autopilot</div>
      <button data-view="home" class="nav-link active w-full flex items-center justify-between px-3 py-2.5 rounded-xl border border-transparent text-left">
        <span class="flex items-center gap-2.5"><i data-lucide="shield-check" class="w-4 h-4 shrink-0"></i><span>Home &amp; Recovery</span></span>
        <span class="px-1.5 py-0.5 rounded-md bg-emerald-100 text-[#047857] font-mono text-[10px]">v3</span>
      </button>
      <button data-view="audit" class="nav-link w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-transparent text-left">
        <i data-lucide="receipt" class="w-4 h-4 shrink-0"></i><span>Audit &amp; Bills</span>
      </button>
      <button data-view="coach" class="nav-link w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-transparent text-left">
        <i data-lucide="headphones" class="w-4 h-4 shrink-0"></i><span>Voice Coach &amp; Samvaad</span>
      </button>
      <button data-view="leaks" class="nav-link w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-transparent text-left">
        <i data-lucide="radar" class="w-4 h-4 shrink-0"></i><span>Leaks, Budgets &amp; Bots</span>
      </button>
      <button data-view="studio" class="nav-link w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-transparent text-left">
        <i data-lucide="sparkles" class="w-4 h-4 shrink-0"></i><span>Sarvam 11/11 Studio</span>
      </button>
    </nav>

    <div class="p-4 m-3 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-2.5">
      <div class="flex items-center gap-2.5">
        <div id="userAvatarInitial" class="w-8 h-8 rounded-full bg-emerald-100 text-[#047857] font-bold text-xs flex items-center justify-center shrink-0">R</div>
        <div class="min-w-0">
          <div id="userName" class="text-xs font-bold text-slate-900 truncate">Loading...</div>
          <div id="userEmail" class="text-[11px] text-slate-500 truncate"></div>
        </div>
      </div>
      <button id="logoutBtn" class="w-full py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-xs text-slate-700 font-semibold transition">Sign Out</button>
    </div>
  </aside>

  <!-- Main Workspace -->
  <div class="flex-1 flex flex-col min-w-0 pb-28 lg:pb-10">
    <!-- Crisp Top Header -->
    <header class="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200 px-4 sm:px-8 h-16 flex items-center justify-between gap-3">
      <div class="flex items-center gap-2.5 min-w-0">
        <div class="lg:hidden w-8 h-8 rounded-xl bg-[#059669] flex items-center justify-center text-white font-extrabold text-sm shrink-0">ले</div>
        <div class="min-w-0">
          <h1 id="topTitle" class="text-sm sm:text-base font-extrabold text-slate-900 truncate">Recovery Autopilot</h1>
          <div class="text-[11px] text-slate-500 font-mono truncate">11 Sarvam AI Services · Cloud D1 Live</div>
        </div>
      </div>

      <div class="flex items-center gap-2 shrink-0">
        <select id="langSelect" aria-label="Preferred Language" class="rounded-xl bg-white border border-slate-200 hover:border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#059669]">
          <option value="hi-IN">Hindi (हिन्दी)</option>
          <option value="mr-IN">Marathi (मराठी)</option>
          <option value="en-IN">English</option>
          <option value="ta-IN">Tamil (தமிழ்)</option>
          <option value="te-IN">Telugu (తెలుగు)</option>
          <option value="bn-IN">Bengali (বাংলা)</option>
          <option value="gu-IN">Gujarati (ગુજરાતી)</option>
          <option value="kn-IN">Kannada (ಕನ್ನಡ)</option>
          <option value="ml-IN">Malayalam (മലയാളം)</option>
          <option value="pa-IN">Punjabi (ਪੰਜਾਬੀ)</option>
          <option value="od-IN">Odia (ଓଡ଼ିଆ)</option>
          <option value="as-IN">Assamese (অসমীয়া)</option>
          <option value="ur-IN">Urdu (اردو)</option>
        </select>
        <button id="mobileLogoutBtn" class="lg:hidden p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600" title="Sign Out">
          <i data-lucide="log-out" class="w-4 h-4"></i>
        </button>
      </div>
    </header>

    <main class="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-5 sm:py-7 space-y-6">

      <!-- ========================================================= -->
      <!-- VIEW 1: DEFAULT HOME — LEKHA V3 RECOVERY AUTOPILOT        -->
      <!-- ========================================================= -->
      <section id="view-home" class="view-panel space-y-6">

        <!-- Hero KPI Strip + 1-Tap Weekly Family CFO Brief -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div class="lg:col-span-8 grid grid-cols-3 gap-3 sm:gap-4">
            <div class="surface rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
              <div class="flex items-center justify-between gap-1">
                <span class="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-slate-500">Recovered</span>
                <span class="w-2 h-2 rounded-full bg-[#059669]"></span>
              </div>
              <div class="mt-2 font-mono text-xl sm:text-3xl font-extrabold text-[#059669] tabular" id="kpiRecovered">₹0</div>
              <div class="text-[11px] text-slate-500 mt-1 truncate">Back in your bank</div>
            </div>

            <div class="surface rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
              <div class="flex items-center justify-between gap-1">
                <span class="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-slate-500">Pending</span>
                <span class="w-2 h-2 rounded-full bg-amber-500"></span>
              </div>
              <div class="mt-2 font-mono text-xl sm:text-3xl font-extrabold text-slate-900 tabular" id="kpiPending">₹0</div>
              <div class="text-[11px] text-slate-500 mt-1 truncate" id="kpiPendingSub">0 active claims</div>
            </div>

            <div class="surface rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
              <div class="flex items-center justify-between gap-1">
                <span class="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-slate-500">Family Guard</span>
                <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
              </div>
              <div class="mt-2 font-mono text-xl sm:text-3xl font-extrabold text-slate-900 tabular" id="kpiFamily">0</div>
              <div class="text-[11px] text-slate-500 mt-1 truncate">Loved ones protected</div>
            </div>
          </div>

          <!-- 1-Tap Weekly Family CFO Brief Audio Card -->
          <div class="lg:col-span-4 surface rounded-2xl p-4 sm:p-5 flex flex-col justify-between bg-gradient-to-br from-white to-emerald-50/50 border-emerald-200/80">
            <div class="flex items-start justify-between gap-2">
              <div>
                <span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#047857] font-mono text-[10px] font-semibold">
                  SARVAM COWORK · CFO BRIEF
                </span>
                <h2 class="text-sm font-bold text-slate-900 mt-1.5">Weekly Family CFO Brief</h2>
              </div>
              <div id="cfoWave" class="wave-bars text-[#059669]">
                <span></span><span></span><span></span><span></span><span></span>
              </div>
            </div>
            <p id="cfoBriefText" class="text-xs text-slate-600 leading-relaxed mt-2 line-clamp-3">
              Hear your household's weekly money leaks, open CCPA disputes, and top 2 actions in your chosen Indian language.
            </p>
            <button id="playCfoBriefBtn" type="button" class="mt-3 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold shadow-sm transition">
              <i data-lucide="volume-2" class="w-4 h-4"></i>
              <span id="cfoBtnLabel">Play Weekly Family CFO Brief</span>
            </button>
          </div>
        </div>

        <!-- Visual Annotated Receipt X-Ray -->
        <div class="surface rounded-3xl p-5 sm:p-6 space-y-5">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div class="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#059669] font-semibold">
                <i data-lucide="scan-line" class="w-3.5 h-3.5"></i>
                Visual Annotated Receipt X-Ray
              </div>
              <h2 class="text-base sm:text-lg font-extrabold text-slate-900 mt-0.5">Highlight illegal CCPA &amp; UPI charges line-by-line</h2>
            </div>
            <div class="flex flex-wrap gap-1.5">
              <button type="button" class="sample-chip px-3 py-1.5 rounded-full bg-slate-100 hover:bg-emerald-50 hover:text-[#047857] border border-slate-200 text-[11px] font-semibold text-slate-700 transition" data-sample="restaurant">Restaurant Service Charge</button>
              <button type="button" class="sample-chip px-3 py-1.5 rounded-full bg-slate-100 hover:bg-emerald-50 hover:text-[#047857] border border-slate-200 text-[11px] font-semibold text-slate-700 transition" data-sample="hospital">Hospital Overbill</button>
              <button type="button" class="sample-chip px-3 py-1.5 rounded-full bg-slate-100 hover:bg-emerald-50 hover:text-[#047857] border border-slate-200 text-[11px] font-semibold text-slate-700 transition" data-sample="upi">UPI Autopay Trap</button>
            </div>
          </div>

          <div class="grid lg:grid-cols-12 gap-5 items-start">
            <!-- Left: Editable Receipt / Photo Upload -->
            <div class="lg:col-span-5 space-y-3">
              <div class="grid grid-cols-2 gap-2.5">
                <div>
                  <label class="block text-[11px] font-semibold text-slate-600 mb-1">Merchant Name</label>
                  <input id="xrayMerchant" value="Cafe Goodluck Pune" class="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 focus:bg-white focus:border-[#059669] focus:outline-none px-3 py-2 text-xs font-semibold text-slate-900" />
                </div>
                <div>
                  <label class="block text-[11px] font-semibold text-slate-600 mb-1">Claimable Leak (₹)</label>
                  <input id="xrayClaim" type="number" value="315" class="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 focus:bg-white focus:border-[#059669] focus:outline-none px-3 py-2 font-mono text-xs font-bold text-slate-900 tabular" />
                </div>
              </div>

              <div>
                <label class="block text-[11px] font-semibold text-slate-600 mb-1">Receipt Lines (paste or pick a sample above)</label>
                <textarea id="xrayText" rows="6" class="w-full rounded-2xl bg-[#F8FAFC] border border-slate-200 focus:bg-white focus:border-[#059669] focus:outline-none p-3.5 font-mono text-[11.5px] leading-relaxed text-slate-800">Cafe Goodluck, FC Road Pune
Paneer Tikka Masala x1 — ₹420
Butter Naan x3 — ₹210
Service Charge @ 10% (Mandatory) — ₹245
CGST + SGST on Service Charge — ₹44
Duplicate Mineral Water 2x — ₹70
Grand Total — ₹2,450</textarea>
              </div>

              <div class="flex flex-wrap items-center gap-2">
                <button id="runXrayBtn" type="button" class="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold shadow-sm transition">
                  <i data-lucide="scan-search" class="w-4 h-4"></i>
                  Run Receipt X-Ray
                </button>
                <label class="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 cursor-pointer transition">
                  <i data-lucide="camera" class="w-4 h-4 text-[#059669]"></i>
                  <span>Photo / PDF</span>
                  <input id="xrayFileInput" type="file" accept="image/*,.pdf" class="hidden" />
                </label>
              </div>
            </div>

            <!-- Right: Animated X-Ray Output Card -->
            <div id="xrayStage" class="lg:col-span-7 xray-stage rounded-2xl bg-[#F8FAFC] border border-slate-200 p-4 sm:p-5 space-y-3 min-h-[260px]">
              <div class="xray-laser"></div>
              <div class="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-200">
                <div class="flex items-center gap-2">
                  <span class="w-2 h-2 rounded-full bg-[#059669]"></span>
                  <span class="font-mono text-[11px] font-bold text-slate-700 uppercase">Annotated Line Inspection</span>
                </div>
                <span id="xrayFlagBadge" class="px-2.5 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 font-mono text-[11px] font-semibold">Ready to scan</span>
              </div>

              <div id="xrayLinesOut" class="space-y-2 text-xs">
                <div class="p-4 rounded-xl bg-white border border-dashed border-slate-300 text-slate-500 text-center">
                  Tap <strong>Run Receipt X-Ray</strong> or select a sample chip to inspect CCPA &amp; RBI rule violations.
                </div>
              </div>

              <div id="xrayActionBar" class="hidden pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div class="text-xs text-slate-600">
                  Detected <strong id="xraySummaryText" class="text-slate-900">0 violations</strong>
                </div>
                <button id="launchDisputeFromXrayBtn" type="button" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold shadow-sm transition">
                  <i data-lucide="gavel" class="w-3.5 h-3.5"></i>
                  Launch Dispute
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Live Recovery Pipeline + Family Guard Grid -->
        <div class="grid lg:grid-cols-12 gap-6 items-start">

          <!-- Live Recovery Pipeline -->
          <div class="lg:col-span-7 surface rounded-3xl p-5 sm:p-6 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div class="text-[11px] font-mono uppercase tracking-wider text-[#059669] font-semibold">Autonomous Claims</div>
                <h2 class="text-base font-extrabold text-slate-900">Live Recovery Pipeline</h2>
              </div>
              <span class="text-[11px] font-mono text-slate-500">Detected → Disputed → Recovered</span>
            </div>

            <div id="disputesList" class="space-y-3">
              <div class="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200 text-xs text-slate-500 text-center">Loading your Cloud D1 disputes...</div>
            </div>
          </div>

          <!-- Family Guard -->
          <div class="lg:col-span-5 surface rounded-3xl p-5 sm:p-6 space-y-4">
            <div class="flex items-center justify-between gap-2">
              <div>
                <div class="text-[11px] font-mono uppercase tracking-wider text-[#059669] font-semibold">Regional Voice Shield</div>
                <h2 class="text-base font-extrabold text-slate-900">Family Guard</h2>
              </div>
              <button id="openAddFamilyBtn" type="button" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-[#047857] text-xs font-bold transition">
                <i data-lucide="user-plus" class="w-3.5 h-3.5"></i>
                Add
              </button>
            </div>

            <p class="text-xs text-slate-500 leading-relaxed">
              Send instant spoken warnings to parents in Marathi, Hindi, Tamil, or Telugu before they approve a suspicious UPI mandate or overcharge.
            </p>

            <div id="familyList" class="space-y-3">
              <div class="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200 text-xs text-slate-500 text-center">Loading Family Guard members...</div>
            </div>

            <!-- Live Synthesized Alert Player -->
            <div id="familyAlertPlayer" class="hidden p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-2">
              <div class="flex items-center justify-between gap-2">
                <span id="familyAlertTitle" class="text-xs font-bold text-[#047857]">Voice Alert Ready</span>
                <div id="familyAlertWave" class="wave-bars text-[#059669]">
                  <span></span><span></span><span></span><span></span><span></span>
                </div>
              </div>
              <p id="familyAlertTranscript" class="text-xs text-slate-800 leading-relaxed"></p>
              <button id="replayFamilyAlertBtn" type="button" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-emerald-200 text-[#047857] font-mono text-[11px] font-semibold hover:bg-emerald-50">
                <i data-lucide="play" class="w-3 h-3"></i> Replay Audio
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- ========================================================= -->
      <!-- VIEW 2: AUDIT & BILLS (FLAGSHIP MINIMAL LIGHT)            -->
      <!-- ========================================================= -->
      <section id="view-audit" class="view-panel hidden space-y-6">
        <!-- Audit KPI Strip -->
        <div class="grid grid-cols-3 gap-3 sm:gap-4">
          <div class="surface rounded-2xl p-4 sm:p-5">
            <div class="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-slate-500">Audited Spend</div>
            <div id="auditKpiSpend" class="mt-1.5 font-mono text-lg sm:text-2xl font-extrabold text-slate-900 tabular">₹0</div>
            <div class="text-[11px] text-slate-500 mt-0.5 truncate">Across Cloud D1 ledger</div>
          </div>
          <div class="surface rounded-2xl p-4 sm:p-5">
            <div class="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-slate-500">Leaks Spotted</div>
            <div id="auditKpiLeaks" class="mt-1.5 font-mono text-lg sm:text-2xl font-extrabold text-rose-600 tabular">₹0</div>
            <div class="text-[11px] text-slate-500 mt-0.5 truncate">Recoverable overcharges</div>
          </div>
          <div class="surface rounded-2xl p-4 sm:p-5">
            <div class="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-slate-500">Bills Scanned</div>
            <div id="auditKpiCount" class="mt-1.5 font-mono text-lg sm:text-2xl font-extrabold text-[#059669] tabular">0</div>
            <div class="text-[11px] text-slate-500 mt-0.5 truncate">Gemma 4 + Document AI</div>
          </div>
        </div>

        <div class="grid lg:grid-cols-12 gap-6 items-start">
          <!-- Left: Minimalist Receipt Dropzone + Voice Dictate -->
          <div class="lg:col-span-5 surface rounded-3xl p-5 sm:p-6 space-y-4">
            <div>
              <div class="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#059669] font-semibold">
                <i data-lucide="scan-line" class="w-3.5 h-3.5"></i>
                Document AI + Gemma 4 Vision
              </div>
              <h2 class="text-base sm:text-lg font-extrabold text-slate-900 mt-0.5">Scan or Dictate Any Bill</h2>
            </div>

            <form id="auditForm" class="space-y-3.5">
              <label class="block rounded-2xl border-2 border-dashed border-slate-200 hover:border-[#059669] bg-[#F8FAFC] hover:bg-emerald-50/30 p-5 text-center cursor-pointer transition">
                <div class="w-10 h-10 mx-auto rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#059669] shadow-sm">
                  <i data-lucide="upload-cloud" class="w-5 h-5"></i>
                </div>
                <div id="auditFileLabel" class="text-xs font-bold text-slate-800 mt-2.5">Tap to upload receipt photo or PDF</div>
                <div class="text-[11px] text-slate-500 mt-0.5">JPG, PNG, or multi-page hospital / pharmacy PDF</div>
                <input id="auditFile" type="file" accept="image/*,.pdf" class="hidden" />
              </label>

              <div>
                <div class="flex items-center justify-between mb-1">
                  <label class="text-[11px] font-semibold text-slate-600">Or paste / describe bill</label>
                  <button type="button" id="auditSampleFillBtn" class="text-[11px] font-semibold text-[#059669] hover:underline">Fill sample bill</button>
                </div>
                <textarea id="auditText" rows="3" placeholder="e.g. Paid ₹3,180 at Barbeque Nation, 10% service charge ₹290 included..." class="w-full rounded-2xl bg-[#F8FAFC] border border-slate-200 focus:bg-white focus:border-[#059669] focus:outline-none p-3.5 text-xs text-slate-900"></textarea>
              </div>

              <div class="grid grid-cols-2 gap-2.5">
                <button id="auditSubmitBtn" type="submit" class="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold shadow-sm transition">
                  <i data-lucide="sparkles" class="w-3.5 h-3.5"></i> Run AI Audit
                </button>
                <button id="dictateBillBtn" type="button" class="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-[#047857] text-xs font-bold transition">
                  <i data-lucide="mic" class="w-3.5 h-3.5"></i>
                  <span id="dictateBillLabel">Dictate</span>
                </button>
              </div>
            </form>

            <div id="auditResultBox" class="hidden p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 text-xs text-slate-800 space-y-1.5"></div>
          </div>

          <!-- Right: Semantic Search + Filterable Spend Ledger -->
          <div class="lg:col-span-7 surface rounded-3xl p-5 sm:p-6 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div class="text-[11px] font-mono uppercase tracking-wider text-[#059669] font-semibold">EmbedGemma 2 Semantic Ledger</div>
                <h2 class="text-base sm:text-lg font-extrabold text-slate-900">Audited Bills &amp; Spend History</h2>
              </div>
              <div class="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200 text-[11px] font-semibold">
                <button type="button" data-bill-filter="all" class="bill-filter-btn px-2.5 py-1 rounded-lg bg-white text-slate-900 shadow-sm">All</button>
                <button type="button" data-bill-filter="flagged" class="bill-filter-btn px-2.5 py-1 rounded-lg text-slate-600">Flagged</button>
                <button type="button" data-bill-filter="clean" class="bill-filter-btn px-2.5 py-1 rounded-lg text-slate-600">Clean</button>
              </div>
            </div>

            <form id="ledgerSearchForm" class="flex gap-2">
              <input id="ledgerSearchInput" placeholder="Search by meaning: pharmacy 80D, restaurant service charge, duplicate fee..." class="flex-1 rounded-xl bg-[#F8FAFC] border border-slate-200 focus:bg-white focus:border-[#059669] focus:outline-none px-3.5 py-2.5 text-xs text-slate-900" />
              <button type="submit" class="px-4 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold transition">Search</button>
            </form>
            <div id="ledgerSearchResults" class="hidden space-y-2 text-xs"></div>

            <div class="flex items-center justify-between pt-1 border-t border-slate-200">
              <span class="text-xs font-bold text-slate-700">Ledger Entries</span>
              <span id="billsCountBadge" class="text-[11px] font-mono text-slate-500">0 bills</span>
            </div>
            <div id="billsList" class="space-y-2.5 max-h-[420px] overflow-y-auto text-xs"></div>
          </div>
        </div>
      </section>

      <!-- ========================================================= -->
      <!-- VIEW 3: VOICE COACH & SAMVAAD AUTONOMOUS DISPUTE AGENT    -->
      <!-- ========================================================= -->
      <section id="view-coach" class="view-panel hidden space-y-6">
        <div class="grid lg:grid-cols-12 gap-6 items-start">
          <!-- Left: Spacious Conversational Voice Coach -->
          <div class="lg:col-span-7 surface rounded-3xl p-5 sm:p-6 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div class="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#059669] font-semibold">
                  <i data-lucide="headphones" class="w-3.5 h-3.5"></i>
                  Sarvam 105B Convo + Bulbul v3
                </div>
                <h2 class="text-base sm:text-lg font-extrabold text-slate-900 mt-0.5">Personal Refund &amp; Money Coach</h2>
              </div>
              <div class="flex items-center gap-2">
                <div id="coachWave" class="wave-bars text-[#059669]"><span></span><span></span><span></span><span></span><span></span></div>
                <button id="coachMicBtn" type="button" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-[#047857] text-xs font-bold transition">
                  <i data-lucide="mic" class="w-3.5 h-3.5"></i>
                  <span id="coachMicLabel">Speak</span>
                </button>
              </div>
            </div>

            <!-- Quick Indian Consumer Rights Prompts -->
            <div class="flex flex-wrap gap-1.5">
              <button type="button" class="coach-chip px-3 py-1.5 rounded-full bg-slate-100 hover:bg-emerald-50 hover:text-[#047857] border border-slate-200 text-[11px] font-semibold text-slate-700 transition" data-prompt="Restaurant manager is refusing to remove a 10% service charge. Give me a calm 2-line script citing CCPA 2022.">Refuse 10% Service Charge</button>
              <button type="button" class="coach-chip px-3 py-1.5 rounded-full bg-slate-100 hover:bg-emerald-50 hover:text-[#047857] border border-slate-200 text-[11px] font-semibold text-slate-700 transition" data-prompt="Which pharmacy and diagnostic bills qualify for Section 80D tax deduction in India?">Section 80D Tax Guide</button>
              <button type="button" class="coach-chip px-3 py-1.5 rounded-full bg-slate-100 hover:bg-emerald-50 hover:text-[#047857] border border-slate-200 text-[11px] font-semibold text-slate-700 transition" data-prompt="How do I revoke an unwanted UPI Autopay mandate immediately under RBI rules?">Revoke UPI Autopay</button>
            </div>

            <div id="coachFeed" class="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 min-h-[260px] max-h-[380px] overflow-y-auto space-y-3 text-xs">
              <div class="p-3.5 rounded-2xl bg-white border border-slate-200 text-slate-700 leading-relaxed max-w-[90%]">
                <div class="font-mono text-[10px] uppercase text-[#059669] font-bold mb-1">Lekha Coach · Online</div>
                Ask me anything in Hindi, Marathi, Tamil, or English — from disputing hidden restaurant charges to planning monthly household savings.
              </div>
            </div>

            <form id="coachForm" class="flex gap-2">
              <input id="coachInput" placeholder="Ask your money or refund question..." class="flex-1 rounded-xl bg-[#F8FAFC] border border-slate-200 focus:bg-white focus:border-[#059669] focus:outline-none px-3.5 py-2.5 text-xs text-slate-900" />
              <button type="submit" class="px-5 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold shadow-sm transition">Send</button>
            </form>
          </div>

          <!-- Right: Samvaad Autonomous Voice Agent Stage -->
          <div class="lg:col-span-5 surface rounded-3xl p-5 sm:p-6 space-y-4">
            <div class="flex items-start justify-between gap-2">
              <div>
                <div class="text-[11px] font-mono uppercase tracking-wider text-[#059669] font-semibold">Sarvam Voice Agents (Samvaad)</div>
                <h2 class="text-base font-extrabold text-slate-900 mt-0.5">Autonomous Dispute Call Agent</h2>
              </div>
              <span class="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#047857] font-mono text-[10px] font-bold">Telephony Ready</span>
            </div>

            <p class="text-xs text-slate-600 leading-relaxed">
              Samvaad calls merchants on your behalf with live CCPA 2022 legal citations and logs refund settlements straight back into your Cloud D1 pipeline.
            </p>

            <div class="grid grid-cols-2 gap-2.5">
              <div class="p-3 rounded-2xl bg-[#F8FAFC] border border-slate-200">
                <div class="text-[10px] font-mono uppercase text-slate-500">Primary Tool</div>
                <div class="text-xs font-bold text-slate-900 mt-0.5">cite_ccpa_guideline</div>
              </div>
              <div class="p-3 rounded-2xl bg-[#F8FAFC] border border-slate-200">
                <div class="text-[10px] font-mono uppercase text-slate-500">Voice Engine</div>
                <div class="text-xs font-bold text-[#059669] mt-0.5">Bulbul v3 · 22 Langs</div>
              </div>
            </div>

            <div class="flex flex-wrap gap-2">
              <button id="loadSamvaadSpecBtn" type="button" class="flex-1 px-3.5 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold transition">Load Live Spec</button>
              <button id="testSamvaadToolBtn" type="button" class="flex-1 px-3.5 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-[#047857] text-xs font-bold transition">Run CCPA Tool</button>
            </div>

            <div id="samvaadPretty" class="p-3.5 rounded-2xl bg-emerald-50/50 border border-emerald-200 text-xs text-slate-700 hidden"></div>
            <pre id="samvaadOutput" class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200 font-mono text-[11px] text-slate-700 max-h-[240px] overflow-auto">Tap "Load Live Spec" or "Run CCPA Tool" to inspect live Sarvam Samvaad agent JSON.</pre>
          </div>
        </div>
      </section>

      <!-- ========================================================= -->
      <!-- VIEW 4: LEAKS, BUDGETS & BOTS                             -->
      <!-- ========================================================= -->
      <section id="view-leaks" class="view-panel hidden space-y-6">
        <!-- Leak Radar KPI Strip -->
        <div class="grid grid-cols-3 gap-3 sm:gap-4">
          <div class="surface rounded-2xl p-4 sm:p-5">
            <div class="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-slate-500">Monthly Burn</div>
            <div id="leaksKpiMonthly" class="mt-1.5 font-mono text-lg sm:text-2xl font-extrabold text-slate-900 tabular">₹0</div>
            <div class="text-[11px] text-slate-500 mt-0.5 truncate">Recurring subscriptions</div>
          </div>
          <div class="surface rounded-2xl p-4 sm:p-5">
            <div class="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-slate-500">Annualized</div>
            <div id="leaksKpiAnnual" class="mt-1.5 font-mono text-lg sm:text-2xl font-extrabold text-amber-600 tabular">₹0</div>
            <div class="text-[11px] text-slate-500 mt-0.5 truncate">Projected yearly spend</div>
          </div>
          <div class="surface rounded-2xl p-4 sm:p-5">
            <div class="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-slate-500">Active Traps</div>
            <div id="leaksKpiCount" class="mt-1.5 font-mono text-lg sm:text-2xl font-extrabold text-[#059669] tabular">0</div>
            <div class="text-[11px] text-slate-500 mt-0.5 truncate">Monitored in D1</div>
          </div>
        </div>

        <div class="grid lg:grid-cols-12 gap-6 items-start">
          <!-- Subscription Trap Radar -->
          <div class="lg:col-span-7 surface rounded-3xl p-5 sm:p-6 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div class="text-[11px] font-mono uppercase tracking-wider text-[#059669] font-semibold">Subscription Trap Radar</div>
                <h2 class="text-base sm:text-lg font-extrabold text-slate-900">Recurring UPI Autopay &amp; OTT Tracker</h2>
              </div>
              <button id="auditSubsBtn" type="button" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold shadow-sm transition">
                <i data-lucide="radar" class="w-3.5 h-3.5"></i> AI Leak Audit
              </button>
            </div>
            <div id="subAuditOut" class="hidden p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-slate-800 leading-relaxed"></div>
            <form id="addSubForm" class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <input id="subMerchant" placeholder="Merchant (e.g. Hotstar)" required class="rounded-xl bg-[#F8FAFC] border border-slate-200 focus:bg-white focus:border-[#059669] focus:outline-none px-3 py-2 text-slate-900" />
              <input id="subAmount" type="number" placeholder="₹ Amount" required class="rounded-xl bg-[#F8FAFC] border border-slate-200 focus:bg-white focus:border-[#059669] focus:outline-none px-3 py-2 font-mono text-slate-900" />
              <select id="subCycle" class="rounded-xl bg-[#F8FAFC] border border-slate-200 px-2.5 py-2 text-slate-900">
                <option value="monthly">Monthly</option>
                <option value="annual">Annual</option>
              </select>
              <button type="submit" class="rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-bold transition">Add</button>
            </form>
            <div id="subsList" class="space-y-2.5 text-xs"></div>
          </div>

          <!-- Visual Category Budgets -->
          <div class="lg:col-span-5 surface rounded-3xl p-5 sm:p-6 space-y-4">
            <div>
              <div class="text-[11px] font-mono uppercase tracking-wider text-[#059669] font-semibold">Monthly Guardrails</div>
              <h2 class="text-base sm:text-lg font-extrabold text-slate-900">Visual Category Budgets</h2>
            </div>
            <form id="addBudgetForm" class="grid grid-cols-3 gap-2 text-xs">
              <input id="budgetCat" placeholder="Dining" required class="rounded-xl bg-[#F8FAFC] border border-slate-200 focus:bg-white focus:border-[#059669] focus:outline-none px-3 py-2 text-slate-900" />
              <input id="budgetLimit" type="number" placeholder="₹8000" required class="rounded-xl bg-[#F8FAFC] border border-slate-200 focus:bg-white focus:border-[#059669] focus:outline-none px-3 py-2 font-mono text-slate-900" />
              <button type="submit" class="rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-bold transition">Save</button>
            </form>
            <div id="budgetsList" class="space-y-3 text-xs"></div>
          </div>
        </div>

        <!-- WhatsApp / Telegram Bot Sandbox -->
        <div class="surface rounded-3xl p-5 sm:p-6 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-[11px] font-mono uppercase tracking-wider text-[#059669] font-semibold">Omnichannel Messaging Bots</div>
              <h2 class="text-base sm:text-lg font-extrabold text-slate-900">WhatsApp &amp; Telegram Live Audit Sandbox</h2>
            </div>
            <div class="flex items-center gap-2">
              <div id="botWave" class="wave-bars text-[#059669]"><span></span><span></span><span></span><span></span><span></span></div>
              <select id="botPlatform" class="rounded-xl bg-[#F8FAFC] border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-800">
                <option value="whatsapp">WhatsApp Bot</option>
                <option value="telegram">Telegram Bot</option>
              </select>
            </div>
          </div>

          <div class="flex flex-wrap gap-1.5">
            <button type="button" class="bot-chip px-3 py-1.5 rounded-full bg-slate-100 hover:bg-emerald-50 hover:text-[#047857] border border-slate-200 text-[11px] font-semibold text-slate-700 transition" data-msg="Paid 1850 at Social Pune, 10% service charge added">Social Pune 10% SC</button>
            <button type="button" class="bot-chip px-3 py-1.5 rounded-full bg-slate-100 hover:bg-emerald-50 hover:text-[#047857] border border-slate-200 text-[11px] font-semibold text-slate-700 transition" data-msg="Apollo Pharmacy bill ₹1,420 duplicate strip charged, is this 80D eligible?">Apollo 80D + Duplicate</button>
          </div>

          <div id="botSimFeed" class="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 min-h-[150px] max-h-[260px] overflow-y-auto space-y-2.5 text-xs">
            <div class="text-slate-500">Tap a quick chip or send any receipt text to test your live webhook bot + Bulbul v3 voice reply.</div>
          </div>
          <form id="botSimForm" class="flex gap-2">
            <input id="botSimInput" placeholder="Type a WhatsApp or Telegram receipt message..." class="flex-1 rounded-xl bg-[#F8FAFC] border border-slate-200 focus:bg-white focus:border-[#059669] focus:outline-none px-3.5 py-2.5 text-xs text-slate-900" />
            <button id="botSimBtn" type="submit" class="px-5 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold shadow-sm transition">Simulate</button>
          </form>
        </div>
      </section>

      <!-- ========================================================= -->
      <!-- VIEW 5: SARVAM 11/11 STUDIO, COWORK MCP & DEVELOPER API   -->
      <!-- ========================================================= -->
      <section id="view-studio" class="view-panel hidden space-y-6">
        <!-- Live 11/11 Sarvam AI Stack Grid -->
        <div class="surface rounded-3xl p-5 sm:p-6 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="text-[11px] font-mono uppercase tracking-wider text-[#059669] font-semibold">Full Platform Coverage</div>
              <h2 class="text-base sm:text-lg font-extrabold text-slate-900">All 11 Live Sarvam AI Services Wired End-to-End</h2>
            </div>
            <span class="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#047857] font-mono text-[11px] font-bold">11 / 11 LIVE</span>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 text-xs">
            <div class="p-3 rounded-2xl bg-[#F8FAFC] border border-slate-200"><div class="font-mono text-[10px] text-[#059669] font-bold">01 · DOCUMENT AI</div><div class="text-slate-700 font-semibold mt-0.5">PDF &amp; Invoice Tables</div></div>
            <div class="p-3 rounded-2xl bg-[#F8FAFC] border border-slate-200"><div class="font-mono text-[10px] text-[#059669] font-bold">02 · GEMMA 4 VISION</div><div class="text-slate-700 font-semibold mt-0.5">Receipt Photo Audit</div></div>
            <div class="p-3 rounded-2xl bg-[#F8FAFC] border border-slate-200"><div class="font-mono text-[10px] text-[#059669] font-bold">03 · EMBEDGEMMA 2</div><div class="text-slate-700 font-semibold mt-0.5">Semantic Ledger Search</div></div>
            <div class="p-3 rounded-2xl bg-[#F8FAFC] border border-slate-200"><div class="font-mono text-[10px] text-[#059669] font-bold">04 · SARVAM PRISM</div><div class="text-slate-700 font-semibold mt-0.5">Calibrated Leak Score</div></div>
            <div class="p-3 rounded-2xl bg-[#F8FAFC] border border-slate-200"><div class="font-mono text-[10px] text-[#059669] font-bold">05 · SARVAM 105B</div><div class="text-slate-700 font-semibold mt-0.5">Audit &amp; CFO Reasoning</div></div>
            <div class="p-3 rounded-2xl bg-[#F8FAFC] border border-slate-200"><div class="font-mono text-[10px] text-[#059669] font-bold">06 · 105B CONVO</div><div class="text-slate-700 font-semibold mt-0.5">Voice Refund Coach</div></div>
            <div class="p-3 rounded-2xl bg-[#F8FAFC] border border-slate-200"><div class="font-mono text-[10px] text-[#059669] font-bold">07 · SAARAS V4 / DICTATE</div><div class="text-slate-700 font-semibold mt-0.5">Multilingual Voice STT</div></div>
            <div class="p-3 rounded-2xl bg-[#F8FAFC] border border-slate-200"><div class="font-mono text-[10px] text-[#059669] font-bold">08 · MAYURA + 22L</div><div class="text-slate-700 font-semibold mt-0.5">Regional Translation</div></div>
            <div class="p-3 rounded-2xl bg-[#F8FAFC] border border-slate-200"><div class="font-mono text-[10px] text-[#059669] font-bold">09 · BULBUL V3</div><div class="text-slate-700 font-semibold mt-0.5">Natural Indian TTS</div></div>
            <div class="p-3 rounded-2xl bg-[#F8FAFC] border border-slate-200"><div class="font-mono text-[10px] text-[#059669] font-bold">10 · SAMVAAD AGENTS</div><div class="text-slate-700 font-semibold mt-0.5">Dispute Call Agent</div></div>
            <div class="p-3 rounded-2xl bg-[#F8FAFC] border border-slate-200"><div class="font-mono text-[10px] text-[#059669] font-bold">11 · CONTENT STUDIO</div><div class="text-slate-700 font-semibold mt-0.5">Voiceover &amp; 3L Dubbing</div></div>
            <div class="p-3 rounded-2xl bg-emerald-50 border border-emerald-200"><div class="font-mono text-[10px] text-[#047857] font-bold">COWORK + MCP</div><div class="text-slate-900 font-semibold mt-0.5">Autonomous Weekly CFO</div></div>
          </div>
        </div>

        <div class="grid lg:grid-cols-2 gap-6 items-start">
          <!-- Content Studio Audio Stage -->
          <div class="surface rounded-3xl p-5 sm:p-6 space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <div class="text-[11px] font-mono uppercase tracking-wider text-[#059669] font-semibold">Sarvam Content Studio</div>
                <h2 class="text-base font-extrabold text-slate-900">Instant Voiceover &amp; 3-Lang Dubbing</h2>
              </div>
              <div id="studioWave" class="wave-bars text-[#059669]"><span></span><span></span><span></span><span></span><span></span></div>
            </div>
            <form id="voiceoverForm" class="space-y-3 text-xs">
              <textarea id="voiceoverText" rows="3" class="w-full rounded-2xl bg-[#F8FAFC] border border-slate-200 focus:bg-white focus:border-[#059669] focus:outline-none p-3.5 text-slate-900">Namaste, Lekha detected an illegal 10% service charge on your recent restaurant bill. Tap to claim your refund under CCPA 2022.</textarea>
              <div class="flex flex-wrap gap-2">
                <button id="voiceoverBtn" type="submit" class="px-4 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-bold shadow-sm transition">Synthesize Voiceover</button>
                <button id="dubJobBtn" type="button" class="px-4 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-[#047857] font-bold transition">Queue hi/mr/ta Dub Job</button>
              </div>
            </form>
            <div id="studioOut" class="hidden p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-xs text-slate-800 space-y-1.5"></div>
          </div>

          <!-- MCP Discovery + CSV Export -->
          <div class="surface rounded-3xl p-5 sm:p-6 space-y-4">
            <div>
              <div class="text-[11px] font-mono uppercase tracking-wider text-[#059669] font-semibold">Sarvam Cowork + MCP Server</div>
              <h2 class="text-base font-extrabold text-slate-900">Agentic MCP Discovery &amp; Portable Exports</h2>
            </div>
            <p class="text-xs text-slate-600 leading-relaxed">
              Connect Claude, Cursor, or Sarvam Cowork directly to Lekha's live Model Context Protocol endpoint, or download your audited ledger as tax-ready CSV.
            </p>
            <div class="flex flex-wrap gap-2">
              <button id="inspectMcpBtn" type="button" class="px-4 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold shadow-sm transition">Inspect MCP Manifest</button>
              <a href="/api/export/csv" download="lekha-ledger.csv" class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold transition">
                <i data-lucide="download" class="w-3.5 h-3.5"></i> Export CSV
              </a>
            </div>
            <pre id="mcpPreview" class="hidden p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200 font-mono text-[11px] text-slate-700 max-h-44 overflow-auto"></pre>
          </div>
        </div>

        <!-- Developer API Keys -->
        <div class="surface rounded-3xl p-5 sm:p-6 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-[11px] font-mono uppercase tracking-wider text-[#059669] font-semibold">Developer Access</div>
              <h2 class="text-base font-extrabold text-slate-900">SHA-256 Hashed API Keys</h2>
            </div>
            <form id="createKeyForm" class="flex gap-2">
              <input id="keyNameInput" placeholder="Key label (e.g. Cowork)" required class="rounded-xl bg-[#F8FAFC] border border-slate-200 focus:bg-white focus:border-[#059669] focus:outline-none px-3 py-2 text-xs text-slate-900" />
              <button type="submit" class="px-4 py-2 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold shadow-sm transition">Mint Key</button>
            </form>
          </div>
          <div id="newKeyBox" class="hidden p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs space-y-2">
            <div class="font-bold text-[#047857]">Copy your new key now (shown once):</div>
            <div class="flex gap-2">
              <input id="newKeyVal" readonly class="flex-1 rounded-xl bg-white border border-emerald-200 px-3 py-2 font-mono text-xs text-slate-900" />
              <button id="copyKeyBtn" type="button" class="px-3.5 py-2 rounded-xl bg-[#059669] text-white font-bold">Copy</button>
            </div>
          </div>
          <div id="keysList" class="space-y-2 text-xs"></div>
        </div>
      </section>

    </main>
  </div>
</div>

<!-- Sleek Floating Glassmorphic Mobile Bottom Navigation -->
<nav class="lg:hidden fixed bottom-3 inset-x-3 z-40 mobile-dock rounded-2xl px-2 py-1.5 grid grid-cols-5 gap-1">
  <button data-view="home" class="mob-link active flex flex-col items-center justify-center py-1 rounded-xl">
    <span class="mob-pill px-3 py-1 rounded-full"><i data-lucide="shield-check" class="w-4 h-4"></i></span>
    <span class="text-[10px] mt-0.5">Home</span>
  </button>
  <button data-view="audit" class="mob-link flex flex-col items-center justify-center py-1 rounded-xl">
    <span class="mob-pill px-3 py-1 rounded-full"><i data-lucide="receipt" class="w-4 h-4"></i></span>
    <span class="text-[10px] mt-0.5">Audit</span>
  </button>
  <button data-view="coach" class="mob-link flex flex-col items-center justify-center py-1 rounded-xl">
    <span class="mob-pill px-3 py-1 rounded-full"><i data-lucide="headphones" class="w-4 h-4"></i></span>
    <span class="text-[10px] mt-0.5">Coach</span>
  </button>
  <button data-view="leaks" class="mob-link flex flex-col items-center justify-center py-1 rounded-xl">
    <span class="mob-pill px-3 py-1 rounded-full"><i data-lucide="radar" class="w-4 h-4"></i></span>
    <span class="text-[10px] mt-0.5">Leaks</span>
  </button>
  <button data-view="studio" class="mob-link flex flex-col items-center justify-center py-1 rounded-xl">
    <span class="mob-pill px-3 py-1 rounded-full"><i data-lucide="sparkles" class="w-4 h-4"></i></span>
    <span class="text-[10px] mt-0.5">Studio</span>
  </button>
</nav>

<!-- NCH 1915 Complaint Packet Modal / Drawer -->
<div id="packetModal" class="hidden fixed inset-0 z-50 bg-slate-200/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
  <div class="bg-white border border-slate-200 rounded-t-3xl sm:rounded-3xl max-w-lg w-full max-h-[88vh] overflow-y-auto p-6 space-y-4 shadow-2xl">
    <div class="flex items-start justify-between gap-3">
      <div>
        <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#047857] font-mono text-[10px] font-bold">NCH 1915 · CCPA 2022 DOSSIER</span>
        <h3 id="packetTitle" class="text-base font-extrabold text-slate-900 mt-1">Formal Complaint Packet</h3>
      </div>
      <button id="closePacketBtn" type="button" class="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600">
        <i data-lucide="x" class="w-4 h-4"></i>
      </button>
    </div>
    <div id="packetBody" class="space-y-3 text-xs text-slate-700"></div>
    <div class="flex flex-wrap gap-2 pt-2 border-t border-slate-200">
      <button id="copyWhatsappNoticeBtn" type="button" class="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold transition">
        <i data-lucide="copy" class="w-3.5 h-3.5"></i> Copy WhatsApp Demand Notice
      </button>
    </div>
  </div>
</div>

<!-- Add Family Member Sheet -->
<div id="familyModal" class="hidden fixed inset-0 z-50 bg-slate-200/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
  <div class="bg-white border border-slate-200 rounded-t-3xl sm:rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
    <div class="flex items-center justify-between">
      <h3 class="text-base font-extrabold text-slate-900">Add to Family Guard</h3>
      <button id="closeFamilyModalBtn" type="button" class="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600">
        <i data-lucide="x" class="w-4 h-4"></i>
      </button>
    </div>
    <form id="addFamilyForm" class="space-y-3 text-xs">
      <div>
        <label class="block font-semibold text-slate-700 mb-1">Name</label>
        <input id="famName" required placeholder="e.g. Aai / Papa / Tai" class="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 text-slate-900" />
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block font-semibold text-slate-700 mb-1">Relation</label>
          <select id="famRelation" class="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3 py-2.5 text-slate-900">
            <option value="Mother">Mother</option>
            <option value="Father">Father</option>
            <option value="Spouse">Spouse</option>
            <option value="Sibling">Sibling</option>
          </select>
        </div>
        <div>
          <label class="block font-semibold text-slate-700 mb-1">Voice Language</label>
          <select id="famLang" class="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3 py-2.5 text-slate-900">
            <option value="mr-IN">Marathi (mr-IN)</option>
            <option value="hi-IN">Hindi (hi-IN)</option>
            <option value="ta-IN">Tamil (ta-IN)</option>
            <option value="te-IN">Telugu (te-IN)</option>
            <option value="gu-IN">Gujarati (gu-IN)</option>
            <option value="bn-IN">Bengali (bn-IN)</option>
            <option value="kn-IN">Kannada (kn-IN)</option>
          </select>
        </div>
      </div>
      <div>
        <label class="block font-semibold text-slate-700 mb-1">WhatsApp / Phone (optional)</label>
        <input id="famContact" placeholder="+91 98..." class="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 font-mono text-slate-900" />
      </div>
      <button type="submit" class="w-full py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-bold transition">Add Family Member</button>
    </form>
  </div>
</div>

<!-- Subtle Light Toast Stack -->
<div id="toastStack" class="fixed top-20 right-4 z-50 space-y-2 max-w-xs w-full pointer-events-none"></div>

<script>
(function () {
  var STATE = {
    user: null,
    bills: [],
    disputes: [],
    disputeSummary: { total_recovered_inr: 0, pending_inr: 0, count: 0 },
    family: [],
    subs: [],
    budgets: [],
    keys: [],
    lastPacketWhatsapp: "",
    lastFamilyAudio: null,
    lastFamilyMime: "audio/wav",
    activeAudio: null,
    xrayLines: []
  };

  var SAMPLES = {
    restaurant: {
      merchant: "Cafe Goodluck Pune",
      claim: 315,
      text: "Cafe Goodluck, FC Road Pune\\nPaneer Tikka Masala x1 — ₹420\\nButter Naan x3 — ₹210\\nService Charge @ 10% (Mandatory) — ₹245\\nCGST + SGST on Service Charge — ₹44\\nDuplicate Mineral Water 2x — ₹70\\nGrand Total — ₹2,450"
    },
    hospital: {
      merchant: "Apex City Hospital",
      claim: 1450,
      text: "Apex City Hospital — Discharge Summary\\nConsultation Fee — ₹900\\nDuplicate CBC Lab Panel 2x — ₹850\\nExtra Fee Consumables Kit — ₹600\\nPharmacy Strip — ₹420\\nGrand Total — ₹2,770"
    },
    upi: {
      merchant: "StreamPlus OTT Mandate",
      claim: 499,
      text: "UPI Autopay Mandate Alert\\nTrial Ended — Auto-Renew Annual Plan — ₹499\\nPlatform Fee + Convenience Fee — ₹59\\nSilent Debit Scheduled Tomorrow"
    }
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function inr(n) {
    return "₹" + Math.round(Number(n || 0)).toLocaleString("en-IN");
  }

  function toast(msg, kind) {
    var stack = document.getElementById("toastStack");
    var el = document.createElement("div");
    var cls = kind === "err"
      ? "bg-white border-rose-200 text-rose-700"
      : "bg-white border-emerald-200 text-slate-900";
    el.className = "pointer-events-auto px-4 py-3 rounded-2xl border shadow-lg text-xs font-semibold transition " + cls;
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(function () {
      el.style.opacity = "0";
      setTimeout(function () { el.remove(); }, 220);
    }, 3200);
  }

  function animateCounter(el, target) {
    var end = Math.round(Number(target || 0));
    var start = performance.now();
    var dur = 650;
    function frame(now) {
      var p = Math.min(1, (now - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = "₹" + Math.round(end * eased).toLocaleString("en-IN");
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function playBase64Audio(b64, mime, waveEl) {
    if (!b64) return;
    try {
      if (STATE.activeAudio) {
        STATE.activeAudio.pause();
        STATE.activeAudio = null;
      }
      var src = "data:" + (mime || "audio/wav") + ";base64," + b64;
      var audio = new Audio(src);
      STATE.activeAudio = audio;
      if (waveEl) waveEl.classList.add("playing");
      audio.onended = function () { if (waveEl) waveEl.classList.remove("playing"); };
      audio.onerror = function () { if (waveEl) waveEl.classList.remove("playing"); };
      audio.play().catch(function () { if (waveEl) waveEl.classList.remove("playing"); });
    } catch (e) {
      if (waveEl) waveEl.classList.remove("playing");
    }
  }

  // View Switching
  var VIEW_TITLES = {
    home: "Recovery Autopilot",
    audit: "Audit & Spend Ledger",
    coach: "Voice Coach & Samvaad",
    leaks: "Leaks, Budgets & Bots",
    studio: "Sarvam 11/11 Studio"
  };

  function switchView(name) {
    document.querySelectorAll(".view-panel").forEach(function (el) { el.classList.add("hidden"); });
    var panel = document.getElementById("view-" + name);
    if (panel) panel.classList.remove("hidden");
    document.getElementById("topTitle").textContent = VIEW_TITLES[name] || "Lekha v3";
    document.querySelectorAll("[data-view]").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-view") === name);
    });
    if (name === "leaks") { loadSubs(); loadBudgets(); }
    if (name === "studio") { loadKeys(); }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll("[data-view]").forEach(function (btn) {
    btn.addEventListener("click", function () { switchView(btn.getAttribute("data-view")); });
  });

  // Load Initial Data (Parallel)
  async function loadAll() {
    var meResp = await fetch("/api/me");
    if (meResp.status === 401) { window.location.href = "/login"; return; }
    var meData = await meResp.json();
    STATE.user = meData.user || {};
    STATE.bills = meData.bills || [];
    var uName = STATE.user.name || "Household Member";
    document.getElementById("userName").textContent = uName;
    document.getElementById("userEmail").textContent = STATE.user.email || "";
    document.getElementById("userAvatarInitial").textContent = uName.charAt(0).toUpperCase();
    if (STATE.user.preferred_lang) document.getElementById("langSelect").value = STATE.user.preferred_lang;
    renderBills();

    await Promise.all([loadDisputes(), loadFamily()]);
  }

  // Disputes Pipeline
  async function loadDisputes() {
    var r = await fetch("/api/disputes");
    if (!r.ok) return;
    var d = await r.json();
    STATE.disputes = d.disputes || [];
    STATE.disputeSummary = d.summary || { total_recovered_inr: 0, pending_inr: 0, count: 0 };
    animateCounter(document.getElementById("kpiRecovered"), STATE.disputeSummary.total_recovered_inr || 0);
    document.getElementById("kpiPending").textContent = inr(STATE.disputeSummary.pending_inr || 0);
    var activeCount = STATE.disputes.filter(function (x) { return x.status !== "recovered"; }).length;
    document.getElementById("kpiPendingSub").textContent = activeCount + " active claim" + (activeCount === 1 ? "" : "s");
    renderDisputes();
  }

  function statusBadge(status) {
    if (status === "recovered") {
      return '<span class="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#047857] font-mono text-[10px] font-bold">Recovered</span>';
    }
    if (status === "disputed" || status === "escalated") {
      return '<span class="px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 font-mono text-[10px] font-bold">Disputed</span>';
    }
    return '<span class="px-2.5 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 font-mono text-[10px] font-bold">Detected</span>';
  }

  function renderDisputes() {
    var el = document.getElementById("disputesList");
    if (!STATE.disputes.length) {
      el.innerHTML = '<div class="p-6 rounded-2xl bg-[#F8FAFC] border border-dashed border-slate-300 text-xs text-slate-500 text-center">No claims yet. Run the Receipt X-Ray above and tap Launch Dispute.</div>';
      return;
    }
    el.innerHTML = STATE.disputes.map(function (d) {
      var isRec = d.status === "recovered";
      var amt = isRec ? (d.recovered_inr || d.claim_inr) : d.claim_inr;
      return '<div class="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-3">'
        + '<div class="flex items-start justify-between gap-3">'
        + '<div class="min-w-0">'
        + '<div class="flex flex-wrap items-center gap-2">'
        + '<span class="font-bold text-slate-900 text-sm truncate">' + esc(d.merchant) + '</span>'
        + statusBadge(d.status)
        + '</div>'
        + '<p class="text-xs text-slate-600 mt-1 leading-relaxed">' + esc(d.leak_reason) + '</p>'
        + '</div>'
        + '<div class="text-right shrink-0">'
        + '<div class="font-mono text-base font-extrabold tabular ' + (isRec ? "text-[#059669]" : "text-slate-900") + '">' + inr(amt) + '</div>'
        + '<div class="font-mono text-[10px] text-slate-400">' + esc(d.nch_ref || "CCPA-2022") + '</div>'
        + '</div>'
        + '</div>'
        + '<div class="flex flex-wrap items-center gap-2 pt-1">'
        + '<button type="button" data-packet-id="' + esc(d.id) + '" class="open-packet-btn px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-800 text-[11px] font-bold transition">NCH 1915 Packet</button>'
        + (!isRec
            ? '<button type="button" data-recover-id="' + esc(d.id) + '" data-recover-amt="' + Number(d.claim_inr || 0) + '" class="mark-recovered-btn px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-[#047857] text-[11px] font-bold transition">Mark Recovered ' + inr(d.claim_inr) + '</button>'
            : '<span class="text-[11px] font-mono text-[#059669] font-semibold">Refund Settled</span>')
        + '</div>'
        + '</div>';
    }).join("");

    el.querySelectorAll(".open-packet-btn").forEach(function (btn) {
      btn.addEventListener("click", function () { openPacket(btn.getAttribute("data-packet-id")); });
    });
    el.querySelectorAll(".mark-recovered-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        markRecovered(btn.getAttribute("data-recover-id"), Number(btn.getAttribute("data-recover-amt") || 0));
      });
    });
  }

  async function openPacket(id) {
    var modal = document.getElementById("packetModal");
    var body = document.getElementById("packetBody");
    modal.classList.remove("hidden");
    body.innerHTML = '<div class="py-6 text-center text-slate-500">Generating NCH 1915 / CCPA dossier...</div>';
    var r = await fetch("/api/disputes/" + encodeURIComponent(id) + "/packet");
    var p = await r.json();
    if (!r.ok) {
      body.innerHTML = '<div class="text-rose-600">' + esc(p.error || "Could not load packet") + '</div>';
      return;
    }
    STATE.lastPacketWhatsapp = p.whatsapp_demand_text || "";
    document.getElementById("packetTitle").textContent = (p.opposite_party ? p.opposite_party.merchant : "Merchant") + " · " + inr(p.claim_amount_inr);
    var grounds = (p.legal_grounds || []).map(function (g) { return '<li class="leading-relaxed">' + esc(g) + '</li>'; }).join("");
    body.innerHTML = '<div class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-1">'
      + '<div class="font-mono text-[11px] text-slate-500">Packet Ref: <strong class="text-slate-900">' + esc(p.packet_id) + '</strong> · ' + esc(p.filed_date) + '</div>'
      + '<div class="text-xs text-slate-700 leading-relaxed">' + esc(p.summary) + '</div>'
      + '</div>'
      + '<div class="space-y-1.5">'
      + '<div class="font-mono text-[10px] uppercase tracking-wider text-slate-500 font-bold">Legal Grounds</div>'
      + '<ul class="list-disc pl-4 space-y-1 text-slate-700">' + grounds + '</ul>'
      + '</div>'
      + '<div class="space-y-1.5">'
      + '<div class="font-mono text-[10px] uppercase tracking-wider text-[#059669] font-bold">Ready-to-Send WhatsApp Demand Notice</div>'
      + '<div class="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-slate-800 leading-relaxed">' + esc(p.whatsapp_demand_text) + '</div>'
      + '</div>';
  }

  document.getElementById("closePacketBtn").onclick = function () {
    document.getElementById("packetModal").classList.add("hidden");
  };
  document.getElementById("copyWhatsappNoticeBtn").onclick = function () {
    if (!STATE.lastPacketWhatsapp) return;
    navigator.clipboard.writeText(STATE.lastPacketWhatsapp);
    toast("WhatsApp demand notice copied!");
  };

  async function markRecovered(id, amt) {
    var r = await fetch("/api/disputes/" + encodeURIComponent(id), {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ status: "recovered", recovered_inr: amt })
    });
    if (r.ok) {
      toast("Marked " + inr(amt) + " recovered!");
      await loadDisputes();
    } else {
      toast("Could not update dispute", "err");
    }
  }

  // Family Guard
  async function loadFamily() {
    var r = await fetch("/api/family");
    if (!r.ok) return;
    var d = await r.json();
    STATE.family = d.members || [];
    document.getElementById("kpiFamily").textContent = String(STATE.family.length);
    renderFamily();
  }

  function renderFamily() {
    var el = document.getElementById("familyList");
    if (!STATE.family.length) {
      el.innerHTML = '<div class="p-5 rounded-2xl bg-[#F8FAFC] border border-dashed border-slate-300 text-xs text-slate-500 text-center">No family members yet. Tap Add to protect parents.</div>';
      return;
    }
    el.innerHTML = STATE.family.map(function (m) {
      var initial = String(m.name || "F").charAt(0).toUpperCase();
      return '<div class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200 flex items-center justify-between gap-3">'
        + '<div class="flex items-center gap-3 min-w-0">'
        + '<div class="w-10 h-10 rounded-full bg-emerald-100 border border-emerald-200 text-[#047857] font-extrabold text-sm flex items-center justify-center shrink-0">' + esc(initial) + '</div>'
        + '<div class="min-w-0">'
        + '<div class="font-bold text-slate-900 text-xs truncate">' + esc(m.name) + ' <span class="font-normal text-slate-500">· ' + esc(m.relation) + '</span></div>'
        + '<div class="flex items-center gap-1.5 mt-0.5">'
        + '<span class="px-2 py-0.5 rounded-md bg-white border border-slate-200 font-mono text-[10px] text-slate-700">' + esc(m.language) + '</span>'
        + '<span class="text-[10px] text-slate-500 font-mono">' + Number(m.alerts_sent || 0) + ' alerts</span>'
        + '</div>'
        + '</div>'
        + '</div>'
        + '<button type="button" data-fam-id="' + esc(m.id) + '" data-fam-name="' + esc(m.name) + '" class="send-fam-alert-btn shrink-0 px-3 py-2 rounded-xl bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-200 text-[#047857] text-[11px] font-bold transition">Voice Alert</button>'
        + '</div>';
    }).join("");

    el.querySelectorAll(".send-fam-alert-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        sendFamilyAlert(btn, btn.getAttribute("data-fam-id"), btn.getAttribute("data-fam-name"));
      });
    });
  }

  async function sendFamilyAlert(btn, memberId, memberName) {
    var orig = btn.textContent;
    btn.disabled = true;
    btn.textContent = "Synthesizing...";
    try {
      var merchant = document.getElementById("xrayMerchant").value.trim() || "StreamPlus Autopay";
      var amount = Number(document.getElementById("xrayClaim").value || 295);
      var r = await fetch("/api/family/alert", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          member_id: memberId,
          merchant: merchant,
          amount_inr: amount,
          issue: "unexpected service charge or UPI auto-debit"
        })
      });
      var d = await r.json();
      if (!r.ok) throw new Error(d.error || "Alert failed");
      var player = document.getElementById("familyAlertPlayer");
      player.classList.remove("hidden");
      document.getElementById("familyAlertTitle").textContent = "Voice Alert Sent to " + memberName + " (" + (d.member ? d.member.language : "") + ")";
      document.getElementById("familyAlertTranscript").textContent = d.localized_message || d.english_message || "";
      STATE.lastFamilyAudio = d.audio_base64 || null;
      STATE.lastFamilyMime = d.content_type || "audio/wav";
      if (STATE.lastFamilyAudio) {
        playBase64Audio(STATE.lastFamilyAudio, STATE.lastFamilyMime, document.getElementById("familyAlertWave"));
      }
      toast("Regional voice alert generated for " + memberName);
      loadFamily();
    } catch (err) {
      toast(err.message, "err");
    } finally {
      btn.disabled = false;
      btn.textContent = orig;
    }
  }

  document.getElementById("replayFamilyAlertBtn").onclick = function () {
    if (STATE.lastFamilyAudio) {
      playBase64Audio(STATE.lastFamilyAudio, STATE.lastFamilyMime, document.getElementById("familyAlertWave"));
    }
  };

  document.getElementById("openAddFamilyBtn").onclick = function () {
    document.getElementById("familyModal").classList.remove("hidden");
  };
  document.getElementById("closeFamilyModalBtn").onclick = function () {
    document.getElementById("familyModal").classList.add("hidden");
  };
  document.getElementById("addFamilyForm").onsubmit = async function (e) {
    e.preventDefault();
    var r = await fetch("/api/family", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: document.getElementById("famName").value.trim(),
        relation: document.getElementById("famRelation").value,
        language: document.getElementById("famLang").value,
        contact: document.getElementById("famContact").value.trim(),
        channel: "WhatsApp"
      })
    });
    if (r.ok) {
      document.getElementById("famName").value = "";
      document.getElementById("famContact").value = "";
      document.getElementById("familyModal").classList.add("hidden");
      toast("Added to Family Guard!");
      loadFamily();
    } else {
      toast("Could not add member", "err");
    }
  };

  // Weekly Family CFO Brief
  document.getElementById("playCfoBriefBtn").onclick = async function () {
    var btn = document.getElementById("playCfoBriefBtn");
    var lbl = document.getElementById("cfoBtnLabel");
    var wave = document.getElementById("cfoWave");
    btn.disabled = true;
    lbl.textContent = "Generating CFO Brief...";
    try {
      var r = await fetch("/api/cowork/weekly-brief", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ language: document.getElementById("langSelect").value })
      });
      var d = await r.json();
      if (!r.ok) throw new Error(d.error || "Brief failed");
      var txt = d.localized_brief || d.localized_message || d.brief || d.english_brief || d.summary || "Your weekly Family CFO brief is ready.";
      document.getElementById("cfoBriefText").textContent = txt;
      var b64 = d.audio_base64 || d.audio_b64;
      if (b64) {
        playBase64Audio(b64, d.content_type || "audio/wav", wave);
        toast("Playing Weekly Family CFO Brief");
      } else {
        toast("Weekly Family CFO Brief ready");
      }
    } catch (err) {
      toast(err.message, "err");
    } finally {
      btn.disabled = false;
      lbl.textContent = "Play Weekly Family CFO Brief";
    }
  };

  // Visual Annotated Receipt X-Ray
  document.querySelectorAll(".sample-chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      var key = chip.getAttribute("data-sample");
      var s = SAMPLES[key];
      if (!s) return;
      document.getElementById("xrayMerchant").value = s.merchant;
      document.getElementById("xrayClaim").value = s.claim;
      document.getElementById("xrayText").value = s.text;
      runXray();
    });
  });

  async function runXray() {
    var stage = document.getElementById("xrayStage");
    var out = document.getElementById("xrayLinesOut");
    var badge = document.getElementById("xrayFlagBadge");
    var actionBar = document.getElementById("xrayActionBar");
    var txt = document.getElementById("xrayText").value.trim();
    if (!txt) { toast("Enter receipt lines first", "err"); return; }

    stage.classList.add("scanning");
    badge.textContent = "Scanning lines...";
    try {
      var r = await fetch("/api/annotate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ text: txt })
      });
      var d = await r.json();
      var lines = d.lines || [];
      STATE.xrayLines = lines;
      var flags = lines.filter(function (l) { return l.severity !== "ok"; });

      out.innerHTML = lines.map(function (l) {
        if (l.severity === "danger") {
          return '<div class="p-3 rounded-xl bg-rose-50 border border-rose-200 space-y-1">'
            + '<div class="flex flex-wrap items-center justify-between gap-2">'
            + '<span class="font-mono text-[11.5px] font-bold text-rose-900">' + esc(l.text) + '</span>'
            + '<span class="px-2 py-0.5 rounded-full bg-white border border-rose-200 text-rose-700 font-mono text-[10px] font-bold">' + esc(l.tag) + '</span>'
            + '</div>'
            + '<div class="text-[11px] text-rose-700">' + esc(l.rule) + '</div>'
            + '</div>';
        }
        if (l.severity === "warn") {
          return '<div class="p-3 rounded-xl bg-amber-50 border border-amber-200 space-y-1">'
            + '<div class="flex flex-wrap items-center justify-between gap-2">'
            + '<span class="font-mono text-[11.5px] font-bold text-amber-900">' + esc(l.text) + '</span>'
            + '<span class="px-2 py-0.5 rounded-full bg-white border border-amber-200 text-amber-700 font-mono text-[10px] font-bold">' + esc(l.tag) + '</span>'
            + '</div>'
            + '<div class="text-[11px] text-amber-800">' + esc(l.rule) + '</div>'
            + '</div>';
        }
        return '<div class="px-3 py-2 rounded-xl bg-white border border-slate-200 font-mono text-[11px] text-slate-600 flex items-center justify-between">'
          + '<span>' + esc(l.text) + '</span>'
          + '<span class="text-[10px] text-emerald-600 font-semibold">OK</span>'
          + '</div>';
      }).join("");

      badge.textContent = flags.length + " violation" + (flags.length === 1 ? "" : "s") + " flagged";
      document.getElementById("xraySummaryText").textContent = flags.length + " CCPA/RBI flag" + (flags.length === 1 ? "" : "s");
      actionBar.classList.remove("hidden");
    } catch (err) {
      toast("X-Ray scan failed", "err");
    } finally {
      setTimeout(function () { stage.classList.remove("scanning"); }, 450);
    }
  }

  document.getElementById("runXrayBtn").onclick = runXray;

  // Photo/PDF upload inside X-Ray triggers live /api/audit + populates X-Ray
  document.getElementById("xrayFileInput").onchange = async function (ev) {
    var file = ev.target.files[0];
    if (!file) return;
    var stage = document.getElementById("xrayStage");
    stage.classList.add("scanning");
    toast("Auditing uploaded receipt with Gemma 4 / Document AI...");
    try {
      var fd = new FormData();
      fd.append("file", file);
      fd.append("language", document.getElementById("langSelect").value);
      var r = await fetch("/api/audit", { method: "POST", body: fd });
      var d = await r.json();
      if (!r.ok) throw new Error(d.error || "Upload audit failed");
      if (d.bill) {
        document.getElementById("xrayMerchant").value = d.bill.merchant || "Uploaded Receipt";
        document.getElementById("xrayClaim").value = Math.round(Number(d.bill.recoverable_inr || 0));
        document.getElementById("xrayText").value = (d.bill.merchant || "Receipt") + "\\n" + (d.bill.summary || d.summary || "Service Charge / Overcharge flagged");
      }
      await runXray();
      await loadAll();
    } catch (err) {
      stage.classList.remove("scanning");
      toast(err.message, "err");
    }
  };

  // 1-Tap Launch Dispute from Receipt X-Ray
  document.getElementById("launchDisputeFromXrayBtn").onclick = async function () {
    var merchant = document.getElementById("xrayMerchant").value.trim() || "Merchant";
    var claim = Number(document.getElementById("xrayClaim").value || 0);
    var flagged = STATE.xrayLines.filter(function (l) { return l.severity !== "ok"; });
    var reason = flagged.length
      ? flagged.map(function (l) { return l.tag + ": " + l.text; }).join(" | ").slice(0, 260)
      : "Illegal service charge / overcharge flagged under CCPA 2022";
    var r = await fetch("/api/disputes", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ merchant: merchant, claim_inr: claim, leak_reason: reason, channel: "samvaad_voice" })
    });
    if (r.ok) {
      toast("Dispute launched for " + merchant + " (" + inr(claim) + ")");
      await loadDisputes();
    } else {
      toast("Could not launch dispute", "err");
    }
  };

  // VIEW 2: Audit & Spend Ledger
  STATE.billFilter = "all";
  function renderBills() {
    var totalSpend = STATE.bills.reduce(function (a, b) { return a + Number(b.total_inr || 0); }, 0);
    var totalLeaks = STATE.bills.reduce(function (a, b) { return a + Number(b.recoverable_inr || 0); }, 0);
    var spEl = document.getElementById("auditKpiSpend");
    if (spEl) spEl.textContent = inr(totalSpend);
    var lkEl = document.getElementById("auditKpiLeaks");
    if (lkEl) lkEl.textContent = inr(totalLeaks);
    var ctEl = document.getElementById("auditKpiCount");
    if (ctEl) ctEl.textContent = String(STATE.bills.length);

    var filtered = STATE.bills.filter(function (b) {
      var leak = Number(b.recoverable_inr || 0);
      if (STATE.billFilter === "flagged") return leak > 0;
      if (STATE.billFilter === "clean") return leak <= 0;
      return true;
    });
    document.getElementById("billsCountBadge").textContent = filtered.length + " bill" + (filtered.length === 1 ? "" : "s");
    var el = document.getElementById("billsList");
    if (!filtered.length) {
      el.innerHTML = '<div class="p-6 rounded-2xl bg-[#F8FAFC] border border-dashed border-slate-300 text-slate-500 text-center">No bills match this filter yet.</div>';
      return;
    }
    el.innerHTML = filtered.map(function (b) {
      var leak = Number(b.recoverable_inr || 0);
      return '<div class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200 flex items-center justify-between gap-3">'
        + '<div class="min-w-0">'
        + '<div class="font-bold text-slate-900 truncate">' + esc(b.merchant || "Bill") + '</div>'
        + '<div class="text-[11px] text-slate-500 font-mono mt-0.5">' + esc(b.category || "General") + ' · Total ' + inr(b.total_inr) + '</div>'
        + '</div>'
        + '<div class="flex items-center gap-2 shrink-0">'
        + (leak > 0
            ? '<span class="px-2.5 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 font-mono text-[10px] font-bold">-' + inr(leak) + '</span>'
              + '<button type="button" data-esc-merchant="' + esc(b.merchant || "Merchant") + '" data-esc-amt="' + leak + '" class="esc-bill-btn px-2.5 py-1 rounded-lg bg-white hover:bg-emerald-50 border border-slate-200 text-[#047857] text-[10px] font-bold">Dispute</button>'
            : '<span class="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#047857] font-mono text-[10px] font-bold">Clean</span>')
        + '</div>'
        + '</div>';
    }).join("");

    el.querySelectorAll(".esc-bill-btn").forEach(function (btn) {
      btn.addEventListener("click", async function () {
        var m = btn.getAttribute("data-esc-merchant");
        var amt = Number(btn.getAttribute("data-esc-amt") || 0);
        var r = await fetch("/api/disputes", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ merchant: m, claim_inr: amt, leak_reason: "Escalated from Spend Ledger audit", channel: "samvaad_voice" })
        });
        if (r.ok) {
          toast("Dispute created for " + m);
          await loadDisputes();
          switchView("home");
        }
      });
    });
  }
  document.querySelectorAll(".bill-filter-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      STATE.billFilter = btn.getAttribute("data-bill-filter") || "all";
      document.querySelectorAll(".bill-filter-btn").forEach(function (b) {
        b.className = "bill-filter-btn px-2.5 py-1 rounded-lg text-slate-600";
      });
      btn.className = "bill-filter-btn px-2.5 py-1 rounded-lg bg-white text-slate-900 shadow-sm";
      renderBills();
    });
  });
  document.getElementById("auditFile").addEventListener("change", function (ev) {
    var f = ev.target.files[0];
    document.getElementById("auditFileLabel").textContent = f ? ("Selected: " + f.name) : "Tap to upload receipt photo or PDF";
  });
  document.getElementById("auditSampleFillBtn").onclick = function () {
    document.getElementById("auditText").value = "Barbeque Nation Pune — Buffet ₹2,890 + Mandatory Service Charge 10% ₹289 + GST on Service Charge ₹52 = Total ₹3,231";
  };

  document.getElementById("auditForm").onsubmit = async function (e) {
    e.preventDefault();
    var btn = document.getElementById("auditSubmitBtn");
    var file = document.getElementById("auditFile").files[0];
    var text = document.getElementById("auditText").value.trim();
    if (!file && !text) { toast("Attach a receipt or describe the bill", "err"); return; }
    btn.disabled = true;
    btn.textContent = "Auditing...";
    try {
      var fd = new FormData();
      if (file) fd.append("file", file);
      if (text) fd.append("text", text);
      fd.append("language", document.getElementById("langSelect").value);
      var r = await fetch("/api/audit", { method: "POST", body: fd });
      var d = await r.json();
      if (!r.ok) throw new Error(d.error || "Audit failed");
      var box = document.getElementById("auditResultBox");
      box.classList.remove("hidden");
      box.innerHTML = '<div class="font-bold text-slate-900">' + esc(d.bill ? d.bill.merchant : "Audit Complete") + ' — Recoverable: ' + inr(d.bill ? d.bill.recoverable_inr : 0) + '</div>'
        + '<div>' + esc(d.localized_summary || d.summary || "Saved to your Cloud D1 Spend Ledger.") + '</div>';
      if (d.audio_b64) playBase64Audio(d.audio_b64, "audio/wav", document.getElementById("coachWave"));
      document.getElementById("auditText").value = "";
      toast("Bill audited & saved to D1");
      await loadAll();
    } catch (err) {
      toast(err.message, "err");
    } finally {
      btn.disabled = false;
      btn.textContent = "Run Full AI Audit";
    }
  };

  function recordAudio(labelEl, onBlob) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      toast("Microphone unavailable", "err");
      return;
    }
    var orig = labelEl.textContent;
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      var rec = new MediaRecorder(stream);
      var chunks = [];
      rec.ondataavailable = function (ev) { if (ev.data.size) chunks.push(ev.data); };
      rec.onstop = function () {
        stream.getTracks().forEach(function (t) { t.stop(); });
        labelEl.textContent = orig;
        onBlob(new Blob(chunks, { type: "audio/webm" }));
      };
      labelEl.textContent = "Listening (5s)...";
      rec.start();
      setTimeout(function () { if (rec.state !== "inactive") rec.stop(); }, 5000);
    }).catch(function () {
      labelEl.textContent = orig;
      toast("Mic permission denied", "err");
    });
  }

  document.getElementById("dictateBillBtn").onclick = function () {
    recordAudio(document.getElementById("dictateBillLabel"), async function (blob) {
      var fd = new FormData();
      fd.append("audio", blob, "dictate.webm");
      fd.append("language", document.getElementById("langSelect").value);
      var r = await fetch("/api/dictate", { method: "POST", body: fd });
      var d = await r.json();
      if (r.ok) {
        toast("Dictation audited via Sarvam Dictate!");
        await loadAll();
      } else {
        toast(d.error || "Dictate failed", "err");
      }
    });
  };

  document.getElementById("ledgerSearchForm").onsubmit = async function (e) {
    e.preventDefault();
    var q = document.getElementById("ledgerSearchInput").value.trim();
    if (!q) return;
    var out = document.getElementById("ledgerSearchResults");
    out.classList.remove("hidden");
    out.innerHTML = '<div class="text-slate-500">Searching with EmbedGemma 2...</div>';
    var r = await fetch("/api/search", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ query: q })
    });
    var d = await r.json();
    var items = d.results || [];
    out.innerHTML = items.length ? items.map(function (it) {
      return '<div class="p-3 rounded-xl bg-emerald-50/60 border border-emerald-200 flex items-center justify-between gap-2">'
        + '<span class="font-bold text-slate-900">' + esc(it.merchant || it.title || "Match") + '</span>'
        + '<span class="font-mono text-[11px] text-[#047857]">' + inr(it.total_inr || 0) + '</span>'
        + '</div>';
    }).join("") : '<div class="text-slate-500">No semantic matches found.</div>';
  };

  // VIEW 3: Voice Coach & Samvaad
  async function sendCoach(blob, text) {
    var feed = document.getElementById("coachFeed");
    if (text) {
      feed.innerHTML += '<div class="flex justify-end"><div class="max-w-[82%] rounded-2xl rounded-tr-sm bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-slate-900">' + esc(text) + '</div></div>';
    }
    var fd = new FormData();
    if (blob) fd.append("audio", blob, "coach.webm");
    if (text) fd.append("message", text);
    fd.append("language", document.getElementById("langSelect").value);
    var r = await fetch("/api/coach", { method: "POST", body: fd });
    var d = await r.json();
    feed.innerHTML += '<div class="flex justify-start"><div class="max-w-[86%] rounded-2xl rounded-tl-sm bg-white border border-slate-200 px-3.5 py-2.5 text-slate-800">' + esc(d.reply || d.error || "No response") + '</div></div>';
    feed.scrollTop = feed.scrollHeight;
    if (d.audio_b64) playBase64Audio(d.audio_b64, "audio/wav", document.getElementById("botWave"));
  }
  document.getElementById("coachForm").onsubmit = function (e) {
    e.preventDefault();
    var inp = document.getElementById("coachInput");
    var t = inp.value.trim();
    if (!t) return;
    inp.value = "";
    sendCoach(null, t);
  };
  document.getElementById("coachMicBtn").onclick = function () {
    recordAudio(document.getElementById("coachMicLabel"), function (blob) { sendCoach(blob, ""); });
  };
  document.getElementById("loadSamvaadSpecBtn").onclick = async function () {
    var r = await fetch("/api/voice-agents/spec");
    var d = await r.json();
    document.getElementById("samvaadOutput").textContent = JSON.stringify(d, null, 2);
  };
  document.getElementById("testSamvaadToolBtn").onclick = async function () {
    var r = await fetch("/api/voice-agents/tool", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ tool: "cite_ccpa_guideline", arguments: { topic: "service_charge" } })
    });
    var d = await r.json();
    document.getElementById("samvaadOutput").textContent = JSON.stringify(d, null, 2);
  };

  // VIEW 4: Leaks, Budgets & Bots
  async function loadSubs() {
    var r = await fetch("/api/subscriptions");
    if (!r.ok) return;
    var d = await r.json();
    STATE.subs = d.subscriptions || [];
    var monthlyBurn = STATE.subs.reduce(function (a, s) {
      var amt = Number(s.amount_inr || 0);
      return a + (s.billing_cycle === "annual" ? amt / 12 : amt);
    }, 0);
    document.getElementById("leaksKpiMonthly").textContent = inr(monthlyBurn);
    document.getElementById("leaksKpiAnnual").textContent = inr(monthlyBurn * 12);
    document.getElementById("leaksKpiCount").textContent = String(STATE.subs.length);
    var el = document.getElementById("subsList");
    el.innerHTML = STATE.subs.length ? STATE.subs.map(function (s) {
      return '<div class="p-3 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-center justify-between gap-2">'
        + '<div><div class="font-bold text-slate-900">' + esc(s.merchant) + '</div>'
        + '<div class="font-mono text-[11px] text-slate-500">' + inr(s.amount_inr) + ' / ' + esc(s.billing_cycle || "monthly") + '</div></div>'
        + '<button type="button" data-del-sub="' + esc(s.id) + '" class="del-sub-btn px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-rose-600 text-[11px] font-semibold">Remove</button>'
        + '</div>';
    }).join("") : '<div class="text-slate-500">No subscriptions tracked yet.</div>';
    el.querySelectorAll(".del-sub-btn").forEach(function (b) {
      b.addEventListener("click", async function () {
        await fetch("/api/subscriptions/" + encodeURIComponent(b.getAttribute("data-del-sub")), { method: "DELETE" });
        loadSubs();
      });
    });
  }
  document.getElementById("addSubForm").onsubmit = async function (e) {
    e.preventDefault();
    var r = await fetch("/api/subscriptions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        merchant: document.getElementById("subMerchant").value.trim(),
        amount_inr: Number(document.getElementById("subAmount").value),
        billing_cycle: document.getElementById("subCycle").value
      })
    });
    if (r.ok) {
      document.getElementById("subMerchant").value = "";
      document.getElementById("subAmount").value = "";
      toast("Subscription added");
      loadSubs();
    }
  };
  document.getElementById("auditSubsBtn").onclick = async function () {
    var out = document.getElementById("subAuditOut");
    out.classList.remove("hidden");
    out.textContent = "Running Sarvam AI trap audit...";
    var r = await fetch("/api/subscriptions/audit", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ language: document.getElementById("langSelect").value })
    });
    var d = await r.json();
    out.textContent = d.summary || ("Estimated annual savings: " + inr(d.estimated_annual_savings_inr || 0));
  };

  async function loadBudgets() {
    var r = await fetch("/api/budgets");
    if (!r.ok) return;
    var d = await r.json();
    STATE.budgets = d.budgets || [];
    var el = document.getElementById("budgetsList");
    el.innerHTML = STATE.budgets.length ? STATE.budgets.map(function (b) {
      var cap = Math.max(1, Number(b.monthly_limit_inr || b.limit_inr || 1));
      var spent = STATE.bills.filter(function (x) {
        return String(x.category || "").toLowerCase() === String(b.category || "").toLowerCase();
      }).reduce(function (a, x) { return a + Number(x.total_inr || 0); }, 0);
      var pct = Math.min(100, Math.round((spent / cap) * 100));
      var barColor = pct >= 90 ? "bg-rose-500" : pct >= 70 ? "bg-amber-500" : "bg-[#059669]";
      return '<div class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-2">'
        + '<div class="flex items-center justify-between">'
        + '<span class="font-bold text-slate-900">' + esc(b.category) + '</span>'
        + '<span class="font-mono text-[11px] text-slate-600 tabular">' + inr(spent) + ' / <strong class="text-slate-900">' + inr(cap) + '</strong></span>'
        + '</div>'
        + '<div class="w-full h-2 rounded-full bg-slate-200 overflow-hidden"><div class="h-full rounded-full ' + barColor + '" style="width:' + pct + '%"></div></div>'
        + '</div>';
    }).join("") : '<div class="text-slate-500">No monthly budgets set yet.</div>';
  }
  document.getElementById("addBudgetForm").onsubmit = async function (e) {
    e.preventDefault();
    var r = await fetch("/api/budgets", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        category: document.getElementById("budgetCat").value.trim(),
        monthly_limit_inr: Number(document.getElementById("budgetLimit").value)
      })
    });
    if (r.ok) {
      document.getElementById("budgetCat").value = "";
      document.getElementById("budgetLimit").value = "";
      toast("Budget saved");
      loadBudgets();
    }
  };

  document.getElementById("botSimForm").onsubmit = async function (e) {
    e.preventDefault();
    var inp = document.getElementById("botSimInput");
    var msg = inp.value.trim();
    if (!msg) return;
    inp.value = "";
    var feed = document.getElementById("botSimFeed");
    feed.innerHTML += '<div class="flex justify-end"><div class="max-w-[82%] rounded-2xl rounded-tr-sm bg-emerald-50 border border-emerald-200 px-3.5 py-2 text-slate-900">' + esc(msg) + '</div></div>';
    var r = await fetch("/api/bots/simulate", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        platform: document.getElementById("botPlatform").value,
        message: msg,
        language: document.getElementById("langSelect").value
      })
    });
    var d = await r.json();
    feed.innerHTML += '<div class="flex justify-start"><div class="max-w-[86%] rounded-2xl rounded-tl-sm bg-white border border-slate-200 px-3.5 py-2 text-slate-800">' + esc(d.reply || d.error || "Processed") + '</div></div>';
    feed.scrollTop = feed.scrollHeight;
    if (d.audio_b64) playBase64Audio(d.audio_b64, "audio/wav", null);
  };

  // VIEW 5: Sarvam 11/11 Studio, MCP & Keys
  document.getElementById("voiceoverForm").onsubmit = async function (e) {
    e.preventDefault();
    var btn = document.getElementById("voiceoverBtn");
    btn.disabled = true;
    try {
      var r = await fetch("/api/content-studio/voiceover", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          text: document.getElementById("voiceoverText").value.trim(),
          language: document.getElementById("langSelect").value
        })
      });
      var d = await r.json();
      var out = document.getElementById("studioOut");
      out.classList.remove("hidden");
      out.textContent = "Provider: " + (d.provider || "Sarvam Content Studio") + " — " + (d.translated_text || "Audio synthesized.");
      if (d.audio_base64) playBase64Audio(d.audio_base64, d.content_type || "audio/wav", document.getElementById("studioWave"));
      toast("Studio voiceover generated");
    } finally {
      btn.disabled = false;
    }
  };
  document.getElementById("dubJobBtn").onclick = async function () {
    var r = await fetch("/api/content-studio/dub", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ src_lang: "en-IN", target_langs: ["hi-IN", "mr-IN", "ta-IN"] })
    });
    var d = await r.json();
    var out = document.getElementById("studioOut");
    out.classList.remove("hidden");
    out.textContent = JSON.stringify(d, null, 2);
    toast("3-language dubbing job queued");
  };
  document.getElementById("inspectMcpBtn").onclick = async function () {
    var pre = document.getElementById("mcpPreview");
    pre.classList.remove("hidden");
    var r = await fetch("/.well-known/mcp.json");
    var d = await r.json();
    pre.textContent = JSON.stringify(d, null, 2);
  };

  async function loadKeys() {
    var r = await fetch("/api/keys");
    if (!r.ok) return;
    var d = await r.json();
    STATE.keys = d.keys || [];
    var el = document.getElementById("keysList");
    el.innerHTML = STATE.keys.length ? STATE.keys.map(function (k) {
      return '<div class="p-3 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-center justify-between gap-2">'
        + '<div><div class="font-bold text-slate-900">' + esc(k.name) + '</div>'
        + '<div class="font-mono text-[11px] text-slate-500">' + esc(k.key_prefix) + '••••••••</div></div>'
        + '<button type="button" data-del-key="' + esc(k.id) + '" class="del-key-btn px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-rose-600 text-[11px] font-semibold">Revoke</button>'
        + '</div>';
    }).join("") : '<div class="text-slate-500">No active API keys yet.</div>';
    el.querySelectorAll(".del-key-btn").forEach(function (b) {
      b.addEventListener("click", async function () {
        await fetch("/api/keys/" + encodeURIComponent(b.getAttribute("data-del-key")), { method: "DELETE" });
        toast("API key revoked");
        loadKeys();
      });
    });
  }
  document.getElementById("createKeyForm").onsubmit = async function (e) {
    e.preventDefault();
    var name = document.getElementById("keyNameInput").value.trim();
    if (!name) return;
    var r = await fetch("/api/keys", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: name })
    });
    var d = await r.json();
    if (r.ok && d.api_key) {
      document.getElementById("keyNameInput").value = "";
      document.getElementById("newKeyVal").value = d.api_key;
      document.getElementById("newKeyBox").classList.remove("hidden");
      toast("API key minted");
      loadKeys();
    }
  };
  document.getElementById("copyKeyBtn").onclick = function () {
    navigator.clipboard.writeText(document.getElementById("newKeyVal").value);
    toast("API key copied");
  };

  async function doLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/login";
  }
  document.getElementById("logoutBtn").onclick = doLogout;
  document.getElementById("mobileLogoutBtn").onclick = doLogout;


  // Quick Coach & Bot chips + waveform wiring
  document.querySelectorAll(".coach-chip").forEach(function (c) {
    c.addEventListener("click", function () {
      sendCoach(null, c.getAttribute("data-prompt"));
    });
  });
  document.querySelectorAll(".bot-chip").forEach(function (c) {
    c.addEventListener("click", function () {
      document.getElementById("botSimInput").value = c.getAttribute("data-msg");
      document.getElementById("botSimForm").dispatchEvent(new Event("submit"));
    });
  });

  if (window.lucide) lucide.createIcons();
  loadAll().then(function () { runXray(); });
})();
</script>
</body>
</html>`;
