export const SAAS_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Lekha — Multilingual Bill & Spend Audit SaaS</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap" rel="stylesheet">
<script src="https://cdn.tailwindcss.com"></script>
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.min.js"></script>
<style>
  body { font-family: 'Inter', ui-sans-serif, system-ui, sans-serif; }
  .font-mono { font-family: 'JetBrains Mono', ui-monospace, monospace; }
  .nav-item.active { background: rgba(99, 102, 241, 0.18); color: #ffffff; border-color: rgba(129, 140, 248, 0.4); }
  .pulse-dot { animation: pulse 1.8s infinite; }
  @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: .35; } }
</style>
</head>
<body class="bg-slate-50 text-slate-900 antialiased">
<div class="min-h-screen flex flex-col lg:flex-row">
  <!-- Sidebar -->
  <aside class="lg:w-64 bg-slate-950 text-slate-300 flex flex-col shrink-0 border-r border-slate-800">
    <div class="p-5 border-b border-slate-800/80 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-500/20">ले</div>
        <div>
          <div class="font-bold text-white tracking-tight leading-none text-lg">Lekha</div>
          <div class="text-[11px] text-slate-400 mt-1">AI Spend &amp; Bill Auditor</div>
        </div>
      </div>
      <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">LIVE</span>
    </div>

    <nav class="p-3 space-y-1 flex-1">
      <button data-view="dashboard" class="nav-item active w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium border border-transparent hover:bg-slate-900 transition">
        <span class="flex items-center gap-2.5"><span>📊</span> Overview</span>
      </button>
      <button data-view="auditor" class="nav-item w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium border border-transparent hover:bg-slate-900 transition">
        <span class="flex items-center gap-2.5"><span>🧾</span> Bill Auditor</span>
        <span class="text-[10px] px-1.5 py-0.5 rounded bg-indigo-500/25 text-indigo-300">AI</span>
      </button>
      <button data-view="ledger" class="nav-item w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium border border-transparent hover:bg-slate-900 transition">
        <span class="flex items-center gap-2.5"><span>📚</span> Spend Ledger</span>
        <span id="navLedgerCount" class="text-[11px] font-mono text-slate-400">0</span>
      </button>
      <button data-view="disputes" class="nav-item w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium border border-transparent hover:bg-slate-900 transition">
        <span class="flex items-center gap-2.5"><span>⚖️</span> Dispute Center</span>
        <span id="navDisputeCount" class="text-[10px] px-1.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-semibold">0</span>
      </button>
      <button data-view="coach" class="nav-item w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium border border-transparent hover:bg-slate-900 transition">
        <span class="flex items-center gap-2.5"><span>🎙️</span> Voice Coach</span>
        <span class="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300">10 Langs</span>
      </button>
    </nav>

    <div class="p-4 m-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2.5">
      <div class="flex items-center justify-between">
        <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Sarvam AI Stack</span>
        <span class="w-2 h-2 rounded-full bg-emerald-400 pulse-dot"></span>
      </div>
      <div class="flex flex-wrap gap-1 text-[10px]">
        <span class="px-1.5 py-0.5 rounded bg-slate-800 text-slate-200">Document AI</span>
        <span class="px-1.5 py-0.5 rounded bg-slate-800 text-slate-200">Prism</span>
        <span class="px-1.5 py-0.5 rounded bg-slate-800 text-slate-200">105B</span>
        <span class="px-1.5 py-0.5 rounded bg-slate-800 text-slate-200">Mayura</span>
        <span class="px-1.5 py-0.5 rounded bg-slate-800 text-slate-200">Saaras</span>
        <span class="px-1.5 py-0.5 rounded bg-slate-800 text-slate-200">Bulbul</span>
      </div>
      <a href="https://github.com/ranjeetds/lekha" target="_blank" class="block text-[11px] text-indigo-400 hover:text-indigo-300 pt-1">GitHub · ranjeetds/lekha →</a>
    </div>
  </aside>

  <!-- Main Workspace -->
  <div class="flex-1 flex flex-col min-w-0">
    <!-- Topbar -->
    <header class="bg-white border-b border-slate-200 px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-20">
      <div>
        <h1 id="pageTitle" class="text-lg font-bold text-slate-900 leading-tight">Overview Dashboard</h1>
        <p id="pageSubtitle" class="text-xs text-slate-500">Real-time household spend intelligence &amp; leak recovery</p>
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
            <option value="en-IN">English</option>
          </select>
        </div>
        <button id="topNewAuditBtn" class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-sm transition">+ Audit Bill</button>
      </div>
    </header>

    <main class="p-6 max-w-7xl w-full mx-auto flex-1 space-y-6">

      <!-- VIEW 1: OVERVIEW DASHBOARD -->
      <section id="view-dashboard" class="space-y-6">
        <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <div class="text-xs font-medium text-slate-500">Total Audited Spend</div>
            <div id="kpiTotalSpend" class="text-2xl font-bold text-slate-900 mt-1 font-mono">₹0</div>
            <div id="kpiBillCount" class="text-xs text-slate-500 mt-1">0 bills audited</div>
          </div>
          <div class="bg-white rounded-2xl border border-rose-200 p-5 shadow-sm bg-gradient-to-br from-white to-rose-50/40">
            <div class="text-xs font-medium text-rose-700">Recoverable Leaks Caught</div>
            <div id="kpiRecoverable" class="text-2xl font-bold text-rose-700 mt-1 font-mono">₹0</div>
            <div class="text-xs text-rose-600/80 mt-1">Junk fees, service charges &amp; duplicates</div>
          </div>
          <div class="bg-white rounded-2xl border border-emerald-200 p-5 shadow-sm bg-gradient-to-br from-white to-emerald-50/40">
            <div class="text-xs font-medium text-emerald-700">Projected Annual Savings</div>
            <div id="kpiAnnualSavings" class="text-2xl font-bold text-emerald-700 mt-1 font-mono">₹0</div>
            <div id="kpiMonthlySavings" class="text-xs text-emerald-600/80 mt-1">₹0 / month</div>
          </div>
          <div class="bg-white rounded-2xl border border-indigo-200 p-5 shadow-sm bg-gradient-to-br from-white to-indigo-50/40">
            <div class="text-xs font-medium text-indigo-700">Active Disputes</div>
            <div id="kpiDisputes" class="text-2xl font-bold text-indigo-700 mt-1 font-mono">0</div>
            <div class="text-xs text-indigo-600/80 mt-1">Ready for WhatsApp / email refund</div>
          </div>
        </div>

        <div class="grid lg:grid-cols-12 gap-5">
          <div class="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <h2 class="text-sm font-semibold text-slate-900 mb-3">Spend by Category</h2>
            <div class="h-60 flex items-center justify-center">
              <canvas id="categoryChart"></canvas>
            </div>
          </div>
          <div class="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <h2 class="text-sm font-semibold text-slate-900 mb-3">Bill Totals vs. Recoverable Leaks (INR)</h2>
            <div class="h-60">
              <canvas id="leakChart"></canvas>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div class="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 class="text-sm font-semibold text-slate-900">Recent Audited Bills</h2>
            <div class="flex items-center gap-3">
              <button id="resetDemoBtn" class="text-xs text-slate-500 hover:text-slate-800 underline">Reset demo workspace</button>
              <button onclick="switchView('ledger')" class="text-xs font-semibold text-indigo-600 hover:text-indigo-800">View all →</button>
            </div>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-50 text-slate-500 uppercase text-[11px]">
                <tr>
                  <th class="px-5 py-3">Merchant</th>
                  <th class="px-5 py-3">Category</th>
                  <th class="px-5 py-3">Prism Leak Signal</th>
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

      <!-- VIEW 2: BILL AUDITOR -->
      <section id="view-auditor" class="hidden space-y-6">
        <div class="grid lg:grid-cols-12 gap-6">
          <div class="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div>
              <h2 class="text-sm font-semibold text-slate-900">Upload Receipt or Pick an Indian Preset</h2>
              <p class="text-xs text-slate-500 mt-0.5">Parsed with Sarvam Document AI, scored with Prism, audited by Sarvam 105B.</p>
            </div>

            <div class="flex flex-wrap gap-1.5">
              <button type="button" data-preset="cafe" class="preset-btn text-[11px] font-medium px-2.5 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200">Cafe &amp; Grocery Bill</button>
              <button type="button" data-preset="ott" class="preset-btn text-[11px] font-medium px-2.5 py-1.5 rounded-lg bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200">OTT &amp; Broadband Statement</button>
              <button type="button" data-preset="medical" class="preset-btn text-[11px] font-medium px-2.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200">Clinic &amp; Pharmacy Bill</button>
            </div>

            <label id="dropZone" class="block border-2 border-dashed border-slate-300 hover:border-indigo-400 rounded-xl p-4 text-center cursor-pointer transition bg-slate-50/60">
              <input id="fileInput" type="file" accept="image/*,.pdf" class="hidden" />
              <div class="text-xs font-semibold text-slate-700" id="fileLabel">Drop receipt photo / PDF here or click to browse</div>
              <div class="text-[11px] text-slate-500 mt-0.5">Supports Hindi, Marathi, Tamil, Telugu, English &amp; mixed bills via Document AI</div>
            </label>

            <div>
              <label class="block text-xs font-medium text-slate-600 mb-1">Or paste receipt / UPI / bank SMS text</label>
              <textarea id="billText" rows="7" placeholder="Paste any bill text or click one of the 3 presets above..." class="w-full rounded-xl border border-slate-300 p-3 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500"></textarea>
            </div>

            <label class="flex items-center gap-2 text-xs text-slate-700">
              <input id="audioCheck" type="checkbox" checked class="rounded text-indigo-600" />
              Generate spoken savings brief with Bulbul v3
            </label>

            <button id="auditBtn" type="button" class="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-sm transition disabled:opacity-50">
              Run 6-Product Sarvam Audit
            </button>

            <div id="pipelineSteps" class="hidden p-3 rounded-xl bg-slate-900 text-slate-200 text-[11px] space-y-1 font-mono">
              <div id="stepStatus">⏳ Running Sarvam pipeline...</div>
            </div>
          </div>

          <div class="lg:col-span-7 space-y-5">
            <div id="auditEmpty" class="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center space-y-2">
              <div class="text-2xl">🧾</div>
              <div class="text-sm font-semibold text-slate-800">Ready to audit your next bill</div>
              <p class="text-xs text-slate-500 max-w-md mx-auto">Upload any Indian bill photo/PDF or click a preset on the left. Every completed audit automatically updates your Dashboard, Spend Ledger, and Dispute Center.</p>
            </div>

            <div id="auditResultWrap" class="hidden space-y-4">
              <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                <div class="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span id="resCategory" class="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-50 text-indigo-700"></span>
                    <h2 id="resMerchant" class="text-xl font-bold text-slate-900 mt-1.5"></h2>
                  </div>
                  <div class="text-right">
                    <div class="text-[11px] text-slate-500">Total Bill</div>
                    <div id="resTotal" class="text-2xl font-bold text-slate-900 font-mono"></div>
                    <div id="resRecoverable" class="text-xs font-semibold text-rose-600"></div>
                  </div>
                </div>

                <div id="prismBars" class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-4"></div>

                <div class="mt-4 p-4 rounded-xl bg-indigo-50/70 border border-indigo-100">
                  <div class="text-xs font-semibold text-indigo-900 mb-1">Localized Savings Brief (Mayura + Bulbul)</div>
                  <p id="resSummary" class="text-sm text-slate-800 leading-relaxed"></p>
                  <audio id="resAudio" controls class="w-full mt-3 hidden"></audio>
                </div>
              </div>

              <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
                <div>
                  <h3 class="font-semibold text-slate-900 text-xs uppercase tracking-wider mb-2">Flags &amp; Overcharges Caught</h3>
                  <ul id="resFlags" class="space-y-1.5 text-xs text-rose-800"></ul>
                </div>
                <div>
                  <h3 class="font-semibold text-slate-900 text-xs uppercase tracking-wider mb-2">Itemized Breakdown</h3>
                  <div id="resItems" class="divide-y divide-slate-100 text-xs"></div>
                </div>
                <div>
                  <h3 class="font-semibold text-slate-900 text-xs uppercase tracking-wider mb-2">Actionable Savings Plan</h3>
                  <ul id="resActions" class="list-disc pl-5 space-y-1 text-xs text-slate-700"></ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- VIEW 3: SPEND LEDGER -->
      <section id="view-ledger" class="hidden space-y-4">
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-2.5">
            <input id="ledgerSearch" type="text" placeholder="Search merchant or item..." class="rounded-xl border border-slate-300 px-3 py-1.5 text-xs w-56 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            <select id="ledgerCatFilter" class="rounded-xl border border-slate-300 px-3 py-1.5 text-xs bg-white">
              <option value="ALL">All Categories</option>
              <option>Dining</option><option>Groceries</option><option>Subscriptions</option><option>Medical</option><option>Utilities</option><option>Telecom</option><option>Shopping</option><option>Other</option>
            </select>
            <label class="flex items-center gap-1.5 text-xs text-slate-700">
              <input id="ledgerOnlyLeaks" type="checkbox" class="rounded text-indigo-600" /> Flagged leaks only
            </label>
          </div>
          <div class="flex items-center gap-2">
            <button id="exportCsvBtn" class="px-3 py-1.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-semibold">Export CSV</button>
            <button id="clearAllBtn" class="px-3 py-1.5 rounded-xl border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-semibold">Clear Ledger</button>
          </div>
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
                  <th class="px-5 py-3 text-right">Total (INR)</th>
                  <th class="px-5 py-3 text-right">Recoverable</th>
                  <th class="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody id="ledgerTableBody" class="divide-y divide-slate-100"></tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- VIEW 4: DISPUTE CENTER -->
      <section id="view-disputes" class="hidden space-y-4">
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 class="text-sm font-semibold text-slate-900">Dispute &amp; Refund Recovery Center</h2>
            <p class="text-xs text-slate-500">Auto-drafted merchant messages for illegal service charges, duplicate items, and hidden fees — translate into the merchant's local language via Mayura.</p>
          </div>
          <div id="disputeTotalBadge" class="px-3 py-1.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700 font-mono">₹0 Recoverable</div>
        </div>
        <div id="disputeCards" class="grid md:grid-cols-2 gap-4"></div>
      </section>

      <!-- VIEW 5: VOICE FINANCE COACH -->
      <section id="view-coach" class="hidden space-y-4">
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 class="text-sm font-semibold text-slate-900">Multilingual Voice &amp; Chat Finance Coach</h2>
              <p class="text-xs text-slate-500">Powered by Saaras v4 (codemix STT) + Sarvam 105B + Mayura + Bulbul v3 — answers across your entire audited ledger.</p>
            </div>
            <span class="text-xs px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 font-medium">Ledger-Aware</span>
          </div>

          <div class="flex flex-wrap gap-2">
            <button type="button" class="coach-chip text-xs px-3 py-1.5 rounded-full bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 border border-slate-200">Where am I leaking the most money right now?</button>
            <button type="button" class="coach-chip text-xs px-3 py-1.5 rounded-full bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 border border-slate-200">Which charges are illegal under Indian consumer rules?</button>
            <button type="button" class="coach-chip text-xs px-3 py-1.5 rounded-full bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 border border-slate-200">Give me a 30-day plan to save ₹3,000/month.</button>
          </div>

          <div id="coachMessages" class="space-y-3 max-h-96 overflow-y-auto p-3 rounded-xl bg-slate-50 border border-slate-200 min-h-[220px]">
            <div class="text-xs text-slate-500 text-center py-8">Ask a question by typing or tapping <strong>Mic</strong> in Hindi, Marathi, Hinglish, Tamil, or English.</div>
          </div>

          <div class="flex flex-col sm:flex-row gap-2">
            <input id="coachInput" type="text" placeholder="Ask Lekha in any language... e.g. 'Mere bills mein sabse bada waste kya hai?'" class="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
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

