export const SAAS_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Workspace — Lekha AI Spend Auditor</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap" rel="stylesheet">
<script src="https://cdn.tailwindcss.com"></script>
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.min.js"></script>
<style>
  body { font-family: 'Inter', ui-sans-serif, system-ui, sans-serif; }
  .font-mono { font-family: 'JetBrains Mono', ui-monospace, monospace; }
  .nav-item.active { background: rgba(99, 102, 241, 0.18); color: #ffffff; border-color: rgba(129, 140, 248, 0.4); }
</style>
</head>
<body class="bg-slate-50 text-slate-900 antialiased">
<div class="min-h-screen flex flex-col lg:flex-row">
  <!-- Sidebar -->
  <aside class="lg:w-64 bg-slate-950 text-slate-300 flex flex-col shrink-0 border-r border-slate-800">
    <div class="p-5 border-b border-slate-800/80 flex items-center justify-between">
      <a href="/" class="flex items-center gap-3">
        <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">ले</div>
        <div>
          <div class="font-bold text-white tracking-tight leading-none text-lg">Lekha</div>
          <div class="text-[11px] text-slate-400 mt-1">Cloud D1 Workspace</div>
        </div>
      </a>
    </div>

    <nav class="p-3 space-y-1 flex-1">
      <button data-view="dashboard" class="nav-item active w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium border border-transparent hover:bg-slate-900 transition">
        <span class="flex items-center gap-2.5"><span>📊</span> Overview</span>
      </button>
      <button data-view="auditor" class="nav-item w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium border border-transparent hover:bg-slate-900 transition">
        <span class="flex items-center gap-2.5"><span>🧾</span> Auditor &amp; Dictate</span>
        <span class="text-[10px] px-1.5 py-0.5 rounded bg-indigo-500/25 text-indigo-300">10 AI</span>
      </button>
      <button data-view="ledger" class="nav-item w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium border border-transparent hover:bg-slate-900 transition">
        <span class="flex items-center gap-2.5"><span>📚</span> Spend Ledger</span>
        <span id="navLedgerCount" class="text-[11px] font-mono text-slate-400">0</span>
      </button>
      <button data-view="budgets" class="nav-item w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium border border-transparent hover:bg-slate-900 transition">
        <span class="flex items-center gap-2.5"><span>🎯</span> Budgets &amp; Goals</span>
      </button>
      <button data-view="disputes" class="nav-item w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium border border-transparent hover:bg-slate-900 transition">
        <span class="flex items-center gap-2.5"><span>⚖️</span> Dispute Center</span>
        <span id="navDisputeCount" class="text-[10px] px-1.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-semibold">0</span>
      </button>
      <button data-view="coach" class="nav-item w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium border border-transparent hover:bg-slate-900 transition">
        <span class="flex items-center gap-2.5"><span>🎙️</span> Voice Coach</span>
      </button>
    </nav>

    <!-- User Profile Footer -->
    <div class="p-4 m-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
      <div class="flex items-center justify-between">
        <div class="min-w-0">
          <div id="userName" class="text-xs font-bold text-white truncate">Loading...</div>
          <div id="userEmail" class="text-[11px] text-slate-400 truncate"></div>
        </div>
        <span id="userPlan" class="text-[10px] font-semibold px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300">Free</span>
      </div>
      <button id="logoutBtn" class="w-full py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 font-medium transition">Sign Out</button>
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
        <div class="rounded-2xl bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-900 border border-indigo-500/30 p-4 sm:p-5 text-white flex flex-wrap items-center justify-between gap-3 shadow-md">
          <div class="space-y-0.5">
            <div class="text-[11px] font-mono uppercase tracking-wider text-emerald-300">10 Live Sarvam AI Services · Cloud D1</div>
            <div class="text-sm sm:text-base font-bold">Share your household savings streak with friends &amp; family</div>
          </div>
          <button id="openFlexCardBtn" class="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold shadow-sm transition">
            💎 Shareable Savings Flex Card (PNG)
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
            <div id="pipelineSteps" class="hidden p-3 rounded-xl bg-slate-900 text-slate-200 text-[11px] font-mono"></div>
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
              <h2 class="text-xs font-bold text-indigo-950">🔎 Semantic Ledger Search (EmbeddingGemma 2)</h2>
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
        <div class="bg-slate-950 text-slate-100 rounded-2xl border border-indigo-500/30 p-5 shadow-lg space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
            <div>
              <div class="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-emerald-400">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Live Refund Roleplay · 105B Conversations + Saaras v4 + Bulbul v3
              </div>
              <h3 class="text-sm sm:text-base font-bold text-white mt-0.5">⚖️ Live Merchant Negotiation Simulator</h3>
              <p class="text-xs text-slate-400">Pick any flagged bill and rehearse your refund call by voice or text before calling the merchant.</p>
            </div>
            <div class="w-44 space-y-1">
              <div class="flex items-center justify-between text-[11px] font-mono">
                <span class="text-slate-400">Refund Odds</span>
                <span id="negLikelihoodPct" class="text-emerald-400 font-bold">--%</span>
              </div>
              <div class="h-2 rounded-full bg-slate-800 overflow-hidden">
                <div id="negLikelihoodBar" class="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-300" style="width: 0%"></div>
              </div>
            </div>
          </div>

          <div class="grid md:grid-cols-12 gap-3 items-end">
            <div class="md:col-span-5">
              <label class="block text-[11px] font-medium text-slate-400 mb-1">Flagged Bill to Negotiate</label>
              <select id="negBillSelect" class="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-400"></select>
            </div>
            <div class="md:col-span-7 flex flex-wrap gap-1.5">
              <button type="button" class="neg-chip px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[11px] text-slate-200 transition">CCPA says service charge is voluntary — please remove it</button>
              <button type="button" class="neg-chip px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[11px] text-slate-200 transition">I was billed twice; please issue an instant UPI refund</button>
              <button type="button" class="neg-chip px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[11px] text-slate-200 transition">Can I speak to the manager for a revised GST bill?</button>
            </div>
          </div>

          <div id="negTranscriptBox" class="space-y-2.5 max-h-72 overflow-y-auto pr-1">
            <div class="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-400">
              Select a flagged bill above and type or speak your opening line. The AI plays the merchant/support rep while coaching your refund odds live.
            </div>
          </div>

          <div class="flex flex-wrap sm:flex-nowrap gap-2">
            <button id="negMicBtn" type="button" class="px-3.5 py-2.5 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-400/40 text-indigo-200 text-xs font-semibold shrink-0 transition">🎙️ Speak</button>
            <input id="negInput" type="text" placeholder="Type your negotiation line in any language..." class="flex-1 rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-400" />
            <button id="negSendBtn" type="button" class="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold shrink-0 transition">Negotiate →</button>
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

    </main>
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
  auditor: ["Bill Auditor & Voice Dictation", "7 Sarvam AI services chained in one live pipeline"],
  ledger: ["Spend Ledger", "Your D1-persisted bills with filters & CSV export"],
  budgets: ["Budgets & Savings Goals", "Track category burn & monthly savings targets"],
  disputes: ["Dispute Center", "Localized merchant refund requests & status tracking"],
  coach: ["Voice Finance Coach", "Multilingual ledger & budget coaching persisted in D1"]
};

