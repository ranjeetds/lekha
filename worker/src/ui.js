export const SAAS_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Workspace — Lekha AI Spend Auditor</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<script src="https://cdn.tailwindcss.com"></script>
<script src="https://unpkg.com/lucide@latest"></script>
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.min.js"></script>
<style>
  :root { color-scheme: light; }
  body { font-family: 'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif; }
  .font-mono, .tabular { font-family: 'JetBrains Mono', ui-monospace, monospace; font-variant-numeric: tabular-nums; }
  body { background: #FAFAFA; color: #111827; }
  .nav-item { color: #4b5563; }
  .nav-item:hover { background: #f3f4f6; color: #111827; }
  .nav-item.active {
    background: #ecfdf5;
    color: #065f46;
    border-color: #a7f3d0;
    font-weight: 600;
  }
  .nav-item.active i, .nav-item.active svg { color: #059669; }
  @keyframes viewEnter {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }
  main > section:not(.hidden) { animation: viewEnter 0.28s cubic-bezier(0.22, 1, 0.36, 1); }
  @keyframes shimmer {
    0% { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }
  .shimmer {
    background: linear-gradient(90deg, rgba(148,163,184,0.12) 25%, rgba(148,163,184,0.24) 50%, rgba(148,163,184,0.12) 75%);
    background-size: 200% 100%;
    animation: shimmer 1.4s infinite linear;
  }
  @media print {
    aside, header, button, #toastStack, #flexCardModal { display: none !important; }
    body, main { background: #ffffff !important; color: #0f172a !important; padding: 0 !important; margin: 0 !important; }
    section { display: block !important; page-break-inside: avoid; }
    #view-recovery, #view-auditor, #view-budgets, #view-coach, #view-bots, #view-studio, #view-exports { display: none !important; }
  }
</style>
</head>
<body class="bg-slate-50 text-slate-900 antialiased">
<div class="min-h-screen flex flex-col lg:flex-row">
  <!-- Sidebar -->
  <aside class="lg:w-64 bg-white text-gray-700 flex flex-col shrink-0 border-r border-gray-200">
    <div class="p-5 border-b border-gray-200 flex items-center justify-between">
      <a href="/" class="flex items-center gap-3">
        <div class="w-9 h-9 rounded-xl bg-[#059669] flex items-center justify-center text-white font-bold text-base">ले</div>
        <div>
          <div class="font-bold text-gray-900 tracking-tight leading-none text-base">Lekha</div>
          <div class="text-[10px] font-mono uppercase tracking-wider text-[#059669] mt-1">Cloud D1 · 10 AI</div>
        </div>
      </a>
    </div>

    <nav class="p-3 space-y-1 flex-1 overflow-y-auto">
      <div class="px-3 pt-1 pb-1 text-[10px] font-mono uppercase tracking-widest text-slate-500">Workspace</div>
      <button data-view="dashboard" class="nav-item active w-full flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-medium border border-transparent transition">
        <span class="flex items-center gap-2.5"><i data-lucide="layout-dashboard" class="w-4 h-4"></i> Overview</span>
      </button>
      <button data-view="recovery" class="nav-item w-full flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-medium border border-transparent transition">
        <span class="flex items-center gap-2.5"><i data-lucide="shield-check" class="w-4 h-4"></i> Recovery &amp; Family</span>
        <span class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-50 text-[#059669] border border-emerald-200">v3</span>
      </button>
      <button data-view="auditor" class="nav-item w-full flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-medium border border-transparent transition">
        <span class="flex items-center gap-2.5"><i data-lucide="scan-line" class="w-4 h-4"></i> Auditor &amp; Dictate</span>
        <span class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-50 text-[#059669] border border-emerald-200">10 AI</span>
      </button>
      <button data-view="ledger" class="nav-item w-full flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-medium border border-transparent transition">
        <span class="flex items-center gap-2.5"><i data-lucide="book-open" class="w-4 h-4"></i> Spend Ledger</span>
        <span id="navLedgerCount" class="text-[11px] font-mono text-slate-400">0</span>
      </button>
      <button data-view="subscriptions" class="nav-item w-full flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-medium border border-transparent transition">
        <span class="flex items-center gap-2.5"><i data-lucide="radar" class="w-4 h-4"></i> Subscriptions</span>
        <span id="navSubCount" class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">0</span>
      </button>
      <button data-view="disputes" class="nav-item w-full flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-medium border border-transparent transition">
        <span class="flex items-center gap-2.5"><i data-lucide="scale" class="w-4 h-4"></i> Dispute Center</span>
        <span id="navDisputeCount" class="text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 font-semibold">0</span>
      </button>
      <button data-view="budgets" class="nav-item w-full flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-medium border border-transparent transition">
        <span class="flex items-center gap-2.5"><i data-lucide="target" class="w-4 h-4"></i> Budgets &amp; Goals</span>
      </button>
      <button data-view="coach" class="nav-item w-full flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-medium border border-transparent transition">
        <span class="flex items-center gap-2.5"><i data-lucide="mic" class="w-4 h-4"></i> Voice Coach</span>
      </button>

      <div class="px-3 pt-4 pb-1 text-[10px] font-mono uppercase tracking-widest text-slate-500">Automation &amp; Platform</div>
      <button data-view="bots" class="nav-item w-full flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-medium border border-transparent transition">
        <span class="flex items-center gap-2.5"><i data-lucide="bot" class="w-4 h-4"></i> Bots &amp; Channels</span>
        <span class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-50 text-[#059669] border border-emerald-200">LIVE</span>
      </button>
      <button data-view="studio" class="nav-item w-full flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-medium border border-transparent transition">
        <span class="flex items-center gap-2.5"><i data-lucide="sparkles" class="w-4 h-4"></i> Studio &amp; Cowork</span>
        <span class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-50 text-[#059669] border border-emerald-200">11/11</span>
      </button>
      <button data-view="exports" class="nav-item w-full flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-medium border border-transparent transition">
        <span class="flex items-center gap-2.5"><i data-lucide="code-2" class="w-4 h-4"></i> Exports &amp; API</span>
      </button>
    </nav>

    <!-- User Profile Footer -->
    <div class="p-4 m-3 rounded-xl bg-[#FAFAFA] border border-gray-200 space-y-2">
      <div class="flex items-center justify-between">
        <div class="min-w-0">
          <div id="userName" class="text-xs font-semibold text-gray-900 truncate">Loading...</div>
          <div id="userEmail" class="text-[11px] text-gray-500 truncate"></div>
        </div>
        <span id="userPlan" class="text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-50 text-[#059669] border border-emerald-200">Free</span>
      </div>
      <button id="logoutBtn" class="w-full py-1.5 rounded-lg bg-white hover:bg-gray-100 border border-gray-200 text-xs text-gray-700 font-medium transition">Sign Out</button>
    </div>
  </aside>

  <!-- Main Workspace -->
  <div class="flex-1 flex flex-col min-w-0">
    <header class="bg-white border-b border-slate-200 px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-20">
      <div>
        <h1 id="pageTitle" class="text-lg font-bold text-slate-900 leading-tight">Overview Dashboard</h1>
        <p id="pageSubtitle" class="text-xs text-slate-500">Cloud-synced household spend intelligence &amp; leak recovery</p>
      </div>
      <div class="flex items-center gap-2.5">
        <div class="flex items-center gap-1.5 bg-slate-100 rounded-xl px-2.5 py-1.5 border border-slate-200">
          <span class="text-xs text-slate-500">Language:</span>
          <select id="globalLang" class="bg-transparent text-xs font-semibold text-slate-800 focus:outline-none">
            <option value="hi-IN">Hindi (हिन्दी)</option>
            <option value="mr-IN">Marathi (मराठी)</option>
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
            <option value="en-IN">English</option>
          </select>
        </div>
        <button onclick="switchView('auditor')" class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-sm transition">+ Audit / Dictate</button>
      </div>
    </header>

    <main class="p-6 max-w-7xl w-full mx-auto flex-1 space-y-6">

      <!-- VIEW 1: DASHBOARD -->
      <section id="view-dashboard" class="space-y-6">
        <div class="rounded-2xl bg-white border border-gray-200 p-4 sm:p-5 text-gray-900 flex flex-wrap items-center justify-between gap-3 shadow-sm">
          <div class="space-y-0.5">
            <div class="text-[11px] font-mono uppercase tracking-wider text-[#059669]">10 Live Sarvam AI Services · Cloud D1</div>
            <div class="text-sm sm:text-base font-bold">Share your household savings streak with friends &amp; family</div>
          </div>
          <button id="openFlexCardBtn" class="px-4 py-2 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold transition">
            Shareable Savings Flex Card (PNG)
          </button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <div class="text-xs font-medium text-slate-500">Total Audited Spend</div>
            <div id="kpiTotalSpend" class="text-2xl font-bold text-slate-900 mt-1 font-mono">₹0</div>
            <div id="kpiBillCount" class="text-xs text-slate-500 mt-1">0 bills in D1</div>
          </div>
          <div class="bg-white rounded-2xl border border-rose-200 p-5 shadow-sm bg-gradient-to-br from-white to-rose-50/40">
            <div class="text-xs font-medium text-rose-700">Recoverable Leaks</div>
            <div id="kpiRecoverable" class="text-2xl font-bold text-rose-700 mt-1 font-mono">₹0</div>
            <div class="text-xs text-rose-600/80 mt-1">Overcharges, duplicates &amp; junk fees</div>
          </div>
          <div class="bg-white rounded-2xl border border-emerald-200 p-5 shadow-sm bg-gradient-to-br from-white to-emerald-50/40">
            <div class="text-xs font-medium text-emerald-700">Projected Annual Savings</div>
            <div id="kpiAnnualSavings" class="text-2xl font-bold text-emerald-700 mt-1 font-mono">₹0</div>
            <div id="kpiGoalStatus" class="text-xs text-emerald-600/80 mt-1">vs monthly goal</div>
          </div>
          <div class="bg-white rounded-2xl border border-indigo-200 p-5 shadow-sm bg-gradient-to-br from-white to-indigo-50/40">
            <div class="text-xs font-medium text-indigo-700">Tax-Deductible Bills</div>
            <div id="kpiTaxCount" class="text-2xl font-bold text-indigo-700 mt-1 font-mono">0</div>
            <div class="text-xs text-indigo-600/80 mt-1">Flagged by Sarvam Prism (80D/GST)</div>
          </div>
        </div>

        <div class="grid lg:grid-cols-12 gap-5">
          <div class="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <h2 class="text-sm font-semibold text-slate-900 mb-3">Spend by Category</h2>
            <div class="h-56 flex items-center justify-center"><canvas id="categoryChart"></canvas></div>
          </div>
          <div class="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
            <div class="flex items-center justify-between">
              <h2 class="text-sm font-semibold text-slate-900">Monthly Budget Burn (Cloud D1)</h2>
              <button onclick="switchView('budgets')" class="text-xs font-semibold text-indigo-600 hover:underline">Edit Budgets →</button>
            </div>
            <div id="dashboardBudgetBars" class="space-y-3 pt-1"></div>
          </div>
        </div>

        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div class="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 class="text-sm font-semibold text-slate-900">Recent Audited Bills</h2>
            <button onclick="switchView('ledger')" class="text-xs font-semibold text-indigo-600 hover:underline">Open full ledger →</button>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-50 text-slate-500 uppercase text-[11px]">
                <tr>
                  <th class="px-5 py-3">Merchant</th>
                  <th class="px-5 py-3">Category</th>
                  <th class="px-5 py-3">Prism Signal</th>
                  <th class="px-5 py-3 text-right">Total</th>
                  <th class="px-5 py-3 text-right">Recoverable</th>
                  <th class="px-5 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody id="recentBillsBody" class="divide-y divide-slate-100"></tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- VIEW 2: AUDITOR & VOICE DICTATION -->
      <section id="view-recovery" class="hidden space-y-6">
        <!-- Top KPI + Autonomous Family CFO Brief -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div class="bg-white border border-slate-200 rounded-2xl p-4">
            <div class="text-[11px] font-medium text-slate-500 uppercase tracking-wider">Money Recovered</div>
            <div id="v3RecoveredKpi" class="text-2xl font-bold text-[#059669] mt-1">₹0</div>
            <div class="text-[11px] text-slate-400 mt-0.5">Verified refunds logged in D1</div>
          </div>
          <div class="bg-white border border-slate-200 rounded-2xl p-4">
            <div class="text-[11px] font-medium text-slate-500 uppercase tracking-wider">Open Claims</div>
            <div id="v3PendingKpi" class="text-2xl font-bold text-slate-900 mt-1">₹0</div>
            <div class="text-[11px] text-slate-400 mt-0.5">Active CCPA / UPI disputes</div>
          </div>
          <div class="bg-white border border-slate-200 rounded-2xl p-4">
            <div class="text-[11px] font-medium text-slate-500 uppercase tracking-wider">Family Guard</div>
            <div id="v3FamilyKpi" class="text-2xl font-bold text-slate-900 mt-1">2</div>
            <div class="text-[11px] text-slate-400 mt-0.5">Parents &amp; family protected</div>
          </div>
          <div class="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 flex flex-col justify-between">
            <div>
              <div class="text-[11px] font-semibold text-[#059669] uppercase tracking-wider">Sarvam Cowork CFO</div>
              <div class="text-xs text-slate-700 mt-0.5">Weekly 60s family audio brief</div>
            </div>
            <button id="v3CfoBtn" type="button" class="mt-2 w-full py-2 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white text-xs font-semibold transition">Play Weekly CFO Brief</button>
          </div>
        </div>

        <!-- Weekly CFO Audio Output -->
        <div id="v3CfoCard" class="hidden bg-white border border-emerald-200 rounded-2xl p-5 space-y-3">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-[#059669]">Autonomous Family CFO Brief (Sarvam Cowork + 105B + Mayura + Bulbul v3)</span>
            <button type="button" onclick="document.getElementById('v3CfoCard').classList.add('hidden')" class="text-xs text-slate-400 hover:text-slate-600">Close</button>
          </div>
          <p id="v3CfoText" class="text-xs text-slate-700 leading-relaxed"></p>
          <audio id="v3CfoAudio" controls class="w-full h-9"></audio>
        </div>

        <!-- Visual Annotated Receipt Canvas + Recovery Pipeline -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <!-- Annotated Receipt Inspector -->
          <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-sm font-bold text-slate-900">Visual Annotated Receipt Canvas</h3>
                <p class="text-xs text-slate-500">Spot illegal CCPA service charges, GST errors &amp; dark-pattern fees line-by-line</p>
              </div>
              <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-[#059669] border border-emerald-200">X-RAY</span>
            </div>
            <div class="flex flex-wrap gap-1.5">
              <button type="button" class="v3-preset px-2.5 py-1 rounded-lg bg-[#FAFAFA] hover:bg-slate-100 border border-slate-200 text-[11px] font-medium text-slate-700" data-merchant="Bawarchi Spice Bistro" data-claim="295" data-text="Paneer Tikka Masala — ₹450&#10;Dal Makhani — ₹380&#10;Butter Naan x4 — ₹240&#10;Service Charge 10% (Mandatory) — ₹250&#10;GST on Service Charge 18% — ₹45&#10;Total Paid — ₹2,450">Dining 10% SC Trap</button>
              <button type="button" class="v3-preset px-2.5 py-1 rounded-lg bg-[#FAFAFA] hover:bg-slate-100 border border-slate-200 text-[11px] font-medium text-slate-700" data-merchant="Apollo Diagnostics Pune" data-claim="650" data-text="CBC Blood Panel — ₹450&#10;Lipid Profile — ₹800&#10;Duplicate Sample Handling Fee — ₹450&#10;Extra Convenience Fee — ₹200&#10;Total — ₹1,900">Medical Duplicate Fee</button>
              <button type="button" class="v3-preset px-2.5 py-1 rounded-lg bg-[#FAFAFA] hover:bg-slate-100 border border-slate-200 text-[11px] font-medium text-slate-700" data-merchant="StreamMax OTT India" data-claim="699" data-text="Free Trial Ended — Auto-Renew Mandate&#10;UPI Autopay Monthly Plan — ₹699&#10;Platform Convenience Fee — ₹49">UPI Autopay Trap</button>
            </div>
            <textarea id="v3ReceiptInput" rows="4" class="w-full rounded-xl border border-slate-200 bg-[#FAFAFA] px-3 py-2 text-xs font-mono text-slate-800 focus:outline-none focus:border-emerald-500">Paneer Tikka Masala — ₹450
Dal Makhani — ₹380
Service Charge 10% (Mandatory) — ₹250
GST on Service Charge 18% — ₹45
Total Paid — ₹2,450</textarea>
            <div class="flex flex-wrap gap-2">
              <button id="v3AnnotateBtn" type="button" class="px-3.5 py-2 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white text-xs font-semibold transition">X-Ray Receipt</button>
              <button id="v3LaunchDisputeBtn" type="button" class="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold transition">+ Launch Recovery Dispute</button>
            </div>
            <div id="v3AnnotatedOut" class="space-y-1.5"></div>
          </div>

          <!-- Recovery Autopilot Pipeline -->
          <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-sm font-bold text-slate-900">Recovery Autopilot Pipeline</h3>
                <p class="text-xs text-slate-500">Track disputes from Flagged → Disputed → Recovered ₹ with 1-tap NCH 1915 dossiers</p>
              </div>
              <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-[#059669] border border-emerald-200">NCH 1915</span>
            </div>
            <div id="v3DisputesList" class="space-y-2.5 max-h-80 overflow-y-auto pr-1"></div>
            <div id="v3PacketBox" class="hidden bg-[#FAFAFA] border border-slate-200 rounded-xl p-3.5 space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-slate-900">NCH 1915 / CCPA Formal Complaint Packet</span>
                <button id="v3CopyPacketBtn" type="button" class="px-2 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-slate-700">Copy WhatsApp Notice</button>
              </div>
              <pre id="v3PacketPre" class="text-[11px] font-mono text-slate-700 whitespace-pre-wrap max-h-44 overflow-y-auto"></pre>
            </div>
          </div>
        </div>

        <!-- Family Guard Mode -->
        <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 class="text-sm font-bold text-slate-900">Family Guard Mode — Regional Cloned-Voice Protection</h3>
              <p class="text-xs text-slate-500">Protect parents from UPI Autopay traps &amp; overcharges with instant Marathi, Hindi, Tamil &amp; regional voice alerts via Sarvam Mayura + Content Studio</p>
            </div>
            <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-[#059669] border border-emerald-200">FAMILY GUARD</span>
          </div>
          <div id="v3FamilyList" class="grid grid-cols-1 md:grid-cols-2 gap-3"></div>
          <div id="v3FamilyAlertPreview" class="hidden bg-emerald-50/60 border border-emerald-200 rounded-xl p-4 space-y-2">
            <div id="v3FamilyAlertMeta" class="text-xs font-bold text-[#059669]"></div>
            <p id="v3FamilyAlertMsg" class="text-xs text-slate-800"></p>
            <audio id="v3FamilyAlertAudio" controls class="w-full h-9"></audio>
          </div>
          <form id="v3AddFamilyForm" class="grid grid-cols-1 sm:grid-cols-5 gap-2 pt-2 border-t border-slate-100">
            <input id="famName" placeholder="Name (e.g. Aai / Dad)" required class="rounded-xl border border-slate-200 px-3 py-2 text-xs bg-[#FAFAFA]" />
            <input id="famRel" placeholder="Relation (Mother/Father)" value="Parent" class="rounded-xl border border-slate-200 px-3 py-2 text-xs bg-[#FAFAFA]" />
            <select id="famLang" class="rounded-xl border border-slate-200 px-2.5 py-2 text-xs bg-white">
              <option value="mr-IN">Marathi (mr-IN)</option>
              <option value="hi-IN">Hindi (hi-IN)</option>
              <option value="ta-IN">Tamil (ta-IN)</option>
              <option value="te-IN">Telugu (te-IN)</option>
              <option value="kn-IN">Kannada (kn-IN)</option>
              <option value="bn-IN">Bengali (bn-IN)</option>
              <option value="gu-IN">Gujarati (gu-IN)</option>
              <option value="en-IN">English (en-IN)</option>
            </select>
            <input id="famContact" placeholder="WhatsApp / Telegram" class="rounded-xl border border-slate-200 px-3 py-2 text-xs bg-[#FAFAFA]" />
            <button type="submit" class="rounded-xl bg-[#059669] hover:bg-emerald-700 text-white text-xs font-semibold py-2 transition">+ Add Family</button>
          </form>
        </div>
      </section>

      <section id="view-auditor" class="hidden space-y-6">
        <div class="grid lg:grid-cols-12 gap-6">
          <div class="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div class="flex items-center justify-between">
              <h2 class="text-sm font-semibold text-slate-900">Audit Bill or Dictate Expense</h2>
              <button id="dictateBtn" type="button" class="px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-semibold transition">🎙️ Dictate Expense</button>
            </div>
            <p id="dictateStatus" class="text-[11px] text-amber-800 hidden"></p>

            <div class="flex flex-wrap gap-1.5">
              <button type="button" data-preset="cafe" class="preset-btn text-[11px] font-medium px-2.5 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200">Cafe &amp; Grocery</button>
              <button type="button" data-preset="ott" class="preset-btn text-[11px] font-medium px-2.5 py-1.5 rounded-lg bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200">OTT &amp; Broadband</button>
              <button type="button" data-preset="medical" class="preset-btn text-[11px] font-medium px-2.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200">Clinic &amp; Pharmacy</button>
            </div>

            <label class="block border-2 border-dashed border-slate-300 hover:border-indigo-400 rounded-xl p-4 text-center cursor-pointer transition bg-slate-50/60">
              <input id="fileInput" type="file" accept="image/*,.pdf" class="hidden" />
              <div class="text-xs font-semibold text-slate-700" id="fileLabel">Drop receipt photo / PDF (Document AI)</div>
              <div class="text-[11px] text-slate-500 mt-0.5">Printed, mixed-script &amp; multi-language Indian receipts</div>
            </label>

            <div>
              <label class="block text-xs font-medium text-slate-600 mb-1">Or paste receipt / UPI SMS / dictated text</label>
              <textarea id="billText" rows="6" placeholder="Paste any bill or tap 'Dictate Expense' to speak in Hindi, Marathi, Tamil, Hinglish..." class="w-full rounded-xl border border-slate-300 p-3 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500"></textarea>
            </div>

            <label class="flex items-center gap-2 text-xs text-slate-700">
              <input id="audioCheck" type="checkbox" checked class="rounded text-indigo-600" />
              Generate spoken brief with Bulbul v3
            </label>

            <button id="auditBtn" type="button" class="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-sm transition disabled:opacity-50">
              Run 7-Service Sarvam Audit &amp; Save to Cloud
            </button>
            <div id="pipelineSteps" class="hidden p-3 rounded-xl bg-[#FAFAFA] text-slate-200 text-[11px] font-mono"></div>
          </div>

          <div class="lg:col-span-7 space-y-4">
            <div id="auditEmpty" class="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center space-y-2">
              <div class="text-2xl">🧾</div>
              <div class="text-sm font-semibold text-slate-800">Audit any bill or dictate a cash expense</div>
              <p class="text-xs text-slate-500 max-w-md mx-auto">Document AI → Text LID → 4-Axis Sarvam Prism → Sarvam 105B → Mayura → Bulbul v3 — saved straight to your D1 cloud ledger.</p>
            </div>

            <div id="auditResultWrap" class="hidden space-y-4">
              <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                <div class="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div class="flex items-center gap-2">
                      <span id="resCategory" class="text-[11px] font-semibold uppercase px-2 py-0.5 rounded bg-indigo-50 text-indigo-700"></span>
                      <span id="resDetectedLang" class="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600"></span>
                    </div>
                    <h2 id="resMerchant" class="text-xl font-bold text-slate-900 mt-1.5"></h2>
                  </div>
                  <div class="text-right">
                    <div class="text-[11px] text-slate-500">Total Bill</div>
                    <div id="resTotal" class="text-2xl font-bold text-slate-900 font-mono"></div>
                    <div id="resRecoverable" class="text-xs font-semibold text-rose-600"></div>
                  </div>
                </div>
                <div id="prismBars" class="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4"></div>
                <div class="mt-4 p-4 rounded-xl bg-indigo-50/70 border border-indigo-100">
                  <div class="text-xs font-semibold text-indigo-900 mb-1">Localized Brief (Mayura + Bulbul v3)</div>
                  <p id="resSummary" class="text-sm text-slate-800 leading-relaxed"></p>
                  <audio id="resAudio" controls class="w-full mt-3 hidden"></audio>
                </div>
              </div>

              <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
                <div>
                  <h3 class="font-semibold text-slate-900 text-xs uppercase tracking-wider mb-2">Flags &amp; Leaks Caught</h3>
                  <ul id="resFlags" class="space-y-1.5 text-xs text-rose-800"></ul>
                </div>
                <div>
                  <h3 class="font-semibold text-slate-900 text-xs uppercase tracking-wider mb-2">Itemized Breakdown</h3>
                  <div id="resItems" class="divide-y divide-slate-100 text-xs"></div>
                </div>
                <div>
                  <h3 class="font-semibold text-slate-900 text-xs uppercase tracking-wider mb-2">Savings Plan</h3>
                  <ul id="resActions" class="list-disc pl-5 space-y-1 text-xs text-slate-700"></ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- VIEW 3: SPEND LEDGER -->
      <section id="view-ledger" class="hidden space-y-4">
        <div class="bg-gradient-to-r from-indigo-50 via-white to-violet-50 rounded-2xl border border-indigo-200 p-4 shadow-sm space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 class="text-xs font-bold text-indigo-950">Semantic Ledger Search (EmbeddingGemma 2)</h2>
              <p class="text-[11px] text-slate-600">Search by meaning across all bills — e.g. "service charge", "duplicate subscription", "medical 80D", "late fee".</p>
            </div>
            <span class="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 font-semibold">POST /api/search</span>
          </div>
          <div class="flex gap-2">
            <input id="semanticSearchInput" type="text" placeholder="Ask in plain language (e.g. 'restaurant service charge or duplicate bill')..." class="flex-1 rounded-xl border border-indigo-300 bg-white px-3.5 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/30" />
            <button id="semanticSearchBtn" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition">Semantic Search</button>
          </div>
          <div id="semanticSearchResults" class="hidden space-y-2"></div>
        </div>
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-2.5">
            <input id="ledgerSearch" type="text" placeholder="Search merchant or flag..." class="rounded-xl border border-slate-300 px-3 py-1.5 text-xs w-56" />
            <select id="ledgerCatFilter" class="rounded-xl border border-slate-300 px-3 py-1.5 text-xs bg-white">
              <option value="ALL">All Categories</option>
              <option>Dining</option><option>Groceries</option><option>Subscriptions</option><option>Medical</option><option>Utilities</option><option>Telecom</option><option>Transport</option><option>Shopping</option><option>Other</option>
            </select>
            <label class="flex items-center gap-1.5 text-xs text-slate-700">
              <input id="ledgerOnlyLeaks" type="checkbox" class="rounded text-indigo-600" /> Leaks only
            </label>
          </div>
          <button id="exportCsvBtn" class="px-3 py-1.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-semibold">Export CSV</button>
        </div>

        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-50 text-slate-500 uppercase text-[11px]">
                <tr>
                  <th class="px-5 py-3">Date</th>
                  <th class="px-5 py-3">Merchant</th>
                  <th class="px-5 py-3">Category</th>
                  <th class="px-5 py-3">Flags</th>
                  <th class="px-5 py-3 text-right">Total</th>
                  <th class="px-5 py-3 text-right">Recoverable</th>
                  <th class="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody id="ledgerTableBody" class="divide-y divide-slate-100"></tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- VIEW 4: BUDGETS & GOALS -->
      <section id="view-budgets" class="hidden space-y-5">
        <div class="grid md:grid-cols-2 gap-5">
          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <h2 class="text-sm font-semibold text-slate-900">Category Monthly Budgets (Saved in D1)</h2>
            <div id="budgetEditorList" class="space-y-3"></div>
          </div>
          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <h2 class="text-sm font-semibold text-slate-900">Monthly Savings Goal &amp; Preferences</h2>
            <div>
              <label class="block text-xs font-medium text-slate-600 mb-1">Target Monthly Savings (INR)</label>
              <input id="goalInput" type="number" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-mono" />
            </div>
            <button id="saveProfileBtn" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold">Save Goal &amp; Language</button>
            <p id="profileSavedMsg" class="text-xs text-emerald-700 hidden">Saved to your cloud profile!</p>
          </div>
        </div>
      </section>

      <!-- VIEW 5: DISPUTE CENTER -->
      <section id="view-disputes" class="hidden space-y-4">
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 class="text-sm font-semibold text-slate-900">Dispute &amp; Refund Recovery Center</h2>
            <p class="text-xs text-slate-500">Status persists in D1. Translate any dispute into the merchant's local language via Mayura.</p>
          </div>
          <div id="disputeTotalBadge" class="px-3 py-1.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700 font-mono">₹0 Recoverable</div>
        </div>
        <!-- Live Merchant Negotiation Roleplay (beats MolBhav) -->
        <div class="bg-white text-gray-900 rounded-2xl border border-gray-200 p-5 shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-3">
            <div>
              <div class="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#059669]">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Live Refund Roleplay · 105B Conversations + Saaras v4 + Bulbul v3
              </div>
              <h3 class="text-sm sm:text-base font-bold text-gray-900 mt-0.5">Live Merchant Negotiation Simulator</h3>
              <p class="text-xs text-slate-400">Pick any flagged bill and rehearse your refund call by voice or text before calling the merchant.</p>
            </div>
            <div class="w-44 space-y-1">
              <div class="flex items-center justify-between text-[11px] font-mono">
                <span class="text-slate-400">Refund Odds</span>
                <span id="negLikelihoodPct" class="text-[#059669] font-bold">--%</span>
              </div>
              <div class="h-2 rounded-full bg-gray-200 overflow-hidden">
                <div id="negLikelihoodBar" class="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-300" style="width: 0%"></div>
              </div>
            </div>
          </div>

          <div class="grid md:grid-cols-12 gap-3 items-end">
            <div class="md:col-span-5">
              <label class="block text-[11px] font-medium text-slate-400 mb-1">Flagged Bill to Negotiate</label>
              <select id="negBillSelect" class="w-full rounded-xl bg-white border border-gray-300 px-3 py-2 text-xs text-gray-900 focus:outline-none focus:border-[#059669]"></select>
            </div>
            <div class="md:col-span-7 flex flex-wrap gap-1.5">
              <button type="button" class="neg-chip px-2.5 py-1.5 rounded-lg bg-[#FAFAFA] hover:bg-gray-100 border border-gray-200 text-[11px] text-gray-700 transition">CCPA says service charge is voluntary — please remove it</button>
              <button type="button" class="neg-chip px-2.5 py-1.5 rounded-lg bg-[#FAFAFA] hover:bg-gray-100 border border-gray-200 text-[11px] text-gray-700 transition">I was billed twice; please issue an instant UPI refund</button>
              <button type="button" class="neg-chip px-2.5 py-1.5 rounded-lg bg-[#FAFAFA] hover:bg-gray-100 border border-gray-200 text-[11px] text-gray-700 transition">Can I speak to the manager for a revised GST bill?</button>
            </div>
          </div>

          <div id="negTranscriptBox" class="space-y-2.5 max-h-72 overflow-y-auto pr-1">
            <div class="p-3 rounded-xl bg-[#FAFAFA] border border-gray-200 text-xs text-gray-600">
              Select a flagged bill above and type or speak your opening line. The AI plays the merchant/support rep while coaching your refund odds live.
            </div>
          </div>

          <div class="flex flex-wrap sm:flex-nowrap gap-2">
            <button id="negMicBtn" type="button" class="px-3.5 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-[#059669] text-xs font-semibold shrink-0 transition">🎙️ Speak</button>
            <input id="negInput" type="text" placeholder="Type your negotiation line in any language..." class="flex-1 rounded-xl bg-white border border-gray-300 px-3.5 py-2.5 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#059669]" />
            <button id="negSendBtn" type="button" class="px-4 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold shrink-0 transition">Negotiate →</button>
          </div>
        </div>

        <div id="disputeCards" class="grid md:grid-cols-2 gap-4"></div>
      </section>

      <!-- VIEW 6: VOICE COACH -->
      <section id="view-coach" class="hidden space-y-4">
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 class="text-sm font-semibold text-slate-900">Ledger &amp; Budget Voice Coach</h2>
              <p class="text-xs text-slate-500">Saaras v4 + Text LID + Sarvam 105B + Mayura + Bulbul v3 · Chat history persisted in D1.</p>
            </div>
          </div>
          <div class="flex flex-wrap gap-2">
            <button type="button" class="coach-chip text-xs px-3 py-1.5 rounded-full bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 border border-slate-200">Am I over budget in any category?</button>
            <button type="button" class="coach-chip text-xs px-3 py-1.5 rounded-full bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 border border-slate-200">Which bills qualify for Section 80D or tax savings?</button>
            <button type="button" class="coach-chip text-xs px-3 py-1.5 rounded-full bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 border border-slate-200">Where can I recover money this week?</button>
          </div>
          <div id="coachMessages" class="space-y-3 max-h-96 overflow-y-auto p-3 rounded-xl bg-slate-50 border border-slate-200 min-h-[220px]"></div>
          <div class="flex flex-col sm:flex-row gap-2">
            <input id="coachInput" type="text" placeholder="Ask in English, Hindi, Marathi, Tamil, Hinglish..." class="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm" />
            <button id="coachMicBtn" type="button" class="px-4 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-100 text-xs font-semibold">🎙️ Mic</button>
            <button id="coachSendBtn" type="button" class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold">Ask Coach</button>
          </div>
        </div>
      </section>


      <!-- VIEW 7: SUBSCRIPTIONS & TRAP RADAR -->
      <section id="view-subscriptions" class="hidden space-y-5">
        <div class="rounded-2xl bg-white text-gray-900 border border-gray-200 p-5 flex flex-wrap items-center justify-between gap-4 shadow-sm">
          <div>
            <div class="text-[10px] font-mono uppercase tracking-widest text-[#059669]">Recurring Spend Intelligence · Sarvam Prism + 105B</div>
            <h2 class="text-base font-bold mt-0.5">Subscriptions &amp; Trap Radar</h2>
            <p class="text-xs text-slate-400 mt-0.5">Track Indian OTT, fitness, and delivery memberships. Detect unused renewals and duplicate plans before they charge.</p>
          </div>
          <div class="flex items-center gap-2.5">
            <button id="runSubAuditBtn" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold transition shadow-lg shadow-emerald-500/20">
              <i data-lucide="sparkles" class="w-4 h-4"></i> Run AI Subscription Audit
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <div class="text-xs font-medium text-slate-500">Monthly Recurring Burn</div>
            <div id="subKpiMonthly" class="text-2xl font-bold text-slate-900 mt-1 font-mono tabular">₹0</div>
            <div class="text-xs text-slate-500 mt-1">Active subscriptions in D1</div>
          </div>
          <div class="bg-white rounded-2xl border border-rose-200 p-5 shadow-sm bg-gradient-to-br from-white to-rose-50/40">
            <div class="text-xs font-medium text-rose-700">Flagged Traps</div>
            <div id="subKpiTraps" class="text-2xl font-bold text-rose-700 mt-1 font-mono tabular">0</div>
            <div class="text-xs text-rose-600/80 mt-1">Unused or overlapping plans</div>
          </div>
          <div class="bg-white rounded-2xl border border-emerald-200 p-5 shadow-sm bg-gradient-to-br from-white to-emerald-50/40">
            <div class="text-xs font-medium text-emerald-700">Est. Annual Savings</div>
            <div id="subKpiAnnualSavings" class="text-2xl font-bold text-emerald-700 mt-1 font-mono tabular">₹0</div>
            <div class="text-xs text-emerald-600/80 mt-1">If flagged traps are cancelled</div>
          </div>
        </div>

        <div id="subAuditBanner" class="hidden rounded-2xl bg-emerald-50 text-emerald-950 border border-emerald-200 p-4 text-xs leading-relaxed"></div>

        <div class="grid lg:grid-cols-12 gap-5">
          <div class="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div class="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 class="text-sm font-semibold text-slate-900">Active Recurring Subscriptions</h3>
              <span id="subCountLabel" class="text-xs font-mono text-slate-500">0 plans</span>
            </div>
            <div id="subListContainer" class="divide-y divide-slate-100">
              <div class="p-6 space-y-3">
                <div class="h-12 rounded-xl shimmer"></div>
                <div class="h-12 rounded-xl shimmer"></div>
              </div>
            </div>
          </div>

          <div class="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3.5 h-fit">
            <h3 class="text-sm font-semibold text-slate-900">Add Subscription</h3>
            <form id="addSubForm" class="space-y-3">
              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-1">Service / Merchant</label>
                <input id="subMerchant" required placeholder="e.g. Cult.fit Elite, Swiggy One, Netflix" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs focus:outline-none focus:border-emerald-500" />
              </div>
              <div class="grid grid-cols-2 gap-2.5">
                <div>
                  <label class="block text-[11px] font-medium text-slate-600 mb-1">Amount (INR)</label>
                  <input id="subAmount" type="number" required min="1" placeholder="649" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-mono" />
                </div>
                <div>
                  <label class="block text-[11px] font-medium text-slate-600 mb-1">Cycle</label>
                  <select id="subCycle" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs bg-white">
                    <option value="monthly">Monthly</option>
                    <option value="quarterly">Quarterly</option>
                    <option value="annual">Annual</option>
                  </select>
                </div>
              </div>
              <div class="grid grid-cols-2 gap-2.5">
                <div>
                  <label class="block text-[11px] font-medium text-slate-600 mb-1">Next Renewal</label>
                  <input id="subRenewal" type="date" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-mono" />
                </div>
                <div>
                  <label class="block text-[11px] font-medium text-slate-600 mb-1">Category</label>
                  <select id="subCategory" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs bg-white">
                    <option>Subscriptions</option><option>Fitness</option><option>Dining</option><option>Telecom</option><option>Utilities</option>
                  </select>
                </div>
              </div>
              <button type="submit" class="w-full py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold transition">Add to Radar</button>
            </form>
          </div>
        </div>
      </section>

      <!-- VIEW 8: BOTS & CHANNELS HUB -->
      <section id="view-bots" class="hidden space-y-5">
        <div class="rounded-2xl bg-white text-gray-900 border border-gray-200 p-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
          <div class="space-y-1.5 max-w-2xl">
            <div class="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-[#059669]">
              <span class="w-1.5 h-1.5 rounded-full bg-[#059669]"></span> Omnichannel Webhooks · Cloud D1 Sync
            </div>
            <h2 class="text-lg font-bold tracking-tight text-gray-900">Telegram &amp; WhatsApp AI Audit Bots</h2>
            <p class="text-xs text-gray-600 leading-relaxed">
              Connect your Telegram Bot or WhatsApp Cloud webhook so every receipt message or voice note is audited via Sarvam 105B + Prism, answered with Bulbul v3 voice audio, and synced straight into your Spend Ledger.
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-2 text-[11px] font-mono">
            <span id="botEventsStat" class="px-3 py-1.5 rounded-lg bg-[#FAFAFA] border border-gray-200 text-gray-700">0 webhook events processed</span>
            <span class="px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-[#059669]">D1 Live</span>
          </div>
        </div>

        <div class="grid lg:grid-cols-12 gap-5">
          <!-- Interactive Live Bot Simulator -->
          <div class="lg:col-span-7 bg-white text-gray-900 rounded-2xl border border-gray-200 p-5 shadow-sm flex flex-col justify-between space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 pb-3">
              <div>
                <h3 class="text-sm font-bold text-gray-900">Live Bot Sandbox Simulator</h3>
                <p class="text-[11px] text-slate-400">Send a Hinglish, Marathi, or Tamil message — audits live via Sarvam AI and saves to D1.</p>
              </div>
              <select id="botSimPlatform" class="rounded-lg bg-white border border-gray-300 px-2.5 py-1.5 text-xs text-gray-900 font-semibold">
                <option value="whatsapp">WhatsApp</option>
                <option value="telegram">Telegram</option>
              </select>
            </div>

            <div class="flex flex-wrap gap-1.5">
              <button type="button" class="bot-sim-chip px-2.5 py-1.5 rounded-lg bg-[#FAFAFA] hover:bg-gray-100 border border-gray-200 text-[11px] text-gray-700 transition">Paid 2450 at Cafe Goodluck with 10% service charge</button>
              <button type="button" class="bot-sim-chip px-2.5 py-1.5 rounded-lg bg-[#FAFAFA] hover:bg-gray-100 border border-gray-200 text-[11px] text-gray-700 transition">Apollo Pharmacy bill ₹1,890 duplicate strip charge — 80D eligible?</button>
              <button type="button" class="bot-sim-chip px-2.5 py-1.5 rounded-lg bg-[#FAFAFA] hover:bg-gray-100 border border-gray-200 text-[11px] text-gray-700 transition">Zomato Gold renewal ₹999 double charged on HDFC card</button>
            </div>

            <div id="botSimFeed" class="space-y-2.5 min-h-[180px] max-h-72 overflow-y-auto pr-1">
              <div class="p-3 rounded-xl bg-[#FAFAFA] border border-gray-200 text-xs text-gray-600">
                Click a sample message above or type your own bill message to watch Lekha Bot audit it live, speak the Bulbul v3 reply, and append it to your Spend Ledger.
              </div>
            </div>

            <div class="flex gap-2">
              <input id="botSimInput" type="text" placeholder="Type a WhatsApp or Telegram bill message..." class="flex-1 rounded-xl bg-white border border-gray-300 px-3.5 py-2.5 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#059669]" />
              <button id="botSimSendBtn" type="button" class="px-4 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold shrink-0 transition">Simulate Bot</button>
            </div>
          </div>

          <!-- Real Webhook & Token Config Cards -->
          <div class="lg:col-span-5 space-y-4">
            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3.5">
              <div class="flex items-center justify-between">
                <h3 class="text-sm font-bold text-slate-900">Telegram Bot Webhook</h3>
                <span class="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">READY</span>
              </div>
              <div>
                <label class="block text-[11px] font-medium text-slate-500 mb-1">Your Dedicated Webhook URL</label>
                <div class="flex gap-1.5">
                  <input id="tgWebhookUrl" readonly class="flex-1 rounded-xl bg-slate-50 border border-slate-300 px-3 py-2 text-[11px] font-mono text-slate-700" value="Loading..." />
                  <button id="copyTgWebhookBtn" type="button" class="px-3 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-semibold">Copy</button>
                </div>
              </div>
              <div>
                <label class="block text-[11px] font-medium text-slate-500 mb-1">Telegram Bot Token (from @BotFather)</label>
                <input id="tgBotToken" type="password" placeholder="123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-mono" />
              </div>
              <div>
                <label class="block text-[11px] font-medium text-slate-500 mb-1">Default Chat ID (Optional)</label>
                <input id="tgChatId" placeholder="e.g. 987654321" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-mono" />
              </div>
              <button id="saveTgBotBtn" type="button" class="w-full py-2 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold transition">Save Telegram Integration</button>
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
              <div class="flex items-center justify-between">
                <h3 class="text-sm font-bold text-slate-900">WhatsApp Cloud API</h3>
                <span class="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">META CLOUD</span>
              </div>
              <p class="text-xs text-slate-500">Connect a Meta WhatsApp Business Phone Number ID to route forwarded receipts directly into your Lekha D1 ledger.</p>
              <input id="waTokenInput" type="password" placeholder="Meta Permanent Access Token" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-mono" />
              <input id="waPhoneIdInput" placeholder="WhatsApp Phone Number ID" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-mono" />
              <button id="saveWaBotBtn" type="button" class="w-full py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-900 text-xs font-semibold transition">Save WhatsApp Config</button>
            </div>
          </div>
        </div>
      </section>

      <!-- VIEW 9: EXPORTS & DEVELOPER API -->
      <section id="view-studio" class="hidden space-y-6">
        <!-- Banner -->
        <div class="bg-white border border-slate-200 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div class="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#059669] bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full mb-1.5">All 11 Sarvam AI Products Live</div>
            <h2 class="text-base font-bold text-slate-900">Content Studio, Cowork MCP, Samvaad Voice Agents &amp; Dictate v2</h2>
            <p class="text-xs text-slate-500 mt-0.5">Test every extended Sarvam platform integration directly from your household workspace.</p>
          </div>
          <div class="flex items-center gap-2">
            <a href="/.well-known/mcp.json" target="_blank" class="px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700 transition">MCP Manifest ↗</a>
            <a href="/openapi.json" target="_blank" class="px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700 transition">OpenAPI 3.1 ↗</a>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <!-- Card 1: Sarvam Content Studio -->
          <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-sm font-bold text-slate-900">Sarvam Content Studio</h3>
                <p class="text-xs text-slate-500">Instant Voice Cloning (<code class="font-mono text-[11px]">/voices/clone/stream</code>) &amp; Multilingual Dubbing (<code class="font-mono text-[11px]">/dubbing/jobs</code>)</p>
              </div>
              <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-[#059669] border border-emerald-200">AUDIO</span>
            </div>
            <div class="space-y-2.5">
              <label class="block text-xs font-medium text-slate-700">Refund Notice or Savings Flex Script</label>
              <textarea id="csScript" rows="3" class="w-full rounded-xl border border-slate-200 bg-[#FAFAFA] px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500">Namaste! Lekha caught an illegal 10% mandatory service charge of 295 rupees on our dinner bill. Under CCPA 2022 guidelines, service charge is strictly voluntary — please refund it.</textarea>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label class="block text-[11px] font-medium text-slate-600 mb-1">Target Indian Language</label>
                  <select id="csLang" class="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs text-slate-800">
                    <option value="hi-IN">Hindi (hi-IN)</option>
                    <option value="mr-IN">Marathi (mr-IN)</option>
                    <option value="ta-IN">Tamil (ta-IN)</option>
                    <option value="te-IN">Telugu (te-IN)</option>
                    <option value="bn-IN">Bengali (bn-IN)</option>
                    <option value="kn-IN">Kannada (kn-IN)</option>
                    <option value="gu-IN">Gujarati (gu-IN)</option>
                    <option value="en-IN">English (en-IN)</option>
                  </select>
                </div>
                <div>
                  <label class="block text-[11px] font-medium text-slate-600 mb-1">Optional Voice Sample (5–15s WAV/MP3)</label>
                  <input id="csRefAudio" type="file" accept="audio/*" class="w-full text-[11px] text-slate-600 file:mr-2 file:py-1.5 file:px-2.5 file:rounded-lg file:border file:border-slate-200 file:bg-slate-50 file:text-xs file:font-medium" />
                </div>
              </div>
              <div class="flex flex-wrap gap-2 pt-1">
                <button id="csGenBtn" type="button" class="px-3.5 py-2 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white text-xs font-semibold transition">Generate Studio Voiceover</button>
                <button id="csDubBtn" type="button" class="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold transition">Start Multilingual Dubbing Job</button>
              </div>
              <div id="csStatus" class="text-xs text-slate-500"></div>
              <audio id="csAudio" controls class="hidden w-full h-9"></audio>
              <pre id="csDubOut" class="hidden text-[11px] font-mono bg-[#FAFAFA] border border-slate-200 rounded-xl p-3 overflow-x-auto max-h-40 text-slate-700"></pre>
            </div>
          </div>

          <!-- Card 2: Sarvam Cowork MCP Server -->
          <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-sm font-bold text-slate-900">Sarvam Cowork MCP Connector</h3>
                <p class="text-xs text-slate-500">Add Lekha directly to <code class="font-mono text-[11px]">indus.sarvam.ai</code> → Connectors → Add Connector</p>
              </div>
              <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-[#059669] border border-emerald-200">MCP 2.0</span>
            </div>
            <div class="flex items-center gap-2 bg-[#FAFAFA] border border-slate-200 rounded-xl px-3 py-2">
              <code id="mcpUrlText" class="text-xs font-mono text-slate-800 truncate flex-1">https://lekha.ranjeetrdhumal.workers.dev/mcp</code>
              <button id="copyMcpBtn" type="button" class="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-[11px] font-semibold text-slate-700">Copy</button>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <select id="mcpToolSelect" class="flex-1 min-w-[180px] rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs text-slate-800">
                <option value="tools/list">tools/list — Discover all 6 Cowork MCP tools</option>
                <option value="lekha_savings_summary">tools/call — lekha_savings_summary</option>
                <option value="lekha_list_bills">tools/call — lekha_list_bills</option>
                <option value="lekha_draft_refund_notice">tools/call — lekha_draft_refund_notice (Hindi)</option>
              </select>
              <button id="mcpRunBtn" type="button" class="px-3.5 py-2 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white text-xs font-semibold transition">Test Live MCP Call</button>
            </div>
            <pre id="mcpOut" class="text-[11px] font-mono bg-[#FAFAFA] border border-slate-200 rounded-xl p-3 overflow-x-auto max-h-56 text-slate-700">Click "Test Live MCP Call" to invoke POST /mcp directly.</pre>
          </div>
        </div>

        <!-- Card 3: Samvaad Voice Agents & Dictate v2 -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-3.5">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-sm font-bold text-slate-900">Sarvam Voice Agents (Samvaad)</h3>
                <p class="text-xs text-slate-500">Outbound &amp; web refund calling agent (<code class="font-mono text-[11px]">sarvam-105b-conversations</code> + live D1 tools)</p>
              </div>
              <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-[#059669] border border-emerald-200">SAMVAAD</span>
            </div>
            <div class="flex flex-wrap gap-2">
              <button id="vaSpecBtn" type="button" class="px-3.5 py-2 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white text-xs font-semibold transition">Load Samvaad Agent Spec</button>
              <button id="vaToolBtn" type="button" class="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold transition">Test CCPA Tool Webhook</button>
            </div>
            <pre id="vaOut" class="text-[11px] font-mono bg-[#FAFAFA] border border-slate-200 rounded-xl p-3 overflow-x-auto max-h-52 text-slate-700">Load your live Samvaad telephony/web calling agent config or test its CCPA webhook tool.</pre>
          </div>

          <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-sm font-bold text-slate-900">Sarvam Dictate v2 Pipeline</h3>
                <p class="text-xs text-slate-500">Long-form voice-note receipt dictation with job polling &amp; WebSocket support</p>
              </div>
              <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-[#059669] border border-emerald-200">DICTATE v2</span>
            </div>
            <div class="space-y-2 text-xs text-slate-600 bg-[#FAFAFA] border border-slate-200 rounded-xl p-3.5">
              <div><span class="font-semibold text-slate-800">Async Jobs API:</span> <code class="font-mono text-[11px]">POST https://api.sarvam.ai/v2/dictate/jobs</code></div>
              <div><span class="font-semibold text-slate-800">Job Polling:</span> <code class="font-mono text-[11px]">GET /api/dictate/:jobId</code></div>
              <div><span class="font-semibold text-slate-800">Live Streaming:</span> <code class="font-mono text-[11px]">wss://api.sarvam.ai/v2/dictate/ws</code></div>
              <div><span class="font-semibold text-slate-800">Instant Fallback:</span> <code class="font-mono text-[11px]">saaras:v4</code> for short browser clips</div>
            </div>
            <button type="button" onclick="switchView('auditor')" class="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold transition">Open Bill Auditor &amp; Voice Dictation →</button>
          </div>
        </div>
      </section>

      <section id="view-exports" class="hidden space-y-5">
        <div class="grid md:grid-cols-2 gap-5">
          <div class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <h2 class="text-sm font-bold text-slate-900">Executive Exports &amp; Tax Reports</h2>
                <p class="text-xs text-slate-500 mt-0.5">Download your full D1 Spend Ledger or print a clean CA-ready audit summary.</p>
              </div>
            </div>
            <div class="grid sm:grid-cols-2 gap-3 pt-1">
              <a href="/api/export/csv" download="lekha-ledger.csv" class="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold transition">
                <i data-lucide="download" class="w-4 h-4"></i> Export Ledger CSV
              </a>
              <button id="printExecutiveBtn" type="button" class="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-900 text-xs font-semibold transition">
                <i data-lucide="printer" class="w-4 h-4"></i> Print Audit Report
              </button>
            </div>
          </div>

          <div class="bg-white text-gray-900 rounded-2xl border border-gray-200 p-6 shadow-sm space-y-3">
            <div class="text-[10px] font-mono uppercase tracking-widest text-[#059669]">Quickstart · REST API</div>
            <h3 class="text-sm font-bold">Programmatic Receipt Auditing</h3>
            <pre id="apiCurlSnippet" class="p-3 rounded-xl bg-[#FAFAFA] border border-gray-200 text-[11px] font-mono text-gray-800 overflow-x-auto">curl -X POST https://lekha.ranjeetrdhumal.workers.dev/api/audit \
  -H "Authorization: Bearer lk_live_YOUR_KEY" \
  -F "text=Paid 2450 at Cafe Goodluck with 10% service charge"</pre>
            <button id="copyCurlBtn" type="button" class="px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-900 text-xs font-semibold transition">Copy cURL</button>
          </div>
        </div>

        <div class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 class="text-sm font-bold text-slate-900">Live Developer API Keys</h3>
              <p class="text-xs text-slate-500">Keys are SHA-256 hashed in Cloudflare D1. Plaintext tokens are shown once upon creation.</p>
            </div>
            <div class="flex items-center gap-2">
              <input id="newApiKeyName" placeholder="Key label (e.g. Zapier / n8n)" class="rounded-xl border border-slate-300 px-3 py-2 text-xs w-52" />
              <button id="createApiKeyBtn" type="button" class="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold transition">Create API Key</button>
            </div>
          </div>

          <div id="newApiKeyReveal" class="hidden p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2">
            <div class="text-xs font-bold text-emerald-900">Copy your new API key now — it will not be shown again:</div>
            <div class="flex items-center gap-2">
              <code id="newApiKeyValue" class="flex-1 p-2 rounded-lg bg-white border border-emerald-300 font-mono text-xs text-emerald-950 break-all"></code>
              <button id="copyNewApiKeyBtn" type="button" class="px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold">Copy Key</button>
            </div>
          </div>

          <div id="apiKeysList" class="divide-y divide-slate-100"></div>
        </div>
      </section>
    </main>
  </div>
</div>

<!-- Toast Stack -->
<div id="toastStack" class="fixed top-4 right-4 z-50 space-y-2 pointer-events-none"></div>

<!-- Savings Flex Card Modal (1080x1080 Canvas) -->
<div id="flexCardModal" class="hidden fixed inset-0 z-50 bg-gray-900/30 backdrop-blur-sm flex items-center justify-center p-4">
  <div class="bg-white border border-gray-200 rounded-3xl max-w-lg w-full p-5 space-y-4 text-gray-900 shadow-xl">
    <div class="flex items-center justify-between">
      <div>
        <h3 class="text-sm font-bold">Lekha Savings Flex Card (1080×1080)</h3>
        <p class="text-[11px] text-slate-400">Ready for WhatsApp Status, Instagram &amp; X</p>
      </div>
      <button id="closeFlexCardBtn" class="px-2.5 py-1 rounded-lg bg-gray-100 hover:bg-gray-200 text-xs text-gray-700">Close</button>
    </div>
    <div class="flex justify-center">
      <canvas id="savingsFlexCanvas" width="1080" height="1080" class="w-full max-w-[380px] aspect-square rounded-2xl border border-white/10 shadow-xl"></canvas>
    </div>
    <div class="flex items-center justify-end gap-2">
      <button id="shareFlexPngBtn" class="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-900 text-xs font-semibold transition">Share</button>
      <button id="downloadFlexPngBtn" class="px-4 py-2 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold transition">Download PNG</button>
    </div>
  </div>
</div>

<script>
const PRESETS = {
  cafe: \`SHARMA SUPERMARKET & CAFE, PUNE
Bill No: SSC-9921  Date: 2026-12-24
---------------------------------------
1. Artisanal Cold Brew x 2       540.00
2. Imported Olive Oil 500ml      899.00
3. Organic Chia Seeds 250g       380.00
4. Staff Welfare / Service Chg   182.00  (10% optional)
5. Convenience Packaging Fee      65.00
6. Duplicate: Organic Chia Seeds 380.00
---------------------------------------
Subtotal:                       2446.00
GST 18%:                         440.28
GRAND TOTAL:                    2886.28 INR\`,
  ott: \`HDFC CREDIT CARD RECURRING STATEMENT — DEC 2026
Date: 2026-12-20
---------------------------------------
1. StreamMax Ultra 4K Auto-Renew   649.00
2. StreamMax Add-On Sports Pack    299.00 (Unused 4 months)
3. CloudVault 2TB Legacy Plan      749.00 (Using only 42GB)
4. FitPulse Pro Membership        1299.00 (Auto-renewed)
5. Broadband Speed Booster Fee     199.00 (Unrequested VAS)
---------------------------------------
TOTAL RECURRING CHARGES:          3195.00 INR\`,
  medical: \`CITYCARE CLINIC & PHARMACY, BAVDHAN PUNE
Invoice: CC-4418  Date: 2026-12-22
---------------------------------------
1. Consultation Fee                600.00
2. Branded Multivitamin Strip      480.00 (Generic Jan Aushadhi eq. ₹95)
3. Disposable Gown & PPE Kit       350.00 (OPD visit - not used)
4. Biomedical Handling Surcharge   150.00
5. Complete Blood Count (CBC)      550.00
---------------------------------------
GRAND TOTAL:                      2130.00 INR\`
};

let currentUser = null;
let bills = [];
let budgets = [];
let coachHistory = [];
let categoryChart = null;
let coachRecorder = null;
let coachChunks = [];
let dictateRecorder = null;
let dictateChunks = [];

const VIEW_META = {
  dashboard: ["Overview Dashboard", "Cloud-synced household spend intelligence & leak recovery"],
  recovery: ["Recovery Autopilot & Family Guard", "Annotated receipts, ₹ recovered pipeline, NCH 1915 dossiers & cloned-voice family alerts"],
  auditor: ["Bill Auditor & Voice Dictation", "All 11 Sarvam AI products chained in one live pipeline"],
  ledger: ["Spend Ledger", "Your D1-persisted bills with semantic search & CSV export"],
  subscriptions: ["Subscriptions & Trap Radar", "Track recurring Indian memberships and flag silent renewals"],
  budgets: ["Budgets & Savings Goals", "Track category burn & monthly savings targets"],
  disputes: ["Dispute Center", "Localized refund drafts & live AI merchant negotiation simulator"],
  coach: ["Voice Finance Coach", "Multilingual ledger & budget coaching persisted in D1"],
  bots: ["Bots & Channels Hub", "Connect Telegram & WhatsApp webhooks or test the live bot sandbox"],
  studio: ["Studio & Cowork (11/11 Sarvam)", "Content Studio voice cloning & dubbing, Cowork MCP server, Samvaad Voice Agents & Dictate v2"],
  exports: ["Exports & Developer API", "Download CSV ledgers, print executive reports, and manage live API keys"]
};

function switchView(view) {
  document.querySelectorAll("main > section").forEach((s) => s.classList.add("hidden"));
  document.getElementById("view-" + view).classList.remove("hidden");
  document.querySelectorAll(".nav-item").forEach((b) => b.classList.toggle("active", b.dataset.view === view));
  document.getElementById("pageTitle").textContent = VIEW_META[view][0];
  document.getElementById("pageSubtitle").textContent = VIEW_META[view][1];
  if (view === "dashboard") renderCategoryChart();
  if (view === "recovery" && typeof loadV3Recovery === "function") loadV3Recovery();
}
window.switchView = switchView;
document.querySelectorAll(".nav-item").forEach((b) => { b.onclick = () => switchView(b.dataset.view); });

function inr(n) { return "₹" + Math.round(Number(n || 0)).toLocaleString("en-IN"); }

async function boot() {
  const resp = await fetch("/api/me");
  if (!resp.ok) { window.location.href = "/login"; return; }
  const data = await resp.json();
  currentUser = data.user;
  bills = data.bills || [];
  budgets = data.budgets || [];
  coachHistory = data.coach_messages || [];

  document.getElementById("userName").textContent = currentUser.name;
  document.getElementById("userEmail").textContent = currentUser.email;
  document.getElementById("userPlan").textContent = currentUser.plan || "Free";
  document.getElementById("globalLang").value = currentUser.preferred_lang || "hi-IN";
  document.getElementById("goalInput").value = currentUser.monthly_savings_goal || 3000;
  refreshAll();
}

function refreshAll() {
  const totalSpend = bills.reduce((s, b) => s + Number(b.total_inr || 0), 0);
  const totalRec = bills.reduce((s, b) => s + Number(b.recoverable_inr || 0), 0);
  const monthlySave = bills.reduce((s, b) => s + Number(b.estimated_monthly_savings_inr || 0), 0);
  const taxBills = bills.filter((b) => b.prism_scores?.answers?.tax_deductible_business_expense?.choice === "yes");
  const disputeBills = bills.filter((b) => b.recoverable_inr > 0 || b.dispute_message);

  document.getElementById("navLedgerCount").textContent = bills.length;
  document.getElementById("navDisputeCount").textContent = disputeBills.length;
  document.getElementById("kpiTotalSpend").textContent = inr(totalSpend);
  document.getElementById("kpiBillCount").textContent = bills.length + " bills in D1";
  document.getElementById("kpiRecoverable").textContent = inr(totalRec);
  document.getElementById("kpiAnnualSavings").textContent = inr(monthlySave * 12);
  document.getElementById("kpiGoalStatus").textContent = inr(monthlySave) + "/mo vs " + inr(currentUser?.monthly_savings_goal || 3000) + " goal";
  document.getElementById("kpiTaxCount").textContent = taxBills.length;

  renderBudgetBars();
  renderRecentBills();
  renderCategoryChart();
  renderLedgerTable();
  renderBudgetEditor();
  renderDisputes();
  renderCoachHistory();
}

function renderBudgetBars() {
  const spent = {};
  bills.forEach((b) => { spent[b.category] = (spent[b.category] || 0) + Number(b.total_inr || 0); });
  const wrap = document.getElementById("dashboardBudgetBars");
  wrap.innerHTML = budgets.map((bg) => {
    const s = spent[bg.category] || 0;
    const pct = Math.min(100, Math.round((s / Math.max(1, bg.monthly_limit_inr)) * 100));
    const over = s > bg.monthly_limit_inr;
    return \`<div class="space-y-1">
      <div class="flex justify-between text-xs">
        <span class="font-medium text-slate-700">\${bg.category}</span>
        <span class="font-mono \${over ? "text-rose-600 font-bold" : "text-slate-600"}">\${inr(s)} / \${inr(bg.monthly_limit_inr)} \${over ? "⚠️ Over" : ""}</span>
      </div>
      <div class="h-2 rounded-full bg-slate-100 overflow-hidden">
        <div class="h-full rounded-full \${over ? "bg-rose-500" : "bg-indigo-500"}" style="width:\${pct}%"></div>
      </div>
    </div>\`;
  }).join("");
}

function renderBudgetEditor() {
  const wrap = document.getElementById("budgetEditorList");
  wrap.innerHTML = budgets.map((bg) => \`
    <div class="flex items-center justify-between gap-3">
      <span class="text-xs font-semibold text-slate-700 w-32">\${bg.category}</span>
      <input type="number" value="\${bg.monthly_limit_inr}" onchange="updateBudget('\${bg.category}', this.value)" class="flex-1 rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-mono" />
    </div>\`).join("");
}
window.updateBudget = async (category, limit) => {
  const resp = await fetch("/api/budgets", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ category, monthly_limit_inr: Number(limit) })
  });
  if (resp.ok) {
    const found = budgets.find((b) => b.category === category);
    if (found) found.monthly_limit_inr = Number(limit);
    refreshAll();
  }
};

function renderCategoryChart() {
  const catMap = {};
  bills.forEach((b) => { catMap[b.category || "Other"] = (catMap[b.category || "Other"] || 0) + Number(b.total_inr || 0); });
  const ctx = document.getElementById("categoryChart");
  if (categoryChart) categoryChart.destroy();
  categoryChart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: Object.keys(catMap),
      datasets: [{ data: Object.values(catMap), backgroundColor: ["#4f46e5", "#f59e0b", "#10b981", "#ec4899", "#06b6d4", "#8b5cf6"], borderWidth: 0 }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: "right", labels: { boxWidth: 10, font: { size: 11 } } } } }
  });
}

function renderRecentBills() {
  const tbody = document.getElementById("recentBillsBody");
  tbody.innerHTML = bills.slice(0, 5).map((b) => {
    const p = b.prism_scores?.answers?.possible_overcharge_or_junk_fee;
    const pct = p?.probabilities?.yes != null ? Math.round(p.probabilities.yes * 100) + "%" : "—";
    const isYes = p?.choice === "yes";
    return \`<tr class="hover:bg-slate-50">
      <td class="px-5 py-3 font-medium text-slate-900">\${b.merchant}</td>
      <td class="px-5 py-3"><span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700">\${b.category}</span></td>
      <td class="px-5 py-3"><span class="px-2 py-0.5 rounded font-semibold \${isYes ? "bg-rose-50 text-rose-700" : "bg-emerald-50 text-emerald-700"}">\${isYes ? "Leak " + pct : "Clean"}</span></td>
      <td class="px-5 py-3 text-right font-mono font-semibold">\${inr(b.total_inr)}</td>
      <td class="px-5 py-3 text-right font-mono font-semibold text-rose-600">\${b.recoverable_inr ? inr(b.recoverable_inr) : "—"}</td>
      <td class="px-5 py-3 text-right"><button onclick="inspectBill('\${b.id}')" class="text-indigo-600 hover:underline font-medium">Inspect</button></td>
    </tr>\`;
  }).join("") || '<tr><td colspan="6" class="px-5 py-8 text-center text-slate-400">No bills yet.</td></tr>';
}

function renderLedgerTable() {
  const q = document.getElementById("ledgerSearch").value.toLowerCase();
  const cat = document.getElementById("ledgerCatFilter").value;
  const onlyLeaks = document.getElementById("ledgerOnlyLeaks").checked;
  const filtered = bills.filter((b) => {
    if (cat !== "ALL" && b.category !== cat) return false;
    if (onlyLeaks && !(b.recoverable_inr > 0 || (b.flags && b.flags.length))) return false;
    if (q && !b.merchant.toLowerCase().includes(q) && !(b.flags || []).join(" ").toLowerCase().includes(q)) return false;
    return true;
  });
  document.getElementById("ledgerTableBody").innerHTML = filtered.map((b) => \`
    <tr class="hover:bg-slate-50">
      <td class="px-5 py-3 font-mono text-slate-500">\${b.date || "—"}</td>
      <td class="px-5 py-3 font-semibold text-slate-900">\${b.merchant}</td>
      <td class="px-5 py-3"><span class="px-2 py-0.5 rounded bg-slate-100">\${b.category}</span></td>
      <td class="px-5 py-3 text-rose-700">\${(b.flags || []).length} flags</td>
      <td class="px-5 py-3 text-right font-mono font-semibold">\${inr(b.total_inr)}</td>
      <td class="px-5 py-3 text-right font-mono font-semibold text-rose-600">\${inr(b.recoverable_inr)}</td>
      <td class="px-5 py-3 text-right space-x-2">
        <button onclick="inspectBill('\${b.id}')" class="text-indigo-600 hover:underline font-medium">View</button>
        <button onclick="deleteBill('\${b.id}')" class="text-slate-400 hover:text-rose-600">Delete</button>
      </td>
    </tr>\`).join("") || '<tr><td colspan="7" class="px-5 py-8 text-center text-slate-400">No matching bills.</td></tr>';
}

function renderDisputes() {
  const list = bills.filter((b) => b.recoverable_inr > 0 || b.dispute_message);
  const negSel = document.getElementById("negBillSelect");
  if (negSel) {
    const prev = negSel.value;
    const pool = list.length ? list : bills;
    negSel.innerHTML = pool.length
      ? pool.map((b) => \`<option value="\${b.id}">\${b.merchant} — \${inr(b.recoverable_inr || b.total_inr)} (\${b.category})</option>\`).join("")
      : '<option value="">No bills audited yet</option>';
    if (prev && pool.some((b) => String(b.id) === String(prev))) negSel.value = prev;
  }
  document.getElementById("disputeTotalBadge").textContent = inr(list.reduce((s, b) => s + Number(b.recoverable_inr || 0), 0)) + " Recoverable";
  document.getElementById("disputeCards").innerHTML = list.map((b) => \`
    <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between space-y-3">
      <div>
        <div class="flex items-start justify-between gap-2">
          <div>
            <div class="text-xs text-slate-500">\${b.date} · \${b.category}</div>
            <h3 class="font-bold text-slate-900">\${b.merchant}</h3>
          </div>
          <span class="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 font-mono text-xs font-bold">\${inr(b.recoverable_inr)}</span>
        </div>
        <p id="disp-msg-\${b.id}" class="mt-3 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 whitespace-pre-wrap">\${b.dispute_message || "Flagged overcharge detected."}</p>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
        <select onchange="updateDisputeStatus('\${b.id}', this.value)" class="text-xs rounded-lg border border-slate-300 px-2 py-1 bg-white">
          <option \${b.dispute_status === "Draft" ? "selected" : ""}>Draft</option>
          <option \${b.dispute_status === "Sent" ? "selected" : ""}>Sent</option>
          <option \${b.dispute_status === "Refunded" ? "selected" : ""}>Refunded</option>
        </select>
        <div class="flex items-center gap-1.5">
          <button onclick="translateDispute('\${b.id}')" class="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-xs font-semibold">Translate (Mayura)</button>
          <button onclick="copyDispute('\${b.id}')" class="px-2.5 py-1 rounded-lg border border-slate-300 hover:bg-slate-50 text-xs font-semibold">Copy</button>
          <a href="https://wa.me/?text=\${encodeURIComponent(b.dispute_message || "")}" target="_blank" class="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold">WhatsApp</a>
        </div>
      </div>
    </div>\`).join("") || '<div class="col-span-2 bg-white rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">No disputes yet.</div>';
}

window.updateDisputeStatus = async (id, status) => {
  await fetch("/api/bills/" + id, {
    method: "PATCH",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ dispute_status: status })
  });
  const b = bills.find((x) => x.id === id);
  if (b) b.dispute_status = status;
};
window.copyDispute = (id) => { navigator.clipboard.writeText(document.getElementById("disp-msg-" + id)?.textContent || ""); };
window.translateDispute = async (id) => {
  const b = bills.find((x) => x.id === id);
  if (!b) return;
  const el = document.getElementById("disp-msg-" + id);
  el.textContent = "Translating via Sarvam Mayura...";
  const resp = await fetch("/api/translate", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ text: b.dispute_message, language: document.getElementById("globalLang").value })
  });
  const data = await resp.json();
  el.textContent = data.translated || b.dispute_message;
};
window.deleteBill = async (id) => {
  await fetch("/api/bills/" + id, { method: "DELETE" });
  bills = bills.filter((b) => b.id !== id);
  refreshAll();
};
window.inspectBill = (id) => {
  const b = bills.find((x) => x.id === id);
  if (!b) return;
  switchView("auditor");
  renderAuditPanel({ audit: b, prism_scores: b.prism_scores, localized_summary: b.localized_summary, detected_lang: b.detected_lang, audio_b64: b.audio_b64 || null });
};

function renderAuditPanel(data) {
  document.getElementById("auditEmpty").classList.add("hidden");
  document.getElementById("auditResultWrap").classList.remove("hidden");
  const a = data.audit || {};
  document.getElementById("resCategory").textContent = a.category || "Audit";
  document.getElementById("resDetectedLang").textContent = "LID: " + (data.detected_lang || "en-IN");
  document.getElementById("resMerchant").textContent = a.merchant || "Audited Bill";
  document.getElementById("resTotal").textContent = inr(a.total_inr);
  document.getElementById("resRecoverable").textContent = a.recoverable_inr ? "Recoverable leak: " + inr(a.recoverable_inr) : "Clean bill";

  const answers = data.prism_scores?.answers || {};
  const labels = {
    possible_overcharge_or_junk_fee: "Junk Fee / Leak",
    recurring_subscription_leak: "Recurring Leak",
    discretionary_spend: "Discretionary",
    tax_deductible_business_expense: "80D / GST Tax"
  };
  document.getElementById("prismBars").innerHTML = Object.entries(labels).map(([k, label]) => {
    const ans = answers[k];
    const pct = ans?.probabilities?.yes != null ? Math.round(ans.probabilities.yes * 100) + "%" : "";
    const isYes = ans?.choice === "yes";
    return \`<div class="p-2.5 rounded-xl border \${isYes ? "bg-amber-50 border-amber-200" : "bg-slate-50 border-slate-200"}">
      <div class="text-[10px] text-slate-600">\${label}</div>
      <div class="text-xs font-bold mt-0.5 \${isYes ? "text-amber-900" : "text-slate-800"}">\${ans?.choice ? ans.choice.toUpperCase() : "—"} \${pct}</div>
    </div>\`;
  }).join("");

  document.getElementById("resSummary").textContent = data.localized_summary || a.short_spoken_summary_en || "";
  const audioEl = document.getElementById("resAudio");
  if (data.audio_b64) { audioEl.src = "data:audio/wav;base64," + data.audio_b64; audioEl.classList.remove("hidden"); }
  else { audioEl.classList.add("hidden"); }

  document.getElementById("resFlags").innerHTML = (a.flags || []).map((f) => \`<li class="p-2 rounded-lg bg-rose-50 border border-rose-100">• \${f}</li>\`).join("") || '<li class="text-slate-500">No suspicious charges.</li>';
  document.getElementById("resItems").innerHTML = (a.line_items || []).map((it) => \`<div class="py-2 flex items-center justify-between gap-2"><span>\${it.item}</span><div class="flex items-center gap-2"><span class="px-1.5 py-0.5 rounded text-[10px] \${it.flag && it.flag !== "ok" ? "bg-rose-100 text-rose-800 font-semibold" : "bg-slate-100 text-slate-600"}">\${it.flag || "ok"}</span><span class="font-mono font-semibold">\${inr(it.amount_inr)}</span></div></div>\`).join("");
  document.getElementById("resActions").innerHTML = (a.savings_actions || []).map((s) => \`<li>\${s}</li>\`).join("");
}

document.querySelectorAll(".preset-btn").forEach((b) => { b.onclick = () => { document.getElementById("billText").value = PRESETS[b.dataset.preset]; }; });
document.getElementById("fileInput").onchange = (e) => {
  const f = e.target.files[0];
  document.getElementById("fileLabel").textContent = f ? "Selected: " + f.name : "Drop receipt photo / PDF (Document AI)";
};

document.getElementById("auditBtn").onclick = async () => {
  const file = document.getElementById("fileInput").files[0];
  const text = document.getElementById("billText").value.trim();
  if (!file && !text) { alert("Upload a receipt, dictate an expense, or pick a preset first."); return; }
  const btn = document.getElementById("auditBtn");
  const pipe = document.getElementById("pipelineSteps");
  btn.disabled = true;
  pipe.classList.remove("hidden");
  pipe.textContent = "⏳ Document AI → Text LID → 4-Axis Prism → Sarvam 105B → Mayura → Bulbul → Saving to D1...";
  try {
    const fd = new FormData();
    if (file) fd.append("file", file);
    fd.append("bill_text", text);
    fd.append("language", document.getElementById("globalLang").value);
    fd.append("generate_audio", document.getElementById("audioCheck").checked ? "1" : "0");
    const resp = await fetch("/api/audit", { method: "POST", body: fd });
    const data = await resp.json();
    if (!resp.ok) throw new Error(data.error || "Audit failed");
    bills.unshift(data.saved_bill);
    refreshAll();
    renderAuditPanel(data);
    pipe.textContent = "✅ Audited & saved to Cloudflare D1!";
  } catch (err) {
    pipe.textContent = "❌ " + err.message;
  } finally { btn.disabled = false; }
};

// Voice Expense Dictation (Saaras v4 -> Audit -> D1)
document.getElementById("dictateBtn").onclick = async () => {
  const btn = document.getElementById("dictateBtn");
  const st = document.getElementById("dictateStatus");
  if (dictateRecorder && dictateRecorder.state === "recording") {
    dictateRecorder.stop();
    btn.textContent = "🎙️ Dictate Expense";
    return;
  }
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  dictateChunks = [];
  dictateRecorder = new MediaRecorder(stream);
  dictateRecorder.ondataavailable = (e) => { if (e.data.size > 0) dictateChunks.push(e.data); };
  dictateRecorder.onstop = async () => {
    stream.getTracks().forEach((t) => t.stop());
    st.classList.remove("hidden");
    st.textContent = "⏳ Transcribing with Saaras v4 & structuring into D1...";
    const fd = new FormData();
    fd.append("audio", new Blob(dictateChunks, { type: "audio/webm" }), "expense.webm");
    fd.append("language", document.getElementById("globalLang").value);
    const resp = await fetch("/api/dictate", { method: "POST", body: fd });
    const data = await resp.json();
    if (resp.ok) {
      document.getElementById("billText").value = data.transcript || "";
      bills.unshift(data.saved_bill);
      refreshAll();
      renderAuditPanel(data);
      st.textContent = "✅ Dictated & saved: " + (data.transcript || "");
    } else {
      st.textContent = "❌ " + (data.error || "Dictation failed");
    }
  };
  dictateRecorder.start();
  btn.textContent = "⏹ Stop Dictating";
  st.classList.remove("hidden");
  st.textContent = "🎙️ Listening... speak any cash or UPI expense in Hindi, Marathi, Tamil, Hinglish, or English.";
};

// Profile & Logout
document.getElementById("saveProfileBtn").onclick = async () => {
  const goal = Number(document.getElementById("goalInput").value || 3000);
  const lang = document.getElementById("globalLang").value;
  await fetch("/api/profile", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ monthly_savings_goal: goal, preferred_lang: lang })
  });
  currentUser.monthly_savings_goal = goal;
  currentUser.preferred_lang = lang;
  refreshAll();
  const msg = document.getElementById("profileSavedMsg");
  msg.classList.remove("hidden");
  setTimeout(() => msg.classList.add("hidden"), 2500);
};
document.getElementById("logoutBtn").onclick = async () => {
  await fetch("/api/auth/logout", { method: "POST" });
  window.location.href = "/";
};

// Ledger filters & CSV
["ledgerSearch", "ledgerCatFilter", "ledgerOnlyLeaks"].forEach((id) => { document.getElementById(id).oninput = renderLedgerTable; });
document.getElementById("exportCsvBtn").onclick = () => {
  const rows = [["Date", "Merchant", "Category", "Total_INR", "Recoverable_INR", "Flags"]];
  bills.forEach((b) => rows.push([b.date, b.merchant, b.category, b.total_inr, b.recoverable_inr, (b.flags || []).join(" | ")]));
  const csv = rows.map((r) => r.map((v) => '"' + String(v || "").replace(/"/g, '""') + '"').join(",")).join("\\n");
  const a = document.createElement("a");
  a.href = "data:text/csv;charset=utf-8," + encodeURIComponent(csv);
  a.download = "lekha-cloud-ledger.csv";
  a.click();
};

// Voice Coach
function renderCoachHistory() {
  const box = document.getElementById("coachMessages");
  if (!coachHistory.length) {
    box.innerHTML = '<div class="text-xs text-slate-500 text-center py-8">Ask about your D1 bills, budgets, or tax deductions in any Indian language.</div>';
    return;
  }
  box.innerHTML = coachHistory.map((m) => \`
    <div class="\${m.role === "user" ? "ml-auto max-w-[80%] bg-indigo-600 text-white rounded-2xl px-4 py-2.5 text-xs" : "mr-auto max-w-[85%] bg-white border border-slate-200 text-slate-800 rounded-2xl px-4 py-3 text-xs space-y-2 shadow-sm"}">
      <div class="leading-relaxed">\${m.content}</div>
      \${m.audio_b64 ? \`<audio controls class="w-full h-8" src="data:audio/wav;base64,\${m.audio_b64}"></audio>\` : ""}
    </div>\`).join("");
  box.scrollTop = box.scrollHeight;
}

async function askCoach(audioBlob = null, presetText = null) {
  const input = document.getElementById("coachInput");
  const q = presetText || input.value.trim();
  if (!audioBlob && !q) return;
  if (!audioBlob) {
    coachHistory.push({ role: "user", content: q });
    input.value = "";
  } else {
    coachHistory.push({ role: "user", content: "🎙️ Voice question sent to Saaras v4..." });
  }
  renderCoachHistory();

  const fd = new FormData();
  if (audioBlob) fd.append("audio", audioBlob, "coach.webm");
  fd.append("question", q);
  fd.append("language", document.getElementById("globalLang").value);
  const btn = document.getElementById("coachSendBtn");
  btn.disabled = true;
  try {
    const resp = await fetch("/api/coach", { method: "POST", body: fd });
    const data = await resp.json();
    if (!resp.ok) throw new Error(data.error || "Coach failed");
    const prefix = data.transcript ? \`<div class="text-[11px] text-indigo-600 font-medium mb-1">Saaras v4 (\${data.detected_lang || "auto"}): "\${data.transcript}"</div>\` : "";
    coachHistory.push({ role: "assistant", content: prefix + (data.answer || ""), audio_b64: data.audio_b64 || null });
    renderCoachHistory();
  } catch (err) {
    coachHistory.push({ role: "assistant", content: "Error: " + err.message });
    renderCoachHistory();
  } finally { btn.disabled = false; }
}

document.getElementById("coachSendBtn").onclick = () => askCoach(null);
document.getElementById("coachInput").onkeydown = (e) => { if (e.key === "Enter") askCoach(null); };
document.querySelectorAll(".coach-chip").forEach((c) => { c.onclick = () => askCoach(null, c.textContent); });
document.getElementById("coachMicBtn").onclick = async () => {
  const btn = document.getElementById("coachMicBtn");
  if (coachRecorder && coachRecorder.state === "recording") { coachRecorder.stop(); btn.textContent = "🎙️ Mic"; return; }
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  coachChunks = [];
  coachRecorder = new MediaRecorder(stream);
  coachRecorder.ondataavailable = (e) => { if (e.data.size > 0) coachChunks.push(e.data); };
  coachRecorder.onstop = () => { stream.getTracks().forEach((t) => t.stop()); askCoach(new Blob(coachChunks, { type: "audio/webm" })); };
  coachRecorder.start();
  btn.textContent = "⏹ Stop";
};

// --- 1. SEMANTIC LEDGER SEARCH (POST /api/search -> EmbeddingGemma 2) ---
async function runSemanticSearch() {
  const input = document.getElementById("semanticSearchInput");
  const box = document.getElementById("semanticSearchResults");
  const btn = document.getElementById("semanticSearchBtn");
  const query = (input?.value || "").trim();
  if (!query) { box.classList.add("hidden"); return; }
  btn.disabled = true;
  btn.textContent = "Searching...";
  box.classList.remove("hidden");
  box.innerHTML = '<div class="text-xs text-indigo-700 p-2">Embedding query via Sarvam EmbeddingGemma 2...</div>';
  try {
    const resp = await fetch("/api/search", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ query })
    });
    const data = await resp.json();
    if (!resp.ok) throw new Error(data.error || "Semantic search failed");
    const rows = data.results || [];
    if (!rows.length) {
      box.innerHTML = '<div class="text-xs text-slate-500 p-2">No semantic matches found for that query.</div>';
    } else {
      box.innerHTML = rows.map((r) => {
        const pct = Math.max(0, Math.min(100, Math.round(Number(r.score || 0) * 100)));
        return \`<div onclick="inspectBill('\${r.id}')" class="cursor-pointer flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-white border border-indigo-200 hover:border-indigo-400 transition">
          <div class="min-w-0">
            <div class="text-xs font-bold text-slate-900">\${r.merchant || "Bill"} <span class="font-normal text-slate-500">· \${r.category || ""} · \${r.date || ""}</span></div>
            <div class="text-[11px] text-slate-500">Total: <span class="font-mono font-semibold text-slate-800">\${inr(r.total_inr)}</span> · Recoverable: <span class="font-mono font-semibold text-rose-600">\${inr(r.recoverable_inr)}</span></div>
          </div>
          <span class="px-2 py-0.5 rounded-lg bg-indigo-50 text-indigo-700 font-mono text-[11px] font-bold">\${pct}% match</span>
        </div>\`;
      }).join("");
    }
  } catch (err) {
    box.innerHTML = \`<div class="text-xs text-rose-600 p-2">Search error: \${err.message}</div>\`;
  } finally {
    btn.disabled = false;
    btn.textContent = "Semantic Search";
  }
}
document.getElementById("semanticSearchBtn")?.addEventListener("click", runSemanticSearch);
document.getElementById("semanticSearchInput")?.addEventListener("keydown", (e) => { if (e.key === "Enter") runSemanticSearch(); });

// --- 2. LIVE MERCHANT NEGOTIATION ROLEPLAY (POST /api/negotiate) ---
let negRecorder = null;
let negChunks = [];
let negTurns = [];

function renderNegTurns() {
  const box = document.getElementById("negTranscriptBox");
  if (!box) return;
  if (!negTurns.length) return;
  box.innerHTML = negTurns.map((t) => {
    if (t.role === "user") {
      return \`<div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-gray-900"><span class="font-mono text-[10px] uppercase text-[#059669] block mb-0.5">You</span>\${t.text}</div>\`;
    }
    const audioTag = t.audio_b64 ? \`<audio controls autoplay class="mt-2 h-8 w-full" src="data:audio/wav;base64,\${t.audio_b64}"></audio>\` : "";
    const tipTag = t.coach_tip ? \`<div class="mt-2 p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-900">💡 <strong class="font-semibold">Coach Tip:</strong> \${t.coach_tip}</div>\` : "";
    return \`<div class="p-3 rounded-xl bg-[#FAFAFA] border border-gray-200 text-xs text-gray-900">
      <span class="font-mono text-[10px] uppercase text-amber-700 block mb-0.5">Merchant / Support Agent</span>
      <div>\${t.text}</div>
      \${tipTag}
      \${audioTag}
    </div>\`;
  }).join("");
  box.scrollTop = box.scrollHeight;
}

async function sendNegotiationTurn(audioBlob = null, presetMsg = null) {
  const billId = document.getElementById("negBillSelect")?.value;
  if (!billId) { showToast("Please audit at least one bill first to start negotiation roleplay.", "warn"); return; }
  const input = document.getElementById("negInput");
  const msg = presetMsg !== null ? presetMsg : (input?.value || "").trim();
  if (!audioBlob && !msg) return;
  if (input && presetMsg === null) input.value = "";

  const btn = document.getElementById("negSendBtn");
  btn.disabled = true;
  btn.textContent = "Negotiating...";
  negTurns.push({ role: "user", text: audioBlob ? "🎙️ [Voice negotiation turn sent...]" : msg });
  renderNegTurns();

  try {
    const fd = new FormData();
    fd.append("bill_id", billId);
    fd.append("language", document.getElementById("globalLang").value);
    if (audioBlob) fd.append("audio", audioBlob, "negotiate.webm");
    if (msg) fd.append("message", msg);
    const resp = await fetch("/api/negotiate", { method: "POST", body: fd });
    const data = await resp.json();
    if (!resp.ok) throw new Error(data.error || "Negotiation failed");
    if (data.transcript && audioBlob) {
      negTurns[negTurns.length - 1].text = \`🎙️ "\${data.transcript}"\`;
    }
    const pct = Math.max(0, Math.min(100, Math.round(Number(data.refund_likelihood_pct ?? 50))));
    const pctEl = document.getElementById("negLikelihoodPct");
    const barEl = document.getElementById("negLikelihoodBar");
    if (pctEl) pctEl.textContent = pct + "%";
    if (barEl) barEl.style.width = pct + "%";

    negTurns.push({
      role: "merchant",
      text: data.reply || "Let me check with my manager.",
      coach_tip: data.coach_tip || "",
      audio_b64: data.audio_b64 || null
    });
    renderNegTurns();
  } catch (err) {
    negTurns.push({ role: "merchant", text: "Error: " + err.message });
    renderNegTurns();
  } finally {
    btn.disabled = false;
    btn.textContent = "Negotiate →";
  }
}

document.getElementById("negSendBtn")?.addEventListener("click", () => sendNegotiationTurn(null));
document.getElementById("negInput")?.addEventListener("keydown", (e) => { if (e.key === "Enter") sendNegotiationTurn(null); });
document.querySelectorAll(".neg-chip").forEach((c) => {
  c.addEventListener("click", () => sendNegotiationTurn(null, c.textContent.trim()));
});
document.getElementById("negMicBtn")?.addEventListener("click", async () => {
  const btn = document.getElementById("negMicBtn");
  if (negRecorder && negRecorder.state === "recording") { negRecorder.stop(); btn.textContent = "🎙️ Speak"; return; }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    negChunks = [];
    negRecorder = new MediaRecorder(stream);
    negRecorder.ondataavailable = (e) => { if (e.data.size > 0) negChunks.push(e.data); };
    negRecorder.onstop = () => {
      stream.getTracks().forEach((t) => t.stop());
      sendNegotiationTurn(new Blob(negChunks, { type: "audio/webm" }), null);
    };
    negRecorder.start();
    btn.textContent = "⏹ Stop";
  } catch (err) {
    showToast("Microphone access denied: " + err.message, "error");
  }
});

// --- 3. SHAREABLE SAVINGS FLEX CARD (1080x1080 HTML5 Canvas) ---
function drawSavingsFlexCard() {
  const canvas = document.getElementById("savingsFlexCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const W = 1080, H = 1080;

  const totalLeaks = bills.reduce((s, b) => s + Number(b.recoverable_inr || 0), 0);
  const annualSavings = totalLeaks * 12;
  const billsCount = bills.length;

  // Crisp Minimal Apple/Ramp Light Editorial White Canvas
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#FAFAFA";
  ctx.fillRect(48, 48, W - 96, H - 96);
  ctx.strokeStyle = "#E5E7EB";
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 48, W - 96, H - 96);

  ctx.fillStyle = "#059669";
  ctx.fillRect(92, 92, 72, 72);
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 38px Inter, sans-serif";
  ctx.fillText("ले", 111, 141);

  ctx.fillStyle = "#111827";
  ctx.font = "800 44px Inter, sans-serif";
  ctx.fillText("LEKHA", 184, 132);
  ctx.fillStyle = "#6B7280";
  ctx.font = "600 21px JetBrains Mono, monospace";
  ctx.fillText("AI BILL AUDITOR · SAVE MORE MONEY", 184, 164);

  ctx.fillStyle = "#059669";
  ctx.font = "700 22px JetBrains Mono, monospace";
  ctx.fillText("PROJECTED ANNUAL SAVINGS", 92, 268);

  ctx.fillStyle = "#111827";
  ctx.font = "800 110px JetBrains Mono, monospace";
  ctx.fillText(inr(annualSavings), 92, 388);

  const drawStatBox = (x, y, w, h, label, value, accent) => {
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = "#E5E7EB";
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = "#6B7280";
    ctx.font = "600 21px Inter, sans-serif";
    ctx.fillText(label, x + 30, y + 48);
    ctx.fillStyle = accent;
    ctx.font = "700 54px JetBrains Mono, monospace";
    ctx.fillText(value, x + 30, y + 118);
  };
  drawStatBox(92, 448, 430, 155, "TOTAL LEAKS CAUGHT", inr(totalLeaks), "#DC2626");
  drawStatBox(558, 448, 430, 155, "BILLS AUDITED", String(billsCount), "#059669");

  ctx.fillStyle = "#374151";
  ctx.font = "700 21px JetBrains Mono, monospace";
  ctx.fillText("POWERED BY ALL 10 LIVE SARVAM AI SERVICES", 92, 678);

  const badges = [
    "Document AI", "Gemma 4 Vision", "EmbedGemma 2", "Sarvam Prism", "Sarvam 105B",
    "105B Convo", "Saaras v4", "Mayura + 22L", "Bulbul v3", "Text LID"
  ];
  badges.forEach((label, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const bx = 92 + col * 455;
    const by = 708 + row * 56;
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(bx, by, 435, 42);
    ctx.strokeStyle = "#E5E7EB";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(bx, by, 435, 42);
    ctx.fillStyle = "#065F46";
    ctx.font = "600 19px JetBrains Mono, monospace";
    ctx.fillText(\`\${String(idx + 1).padStart(2, "0")} · \${label}\`, bx + 18, by + 28);
  });

  // Footer
  ctx.fillStyle = "#6B7280";
  ctx.font = "500 20px JetBrains Mono, monospace";
  ctx.fillText("Sarvam Year-End Hackathon 2026 · Cloud D1 Verified", 92, 1010);
}

document.getElementById("openFlexCardBtn")?.addEventListener("click", () => {
  drawSavingsFlexCard();
  document.getElementById("flexCardModal")?.classList.remove("hidden");
});
document.getElementById("closeFlexCardBtn")?.addEventListener("click", () => {
  document.getElementById("flexCardModal")?.classList.add("hidden");
});
document.getElementById("downloadFlexPngBtn")?.addEventListener("click", () => {
  const canvas = document.getElementById("savingsFlexCanvas");
  if (!canvas) return;
  const a = document.createElement("a");
  a.download = "lekha-savings-flex-card.png";
  a.href = canvas.toDataURL("image/png");
  a.click();
});
document.getElementById("shareFlexPngBtn")?.addEventListener("click", async () => {
  const canvas = document.getElementById("savingsFlexCanvas");
  if (!canvas) return;
  canvas.toBlob(async (blob) => {
    if (!blob) return;
    const file = new File([blob], "lekha-savings-flex-card.png", { type: "image/png" });
    if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ title: "My Lekha Savings Flex Card", files: [file] }); return; } catch {}
    }
    const a = document.createElement("a");
    a.download = "lekha-savings-flex-card.png";
    a.href = canvas.toDataURL("image/png");
    a.click();
  });
});

// --- TOAST NOTIFICATIONS (zero browser alerts) ---
function showToast(message, tone = "success") {
  const stack = document.getElementById("toastStack");
  if (!stack) return;
  const el = document.createElement("div");
  const styles = tone === "error"
    ? "bg-white border-rose-300 text-rose-700"
    : tone === "warn"
      ? "bg-white border-amber-300 text-amber-800"
      : "bg-white border-emerald-300 text-gray-900";
  el.className = \`pointer-events-auto px-4 py-2.5 rounded-xl border text-xs font-medium shadow-xl backdrop-blur-md transition-all duration-300 \${styles}\`;
  el.textContent = message;
  stack.appendChild(el);
  setTimeout(() => { el.style.opacity = "0"; el.style.transform = "translateY(-6px)"; setTimeout(() => el.remove(), 260); }, 3200);
}

// --- 4. SUBSCRIPTIONS & TRAP RADAR (/api/subscriptions + /api/subscriptions/audit) ---
let subscriptions = [];

function renderSubscriptions() {
  const container = document.getElementById("subListContainer");
  const countBadge = document.getElementById("navSubCount");
  const countLabel = document.getElementById("subCountLabel");
  if (!container) return;
  if (countBadge) countBadge.textContent = String(subscriptions.length);
  if (countLabel) countLabel.textContent = \`\${subscriptions.length} plans\`;

  const monthlyBurn = subscriptions.reduce((sum, s) => {
    const amt = Number(s.amount_inr || 0);
    if (s.billing_cycle === "annual") return sum + amt / 12;
    if (s.billing_cycle === "quarterly") return sum + amt / 3;
    return sum + amt;
  }, 0);
  const traps = subscriptions.filter((s) => Boolean(s.leak_flag));
  const estAnnualSavings = traps.reduce((sum, s) => {
    const amt = Number(s.amount_inr || 0);
    if (s.billing_cycle === "annual") return sum + amt;
    if (s.billing_cycle === "quarterly") return sum + amt * 4;
    return sum + amt * 12;
  }, 0);

  const elM = document.getElementById("subKpiMonthly");
  const elT = document.getElementById("subKpiTraps");
  const elS = document.getElementById("subKpiAnnualSavings");
  if (elM) elM.textContent = inr(monthlyBurn);
  if (elT) elT.textContent = String(traps.length);
  if (elS) elS.textContent = inr(estAnnualSavings);

  if (!subscriptions.length) {
    container.innerHTML = '<div class="p-8 text-center text-xs text-slate-500">No recurring subscriptions tracked yet. Add one on the right.</div>';
    return;
  }

  container.innerHTML = subscriptions.map((s) => {
    const flagBadge = s.leak_flag
      ? \`<span class="inline-flex items-center px-2 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-[10px] font-semibold">\${s.leak_flag}</span>\`
      : \`<span class="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-semibold">Healthy</span>\`;
    return \`<div class="p-4 flex flex-wrap items-center justify-between gap-3 hover:bg-slate-50/80 transition">
      <div class="min-w-0 space-y-1">
        <div class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-bold text-slate-900">\${s.merchant}</span>
          <span class="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">\${s.category || "Subscriptions"}</span>
          \${flagBadge}
        </div>
        <div class="text-[11px] text-slate-500 font-mono">Cycle: \${s.billing_cycle || "monthly"} · Next renewal: \${s.next_renewal || "TBD"}</div>
      </div>
      <div class="flex items-center gap-3">
        <div class="text-right">
          <div class="font-mono text-sm font-bold text-slate-900 tabular">\${inr(s.amount_inr)}</div>
          <div class="text-[10px] text-slate-400">/\${s.billing_cycle || "mo"}</div>
        </div>
        <button onclick="deleteSubscription('\${s.id}')" class="px-2.5 py-1.5 rounded-lg border border-slate-200 hover:border-rose-300 hover:text-rose-600 text-[11px] font-semibold text-slate-500 transition">Remove</button>
      </div>
    </div>\`;
  }).join("");
}

async function loadSubscriptions() {
  try {
    const r = await fetch("/api/subscriptions");
    if (!r.ok) return;
    const data = await r.json();
    subscriptions = data.subscriptions || [];
    renderSubscriptions();
  } catch {}
}

window.deleteSubscription = async (id) => {
  try {
    const r = await fetch("/api/subscriptions/" + encodeURIComponent(id), { method: "DELETE" });
    if (!r.ok) throw new Error("Failed to remove");
    subscriptions = subscriptions.filter((s) => s.id !== id);
    renderSubscriptions();
    showToast("Subscription removed from radar.");
  } catch (err) { showToast(err.message, "error"); }
};

document.getElementById("addSubForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const payload = {
    merchant: document.getElementById("subMerchant").value.trim(),
    amount_inr: Number(document.getElementById("subAmount").value || 0),
    billing_cycle: document.getElementById("subCycle").value,
    next_renewal: document.getElementById("subRenewal").value,
    category: document.getElementById("subCategory").value,
  };
  try {
    const r = await fetch("/api/subscriptions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await r.json();
    if (!r.ok) throw new Error(data.error || "Could not save subscription");
    if (data.subscription) subscriptions.unshift(data.subscription);
    renderSubscriptions();
    e.target.reset();
    showToast("Subscription added to Trap Radar.");
  } catch (err) { showToast(err.message, "error"); }
});

document.getElementById("runSubAuditBtn")?.addEventListener("click", async () => {
  const btn = document.getElementById("runSubAuditBtn");
  const banner = document.getElementById("subAuditBanner");
  btn.disabled = true;
  const orig = btn.innerHTML;
  btn.textContent = "Auditing via Sarvam 105B + Prism...";
  try {
    const r = await fetch("/api/subscriptions/audit", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ language: document.getElementById("globalLang").value }),
    });
    const data = await r.json();
    if (!r.ok) throw new Error(data.error || "Audit failed");
    if (Array.isArray(data.subscriptions)) subscriptions = data.subscriptions;
    renderSubscriptions();
    if (banner) {
      banner.classList.remove("hidden");
      banner.innerHTML = \`<strong class="text-[#059669] font-mono uppercase text-[11px] block mb-1">Sarvam 105B + Prism Subscription Audit</strong>\${data.summary || "Audit complete."} <span class="font-mono font-bold text-[#059669] ml-1">Est. Annual Savings: \${inr(data.estimated_annual_savings_inr || 0)}</span>\`;
    }
    showToast("AI Subscription Audit completed.");
  } catch (err) {
    showToast(err.message, "error");
  } finally {
    btn.disabled = false;
    btn.innerHTML = orig;
    if (window.lucide) lucide.createIcons();
  }
});

// --- 5. BOTS & CHANNELS HUB (/api/bots + /api/bots/simulate) ---
async function loadBots() {
  try {
    const r = await fetch("/api/bots");
    if (!r.ok) return;
    const data = await r.json();
    const bots = data.bots || [];
    const tg = bots.find((b) => b.platform === "telegram") || bots[0];
    const wa = bots.find((b) => b.platform === "whatsapp");
    const totalEvents = bots.reduce((s, b) => s + Number(b.events_count || 0), 0);
    const statEl = document.getElementById("botEventsStat");
    if (statEl) statEl.textContent = \`\${totalEvents} webhook events processed\`;
    const urlEl = document.getElementById("tgWebhookUrl");
    if (urlEl) urlEl.value = (tg && tg.webhook_url) || data.webhook_url || "";
    const tgChat = document.getElementById("tgChatId");
    if (tgChat && tg && tg.chat_id) tgChat.value = tg.chat_id;
    const waPhone = document.getElementById("waPhoneIdInput");
    if (waPhone && wa && wa.chat_id) waPhone.value = wa.chat_id;
  } catch {}
}

document.getElementById("copyTgWebhookBtn")?.addEventListener("click", () => {
  const val = document.getElementById("tgWebhookUrl")?.value || "";
  if (val) { navigator.clipboard.writeText(val); showToast("Telegram webhook URL copied."); }
});

document.getElementById("saveTgBotBtn")?.addEventListener("click", async () => {
  try {
    const r = await fetch("/api/bots", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        platform: "telegram",
        bot_token: document.getElementById("tgBotToken")?.value.trim() || "",
        chat_id: document.getElementById("tgChatId")?.value.trim() || "",
        enabled: true,
      }),
    });
    const data = await r.json();
    if (!r.ok) throw new Error(data.error || "Failed to save Telegram config");
    if (data.webhook_url) document.getElementById("tgWebhookUrl").value = data.webhook_url;
    showToast("Telegram bot integration saved to D1.");
  } catch (err) { showToast(err.message, "error"); }
});

document.getElementById("saveWaBotBtn")?.addEventListener("click", async () => {
  try {
    const r = await fetch("/api/bots", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        platform: "whatsapp",
        bot_token: document.getElementById("waTokenInput")?.value.trim() || "",
        chat_id: document.getElementById("waPhoneIdInput")?.value.trim() || "",
        enabled: true,
      }),
    });
    const data = await r.json();
    if (!r.ok) throw new Error(data.error || "Failed to save WhatsApp config");
    showToast("WhatsApp Cloud config saved to D1.");
  } catch (err) { showToast(err.message, "error"); }
});

async function runBotSimulation(preset = null) {
  const input = document.getElementById("botSimInput");
  const feed = document.getElementById("botSimFeed");
  const btn = document.getElementById("botSimSendBtn");
  const platform = document.getElementById("botSimPlatform")?.value || "whatsapp";
  const message = preset !== null ? preset : (input?.value || "").trim();
  if (!message) return;
  if (input && preset === null) input.value = "";

  btn.disabled = true;
  btn.textContent = "Auditing...";
  const userBubble = \`<div class="flex justify-end"><div class="max-w-[85%] p-3 rounded-2xl rounded-tr-sm bg-emerald-50 border border-emerald-200 text-xs text-gray-900"><div class="font-mono text-[10px] uppercase text-[#059669] mb-0.5">You (\${platform})</div>\${message}</div></div>\`;
  if (feed.textContent.includes("Click a sample message")) feed.innerHTML = "";
  feed.insertAdjacentHTML("beforeend", userBubble);
  feed.scrollTop = feed.scrollHeight;

  try {
    const r = await fetch("/api/bots/simulate", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ platform, message, language: document.getElementById("globalLang").value }),
    });
    const data = await r.json();
    if (!r.ok) throw new Error(data.error || "Simulation failed");

    const b = data.parsed_bill;
    const savedTag = b ? \`<div class="mt-2 px-2.5 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-[11px] font-mono text-[#059669]">Saved to D1 Ledger: \${b.merchant || "Bill"} · Total \${inr(b.total_inr)} · Recoverable \${inr(b.recoverable_inr)}</div>\` : "";
    const audioTag = data.audio_b64 ? \`<audio controls autoplay class="mt-2 h-8 w-full" src="data:audio/wav;base64,\${data.audio_b64}"></audio>\` : "";
    feed.insertAdjacentHTML("beforeend", \`<div class="flex justify-start"><div class="max-w-[90%] p-3 rounded-2xl rounded-tl-sm bg-[#FAFAFA] border border-gray-200 text-xs text-gray-900"><div class="font-mono text-[10px] uppercase text-[#059669] mb-0.5">Lekha Bot · Sarvam AI</div><div class="whitespace-pre-wrap">\${data.reply || "Audit complete."}</div>\${savedTag}\${audioTag}</div></div>\`);
    feed.scrollTop = feed.scrollHeight;

    if (b) {
      bills.unshift(b);
      refreshAll();
    }
    if (typeof data.events_count === "number") {
      const statEl = document.getElementById("botEventsStat");
      if (statEl) statEl.textContent = \`\${data.events_count} webhook events processed\`;
    }
    showToast("Bot audited message and synced bill to Spend Ledger.");
  } catch (err) {
    feed.insertAdjacentHTML("beforeend", \`<div class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">Error: \${err.message}</div>\`);
    showToast(err.message, "error");
  } finally {
    btn.disabled = false;
    btn.textContent = "Simulate Bot";
  }
}

document.getElementById("botSimSendBtn")?.addEventListener("click", () => runBotSimulation(null));
document.getElementById("botSimInput")?.addEventListener("keydown", (e) => { if (e.key === "Enter") runBotSimulation(null); });
document.querySelectorAll(".bot-sim-chip").forEach((c) => {
  c.addEventListener("click", () => runBotSimulation(c.textContent.trim()));
});

// --- 6. EXPORTS & DEVELOPER API KEYS (/api/keys + /api/export/csv + Print) ---
let apiKeys = [];

function renderApiKeys() {
  const list = document.getElementById("apiKeysList");
  if (!list) return;
  if (!apiKeys.length) {
    list.innerHTML = '<div class="py-6 text-center text-xs text-slate-500">No API keys created yet. Mint a key above to call Lekha programmatically.</div>';
    return;
  }
  list.innerHTML = apiKeys.map((k) => \`<div class="py-3 flex flex-wrap items-center justify-between gap-3">
    <div>
      <div class="text-xs font-bold text-slate-900">\${k.name}</div>
      <div class="text-[11px] font-mono text-slate-500">\${k.key_prefix} · Created \${String(k.created_at || "").slice(0, 10)}</div>
    </div>
    <button onclick="revokeApiKey('\${k.id}')" class="px-3 py-1.5 rounded-lg border border-slate-200 hover:border-rose-300 hover:text-rose-600 text-xs font-semibold text-slate-600 transition">Revoke</button>
  </div>\`).join("");
}

async function loadApiKeys() {
  try {
    const r = await fetch("/api/keys");
    if (!r.ok) return;
    const data = await r.json();
    apiKeys = data.keys || [];
    renderApiKeys();
  } catch {}
}

window.revokeApiKey = async (id) => {
  try {
    const r = await fetch("/api/keys/" + encodeURIComponent(id), { method: "DELETE" });
    if (!r.ok) throw new Error("Failed to revoke key");
    apiKeys = apiKeys.filter((k) => k.id !== id);
    renderApiKeys();
    showToast("API key revoked.");
  } catch (err) { showToast(err.message, "error"); }
};

document.getElementById("createApiKeyBtn")?.addEventListener("click", async () => {
  const nameInput = document.getElementById("newApiKeyName");
  const name = (nameInput?.value || "").trim() || "Production API Key";
  try {
    const r = await fetch("/api/keys", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name }),
    });
    const data = await r.json();
    if (!r.ok) throw new Error(data.error || "Could not create API key");
    if (nameInput) nameInput.value = "";
    apiKeys.unshift({ id: data.id, name: data.name, key_prefix: data.key_prefix, created_at: data.created_at });
    renderApiKeys();
    const reveal = document.getElementById("newApiKeyReveal");
    const valEl = document.getElementById("newApiKeyValue");
    if (reveal && valEl && data.api_key) {
      valEl.textContent = data.api_key;
      reveal.classList.remove("hidden");
      const curlEl = document.getElementById("apiCurlSnippet");
      if (curlEl) {
        curlEl.textContent = \`curl -X POST https://lekha.ranjeetrdhumal.workers.dev/api/audit \\\\\\n  -H "Authorization: Bearer \${data.api_key}" \\\\\\n  -F "text=Paid 2450 at Cafe Goodluck with 10% service charge"\`;
      }
    }
    showToast("New live API key minted.");
  } catch (err) { showToast(err.message, "error"); }
});

document.getElementById("copyNewApiKeyBtn")?.addEventListener("click", () => {
  const key = document.getElementById("newApiKeyValue")?.textContent || "";
  if (key) { navigator.clipboard.writeText(key); showToast("API key copied to clipboard."); }
});
document.getElementById("copyCurlBtn")?.addEventListener("click", () => {
  const snippet = document.getElementById("apiCurlSnippet")?.textContent || "";
  if (snippet) { navigator.clipboard.writeText(snippet); showToast("cURL command copied."); }
});
document.getElementById("printExecutiveBtn")?.addEventListener("click", () => { window.print(); });

// Load new SaaS panels alongside initial boot & hydrate Lucide icons
if (window.lucide) lucide.createIcons();
loadSubscriptions();
loadBots();
loadApiKeys();

boot();

// --- Studio & Cowork (Content Studio, Cowork MCP, Samvaad Voice Agents) ---
const csGenBtn = document.getElementById("csGenBtn");
if (csGenBtn) {
  csGenBtn.onclick = async () => {
    const status = document.getElementById("csStatus");
    const audioEl = document.getElementById("csAudio");
    const text = document.getElementById("csScript").value.trim();
    const lang = document.getElementById("csLang").value;
    const refInput = document.getElementById("csRefAudio");
    status.textContent = "Generating Content Studio voiceover...";
    audioEl.classList.add("hidden");
    try {
      let resp;
      if (refInput && refInput.files && refInput.files[0]) {
        const fd = new FormData();
        fd.append("text", text);
        fd.append("language", lang);
        fd.append("ref_audio", refInput.files[0]);
        resp = await fetch("/api/content-studio/voiceover", { method: "POST", body: fd });
      } else {
        resp = await fetch("/api/content-studio/voiceover", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ text, language: lang }),
        });
      }
      const data = await resp.json();
      if (!resp.ok || !data.audio_base64) throw new Error(data.error || "Voiceover failed");
      audioEl.src = "data:" + (data.content_type || "audio/wav") + ";base64," + data.audio_base64;
      audioEl.classList.remove("hidden");
      audioEl.play().catch(() => {});
      status.textContent = (data.provider || "Content Studio") + (data.translated_text ? " — " + data.translated_text : "");
    } catch (e) {
      status.textContent = "Error: " + e.message;
    }
  };
}

const csDubBtn = document.getElementById("csDubBtn");
if (csDubBtn) {
  csDubBtn.onclick = async () => {
    const out = document.getElementById("csDubOut");
    out.classList.remove("hidden");
    out.textContent = "Creating Sarvam Content Studio Dubbing API job...";
    try {
      const resp = await fetch("/api/content-studio/dub", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ src_lang: "en-IN", target_langs: ["hi-IN", "mr-IN", "ta-IN"] }),
      });
      const data = await resp.json();
      out.textContent = JSON.stringify(data, null, 2);
    } catch (e) {
      out.textContent = "Error: " + e.message;
    }
  };
}

const copyMcpBtn = document.getElementById("copyMcpBtn");
if (copyMcpBtn) {
  copyMcpBtn.onclick = async () => {
    await navigator.clipboard.writeText(document.getElementById("mcpUrlText").textContent.trim()).catch(() => {});
    copyMcpBtn.textContent = "Copied";
    setTimeout(() => { copyMcpBtn.textContent = "Copy"; }, 1500);
  };
}

const mcpRunBtn = document.getElementById("mcpRunBtn");
if (mcpRunBtn) {
  mcpRunBtn.onclick = async () => {
    const sel = document.getElementById("mcpToolSelect").value;
    const out = document.getElementById("mcpOut");
    out.textContent = "Calling POST /mcp...";
    const body = sel === "tools/list"
      ? { jsonrpc: "2.0", id: 1, method: "tools/list" }
      : {
          jsonrpc: "2.0",
          id: 2,
          method: "tools/call",
          params: {
            name: sel,
            arguments: sel === "lekha_draft_refund_notice"
              ? { merchant: "Bawarchi Spice Bistro", overcharge_inr: 295, target_lang: "hi-IN" }
              : {},
          },
        };
    try {
      const resp = await fetch("/mcp", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
      });
      out.textContent = JSON.stringify(await resp.json(), null, 2);
    } catch (e) {
      out.textContent = "Error: " + e.message;
    }
  };
}

const vaSpecBtn = document.getElementById("vaSpecBtn");
if (vaSpecBtn) {
  vaSpecBtn.onclick = async () => {
    const out = document.getElementById("vaOut");
    out.textContent = "Loading Samvaad Voice Agent spec...";
    const resp = await fetch("/api/voice-agents/spec");
    out.textContent = JSON.stringify(await resp.json(), null, 2);
  };
}

const vaToolBtn = document.getElementById("vaToolBtn");
if (vaToolBtn) {
  vaToolBtn.onclick = async () => {
    const out = document.getElementById("vaOut");
    out.textContent = "Testing Samvaad CCPA tool webhook...";
    const resp = await fetch("/api/voice-agents/tool", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ tool: "cite_ccpa_guideline" }),
    });
    out.textContent = JSON.stringify(await resp.json(), null, 2);
  };
}


// --- Lekha v3: Visual Annotated Receipt, Recovery Autopilot, Family Guard & Cowork CFO Brief ---
let v3ActiveMerchant = "Bawarchi Spice Bistro";
let v3ActiveClaim = 295;
let v3LastWhatsappNotice = "";

async function runV3Annotate() {
  const txt = document.getElementById("v3ReceiptInput")?.value || "";
  const out = document.getElementById("v3AnnotatedOut");
  if (!out) return;
  const resp = await fetch("/api/annotate", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ text: txt }),
  });
  const data = await resp.json();
  out.innerHTML = (data.lines || []).map(function(l) {
    const cls = l.severity === "danger"
      ? "bg-rose-50 border-rose-200 text-rose-900"
      : l.severity === "warn"
      ? "bg-amber-50 border-amber-200 text-amber-900"
      : "bg-[#FAFAFA] border-slate-200 text-slate-700";
    const badgeCls = l.severity === "danger" ? "bg-rose-100 text-rose-700" : "bg-amber-100 text-amber-700";
    const badge = l.tag
      ? '<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full ' + badgeCls + '">' + l.tag + '</span>'
      : '<span class="text-[10px] text-slate-400">OK</span>';
    const ruleHtml = l.rule ? '<div class="text-[11px] opacity-80">' + l.rule + '</div>' : '';
    return '<div class="border rounded-xl px-3 py-2 flex flex-col gap-0.5 ' + cls + '">'
      + '<div class="flex items-center justify-between gap-2"><span class="text-xs font-mono">' + l.text + '</span>' + badge + '</div>'
      + ruleHtml + '</div>';
  }).join("");
}

async function loadV3Recovery() {
  const results = await Promise.all([fetch("/api/disputes"), fetch("/api/family")]);
  const dResp = results[0];
  const fResp = results[1];
  if (dResp.ok) {
    const dData = await dResp.json();
    const s = dData.summary || {};
    document.getElementById("v3RecoveredKpi").textContent = inr(s.total_recovered_inr || 0);
    document.getElementById("v3PendingKpi").textContent = inr(s.pending_inr || 0);
    const list = document.getElementById("v3DisputesList");
    list.innerHTML = (dData.disputes || []).map(function(d) {
      const pill = d.status === "recovered"
        ? "bg-emerald-50 text-[#059669] border-emerald-200"
        : d.status === "disputed"
        ? "bg-amber-50 text-amber-700 border-amber-200"
        : "bg-slate-100 text-slate-700 border-slate-200";
      const recBtn = d.status !== "recovered"
        ? '<button type="button" onclick="advanceDispute(\'' + d.id + '\',\'recovered\',' + Number(d.claim_inr || 0) + ')" class="px-2.5 py-1 rounded-lg bg-[#059669] hover:bg-emerald-700 text-white text-[11px] font-semibold">Mark Recovered ₹</button>'
        : '';
      return '<div class="border border-slate-200 rounded-xl p-3 bg-[#FAFAFA] space-y-2">'
        + '<div class="flex items-center justify-between gap-2"><div>'
        + '<div class="text-xs font-bold text-slate-900">' + d.merchant + ' · ' + inr(d.claim_inr) + '</div>'
        + '<div class="text-[11px] text-slate-500">' + d.leak_reason + '</div>'
        + '</div><span class="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border ' + pill + '">' + d.status + '</span></div>'
        + '<div class="flex flex-wrap gap-1.5">'
        + '<button type="button" onclick="openNchPacket(\'' + d.id + '\')" class="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-[11px] font-semibold text-slate-700">NCH 1915 Packet</button>'
        + recBtn
        + '<button type="button" onclick="switchView(\'disputes\')" class="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-[11px] font-medium text-slate-600">Rehearse Call</button>'
        + '</div></div>';
    }).join("") || '<div class="text-xs text-slate-400">No disputes yet. X-Ray a receipt to launch one.</div>';
  }
  if (fResp.ok) {
    const fData = await fResp.json();
    const members = fData.members || [];
    document.getElementById("v3FamilyKpi").textContent = String(members.length);
    document.getElementById("v3FamilyList").innerHTML = members.map(function(m) {
      return '<div class="border border-slate-200 rounded-xl p-3.5 bg-[#FAFAFA] flex items-center justify-between gap-3">'
        + '<div><div class="text-xs font-bold text-slate-900">' + m.name + ' <span class="font-normal text-slate-500">(' + m.relation + ')</span></div>'
        + '<div class="text-[11px] text-slate-500">' + m.channel + ' · ' + m.language + ' · ' + (m.alerts_sent || 0) + ' alerts sent</div></div>'
        + '<button type="button" onclick="sendFamilyAlert(\'' + m.id + '\')" class="px-3 py-1.5 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white text-[11px] font-semibold transition">Send Voice Alert</button>'
        + '</div>';
    }).join("");
  }
  runV3Annotate();
}
window.loadV3Recovery = loadV3Recovery;

window.advanceDispute = async function(id, status, claimInr) {
  await fetch("/api/disputes/" + encodeURIComponent(id), {
    method: "PATCH",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ status: status, recovered_inr: claimInr }),
  });
  loadV3Recovery();
};

window.openNchPacket = async function(id) {
  const box = document.getElementById("v3PacketBox");
  const pre = document.getElementById("v3PacketPre");
  box.classList.remove("hidden");
  pre.textContent = "Generating NCH 1915 / CCPA complaint dossier...";
  const resp = await fetch("/api/disputes/" + encodeURIComponent(id) + "/packet");
  const data = await resp.json();
  v3LastWhatsappNotice = data.whatsapp_demand_text || "";
  pre.textContent = JSON.stringify(data, null, 2);
};

window.sendFamilyAlert = async function(memberId) {
  const box = document.getElementById("v3FamilyAlertPreview");
  const meta = document.getElementById("v3FamilyAlertMeta");
  const msg = document.getElementById("v3FamilyAlertMsg");
  const audio = document.getElementById("v3FamilyAlertAudio");
  box.classList.remove("hidden");
  meta.textContent = "Translating via Mayura & synthesizing Family Guard voice alert via Content Studio...";
  msg.textContent = "";
  const resp = await fetch("/api/family/alert", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ member_id: memberId, merchant: v3ActiveMerchant, amount_inr: v3ActiveClaim, issue: "mandatory service charge / auto-debit trap" }),
  });
  const data = await resp.json();
  meta.textContent = "Sent to " + (data.member?.name || "Family") + " via " + (data.member?.channel || "WhatsApp") + " (" + (data.member?.language || "hi-IN") + ") — " + (data.provider || "Content Studio");
  msg.textContent = data.localized_message || data.english_message || "";
  if (data.audio_base64) {
    audio.src = "data:" + (data.content_type || "audio/wav") + ";base64," + data.audio_base64;
    audio.play().catch(function() {});
  }
  loadV3Recovery();
};

document.querySelectorAll(".v3-preset").forEach(function(b) {
  b.onclick = function() {
    v3ActiveMerchant = b.dataset.merchant;
    v3ActiveClaim = Number(b.dataset.claim || 295);
    document.getElementById("v3ReceiptInput").value = b.dataset.text;
    runV3Annotate();
  };
});

const v3AnnotateBtn = document.getElementById("v3AnnotateBtn");
if (v3AnnotateBtn) v3AnnotateBtn.onclick = runV3Annotate;

const v3LaunchDisputeBtn = document.getElementById("v3LaunchDisputeBtn");
if (v3LaunchDisputeBtn) {
  v3LaunchDisputeBtn.onclick = async function() {
    await fetch("/api/disputes", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        merchant: v3ActiveMerchant,
        claim_inr: v3ActiveClaim,
        leak_reason: "Flagged via Visual Annotated Receipt Canvas (CCPA 2022 / Dark-Pattern Fee)",
      }),
    });
    loadV3Recovery();
  };
}

const v3CopyPacketBtn = document.getElementById("v3CopyPacketBtn");
if (v3CopyPacketBtn) {
  v3CopyPacketBtn.onclick = async function() {
    await navigator.clipboard.writeText(v3LastWhatsappNotice).catch(function() {});
    v3CopyPacketBtn.textContent = "Copied!";
    setTimeout(function() { v3CopyPacketBtn.textContent = "Copy WhatsApp Notice"; }, 1500);
  };
}

const v3AddFamilyForm = document.getElementById("v3AddFamilyForm");
if (v3AddFamilyForm) {
  v3AddFamilyForm.onsubmit = async function(e) {
    e.preventDefault();
    await fetch("/api/family", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: document.getElementById("famName").value.trim(),
        relation: document.getElementById("famRel").value.trim(),
        language: document.getElementById("famLang").value,
        channel: "WhatsApp",
        contact: document.getElementById("famContact").value.trim(),
      }),
    });
    v3AddFamilyForm.reset();
    loadV3Recovery();
  };
}

const v3CfoBtn = document.getElementById("v3CfoBtn");
if (v3CfoBtn) {
  v3CfoBtn.onclick = async function() {
    const card = document.getElementById("v3CfoCard");
    const txt = document.getElementById("v3CfoText");
    const audio = document.getElementById("v3CfoAudio");
    card.classList.remove("hidden");
    txt.textContent = "Sarvam Cowork Autonomous Family CFO is auditing your D1 ledger and generating your regional audio brief...";
    const lang = document.getElementById("globalLang")?.value || "hi-IN";
    const resp = await fetch("/api/cowork/weekly-brief", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ language: lang }),
    });
    const data = await resp.json();
    txt.textContent = data.brief_localized || data.brief_english || "";
    if (data.audio_base64) {
      audio.src = "data:audio/wav;base64," + data.audio_base64;
      audio.play().catch(function() {});
    }
  };
}

</script>
</body>
</html>`;