const DEMO_BILLS = [
  {
    id: "demo-1",
    date: "2026-12-24",
    merchant: "Sharma Supermarket & Cafe, Pune",
    category: "Dining",
    total_inr: 2886.28,
    recoverable_inr: 627,
    estimated_monthly_savings_inr: 800,
    dispute_status: "Draft",
    flags: [
      "Optional 10% service charge (₹182) violates CCPA restaurant guidelines unless opted in",
      "Duplicate billing of Organic Chia Seeds 250g (₹380)",
      "Hidden Convenience Packaging Fee (₹65)"
    ],
    line_items: [
      { item: "Artisanal Cold Brew x 2", amount_inr: 540, flag: "high" },
      { item: "Imported Olive Oil 500ml", amount_inr: 899, flag: "ok" },
      { item: "Organic Chia Seeds 250g", amount_inr: 380, flag: "ok" },
      { item: "Staff Welfare / Service Charge", amount_inr: 182, flag: "junk_fee" },
      { item: "Convenience Packaging Fee", amount_inr: 65, flag: "junk_fee" },
      { item: "Duplicate: Organic Chia Seeds", amount_inr: 380, flag: "duplicate" }
    ],
    savings_actions: [
      "Ask restaurant to waive the optional ₹182 service charge citing CCPA guidelines.",
      "Claim immediate ₹380 refund for the duplicate Chia Seeds scan.",
      "Switch to local cold-pressed groundnut/mustard oil to save ~₹400/month."
    ],
    dispute_message: "Hi Sharma Supermarket & Cafe team, on Bill #SSC-9921 (24 Dec, ₹2,886.28), Organic Chia Seeds (₹380) was billed twice and an optional 10% service charge (₹182) + ₹65 packaging fee were added without consent. Requesting a ₹627 refund via UPI. Thank you!",
    localized_summary: "इस Pune cafe bill में ₹2,886 का total है, जिसमें ₹380 duplicate item, ₹182 optional service charge और ₹65 packaging fee है। Dispute करने पर ₹627 तुरंत वापस मिल सकते हैं।",
    prism_scores: {
      answers: {
        possible_overcharge_or_junk_fee: { choice: "yes", probabilities: { yes: 0.98 } },
        recurring_subscription_leak: { choice: "no", probabilities: { yes: 0.04 } },
        discretionary_spend: { choice: "yes", probabilities: { yes: 0.89 } }
      }
    }
  },
  {
    id: "demo-2",
    date: "2026-12-20",
    merchant: "HDFC Recurring Subscriptions",
    category: "Subscriptions",
    total_inr: 3195,
    recoverable_inr: 1797,
    estimated_monthly_savings_inr: 1950,
    dispute_status: "Draft",
    flags: [
      "Unused Sports Add-On (₹299/mo) active for 4 months",
      "Unrequested Broadband Speed Booster VAS (₹199/mo)",
      "FitPulse Pro auto-renewed (₹1,299) without reminder"
    ],
    line_items: [
      { item: "StreamMax Ultra 4K", amount_inr: 649, flag: "ok" },
      { item: "StreamMax Sports Add-On", amount_inr: 299, flag: "junk_fee" },
      { item: "CloudVault 2TB Legacy Plan", amount_inr: 749, flag: "high" },
      { item: "FitPulse Pro Auto-Renew", amount_inr: 1299, flag: "junk_fee" },
      { item: "Broadband VAS Booster", amount_inr: 199, flag: "junk_fee" }
    ],
    savings_actions: [
      "Revoke unused UPI/card e-mandates on your bank portal to stop ₹1,797/mo in silent renewals.",
      "Downgrade CloudVault 2TB (₹749) to 200GB (₹210) since usage is only 42GB.",
      "Dispute the unrequested ₹199 broadband VAS charge with your ISP."
    ],
    dispute_message: "Hi Support, an unrequested Broadband Speed Booster VAS (₹199) and auto-renewed FitPulse Pro (₹1,299) were billed without prior e-mandate alert. Please cancel both immediately and reverse the charges.",
    localized_summary: "आपके recurring statement में ₹3,195 में से ₹1,797 बेकार auto-renewals और unrequested VAS charges हैं। e-mandate cancel करने से हर महीने लगभग ₹1,950 बचेंगे।",
    prism_scores: {
      answers: {
        possible_overcharge_or_junk_fee: { choice: "yes", probabilities: { yes: 0.91 } },
        recurring_subscription_leak: { choice: "yes", probabilities: { yes: 0.97 } },
        discretionary_spend: { choice: "yes", probabilities: { yes: 0.84 } }
      }
    }
  },
  {
    id: "demo-3",
    date: "2026-12-22",
    merchant: "CityCare Clinic & Pharmacy, Pune",
    category: "Medical",
    total_inr: 2130,
    recoverable_inr: 500,
    estimated_monthly_savings_inr: 450,
    dispute_status: "Sent",
    flags: [
      "Unused Disposable PPE Kit billed on OPD visit (₹350)",
      "Arbitrary Biomedical Handling Surcharge (₹150)"
    ],
    line_items: [
      { item: "Consultation Fee", amount_inr: 600, flag: "ok" },
      { item: "Branded Multivitamin Strip", amount_inr: 480, flag: "high" },
      { item: "Disposable PPE Kit (OPD)", amount_inr: 350, flag: "junk_fee" },
      { item: "Biomedical Handling Surcharge", amount_inr: 150, flag: "junk_fee" },
      { item: "Complete Blood Count (CBC)", amount_inr: 550, flag: "ok" }
    ],
    savings_actions: [
      "Request removal of unused OPD PPE kit (₹350) and biomedical surcharge (₹150).",
      "Ask doctor for generic salt composition — Jan Aushadhi saves ~75% on multivitamins.",
      "Compare NABL-accredited lab packages before booking walk-in blood tests."
    ],
    dispute_message: "Hi CityCare Billing Desk, on Invoice #CC-4418 (₹2,130), an unused PPE Kit (₹350) and Biomedical Handling Surcharge (₹150) were included for a routine OPD consultation. Requesting a ₹500 adjustment.",
    localized_summary: "CityCare के ₹2,130 बिल में ₹350 का unused PPE kit और ₹150 surcharge जुड़ा है। इसे dispute करके ₹500 बचाए जा सकते हैं।",
    prism_scores: {
      answers: {
        possible_overcharge_or_junk_fee: { choice: "yes", probabilities: { yes: 0.88 } },
        recurring_subscription_leak: { choice: "no", probabilities: { yes: 0.05 } },
        discretionary_spend: { choice: "no", probabilities: { yes: 0.12 } }
      }
    }
  }
];