function switchView(view) {
  document.querySelectorAll("main > section").forEach((s) => s.classList.add("hidden"));
  document.getElementById("view-" + view).classList.remove("hidden");
  document.querySelectorAll(".nav-item").forEach((b) => b.classList.toggle("active", b.dataset.view === view));
  document.getElementById("pageTitle").textContent = VIEW_META[view][0];
  document.getElementById("pageSubtitle").textContent = VIEW_META[view][1];
  if (view === "dashboard") renderCategoryChart();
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
      return \`<div class="p-3 rounded-xl bg-indigo-500/20 border border-indigo-400/30 text-xs text-indigo-100"><span class="font-mono text-[10px] uppercase text-indigo-300 block mb-0.5">You</span>\${t.text}</div>\`;
    }
    const audioTag = t.audio_b64 ? \`<audio controls autoplay class="mt-2 h-8 w-full" src="data:audio/wav;base64,\${t.audio_b64}"></audio>\` : "";
    const tipTag = t.coach_tip ? \`<div class="mt-2 p-2.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-[11px] text-emerald-200">💡 <strong class="font-semibold">Coach Tip:</strong> \${t.coach_tip}</div>\` : "";
    return \`<div class="p-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-100">
      <span class="font-mono text-[10px] uppercase text-amber-300 block mb-0.5">Merchant / Support Agent</span>
      <div>\${t.text}</div>
      \${tipTag}
      \${audioTag}
    </div>\`;
  }).join("");
  box.scrollTop = box.scrollHeight;
}

async function sendNegotiationTurn(audioBlob = null, presetMsg = null) {
  const billId = document.getElementById("negBillSelect")?.value;
  if (!billId) { alert("Please audit at least one bill first to start negotiation roleplay."); return; }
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
    alert("Microphone access denied: " + err.message);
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

  // Obsidian + Indigo + Emerald gradient background
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#060813");
  bg.addColorStop(0.55, "#111638");
  bg.addColorStop(1, "#06251f");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle ambient glow circles
  const g1 = ctx.createRadialGradient(880, 180, 20, 880, 180, 420);
  g1.addColorStop(0, "rgba(99, 102, 241, 0.35)");
  g1.addColorStop(1, "rgba(99, 102, 241, 0)");
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, W, H);

  const g2 = ctx.createRadialGradient(200, 900, 20, 200, 900, 420);
  g2.addColorStop(0, "rgba(16, 185, 129, 0.28)");
  g2.addColorStop(1, "rgba(16, 185, 129, 0)");
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, W, H);

  // Outer card border
  ctx.strokeStyle = "rgba(129, 140, 248, 0.35)";
  ctx.lineWidth = 3;
  ctx.strokeRect(48, 48, W - 96, H - 96);

  // Brand header
  ctx.fillStyle = "#6366f1";
  ctx.fillRect(92, 92, 72, 72);
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 40px Inter, sans-serif";
  ctx.fillText("ले", 110, 142);

  ctx.fillStyle = "#ffffff";
  ctx.font = "800 44px Inter, sans-serif";
  ctx.fillText("LEKHA", 184, 132);
  ctx.fillStyle = "#94a3b8";
  ctx.font = "600 22px JetBrains Mono, monospace";
  ctx.fillText("AI BILL AUDITOR · SAVE MORE MONEY", 184, 164);

  // Hero stat: Projected Annual Savings
  ctx.fillStyle = "#34d399";
  ctx.font = "700 24px JetBrains Mono, monospace";
  ctx.fillText("PROJECTED ANNUAL SAVINGS", 92, 270);

  ctx.fillStyle = "#ffffff";
  ctx.font = "900 112px JetBrains Mono, monospace";
  ctx.fillText(inr(annualSavings), 92, 390);

  // Secondary metric boxes
  const drawStatBox = (x, y, w, h, label, value, accent) => {
    ctx.fillStyle = "rgba(15, 23, 42, 0.78)";
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 22px Inter, sans-serif";
    ctx.fillText(label, x + 30, y + 48);
    ctx.fillStyle = accent;
    ctx.font = "800 54px JetBrains Mono, monospace";
    ctx.fillText(value, x + 30, y + 118);
  };
  drawStatBox(92, 450, 430, 155, "TOTAL LEAKS CAUGHT", inr(totalLeaks), "#fb7185");
  drawStatBox(558, 450, 430, 155, "BILLS AUDITED", String(billsCount), "#a5b4fc");

  // 10 Sarvam AI Services badges
  ctx.fillStyle = "#cbd5e1";
  ctx.font = "700 22px JetBrains Mono, monospace";
  ctx.fillText("POWERED BY ALL 10 LIVE SARVAM AI SERVICES", 92, 680);

  const badges = [
    "Document AI", "Gemma 4 Vision", "EmbedGemma 2", "Sarvam Prism", "Sarvam 105B",
    "105B Convo", "Saaras v4", "Mayura + 22L", "Bulbul v3", "Text LID"
  ];
  badges.forEach((label, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const bx = 92 + col * 455;
    const by = 710 + row * 56;
    ctx.fillStyle = "rgba(99, 102, 241, 0.16)";
    ctx.fillRect(bx, by, 435, 42);
    ctx.strokeStyle = "rgba(129, 140, 248, 0.35)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(bx, by, 435, 42);
    ctx.fillStyle = "#e0e7ff";
    ctx.font = "600 20px JetBrains Mono, monospace";
    ctx.fillText(\`\${String(idx + 1).padStart(2, "0")} · \${label}\`, bx + 18, by + 28);
  });

  // Footer
  ctx.fillStyle = "#64748b";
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

boot();
</script>
</body>
</html>`;