const STORAGE_KEY = "lekha_bills_v1";
let bills = loadBills();
let categoryChart = null;
let leakChart = null;
let coachRecorder = null;
let coachChunks = [];

function loadBills() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DEMO_BILLS));
  return JSON.parse(JSON.stringify(DEMO_BILLS));
}

function saveBills() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bills));
  refreshAllViews();
}

const VIEW_META = {
  dashboard: ["Overview Dashboard", "Real-time household spend intelligence & leak recovery"],
  auditor: ["Bill Auditor", "Upload receipts or paste statements for 6-product Sarvam AI analysis"],
  ledger: ["Spend Ledger", "Search, filter, and export your audited Indian bills"],
  disputes: ["Dispute Center", "Recover illegal service charges & duplicates with localized messages"],
  coach: ["Voice Finance Coach", "Ask questions across your entire ledger in 10 Indian languages"]
};

function switchView(view) {
  document.querySelectorAll("main > section").forEach((s) => s.classList.add("hidden"));
  document.getElementById("view-" + view).classList.remove("hidden");
  document.querySelectorAll(".nav-item").forEach((b) => {
    b.classList.toggle("active", b.dataset.view === view);
  });
  document.getElementById("pageTitle").textContent = VIEW_META[view][0];
  document.getElementById("pageSubtitle").textContent = VIEW_META[view][1];
  if (view === "dashboard") renderCharts();
}

document.querySelectorAll(".nav-item").forEach((btn) => {
  btn.onclick = () => switchView(btn.dataset.view);
});
document.getElementById("topNewAuditBtn").onclick = () => switchView("auditor");

function inr(n) {
  return "₹" + Math.round(Number(n || 0)).toLocaleString("en-IN");
}

function refreshAllViews() {
  const totalSpend = bills.reduce((s, b) => s + Number(b.total_inr || 0), 0);
  const totalRec = bills.reduce((s, b) => s + Number(b.recoverable_inr || 0), 0);
  const monthlySave = bills.reduce((s, b) => s + Number(b.estimated_monthly_savings_inr || 0), 0);
  const disputeBills = bills.filter((b) => (b.recoverable_inr > 0 || b.dispute_message));

  document.getElementById("navLedgerCount").textContent = bills.length;
  document.getElementById("navDisputeCount").textContent = disputeBills.length;

  document.getElementById("kpiTotalSpend").textContent = inr(totalSpend);
  document.getElementById("kpiBillCount").textContent = bills.length + " bills audited";
  document.getElementById("kpiRecoverable").textContent = inr(totalRec);
  document.getElementById("kpiAnnualSavings").textContent = inr(monthlySave * 12);
  document.getElementById("kpiMonthlySavings").textContent = inr(monthlySave) + " / month est.";
  document.getElementById("kpiDisputes").textContent = disputeBills.length;

  renderRecentBills();
  renderCharts();
  renderLedgerTable();
  renderDisputes();
}

function renderRecentBills() {
  const tbody = document.getElementById("recentBillsBody");
  if (!bills.length) {
    tbody.innerHTML = '<tr><td colspan="6" class="px-5 py-8 text-center text-slate-400">No bills yet. Click + Audit Bill to start.</td></tr>';
    return;
  }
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
  }).join("");
}

function renderCharts() {
  const catMap = {};
  bills.forEach((b) => {
    catMap[b.category || "Other"] = (catMap[b.category || "Other"] || 0) + Number(b.total_inr || 0);
  });
  const catCtx = document.getElementById("categoryChart");
  if (categoryChart) categoryChart.destroy();
  categoryChart = new Chart(catCtx, {
    type: "doughnut",
    data: {
      labels: Object.keys(catMap),
      datasets: [{
        data: Object.values(catMap),
        backgroundColor: ["#4f46e5", "#f59e0b", "#10b981", "#ec4899", "#06b6d4", "#8b5cf6"],
        borderWidth: 0
      }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: "right", labels: { boxWidth: 10, font: { size: 11 } } } } }
  });

  const leakCtx = document.getElementById("leakChart");
  if (leakChart) leakChart.destroy();
  leakChart = new Chart(leakCtx, {
    type: "bar",
    data: {
      labels: bills.slice(0, 6).map((b) => b.merchant.slice(0, 18)),
      datasets: [
        { label: "Total Spend (₹)", data: bills.slice(0, 6).map((b) => b.total_inr), backgroundColor: "#cbd5e1", borderRadius: 6 },
        { label: "Recoverable Leak (₹)", data: bills.slice(0, 6).map((b) => b.recoverable_inr || 0), backgroundColor: "#e11d48", borderRadius: 6 }
      ]
    },
    options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } }, plugins: { legend: { labels: { boxWidth: 10, font: { size: 11 } } } } }
  });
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
  const tbody = document.getElementById("ledgerTableBody");
  tbody.innerHTML = filtered.length ? filtered.map((b) => \`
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
    </tr>\`).join("") : '<tr><td colspan="7" class="px-5 py-8 text-center text-slate-400">No matching bills.</td></tr>';
}

function renderDisputes() {
  const list = bills.filter((b) => b.recoverable_inr > 0 || b.dispute_message);
  const totalRec = list.reduce((s, b) => s + Number(b.recoverable_inr || 0), 0);
  document.getElementById("disputeTotalBadge").textContent = inr(totalRec) + " Recoverable";
  const wrap = document.getElementById("disputeCards");
  wrap.innerHTML = list.length ? list.map((b) => \`
    <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between space-y-3">
      <div>
        <div class="flex items-start justify-between gap-2">
          <div>
            <div class="text-xs text-slate-500">\${b.date} · \${b.category}</div>
            <h3 class="font-bold text-slate-900">\${b.merchant}</h3>
          </div>
          <span class="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 font-mono text-xs font-bold">\${inr(b.recoverable_inr)}</span>
        </div>
        <p id="disp-msg-\${b.id}" class="mt-3 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed whitespace-pre-wrap">\${b.dispute_message || "Flagged overcharge detected."}</p>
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
    </div>\`).join("") : '<div class="col-span-2 bg-white rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">No disputes yet — audit a bill with junk fees or duplicates to generate refund drafts.</div>';
}

window.updateDisputeStatus = (id, val) => {
  const b = bills.find((x) => x.id === id);
  if (b) { b.dispute_status = val; saveBills(); }
};
window.copyDispute = (id) => {
  const el = document.getElementById("disp-msg-" + id);
  if (el) navigator.clipboard.writeText(el.textContent);
};
window.translateDispute = async (id) => {
  const b = bills.find((x) => x.id === id);
  if (!b) return;
  const lang = document.getElementById("globalLang").value;
  const el = document.getElementById("disp-msg-" + id);
  el.textContent = "Translating with Sarvam Mayura...";
  const resp = await fetch("/api/translate", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ text: b.dispute_message, language: lang })
  });
  const data = await resp.json();
  el.textContent = data.translated || b.dispute_message;
};
window.deleteBill = (id) => {
  bills = bills.filter((b) => b.id !== id);
  saveBills();
};
window.inspectBill = (id) => {
  const b = bills.find((x) => x.id === id);
  if (!b) return;
  switchView("auditor");
  renderAuditPanel({ audit: b, prism_scores: b.prism_scores, localized_summary: b.localized_summary, audio_b64: b.audio_b64 || null });
};

function renderAuditPanel(data) {
  document.getElementById("auditEmpty").classList.add("hidden");
  document.getElementById("auditResultWrap").classList.remove("hidden");
  const a = data.audit || {};
  document.getElementById("resCategory").textContent = a.category || "Audit";
  document.getElementById("resMerchant").textContent = a.merchant || "Audited Bill";
  document.getElementById("resTotal").textContent = inr(a.total_inr);
  document.getElementById("resRecoverable").textContent = a.recoverable_inr ? "Recoverable leak: " + inr(a.recoverable_inr) : "No recoverable overcharge";

  const prismEl = document.getElementById("prismBars");
  const answers = data.prism_scores?.answers || {};
  const labels = {
    possible_overcharge_or_junk_fee: "Overcharge / Junk Fee",
    recurring_subscription_leak: "Subscription Leak",
    discretionary_spend: "Discretionary Spend"
  };
  prismEl.innerHTML = Object.entries(labels).map(([k, label]) => {
    const ans = answers[k];
    const pct = ans?.probabilities?.yes != null ? Math.round(ans.probabilities.yes * 100) : null;
    const isYes = ans?.choice === "yes";
    return \`<div class="p-3 rounded-xl border \${isYes ? "bg-amber-50 border-amber-200" : "bg-slate-50 border-slate-200"}">
      <div class="text-[11px] text-slate-600">\${label}</div>
      <div class="text-sm font-bold mt-0.5 \${isYes ? "text-amber-900" : "text-slate-800"}">\${ans?.choice ? ans.choice.toUpperCase() : "—"} \${pct != null ? "(" + pct + "%)" : ""}</div>
    </div>\`;
  }).join("");

  document.getElementById("resSummary").textContent = data.localized_summary || a.short_spoken_summary_en || "";
  const audioEl = document.getElementById("resAudio");
  if (data.audio_b64) {
    audioEl.src = "data:audio/wav;base64," + data.audio_b64;
    audioEl.classList.remove("hidden");
  } else {
    audioEl.classList.add("hidden");
  }

  document.getElementById("resFlags").innerHTML = (a.flags || []).length
    ? a.flags.map((f) => \`<li class="p-2.5 rounded-lg bg-rose-50 border border-rose-100">• \${f}</li>\`).join("")
    : '<li class="text-slate-500">No suspicious charges flagged.</li>';

  document.getElementById("resItems").innerHTML = (a.line_items || []).map((it) => {
    const badge = it.flag && it.flag !== "ok"
      ? \`<span class="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-rose-100 text-rose-800">\${it.flag}</span>\`
      : \`<span class="px-1.5 py-0.5 rounded text-[10px] bg-slate-100 text-slate-600">ok</span>\`;
    return \`<div class="py-2 flex items-center justify-between gap-2"><span>\${it.item}</span><div class="flex items-center gap-2">\${badge}<span class="font-mono font-semibold">\${inr(it.amount_inr)}</span></div></div>\`;
  }).join("");

  document.getElementById("resActions").innerHTML = (a.savings_actions || []).map((s) => \`<li>\${s}</li>\`).join("");
}

// Auditor interactions
document.querySelectorAll(".preset-btn").forEach((btn) => {
  btn.onclick = () => { document.getElementById("billText").value = PRESETS[btn.dataset.preset]; };
});
document.getElementById("fileInput").onchange = (e) => {
  const f = e.target.files[0];
  document.getElementById("fileLabel").textContent = f ? "Selected: " + f.name : "Drop receipt photo / PDF here or click to browse";
};

document.getElementById("auditBtn").onclick = async () => {
  const file = document.getElementById("fileInput").files[0];
  const text = document.getElementById("billText").value.trim();
  const lang = document.getElementById("globalLang").value;
  const audio = document.getElementById("audioCheck").checked;
  if (!file && !text) { alert("Upload a bill or pick a preset first."); return; }

  const btn = document.getElementById("auditBtn");
  const pipe = document.getElementById("pipelineSteps");
  const stepStatus = document.getElementById("stepStatus");
  btn.disabled = true;
  pipe.classList.remove("hidden");
  stepStatus.textContent = file
    ? "⏳ 1/5 Document AI OCR → 2/5 Prism Risk → 3/5 Sarvam 105B → 4/5 Mayura → 5/5 Bulbul..."
    : "⏳ 1/4 Prism Risk → 2/4 Sarvam 105B Audit → 3/4 Mayura Translation → 4/4 Bulbul Audio...";

  try {
    const fd = new FormData();
    if (file) fd.append("file", file);
    fd.append("bill_text", text);
    fd.append("language", lang);
    fd.append("generate_audio", audio ? "1" : "0");
    const resp = await fetch("/api/audit", { method: "POST", body: fd });
    const data = await resp.json();
    if (!resp.ok) throw new Error(data.error || "Audit failed");

    const a = data.audit || {};
    const newRecord = {
      id: "bill-" + Date.now(),
      date: a.date || new Date().toISOString().slice(0, 10),
      merchant: a.merchant || "Audited Merchant",
      category: a.category || "Other",
      total_inr: Number(a.total_inr || 0),
      recoverable_inr: Number(a.recoverable_inr || 0),
      estimated_monthly_savings_inr: Number(a.estimated_monthly_savings_inr || 0),
      dispute_status: "Draft",
      flags: a.flags || [],
      line_items: a.line_items || [],
      savings_actions: a.savings_actions || [],
      dispute_message: a.dispute_message || "",
      localized_summary: data.localized_summary || "",
      prism_scores: data.prism_scores || {}
    };
    bills.unshift(newRecord);
    saveBills();
    renderAuditPanel(data);
    stepStatus.textContent = "✅ Saved to Ledger & Dispute Center!";
  } catch (err) {
    stepStatus.textContent = "❌ " + err.message;
  } finally {
    btn.disabled = false;
  }
};

// Ledger controls
["ledgerSearch", "ledgerCatFilter", "ledgerOnlyLeaks"].forEach((id) => {
  document.getElementById(id).oninput = renderLedgerTable;
});
document.getElementById("resetDemoBtn").onclick = () => {
  bills = JSON.parse(JSON.stringify(DEMO_BILLS));
  saveBills();
};
document.getElementById("clearAllBtn").onclick = () => {
  if (confirm("Clear all bills from your local ledger?")) { bills = []; saveBills(); }
};
document.getElementById("exportCsvBtn").onclick = () => {
  const rows = [["Date", "Merchant", "Category", "Total_INR", "Recoverable_INR", "Flags"]];
  bills.forEach((b) => rows.push([b.date, b.merchant, b.category, b.total_inr, b.recoverable_inr, (b.flags || []).join(" | ")]));
  const csv = rows.map((r) => r.map((v) => '"' + String(v || "").replace(/"/g, '""') + '"').join(",")).join("\\n");
  const a = document.createElement("a");
  a.href = "data:text/csv;charset=utf-8," + encodeURIComponent(csv);
  a.download = "lekha-spend-ledger.csv";
  a.click();
};

// Voice Coach
function appendCoachMsg(role, text, audioB64 = null) {
  const box = document.getElementById("coachMessages");
  if (box.children.length === 1 && box.children[0].classList.contains("text-center")) box.innerHTML = "";
  const div = document.createElement("div");
  div.className = role === "user"
    ? "ml-auto max-w-[80%] bg-indigo-600 text-white rounded-2xl px-4 py-2.5 text-xs"
    : "mr-auto max-w-[85%] bg-white border border-slate-200 text-slate-800 rounded-2xl px-4 py-3 text-xs space-y-2 shadow-sm";
  div.innerHTML = \`<div class="leading-relaxed">\${text}</div>\`;
  if (audioB64) {
    div.innerHTML += \`<audio controls class="w-full h-8" src="data:audio/wav;base64,\${audioB64}"></audio>\`;
  }
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

async function askCoach(audioBlob = null, presetText = null) {
  const input = document.getElementById("coachInput");
  const q = presetText || input.value.trim();
  if (!audioBlob && !q) return;
  if (!audioBlob) {
    appendCoachMsg("user", q);
    input.value = "";
  } else {
    appendCoachMsg("user", "🎙️ Voice question sent to Saaras v4...");
  }

  const fd = new FormData();
  if (audioBlob) fd.append("audio", audioBlob, "coach.webm");
  fd.append("question", q);
  fd.append("ledger", JSON.stringify(bills.map((b) => ({
    date: b.date, merchant: b.merchant, category: b.category,
    total_inr: b.total_inr, recoverable_inr: b.recoverable_inr, flags: b.flags
  }))));
  fd.append("language", document.getElementById("globalLang").value);

  const btn = document.getElementById("coachSendBtn");
  btn.disabled = true;
  try {
    const resp = await fetch("/api/coach", { method: "POST", body: fd });
    const data = await resp.json();
    if (!resp.ok) throw new Error(data.error || "Coach failed");
    const prefix = data.transcript ? \`<div class="text-[11px] text-indigo-600 font-medium mb-1">Heard (Saaras v4): "\${data.transcript}"</div>\` : "";
    appendCoachMsg("assistant", prefix + (data.answer || ""), data.audio_b64 || null);
  } catch (err) {
    appendCoachMsg("assistant", "Error: " + err.message);
  } finally {
    btn.disabled = false;
  }
}

document.getElementById("coachSendBtn").onclick = () => askCoach(null);
document.getElementById("coachInput").onkeydown = (e) => { if (e.key === "Enter") askCoach(null); };
document.querySelectorAll(".coach-chip").forEach((c) => { c.onclick = () => askCoach(null, c.textContent); });

document.getElementById("coachMicBtn").onclick = async () => {
  const btn = document.getElementById("coachMicBtn");
  if (coachRecorder && coachRecorder.state === "recording") {
    coachRecorder.stop();
    btn.textContent = "🎙️ Mic";
    return;
  }
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  coachChunks = [];
  coachRecorder = new MediaRecorder(stream);
  coachRecorder.ondataavailable = (e) => { if (e.data.size > 0) coachChunks.push(e.data); };
  coachRecorder.onstop = () => {
    stream.getTracks().forEach((t) => t.stop());
    askCoach(new Blob(coachChunks, { type: "audio/webm" }));
  };
  coachRecorder.start();
  btn.textContent = "⏹ Stop";
};

refreshAllViews();
</script>
</body>
</html>`;
