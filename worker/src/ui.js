// Lekha — Everyday Consumer Money Saver & Bill Protector for Indian Households
// Pure minimal light fintech aesthetic (Monarch Money + Rocket Money + Jupiter)

export const SAAS_HTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover" />
  <title>Lekha — Your Family Money Saver</title>
  <meta name="theme-color" content="#FFFFFF" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="https://unpkg.com/lucide@latest"></script>
  <style>
    :root {
      --bg: #F8FAFC;
      --surface: #FFFFFF;
      --ink: #0F172A;
      --muted: #475569;
      --line: #E2E8F0;
      --accent: #059669;
      --accent-hover: #047857;
    }
    html, body {
      background: var(--bg);
      color: var(--ink);
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
    }
    .tabular { font-variant-numeric: tabular-nums; }
    .card {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      box-shadow: 0 1px 2px rgba(15, 23, 42, 0.03), 0 8px 24px -16px rgba(15, 23, 42, 0.06);
    }
    .nav-active {
      background: #ECFDF5;
      color: #047857;
      font-weight: 700;
    }
    .mobile-dock {
      background: rgba(255, 255, 255, 0.9);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid rgba(226, 232, 240, 0.95);
      box-shadow: 0 12px 32px -10px rgba(15, 23, 42, 0.14);
    }
    .mnav-active { color: #059669 !important; }
    .mnav-active .mnav-pill { background: #ECFDF5; }
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .fade-up { animation: fadeUp 0.28s cubic-bezier(.16,1,.3,1) both; }
    @keyframes wavePulse {
      0%, 100% { transform: scaleY(0.32); }
      50% { transform: scaleY(1); }
    }
    .wave { display: inline-flex; align-items: center; gap: 3px; height: 16px; }
    .wave span {
      width: 2.5px; height: 100%; border-radius: 999px;
      background: currentColor; transform: scaleY(0.32); transition: transform .2s ease;
    }
    .wave.playing span { animation: wavePulse 0.85s ease-in-out infinite; }
    .wave.playing span:nth-child(2) { animation-delay: .12s; }
    .wave.playing span:nth-child(3) { animation-delay: .24s; }
    .wave.playing span:nth-child(4) { animation-delay: .36s; }
    .wave.playing span:nth-child(5) { animation-delay: .48s; }
    .seg-active {
      background: #FFFFFF;
      color: #0F172A;
      box-shadow: 0 1px 3px rgba(15, 23, 42, 0.08);
    }
    button {
      transition: transform 0.16s cubic-bezier(.16,1,.3,1), background-color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease, color 0.16s ease;
    }
    button:active { transform: scale(0.98); }
    .card {
      transition: transform 0.22s cubic-bezier(.16,1,.3,1), box-shadow 0.22s cubic-bezier(.16,1,.3,1), border-color 0.22s ease;
    }
    .card-hover:hover {
      transform: translateY(-1px);
      box-shadow: 0 4px 14px -6px rgba(15, 23, 42, 0.09);
    }
    @keyframes tabEnter {
      from { opacity: 0; transform: translateY(10px) scale(0.995); }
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
    .backdrop-in { animation: backdropIn 0.22s ease-out both; }
    .scan-stage { position: relative; overflow: hidden; }
    @keyframes scanSweep {
      0% { transform: translateY(-100%); opacity: 0; }
      18% { opacity: 1; }
      82% { opacity: 1; }
      100% { transform: translateY(420%); opacity: 0; }
    }
    .scan-stage.scanning::after {
      content: "";
      position: absolute;
      left: 0; right: 0; top: 0;
      height: 52px;
      background: linear-gradient(180deg, rgba(5,150,105,0) 0%, rgba(5,150,105,0.16) 75%, rgba(5,150,105,0.65) 100%);
      pointer-events: none;
      animation: scanSweep 1.15s cubic-bezier(.4,0,.2,1) infinite;
    }
    .budget-bar {
      width: 0%;
      transition: width 0.72s cubic-bezier(.16,1,.3,1);
    }
    .editorial-img {
      transition: transform 0.55s cubic-bezier(.16,1,.3,1);
    }
    .editorial-frame:hover .editorial-img {
      transform: scale(1.025);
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

  <!-- ========================================================= -->
  <!-- DESKTOP LEFT RAIL (MINIMAL CONSUMER SIDEBAR)              -->
  <!-- ========================================================= -->
  <aside class="hidden lg:flex lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 bg-white border-r border-slate-200 flex-col justify-between p-5 z-30">
    <div>
      <a href="/" class="flex items-center gap-3 px-2 py-1.5 rounded-2xl hover:bg-slate-50 transition">
        <div class="w-9 h-9 rounded-xl bg-[#059669] text-white flex items-center justify-center font-extrabold text-sm shadow-sm">L</div>
        <div>
          <div class="text-sm font-extrabold tracking-tight text-slate-900">Lekha</div>
          <div class="text-[11px] text-slate-500">Family money saver</div>
        </div>
      </a>

      <nav class="mt-7 space-y-1">
        <button data-tab="home" class="tab-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 transition text-left">
          <i data-lucide="home" class="w-4 h-4"></i>
          <span>Home</span>
        </button>
        <button data-tab="bills" class="tab-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 transition text-left">
          <i data-lucide="receipt" class="w-4 h-4"></i>
          <span class="flex-1">Bills &amp; Claims</span>
          <span id="navClaimsBadge" class="hidden px-2 py-0.5 rounded-full bg-emerald-50 text-[#047857] text-[11px] font-bold tabular">0</span>
        </button>
        <button data-tab="subscriptions" class="tab-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 transition text-left">
          <i data-lucide="repeat" class="w-4 h-4"></i>
          <span>Subscriptions</span>
        </button>
        <button data-tab="family" class="tab-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 transition text-left">
          <i data-lucide="heart-handshake" class="w-4 h-4"></i>
          <span>Family &amp; Ask</span>
        </button>
      </nav>
    </div>

    <div class="pt-4 border-t border-slate-200">
      <button id="sidebarAccountBtn" type="button" class="w-full flex items-center gap-3 p-2.5 rounded-2xl hover:bg-slate-50 transition text-left">
        <div id="sidebarAvatar" class="w-9 h-9 rounded-full bg-emerald-50 border border-emerald-200 text-[#047857] flex items-center justify-center font-bold text-xs shrink-0">R</div>
        <div class="min-w-0 flex-1">
          <div id="sidebarUserName" class="text-xs font-bold text-slate-900 truncate">Your Account</div>
          <div id="sidebarUserEmail" class="text-[11px] text-slate-500 truncate">Settings &amp; export</div>
        </div>
        <i data-lucide="chevron-right" class="w-4 h-4 text-slate-400"></i>
      </button>
    </div>
  </aside>

  <!-- ========================================================= -->
  <!-- MAIN CONSUMER SHELL                                       -->
  <!-- ========================================================= -->
  <div class="lg:pl-64 min-h-screen flex flex-col">

    <!-- Clean Minimal Top Header -->
    <header class="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <div class="flex items-center gap-2.5 min-w-0">
          <div class="lg:hidden w-8 h-8 rounded-xl bg-[#059669] text-white flex items-center justify-center font-extrabold text-xs shrink-0">L</div>
          <div class="min-w-0">
            <h1 id="headerTitle" class="text-base sm:text-lg font-extrabold tracking-tight text-slate-900 truncate">Namaste</h1>
          </div>
        </div>

        <div class="flex items-center gap-2.5 shrink-0">
          <label class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F8FAFC] border border-slate-200 text-xs font-semibold text-slate-700">
            <i data-lucide="languages" class="w-3.5 h-3.5 text-[#059669]"></i>
            <select id="langSelect" class="bg-transparent focus:outline-none text-xs font-semibold text-slate-800 cursor-pointer">
              <option value="en-IN">English</option>
              <option value="hi-IN">हिंदी</option>
              <option value="mr-IN">मराठी</option>
              <option value="ta-IN">தமிழ்</option>
              <option value="te-IN">తెలుగు</option>
              <option value="kn-IN">ಕನ್ನಡ</option>
              <option value="bn-IN">বাংলা</option>
              <option value="gu-IN">ગુજરાતી</option>
            </select>
          </label>

          <button id="topAccountBtn" type="button" title="Account & Settings" class="w-9 h-9 rounded-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-[#047857] flex items-center justify-center font-bold text-xs transition">
            <span id="topAvatarInitial">R</span>
          </button>
        </div>
      </div>
    </header>

    <main class="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 pt-6 pb-28 lg:pb-12">

      <!-- ========================================================= -->
      <!-- TAB 1: HOME (YOUR CALM MONEY OVERVIEW)                    -->
      <!-- ========================================================= -->
      <section id="tab-home" class="tab-panel space-y-6 fade-up">

        <!-- Hero Savings Card -->
        <div class="card rounded-3xl p-6 sm:p-8 bg-white">
          <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6">
            <div>
              <div class="inline-flex items-center gap-2 text-xs font-semibold text-[#047857] bg-emerald-50 border border-emerald-200/80 px-3 py-1 rounded-full">
                <span class="w-2 h-2 rounded-full bg-[#059669]"></span>
                <span>Protected by Lekha</span>
              </div>
              <div class="mt-4 text-sm font-medium text-slate-500">Total recovered &amp; saved</div>
              <div id="heroTotalSaved" class="mt-1 text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 tabular">₹0</div>

              <div class="mt-4 flex flex-wrap items-center gap-4 text-xs sm:text-sm">
                <div class="flex items-center gap-1.5 text-slate-600">
                  <span class="w-2 h-2 rounded-full bg-[#059669]"></span>
                  <span>Refunded:</span>
                  <strong id="heroRecovered" class="text-slate-900 tabular">₹0</strong>
                </div>
                <div class="flex items-center gap-1.5 text-slate-600">
                  <span class="w-2 h-2 rounded-full bg-amber-500"></span>
                  <span>In progress:</span>
                  <strong id="heroPending" class="text-slate-900 tabular">₹0</strong>
                </div>
                <div class="flex items-center gap-1.5 text-slate-600">
                  <span class="w-2 h-2 rounded-full bg-slate-300"></span>
                  <span>Bills checked:</span>
                  <strong id="heroBillsCount" class="text-slate-900 tabular">0</strong>
                </div>
              </div>
            </div>

            <div class="flex flex-col items-stretch sm:items-end gap-2.5 shrink-0">
              <button id="weeklySummaryBtn" type="button" class="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-[#047857] text-sm font-bold transition">
                <i data-lucide="volume-2" class="w-4 h-4"></i>
                <span id="weeklySummaryLabel">Listen to Weekly Summary</span>
                <span id="weeklyWave" class="wave text-[#059669]"><span></span><span></span><span></span><span></span><span></span></span>
              </button>
              <span class="text-[11px] text-slate-400 sm:text-right">Calm spoken update in your chosen language</span>
            </div>
          </div>

          <!-- Spoken Weekly Summary Card (appears cleanly when tapped) -->
          <div id="weeklySummaryCard" class="hidden mt-5 p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 text-sm text-slate-700 leading-relaxed">
            <div class="flex items-center justify-between mb-1.5">
              <span class="text-xs font-bold text-[#047857]">This Week's Family Money Summary</span>
              <button id="closeWeeklySummary" type="button" class="text-xs text-slate-400 hover:text-slate-700">Hide</button>
            </div>
            <p id="weeklySummaryText" class="text-sm text-slate-700"></p>
          </div>
        </div>

        <!-- Primary Quick Action -->
        <button id="homeScanCta" type="button" class="w-full flex items-center justify-between gap-4 p-5 rounded-3xl bg-[#059669] hover:bg-[#047857] text-white shadow-sm transition group">
          <div class="flex items-center gap-4 text-left">
            <div class="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
              <i data-lucide="scan-line" class="w-5 h-5"></i>
            </div>
            <div>
              <div class="text-base font-extrabold">Scan a bill for hidden charges</div>
              <div class="text-xs text-emerald-50/90 mt-0.5">Upload a photo, PDF, or paste any restaurant, pharmacy, or hospital bill</div>
            </div>
          </div>
          <i data-lucide="arrow-right" class="w-5 h-5 shrink-0 group-hover:translate-x-0.5 transition"></i>
        </button>

        <!-- Needs Your Attention Action Stack -->
        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <h2 class="text-base font-extrabold text-slate-900">Needs your attention</h2>
            <span id="attentionCount" class="text-xs font-semibold text-slate-500">Checking...</span>
          </div>
          <div id="attentionStack" class="space-y-3"></div>
        </div>

        <!-- Calm 3-Step Story Strip -->
        <div class="grid sm:grid-cols-3 gap-3 pt-1">
          <div class="card rounded-2xl p-4">
            <div class="w-8 h-8 rounded-xl bg-emerald-50 text-[#059669] flex items-center justify-center mb-2.5">
              <i data-lucide="receipt" class="w-4 h-4"></i>
            </div>
            <div class="text-sm font-bold text-slate-900">Spot unfair fees</div>
            <p class="text-xs text-slate-500 mt-1 leading-relaxed">Catch optional service charges, duplicate medicines, and billing mistakes in seconds.</p>
          </div>
          <div class="card rounded-2xl p-4">
            <div class="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-2.5">
              <i data-lucide="repeat" class="w-4 h-4"></i>
            </div>
            <div class="text-sm font-bold text-slate-900">Stop silent auto-pays</div>
            <p class="text-xs text-slate-500 mt-1 leading-relaxed">See every recurring UPI and OTT charge before it quietly drains your account.</p>
          </div>
          <div class="card rounded-2xl p-4">
            <div class="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mb-2.5">
              <i data-lucide="heart-handshake" class="w-4 h-4"></i>
            </div>
            <div class="text-sm font-bold text-slate-900">Protect your parents</div>
            <p class="text-xs text-slate-500 mt-1 leading-relaxed">Send warm spoken alerts in Marathi, Hindi, or Tamil whenever a risky bill appears.</p>
          </div>
        </div>
      </section>

      <!-- ========================================================= -->
      <!-- TAB 2: BILLS & CLAIMS (UNIFIED SCAN + CLAIMS + HISTORY)   -->
      <!-- ========================================================= -->
      <section id="tab-bills" class="tab-panel hidden space-y-6 fade-up">

        <!-- Clean 3-Pill Segmented Toggle -->
        <div class="inline-flex p-1 rounded-2xl bg-slate-200/70 border border-slate-200 w-full sm:w-auto">
          <button type="button" data-sub="scan" class="bills-seg seg-active flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition">Scan &amp; Check</button>
          <button type="button" data-sub="claims" class="bills-seg flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-600 transition">My Claims <span id="claimsSegCount" class="ml-1 tabular">(0)</span></button>
          <button type="button" data-sub="past" class="bills-seg flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-600 transition">Past Bills</button>
        </div>

        <!-- SUBVIEW A: SCAN & CHECK -->
        <div id="bills-sub-scan" class="bills-sub grid lg:grid-cols-12 gap-6 items-start">
          <div class="lg:col-span-6 card rounded-3xl p-5 sm:p-6 space-y-4">
            <div class="flex items-center gap-4">
              <div class="editorial-frame w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border border-slate-200 bg-[#F8FAFC] shrink-0">
                <img src="/assets/solution-scan.jpg" alt="Scanning a bill for hidden charges" class="editorial-img w-full h-full object-cover" loading="lazy" />
              </div>
              <div class="min-w-0">
                <h2 class="text-lg font-extrabold text-slate-900 leading-snug">Check a bill for hidden charges</h2>
                <p class="text-xs text-slate-500 mt-1 leading-relaxed">Upload a receipt photo or PDF, paste the text, or try an everyday Indian bill below.</p>
              </div>
            </div>

            <!-- 3 Everyday Sample Chips -->
            <div class="flex flex-wrap gap-2">
              <button type="button" data-sample="dinner" class="sample-chip px-3 py-1.5 rounded-full bg-slate-100 hover:bg-emerald-50 hover:text-[#047857] border border-slate-200 text-xs font-semibold text-slate-700 transition">Dinner bill</button>
              <button type="button" data-sample="hospital" class="sample-chip px-3 py-1.5 rounded-full bg-slate-100 hover:bg-emerald-50 hover:text-[#047857] border border-slate-200 text-xs font-semibold text-slate-700 transition">Hospital bill</button>
              <button type="button" data-sample="ott" class="sample-chip px-3 py-1.5 rounded-full bg-slate-100 hover:bg-emerald-50 hover:text-[#047857] border border-slate-200 text-xs font-semibold text-slate-700 transition">UPI / OTT charges</button>
            </div>

            <!-- Clean Tap-to-Upload Dropzone -->
            <label class="block rounded-2xl border-2 border-dashed border-slate-200 hover:border-[#059669] bg-[#F8FAFC] hover:bg-emerald-50/30 p-5 text-center cursor-pointer transition">
              <div class="w-10 h-10 mx-auto rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#059669] shadow-sm">
                <i data-lucide="upload-cloud" class="w-5 h-5"></i>
              </div>
              <div id="uploadFileName" class="text-xs font-bold text-slate-800 mt-2">Tap to upload a receipt photo or PDF</div>
              <div class="text-[11px] text-slate-500 mt-0.5">Supports JPG, PNG, or multi-page PDF bills</div>
              <input id="billFileInput" type="file" accept="image/*,.pdf" class="hidden" />
            </label>

            <div>
              <label for="billTextInput" class="block text-xs font-semibold text-slate-600 mb-1.5">Or paste bill details</label>
              <textarea id="billTextInput" rows="5" placeholder="Paste itemized bill lines here..." class="w-full rounded-2xl bg-[#F8FAFC] border border-slate-200 focus:bg-white focus:border-[#059669] focus:outline-none p-3.5 text-xs sm:text-sm text-slate-900 leading-relaxed"></textarea>
            </div>

            <button id="checkBillBtn" type="button" class="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#059669] hover:bg-[#047857] text-white text-sm font-bold shadow-sm transition">
              <i data-lucide="search-check" class="w-4 h-4"></i>
              <span id="checkBillBtnLabel">Check for Hidden Charges</span>
            </button>
          </div>

          <!-- Right: Crisp Human Itemized Bill Result -->
          <div id="scanStageCard" class="lg:col-span-6 card scan-stage rounded-3xl p-5 sm:p-6 space-y-4">
            <div class="flex items-center justify-between">
              <h3 class="text-base font-extrabold text-slate-900">What we found</h3>
              <span id="scanStatusPill" class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-[11px] font-semibold">Ready to check</span>
            </div>

            <div id="scanFindingsList" class="space-y-2 text-sm">
              <div class="p-6 rounded-2xl bg-[#F8FAFC] border border-dashed border-slate-200 text-center text-xs text-slate-500">
                Choose a sample bill or upload your own to see every unfair charge highlighted in plain language.
              </div>
            </div>

            <div id="scanSummaryBox" class="hidden p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-3">
              <div class="flex items-center justify-between gap-3">
                <div>
                  <div class="text-xs font-semibold text-[#047857]">Estimated money you can get back</div>
                  <div id="scanSaveAmount" class="text-2xl font-extrabold text-slate-900 tabular mt-0.5">₹0</div>
                </div>
                <button id="startClaimBtn" type="button" class="px-4 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs sm:text-sm font-bold shadow-sm transition">
                  Start Refund Claim
                </button>
              </div>
              <div id="scanPlainNote" class="text-xs text-slate-700 leading-relaxed"></div>
            </div>
          </div>
        </div>

        <!-- SUBVIEW B: MY CLAIMS -->
        <div id="bills-sub-claims" class="bills-sub hidden space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 class="text-lg font-extrabold text-slate-900">Your refund claims</h2>
              <p class="text-xs text-slate-500">Track every dispute from open to money back in your account.</p>
            </div>
            <button type="button" id="newClaimFromListBtn" class="px-4 py-2 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold transition">+ Check Another Bill</button>
          </div>

          <div id="claimsList" class="space-y-3"></div>
        </div>

        <!-- SUBVIEW C: PAST BILLS -->
        <div id="bills-sub-past" class="bills-sub hidden space-y-4">
          <div class="card rounded-3xl p-5 sm:p-6 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 class="text-lg font-extrabold text-slate-900">Past audited bills</h2>
                <p class="text-xs text-slate-500">Search your saved receipts by merchant, category, or issue.</p>
              </div>
              <span id="pastBillsCount" class="text-xs font-semibold text-slate-500 tabular">0 bills</span>
            </div>

            <form id="pastSearchForm" class="flex gap-2">
              <input id="pastSearchInput" placeholder="Search bills (e.g. restaurant, pharmacy, service charge)..." class="flex-1 rounded-xl bg-[#F8FAFC] border border-slate-200 focus:bg-white focus:border-[#059669] focus:outline-none px-3.5 py-2.5 text-xs sm:text-sm text-slate-900" />
              <button type="submit" class="px-4 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs sm:text-sm font-bold transition">Search</button>
            </form>

            <div id="pastSearchResults" class="hidden space-y-2"></div>
            <div id="pastBillsList" class="space-y-2.5"></div>
          </div>
        </div>
      </section>

      <!-- ========================================================= -->
      <!-- TAB 3: SUBSCRIPTIONS & MONTHLY BUDGETS                    -->
      <!-- ========================================================= -->
      <section id="tab-subscriptions" class="tab-panel hidden space-y-6 fade-up">

        <!-- Editorial Header + 2-Card Summary -->
        <div class="card rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4 sm:gap-5">
          <div class="editorial-frame w-full sm:w-44 h-32 sm:h-28 rounded-2xl overflow-hidden border border-slate-200 bg-[#F8FAFC] shrink-0">
            <img src="/assets/problem-leaks.jpg" alt="Recurring subscriptions and household renewals" class="editorial-img w-full h-full object-cover" loading="lazy" />
          </div>
          <div class="min-w-0 text-center sm:text-left">
            <div class="text-xs font-semibold text-[#047857]">Recurring renewals &amp; monthly caps</div>
            <h2 class="text-base sm:text-lg font-extrabold text-slate-900 mt-0.5">Stop silent auto-pays before they renew</h2>
            <p class="text-xs text-slate-500 mt-1 leading-relaxed">See every monthly OTT, gym, and UPI mandate in one calm place alongside your household budgets.</p>
          </div>
        </div>

        <div class="grid sm:grid-cols-2 gap-4">
          <div class="card rounded-3xl p-5 sm:p-6">
            <div class="text-xs font-semibold text-slate-500">Monthly recurring</div>
            <div id="subMonthlyTotal" class="mt-1.5 text-3xl font-extrabold text-slate-900 tabular">₹0<span class="text-sm font-semibold text-slate-400">/mo</span></div>
            <div id="subActiveCount" class="text-xs text-slate-500 mt-1">0 active subscriptions</div>
          </div>
          <div class="card rounded-3xl p-5 sm:p-6">
            <div class="text-xs font-semibold text-slate-500">Potential yearly savings</div>
            <div id="subYearlySavings" class="mt-1.5 text-3xl font-extrabold text-[#059669] tabular">₹0<span class="text-sm font-semibold text-emerald-600/70">/yr</span></div>
            <div class="text-xs text-slate-500 mt-1">By cancelling unused or duplicate auto-pays</div>
          </div>
        </div>

        <!-- Recurring Subscriptions Card -->
        <div class="card rounded-3xl p-5 sm:p-6 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 class="text-base sm:text-lg font-extrabold text-slate-900">Recurring subscriptions &amp; auto-pays</h2>
              <p class="text-xs text-slate-500">Spot sneaky renewals and get clear steps to cancel them.</p>
            </div>
            <div class="flex items-center gap-2">
              <button id="checkTrapsBtn" type="button" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-[#047857] text-xs font-bold transition">
                <i data-lucide="shield-alert" class="w-3.5 h-3.5"></i>
                <span>Check for traps</span>
              </button>
              <button id="toggleAddSubBtn" type="button" class="px-3.5 py-2 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold transition">+ Add</button>
            </div>
          </div>

          <div id="trapAuditBanner" class="hidden p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-slate-800 leading-relaxed"></div>

          <form id="addSubForm" class="hidden p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 grid sm:grid-cols-4 gap-2.5 text-xs">
            <input id="subNameInput" placeholder="Service (e.g. Hotstar, Cult)" required class="rounded-xl bg-white border border-slate-200 focus:border-[#059669] focus:outline-none px-3 py-2 text-slate-900" />
            <input id="subAmountInput" type="number" placeholder="Amount in ₹" required class="rounded-xl bg-white border border-slate-200 focus:border-[#059669] focus:outline-none px-3 py-2 text-slate-900 tabular" />
            <select id="subCycleInput" class="rounded-xl bg-white border border-slate-200 px-3 py-2 text-slate-900">
              <option value="monthly">Monthly</option>
              <option value="annual">Yearly</option>
            </select>
            <button type="submit" class="rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-bold py-2 transition">Save Subscription</button>
          </form>

          <div id="subsList" class="space-y-2.5"></div>
        </div>

        <!-- Monthly Budgets Card -->
        <div class="card rounded-3xl p-5 sm:p-6 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 class="text-base sm:text-lg font-extrabold text-slate-900">Monthly household budgets</h2>
              <p class="text-xs text-slate-500">Gentle monthly caps for Dining, Groceries, Utilities, and Health.</p>
            </div>
            <button id="toggleAddBudgetBtn" type="button" class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition">+ Set Budget</button>
          </div>

          <form id="addBudgetForm" class="hidden p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 grid sm:grid-cols-3 gap-2.5 text-xs">
            <select id="budgetCategoryInput" class="rounded-xl bg-white border border-slate-200 px-3 py-2 text-slate-900">
              <option value="Dining">Dining</option>
              <option value="Groceries">Groceries</option>
              <option value="Utilities">Utilities</option>
              <option value="Health">Health</option>
              <option value="Shopping">Shopping</option>
              <option value="Travel">Travel</option>
            </select>
            <input id="budgetLimitInput" type="number" placeholder="Monthly limit in ₹" required class="rounded-xl bg-white border border-slate-200 focus:border-[#059669] focus:outline-none px-3 py-2 text-slate-900 tabular" />
            <button type="submit" class="rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-bold py-2 transition">Save Limit</button>
          </form>

          <div id="budgetsList" class="grid sm:grid-cols-2 gap-3"></div>
        </div>
      </section>

      <!-- ========================================================= -->
      <!-- TAB 4: FAMILY & ASK (PROTECT PARENTS + ASK LEKHA)         -->
      <!-- ========================================================= -->
      <section id="tab-family" class="tab-panel hidden space-y-6 fade-up">

        <!-- Family Circle -->
        <div class="card rounded-3xl p-5 sm:p-6 space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div class="flex items-center gap-4 min-w-0">
              <div class="editorial-frame w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border border-slate-200 bg-[#F8FAFC] shrink-0">
                <img src="/assets/family-guard.jpg" alt="Protecting family with warm voice alerts" class="editorial-img w-full h-full object-cover" loading="lazy" />
              </div>
              <div class="min-w-0">
                <h2 class="text-base sm:text-lg font-extrabold text-slate-900">Family circle</h2>
                <p class="text-xs text-slate-500 mt-1 leading-relaxed">Keep parents safe from sneaky charges with calm spoken alerts in their own language.</p>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <span id="familyWave" class="wave text-[#059669]"><span></span><span></span><span></span><span></span><span></span></span>
              <button id="toggleAddFamilyBtn" type="button" class="px-3.5 py-2 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold transition">+ Add Member</button>
            </div>
          </div>

          <form id="addFamilyForm" class="hidden p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 grid sm:grid-cols-4 gap-2.5 text-xs">
            <input id="famNameInput" placeholder="Name (e.g. Aai, Papa)" required class="rounded-xl bg-white border border-slate-200 focus:border-[#059669] focus:outline-none px-3 py-2 text-slate-900" />
            <input id="famRelationInput" placeholder="Relation (Mother)" class="rounded-xl bg-white border border-slate-200 focus:border-[#059669] focus:outline-none px-3 py-2 text-slate-900" />
            <select id="famLangInput" class="rounded-xl bg-white border border-slate-200 px-3 py-2 text-slate-900">
              <option value="mr-IN">Marathi (मराठी)</option>
              <option value="hi-IN">Hindi (हिंदी)</option>
              <option value="ta-IN">Tamil (தமிழ்)</option>
              <option value="te-IN">Telugu (తెలుగు)</option>
              <option value="kn-IN">Kannada (ಕನ್ನಡ)</option>
              <option value="gu-IN">Gujarati (ગુજરાતી)</option>
              <option value="en-IN">English</option>
            </select>
            <button type="submit" class="rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-bold py-2 transition">Add to Circle</button>
          </form>

          <div id="familyAlertBanner" class="hidden p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-slate-800 space-y-1">
            <div class="font-bold text-[#047857]">Voice alert ready &amp; playing</div>
            <p id="familyAlertText" class="leading-relaxed"></p>
          </div>

          <div id="familyList" class="grid sm:grid-cols-2 gap-3"></div>
        </div>

        <!-- Ask Lekha (Voice & Chat) -->
        <div class="card rounded-3xl p-5 sm:p-6 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 class="text-base sm:text-lg font-extrabold text-slate-900">Ask Lekha</h2>
              <p class="text-xs text-slate-500">Get clear answers about bills, refunds, and monthly spending in your language.</p>
            </div>
            <div class="flex items-center gap-2">
              <span id="askWave" class="wave text-[#059669]"><span></span><span></span><span></span><span></span><span></span></span>
              <button id="askMicBtn" type="button" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-[#047857] text-xs font-bold transition">
                <i data-lucide="mic" class="w-3.5 h-3.5"></i>
                <span id="askMicLabel">Speak</span>
              </button>
            </div>
          </div>

          <!-- 3 Everyday Consumer Starter Chips -->
          <div class="flex flex-wrap gap-2">
            <button type="button" class="ask-chip px-3 py-1.5 rounded-full bg-slate-100 hover:bg-emerald-50 hover:text-[#047857] border border-slate-200 text-xs font-semibold text-slate-700 transition" data-q="Can a restaurant force 10% service charge?">Can a restaurant force 10% service charge?</button>
            <button type="button" class="ask-chip px-3 py-1.5 rounded-full bg-slate-100 hover:bg-emerald-50 hover:text-[#047857] border border-slate-200 text-xs font-semibold text-slate-700 transition" data-q="How much did I spend this month?">How much did I spend this month?</button>
            <button type="button" class="ask-chip px-3 py-1.5 rounded-full bg-slate-100 hover:bg-emerald-50 hover:text-[#047857] border border-slate-200 text-xs font-semibold text-slate-700 transition" data-q="How do I stop a UPI auto-debit?">How do I stop a UPI auto-debit?</button>
          </div>

          <div id="askChatFeed" class="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 min-h-[220px] max-h-[360px] overflow-y-auto space-y-3 text-sm">
            <div class="p-3.5 rounded-2xl bg-white border border-slate-200 text-slate-700 max-w-[90%] leading-relaxed">
              <div class="text-[11px] font-bold text-[#059669] mb-1">Lekha</div>
              Namaste! Ask me anything about a bill, a refund claim, or your household spending — by typing or tapping Speak.
            </div>
          </div>

          <form id="askForm" class="flex gap-2">
            <input id="askInput" placeholder="Ask a question about your money or bills..." class="flex-1 rounded-xl bg-[#F8FAFC] border border-slate-200 focus:bg-white focus:border-[#059669] focus:outline-none px-4 py-2.5 text-sm text-slate-900" />
            <button type="submit" class="px-5 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-sm font-bold shadow-sm transition">Send</button>
          </form>
        </div>
      </section>
    </main>
  </div>

  <!-- ========================================================= -->
  <!-- FLOATING GLASSMORPHIC MOBILE BOTTOM NAV (4 CRISP ICONS)   -->
  <!-- ========================================================= -->
  <nav class="lg:hidden fixed bottom-3 inset-x-3 z-30 mobile-dock rounded-2xl px-2 py-1.5">
    <div class="grid grid-cols-4 gap-1">
      <button data-tab="home" class="mnav-btn flex flex-col items-center justify-center py-1 text-slate-500 transition">
        <span class="mnav-pill px-3.5 py-1 rounded-xl transition"><i data-lucide="home" class="w-4 h-4"></i></span>
        <span class="text-[10px] font-bold mt-0.5">Home</span>
      </button>
      <button data-tab="bills" class="mnav-btn flex flex-col items-center justify-center py-1 text-slate-500 transition">
        <span class="mnav-pill px-3.5 py-1 rounded-xl transition"><i data-lucide="receipt" class="w-4 h-4"></i></span>
        <span class="text-[10px] font-bold mt-0.5">Bills</span>
      </button>
      <button data-tab="subscriptions" class="mnav-btn flex flex-col items-center justify-center py-1 text-slate-500 transition">
        <span class="mnav-pill px-3.5 py-1 rounded-xl transition"><i data-lucide="repeat" class="w-4 h-4"></i></span>
        <span class="text-[10px] font-bold mt-0.5">Renewals</span>
      </button>
      <button data-tab="family" class="mnav-btn flex flex-col items-center justify-center py-1 text-slate-500 transition">
        <span class="mnav-pill px-3.5 py-1 rounded-xl transition"><i data-lucide="heart-handshake" class="w-4 h-4"></i></span>
        <span class="text-[10px] font-bold mt-0.5">Family</span>
      </button>
    </div>
  </nav>

  <!-- ========================================================= -->
  <!-- REFUND MESSAGE DRAWER (CLEAN CONSUMER PACKET VIEW)        -->
  <!-- ========================================================= -->
  <div id="refundModal" class="hidden fixed inset-0 z-50 bg-slate-500/20 backdrop-blur-xs backdrop-in flex items-end sm:items-center justify-center p-0 sm:p-4">
    <div class="sheet-up w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-3xl border border-slate-200 shadow-2xl p-6 space-y-4 max-h-[88vh] overflow-y-auto">
      <div class="flex items-start justify-between gap-3">
        <div>
          <h3 id="refundModalTitle" class="text-lg font-extrabold text-slate-900">Your Refund Message</h3>
          <p id="refundModalMeta" class="text-xs text-slate-500 mt-0.5"></p>
        </div>
        <button id="closeRefundModal" type="button" class="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>

      <div id="refundGrounds" class="space-y-1.5 text-xs text-slate-700"></div>

      <div>
        <div class="flex items-center justify-between mb-1.5">
          <span class="text-xs font-bold text-slate-700">Ready-to-send WhatsApp / Email message</span>
          <button id="copyRefundMsgBtn" type="button" class="text-xs font-bold text-[#059669] hover:underline">Copy message</button>
        </div>
        <textarea id="refundMessageBox" rows="6" readonly class="w-full rounded-2xl bg-[#F8FAFC] border border-slate-200 p-3.5 text-xs text-slate-800 leading-relaxed"></textarea>
      </div>

      <div class="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-slate-700">
        <strong class="text-[#047857]">Need official help?</strong> You can also share this claim directly with the National Consumer Helpline at <strong>1915</strong> or <span class="underline">consumerhelpline.gov.in</span>.
      </div>
    </div>
  </div>

  <!-- ========================================================= -->
  <!-- ACCOUNT & SETTINGS SHEET (TUCKED UNDER TOP-RIGHT AVATAR)  -->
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
          <a href="/api/export/csv" download="lekha-bills.csv" class="w-full flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 hover:bg-slate-50 text-sm font-semibold text-slate-800 transition">
            <span class="flex items-center gap-2.5"><i data-lucide="download" class="w-4 h-4 text-[#059669]"></i> Download Bills CSV</span>
            <i data-lucide="chevron-right" class="w-4 h-4 text-slate-400"></i>
          </a>

          <button id="logoutBtn" type="button" class="w-full flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 hover:bg-rose-50 hover:border-rose-200 text-sm font-semibold text-rose-700 transition">
            <span class="flex items-center gap-2.5"><i data-lucide="log-out" class="w-4 h-4"></i> Sign out</span>
            <i data-lucide="chevron-right" class="w-4 h-4"></i>
          </button>
        </div>

        <!-- Discreet Collapsed Advanced / Developer Integrations (kept out of consumer screens) -->
        <details class="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4">
          <summary class="text-xs font-bold text-slate-600 cursor-pointer select-none">Advanced / Developer Integrations</summary>
          <div class="mt-4 space-y-4 text-xs">
            <div class="flex flex-wrap gap-2">
              <a href="/.well-known/mcp.json" target="_blank" class="px-3 py-1.5 rounded-xl bg-white border border-slate-200 font-semibold text-slate-700 hover:border-[#059669]">MCP Manifest</a>
              <a href="/api/voice-agents/spec" target="_blank" class="px-3 py-1.5 rounded-xl bg-white border border-slate-200 font-semibold text-slate-700 hover:border-[#059669]">Voice Agent Spec</a>
            </div>

            <div class="space-y-2 pt-2 border-t border-slate-200">
              <div class="font-bold text-slate-700">API Keys</div>
              <form id="createKeyForm" class="flex gap-2">
                <input id="keyNameInput" placeholder="Label (e.g. Personal)" required class="flex-1 rounded-xl bg-white border border-slate-200 px-3 py-2 text-xs text-slate-900" />
                <button type="submit" class="px-3.5 py-2 rounded-xl bg-[#059669] text-white font-bold">Create</button>
              </form>
              <div id="newKeyBox" class="hidden p-3 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1.5">
                <div class="font-bold text-[#047857]">Copy your key (shown once):</div>
                <div class="flex gap-1.5">
                  <input id="newKeyVal" readonly class="flex-1 rounded-lg bg-white border border-emerald-200 px-2.5 py-1.5 text-[11px] font-mono text-slate-900" />
                  <button id="copyKeyBtn" type="button" class="px-2.5 py-1.5 rounded-lg bg-[#059669] text-white font-bold">Copy</button>
                </div>
              </div>
              <div id="keysList" class="space-y-1.5"></div>
            </div>
          </div>
        </details>
      </div>

      <div class="pt-6 text-[11px] text-slate-400">Lekha · Built for Indian households</div>
    </div>
  </div>

  <!-- Clean Toast Notification -->
  <div id="toast" class="hidden fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 px-4 py-2.5 rounded-2xl bg-white border border-slate-200 shadow-lg text-xs font-bold text-slate-900"></div>

  <script>
  (function () {
    "use strict";

    var STATE = {
      user: null,
      bills: [],
      budgets: [],
      disputes: [],
      disputeSummary: { count: 0, total_claimed_inr: 0, total_recovered_inr: 0, pending_inr: 0 },
      subs: [],
      family: [],
      keys: [],
      lastScan: { merchant: "", claim_inr: 0, reason: "" },
      activeTab: "home"
    };

    var SAMPLES = {
      dinner: {
        merchant: "Barbeque Nation Pune",
        text: "Barbeque Nation Pune\\n2x Unlimited Veg Buffet: Rs 2,400\\n2x Fresh Lime Soda: Rs 360\\nSubtotal: Rs 2,760\\nMandatory Service Charge (10%): Rs 276\\nGST on Service Charge (5%): Rs 14\\nCGST 2.5% + SGST 2.5%: Rs 138\\nGrand Total: Rs 3,188"
      },
      hospital: {
        merchant: "CityCare Pharmacy & Diagnostics",
        text: "CityCare Pharmacy & Diagnostics\\nLipitor 10mg Strip x1: Rs 320\\nLipitor 10mg Strip x1 (Duplicate Entry): Rs 320\\nSurgical Gloves & Consumables Kit: Rs 480\\nProcessing Convenience Fee: Rs 150\\nTotal Paid: Rs 1,270"
      },
      ott: {
        merchant: "StreamPlus Annual Auto-Renew",
        text: "UPI AutoPay Debit Alert\\nMerchant: StreamPlus Entertainment\\nAuto-renewed Annual Plan (No prior reminder): Rs 1,499\\nDuplicate Add-on Sports Pack: Rs 299\\nTotal Debited: Rs 1,798"
      }
    };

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

    var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function animateCurrency(el, target) {
      if (!el) return;
      var to = Math.max(0, Math.round(Number(target || 0)));
      var from = Number(el.getAttribute("data-val") || 0);
      el.setAttribute("data-val", String(to));
      if (prefersReduced || from === to) {
        el.textContent = inr(to);
        return;
      }
      var start = performance.now();
      var dur = 680;
      function tick(now) {
        var t = Math.min(1, (now - start) / dur);
        var eased = 1 - Math.pow(1 - t, 3);
        el.textContent = inr(from + (to - from) * eased);
        if (t < 1) requestAnimationFrame(tick);
        else el.textContent = inr(to);
      }
      requestAnimationFrame(tick);
    }

    function animateBudgetBars() {
      document.querySelectorAll(".budget-bar[data-pct]").forEach(function (bar) {
        var pct = bar.getAttribute("data-pct") || "0";
        if (prefersReduced) { bar.style.width = pct + "%"; return; }
        bar.style.width = "0%";
        requestAnimationFrame(function () {
          requestAnimationFrame(function () { bar.style.width = pct + "%"; });
        });
      });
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
    // NAVIGATION (4 CLEAN TABS)
    // ---------------------------------------------------------
    function switchTab(tab) {
      STATE.activeTab = tab;
      document.querySelectorAll(".tab-panel").forEach(function (el) { el.classList.add("hidden"); });
      var panel = document.getElementById("tab-" + tab);
      if (panel) {
        panel.classList.remove("hidden", "tab-enter");
        void panel.offsetWidth;
        panel.classList.add("tab-enter");
      }
      if (tab === "subscriptions") animateBudgetBars();

      document.querySelectorAll(".tab-btn").forEach(function (btn) {
        btn.classList.toggle("nav-active", btn.getAttribute("data-tab") === tab);
      });
      document.querySelectorAll(".mnav-btn").forEach(function (btn) {
        btn.classList.toggle("mnav-active", btn.getAttribute("data-tab") === tab);
      });

      var firstName = STATE.user && STATE.user.name ? STATE.user.name.split(" ")[0] : "";
      var titles = {
        home: firstName ? ("Namaste, " + firstName) : "Namaste",
        bills: "Bills & Claims",
        subscriptions: "Subscriptions & Budgets",
        family: "Family & Ask"
      };
      document.getElementById("headerTitle").textContent = titles[tab] || "Lekha";
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function switchBillsSub(sub) {
      document.querySelectorAll(".bills-sub").forEach(function (el) { el.classList.add("hidden"); });
      var panel = document.getElementById("bills-sub-" + sub);
      if (panel) panel.classList.remove("hidden");
      document.querySelectorAll(".bills-seg").forEach(function (btn) {
        var on = btn.getAttribute("data-sub") === sub;
        btn.classList.toggle("seg-active", on);
        btn.classList.toggle("text-slate-600", !on);
      });
    }

    document.querySelectorAll(".tab-btn, .mnav-btn").forEach(function (btn) {
      btn.addEventListener("click", function () { switchTab(btn.getAttribute("data-tab")); });
    });
    document.querySelectorAll(".bills-seg").forEach(function (btn) {
      btn.addEventListener("click", function () { switchBillsSub(btn.getAttribute("data-sub")); });
    });
    document.getElementById("homeScanCta").addEventListener("click", function () {
      switchTab("bills");
      switchBillsSub("scan");
    });
    document.getElementById("newClaimFromListBtn").addEventListener("click", function () {
      switchBillsSub("scan");
    });

    // ---------------------------------------------------------
    // DATA LOADING
    // ---------------------------------------------------------
    async function loadMe() {
      var r = await fetch("/api/me");
      if (r.status === 401) { window.location.href = "/login"; return; }
      var d = await r.json();
      STATE.user = d.user || {};
      STATE.bills = d.bills || [];
      STATE.budgets = d.budgets || [];

      var name = STATE.user.name || "Friend";
      var initial = name.charAt(0).toUpperCase() || "L";
      document.getElementById("topAvatarInitial").textContent = initial;
      document.getElementById("sidebarAvatar").textContent = initial;
      document.getElementById("sheetAvatar").textContent = initial;
      document.getElementById("sidebarUserName").textContent = name;
      document.getElementById("sheetUserName").textContent = name;
      document.getElementById("sidebarUserEmail").textContent = STATE.user.email || "Settings & export";
      document.getElementById("sheetUserEmail").textContent = STATE.user.email || "";
      if (STATE.activeTab === "home") {
        document.getElementById("headerTitle").textContent = "Namaste, " + name.split(" ")[0];
      }

      renderHome();
      renderPastBills();
      renderBudgets();
    }

    async function loadDisputes() {
      var r = await fetch("/api/disputes");
      if (!r.ok) return;
      var d = await r.json();
      STATE.disputes = d.disputes || [];
      STATE.disputeSummary = d.summary || { count: STATE.disputes.length, total_claimed_inr: 0, total_recovered_inr: 0, pending_inr: 0 };
      renderHome();
      renderClaims();
    }

    async function loadSubs() {
      var r = await fetch("/api/subscriptions");
      if (!r.ok) return;
      var d = await r.json();
      STATE.subs = d.subscriptions || [];
      renderSubs();
      renderHome();
    }

    async function loadFamily() {
      var r = await fetch("/api/family");
      if (!r.ok) return;
      var d = await r.json();
      STATE.family = d.members || [];
      renderFamily();
    }

    async function loadKeys() {
      var r = await fetch("/api/keys");
      if (!r.ok) return;
      var d = await r.json();
      STATE.keys = d.keys || [];
      renderKeys();
    }

    // ---------------------------------------------------------
    // TAB 1: HOME RENDERING
    // ---------------------------------------------------------
    function renderHome() {
      var rec = Number(STATE.disputeSummary.total_recovered_inr || 0);
      var pend = Number(STATE.disputeSummary.pending_inr || 0);
      var billLeaks = STATE.bills.reduce(function (a, b) { return a + Number(b.recoverable_inr || 0); }, 0);
      var headline = rec + pend > 0 ? (rec + pend) : billLeaks;

      animateCurrency(document.getElementById("heroTotalSaved"), headline);
      document.getElementById("heroRecovered").textContent = inr(rec);
      document.getElementById("heroPending").textContent = inr(pend);
      document.getElementById("heroBillsCount").textContent = String(STATE.bills.length);

      var openClaims = STATE.disputes.filter(function (c) { return c.status !== "recovered"; });
      var badge = document.getElementById("navClaimsBadge");
      if (openClaims.length > 0) {
        badge.textContent = String(openClaims.length);
        badge.classList.remove("hidden");
      } else {
        badge.classList.add("hidden");
      }
      document.getElementById("claimsSegCount").textContent = "(" + STATE.disputes.length + ")";

      // Build calm "Needs Your Attention" stack
      var items = [];
      openClaims.slice(0, 3).forEach(function (c) {
        items.push({
          tone: "rose",
          icon: "receipt",
          title: c.merchant || "Refund claim",
          sub: (c.leak_reason || "Possible overcharge") + " · " + inr(c.claim_inr),
          cta: "Review claim",
          action: function () { switchTab("bills"); switchBillsSub("claims"); }
        });
      });

      STATE.subs.slice(0, 2).forEach(function (s) {
        items.push({
          tone: "amber",
          icon: "repeat",
          title: (s.merchant || "Subscription") + " renewal",
          sub: inr(s.amount_inr) + " / " + (s.billing_cycle === "annual" ? "year" : "month") + " recurring charge",
          cta: "View renewals",
          action: function () { switchTab("subscriptions"); }
        });
      });

      var countEl = document.getElementById("attentionCount");
      var stackEl = document.getElementById("attentionStack");
      if (!items.length) {
        countEl.textContent = "All clear";
        stackEl.innerHTML = '<div class="card rounded-2xl p-5 flex items-center gap-3.5 text-sm text-slate-600">'
          + '<div class="w-9 h-9 rounded-xl bg-emerald-50 text-[#059669] flex items-center justify-center shrink-0"><i data-lucide="check-circle-2" class="w-5 h-5"></i></div>'
          + '<div><div class="font-bold text-slate-900">Everything looks clean right now</div><div class="text-xs text-slate-500 mt-0.5">Scan your next restaurant, pharmacy, or hospital bill anytime to check for hidden charges.</div></div>'
          + '</div>';
        if (window.lucide) lucide.createIcons();
        return;
      }

      countEl.textContent = items.length + " item" + (items.length === 1 ? "" : "s");
      stackEl.innerHTML = items.map(function (it, idx) {
        var iconBg = it.tone === "rose" ? "bg-rose-50 text-rose-600" : "bg-amber-50 text-amber-600";
        return '<div class="card card-hover stagger-item rounded-2xl p-4 flex items-center justify-between gap-3" style="animation-delay:' + (idx * 55) + 'ms">'
          + '<div class="flex items-center gap-3 min-w-0">'
          + '<div class="w-10 h-10 rounded-xl ' + iconBg + ' flex items-center justify-center shrink-0"><i data-lucide="' + it.icon + '" class="w-4 h-4"></i></div>'
          + '<div class="min-w-0">'
          + '<div class="text-sm font-bold text-slate-900 truncate">' + esc(it.title) + '</div>'
          + '<div class="text-xs text-slate-500 truncate mt-0.5">' + esc(it.sub) + '</div>'
          + '</div></div>'
          + '<button type="button" data-att-idx="' + idx + '" class="att-btn px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-emerald-50 hover:text-[#047857] text-xs font-bold text-slate-800 shrink-0 transition">' + esc(it.cta) + '</button>'
          + '</div>';
      }).join("");

      stackEl.querySelectorAll(".att-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var i = Number(btn.getAttribute("data-att-idx"));
          if (items[i] && items[i].action) items[i].action();
        });
      });
      if (window.lucide) lucide.createIcons();
    }

    // Listen to Weekly Summary
    document.getElementById("weeklySummaryBtn").addEventListener("click", async function () {
      var lbl = document.getElementById("weeklySummaryLabel");
      lbl.textContent = "Preparing summary...";
      try {
        var r = await fetch("/api/cowork/weekly-brief", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ language: getLang() })
        });
        var d = await r.json();
        var text = d.localized_brief || d.localized_message || d.brief || "Your household finances are on track this week.";
        document.getElementById("weeklySummaryText").textContent = text;
        document.getElementById("weeklySummaryCard").classList.remove("hidden");
        if (d.audio_base64) playAudioB64(d.audio_base64, d.content_type || "audio/wav", document.getElementById("weeklyWave"));
      } catch (e) {
        toast("Could not load weekly summary right now.");
      }
      lbl.textContent = "Listen to Weekly Summary";
    });
    document.getElementById("closeWeeklySummary").addEventListener("click", function () {
      document.getElementById("weeklySummaryCard").classList.add("hidden");
    });

    // ---------------------------------------------------------
    // TAB 2: BILLS & CLAIMS (SCAN + CLAIMS + PAST BILLS)
    // ---------------------------------------------------------
    document.querySelectorAll(".sample-chip").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-sample");
        var s = SAMPLES[key];
        if (!s) return;
        document.getElementById("billTextInput").value = s.text;
        STATE.lastScan.merchant = s.merchant;
        runBillCheck();
      });
    });

    document.getElementById("billFileInput").addEventListener("change", function (ev) {
      var f = ev.target.files[0];
      document.getElementById("uploadFileName").textContent = f ? ("Selected: " + f.name) : "Tap to upload a receipt photo or PDF";
    });

    async function runBillCheck() {
      var fileInput = document.getElementById("billFileInput");
      var text = (document.getElementById("billTextInput").value || "").trim();
      var file = fileInput.files && fileInput.files[0];
      if (!file && !text) { toast("Upload a bill or pick a sample first."); return; }

      var lbl = document.getElementById("checkBillBtnLabel");
      var pill = document.getElementById("scanStatusPill");
      lbl.textContent = "Checking bill...";
      pill.textContent = "Reviewing charges";
      pill.className = "px-2.5 py-1 rounded-full bg-emerald-50 text-[#047857] text-[11px] font-semibold";
      var stage = document.getElementById("scanStageCard");
      if (stage) stage.classList.add("scanning");

      try {
        var findingsHtml = "";
        var totalSave = 0;
        var merchant = STATE.lastScan.merchant || "Your Bill";
        var reason = "Possible unfair charge spotted";

        if (file) {
          var fd = new FormData();
          fd.append("file", file);
          if (text) fd.append("text", text);
          fd.append("language", getLang());
          var ra = await fetch("/api/audit", { method: "POST", body: fd });
          var da = await ra.json();
          var b = da.bill || da;
          merchant = b.merchant || file.name.replace(/\.[^.]+$/, "");
          totalSave = Number(b.recoverable_inr || da.recoverable_inr || 0);
          reason = b.summary || da.summary || "Overcharge flagged on uploaded bill";
          findingsHtml = '<div class="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-1.5">'
            + '<div class="font-bold text-slate-900">' + esc(merchant) + '</div>'
            + '<div class="text-xs text-slate-600 leading-relaxed">' + esc(reason) + '</div>'
            + '</div>';
          await loadMe();
        } else {
          var r = await fetch("/api/annotate", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ text: text })
          });
          var d = await r.json();
          var lines = d.lines || [];
          var firstLine = (text.split("\\n")[0] || "Merchant Bill").trim();
          merchant = STATE.lastScan.merchant || firstLine.slice(0, 48);

          var flaggedReasons = [];
          findingsHtml = lines.map(function (ln, lIdx) {
            var sev = ln.severity || "ok";
            var m = String(ln.text || "").match(/(?:rs\.?|₹)\s*([0-9,]+(?:\.[0-9]+)?)/i);
            var amt = m ? Number(m[1].replace(/,/g, "")) : 0;
            if (sev === "danger" || sev === "warn") {
              totalSave += amt;
              if (ln.tag) flaggedReasons.push(ln.tag + (amt ? (" (" + inr(amt) + ")") : ""));
            }
            var rowCls = sev === "danger"
              ? "bg-rose-50 border-rose-200 text-rose-900"
              : sev === "warn"
                ? "bg-amber-50 border-amber-200 text-amber-900"
                : "bg-[#F8FAFC] border-slate-200 text-slate-700";
            var tagHtml = (sev === "danger" || sev === "warn")
              ? '<div class="text-[11px] font-bold mt-1">' + esc(ln.tag || "Worth checking") + (amt ? (" · Save " + inr(amt)) : "") + '</div>'
              : '';
            return '<div class="stagger-item p-3 rounded-2xl border ' + rowCls + '" style="animation-delay:' + (lIdx * 50) + 'ms">'
              + '<div class="text-xs font-medium">' + esc(ln.text) + '</div>'
              + tagHtml
              + '</div>';
          }).join("");

          if (flaggedReasons.length) reason = flaggedReasons.join(", ");
        }

        STATE.lastScan = { merchant: merchant, claim_inr: Math.max(0, Math.round(totalSave)), reason: reason };
        document.getElementById("scanFindingsList").innerHTML = findingsHtml || '<div class="text-xs text-slate-500">No line items found.</div>';

        var sumBox = document.getElementById("scanSummaryBox");
        if (STATE.lastScan.claim_inr > 0) {
          document.getElementById("scanSaveAmount").textContent = inr(STATE.lastScan.claim_inr);
          document.getElementById("scanPlainNote").textContent = reason;
          sumBox.classList.remove("hidden");
          pill.textContent = "Savings found";
          pill.className = "px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 text-[11px] font-bold";
        } else {
          sumBox.classList.add("hidden");
          pill.textContent = "Looks clean";
          pill.className = "px-2.5 py-1 rounded-full bg-emerald-50 text-[#047857] text-[11px] font-bold";
        }
      } catch (e) {
        toast("Could not check that bill. Please try again.");
      }

      var stageDone = document.getElementById("scanStageCard");
      if (stageDone) stageDone.classList.remove("scanning");
      lbl.textContent = "Check for Hidden Charges";
    }

    document.getElementById("checkBillBtn").addEventListener("click", runBillCheck);

    document.getElementById("startClaimBtn").addEventListener("click", async function () {
      if (!STATE.lastScan.claim_inr) return;
      var btn = document.getElementById("startClaimBtn");
      btn.disabled = true;
      btn.textContent = "Starting...";
      try {
        var r = await fetch("/api/disputes", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            merchant: STATE.lastScan.merchant || "Merchant",
            claim_inr: STATE.lastScan.claim_inr,
            leak_reason: STATE.lastScan.reason || "Unfair charge on bill",
            channel: "whatsapp"
          })
        });
        if (r.ok) {
          toast("Refund claim started!");
          await loadDisputes();
          switchBillsSub("claims");
        }
      } catch (e) {
        toast("Could not start claim right now.");
      }
      btn.disabled = false;
      btn.textContent = "Start Refund Claim";
    });

    function renderClaims() {
      var el = document.getElementById("claimsList");
      if (!STATE.disputes.length) {
        el.innerHTML = '<div class="card rounded-3xl p-8 text-center space-y-2">'
          + '<div class="text-sm font-bold text-slate-900">No refund claims yet</div>'
          + '<p class="text-xs text-slate-500">Check any bill in Scan &amp; Check to start your first claim.</p>'
          + '</div>';
        return;
      }

      el.innerHTML = STATE.disputes.map(function (c) {
        var st = c.status || "flagged";
        var label = st === "recovered" ? "Refunded" : st === "disputed" ? "Sent" : "Open";
        var pillCls = st === "recovered"
          ? "bg-emerald-50 border-emerald-200 text-[#047857]"
          : st === "disputed"
            ? "bg-amber-50 border-amber-200 text-amber-700"
            : "bg-rose-50 border-rose-200 text-rose-700";

        return '<div class="card rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">'
          + '<div class="space-y-1 min-w-0">'
          + '<div class="flex items-center gap-2 flex-wrap">'
          + '<span class="text-sm font-extrabold text-slate-900">' + esc(c.merchant || "Merchant") + '</span>'
          + '<span class="px-2.5 py-0.5 rounded-full border text-[11px] font-bold ' + pillCls + '">' + label + '</span>'
          + '</div>'
          + '<div class="text-xs text-slate-600">' + esc(c.leak_reason || "Billing overcharge") + '</div>'
          + '<div class="text-xs font-bold text-slate-900 tabular">Claim amount: ' + inr(c.claim_inr) + (st === "recovered" ? (' · Refunded ' + inr(c.recovered_inr || c.claim_inr)) : '') + '</div>'
          + '</div>'
          + '<div class="flex items-center gap-2 shrink-0">'
          + '<button type="button" data-packet-id="' + esc(c.id) + '" class="packet-btn px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition">Get Refund Message</button>'
          + (st !== "recovered"
              ? '<button type="button" data-mark-id="' + esc(c.id) + '" data-mark-amt="' + Number(c.claim_inr || 0) + '" class="mark-ref-btn px-3.5 py-2 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold transition">Mark Refunded</button>'
              : '')
          + '</div></div>';
      }).join("");

      el.querySelectorAll(".packet-btn").forEach(function (btn) {
        btn.addEventListener("click", async function () {
          var id = btn.getAttribute("data-packet-id");
          var r = await fetch("/api/disputes/" + encodeURIComponent(id) + "/packet");
          if (!r.ok) { toast("Could not load refund message."); return; }
          var d = await r.json();
          document.getElementById("refundModalTitle").textContent = (d.opposite_party && d.opposite_party.merchant ? d.opposite_party.merchant : "Merchant") + " · Refund Message";
          document.getElementById("refundModalMeta").textContent = "Claim " + inr(d.claim_amount_inr) + " · Reference " + (d.packet_id || "");
          var grounds = d.legal_grounds || [];
          document.getElementById("refundGrounds").innerHTML = grounds.map(function (g) {
            return '<div class="p-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200">' + esc(g) + '</div>';
          }).join("");
          document.getElementById("refundMessageBox").value = d.whatsapp_demand_text || d.summary || "";
          document.getElementById("refundModal").classList.remove("hidden");
        });
      });

      el.querySelectorAll(".mark-ref-btn").forEach(function (btn) {
        btn.addEventListener("click", async function () {
          var id = btn.getAttribute("data-mark-id");
          var amt = Number(btn.getAttribute("data-mark-amt") || 0);
          var r = await fetch("/api/disputes/" + encodeURIComponent(id), {
            method: "PATCH",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ status: "recovered", recovered_inr: amt })
          });
          if (r.ok) {
            toast("Marked as refunded! Added " + inr(amt) + " to your savings.");
            await loadDisputes();
          }
        });
      });
    }

    document.getElementById("closeRefundModal").addEventListener("click", function () {
      document.getElementById("refundModal").classList.add("hidden");
    });
    document.getElementById("copyRefundMsgBtn").addEventListener("click", function () {
      navigator.clipboard.writeText(document.getElementById("refundMessageBox").value || "");
      toast("Refund message copied!");
    });

    function renderPastBills() {
      document.getElementById("pastBillsCount").textContent = STATE.bills.length + " bill" + (STATE.bills.length === 1 ? "" : "s");
      var el = document.getElementById("pastBillsList");
      if (!STATE.bills.length) {
        el.innerHTML = '<div class="p-6 rounded-2xl bg-[#F8FAFC] border border-dashed border-slate-200 text-center text-xs text-slate-500">No saved bills yet.</div>';
        return;
      }
      el.innerHTML = STATE.bills.map(function (b) {
        var leak = Number(b.recoverable_inr || 0);
        return '<div class="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 flex items-center justify-between gap-3">'
          + '<div class="min-w-0">'
          + '<div class="text-sm font-bold text-slate-900 truncate">' + esc(b.merchant || "Bill") + '</div>'
          + '<div class="text-xs text-slate-500 mt-0.5">' + esc(b.category || "General") + ' · Total ' + inr(b.total_inr) + '</div>'
          + '</div>'
          + (leak > 0
              ? '<span class="px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold tabular shrink-0">Save ' + inr(leak) + '</span>'
              : '<span class="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#047857] text-xs font-bold shrink-0">Clean</span>')
          + '</div>';
      }).join("");
    }

    document.getElementById("pastSearchForm").addEventListener("submit", async function (ev) {
      ev.preventDefault();
      var q = (document.getElementById("pastSearchInput").value || "").trim();
      var box = document.getElementById("pastSearchResults");
      if (!q) { box.classList.add("hidden"); return; }
      var r = await fetch("/api/search", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ query: q })
      });
      var d = await r.json();
      var hits = d.results || d.matches || [];
      box.classList.remove("hidden");
      if (!hits.length) {
        box.innerHTML = '<div class="p-3 rounded-xl bg-[#F8FAFC] text-xs text-slate-500">No matching bills found.</div>';
        return;
      }
      box.innerHTML = '<div class="text-xs font-bold text-[#047857]">Matching bills</div>' + hits.map(function (h) {
        return '<div class="p-3 rounded-xl bg-emerald-50/60 border border-emerald-200 text-xs flex justify-between gap-2">'
          + '<span class="font-bold text-slate-900">' + esc(h.merchant || h.title || "Bill") + '</span>'
          + '<span class="font-bold text-slate-700 tabular">' + inr(h.total_inr || 0) + '</span>'
          + '</div>';
      }).join("");
    });

    // ---------------------------------------------------------
    // TAB 3: SUBSCRIPTIONS & BUDGETS
    // ---------------------------------------------------------
    function renderSubs() {
      var monthly = STATE.subs.reduce(function (a, s) {
        var amt = Number(s.amount_inr || 0);
        return a + (s.billing_cycle === "annual" ? amt / 12 : amt);
      }, 0);
      document.getElementById("subMonthlyTotal").innerHTML = inr(monthly) + '<span class="text-sm font-semibold text-slate-400">/mo</span>';
      document.getElementById("subYearlySavings").innerHTML = inr(monthly * 12) + '<span class="text-sm font-semibold text-emerald-600/70">/yr</span>';
      document.getElementById("subActiveCount").textContent = STATE.subs.length + " active subscription" + (STATE.subs.length === 1 ? "" : "s");

      var el = document.getElementById("subsList");
      if (!STATE.subs.length) {
        el.innerHTML = '<div class="p-6 rounded-2xl bg-[#F8FAFC] border border-dashed border-slate-200 text-center text-xs text-slate-500">No recurring subscriptions added yet. Tap + Add to track your OTT, gym, or UPI auto-pays.</div>';
        return;
      }

      el.innerHTML = STATE.subs.map(function (s) {
        var flagged = Number(s.amount_inr || 0) >= 499;
        return '<div class="p-4 rounded-2xl border ' + (flagged ? 'bg-amber-50/40 border-amber-200' : 'bg-[#F8FAFC] border-slate-200') + ' flex items-center justify-between gap-3">'
          + '<div class="min-w-0">'
          + '<div class="flex items-center gap-2">'
          + '<span class="text-sm font-bold text-slate-900 truncate">' + esc(s.merchant || "Subscription") + '</span>'
          + (flagged ? '<span class="px-2 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-[10px] font-bold">Worth reviewing</span>' : '')
          + '</div>'
          + '<div class="text-xs text-slate-500 mt-0.5 tabular">' + inr(s.amount_inr) + ' · ' + (s.billing_cycle === "annual" ? "Yearly renewal" : "Monthly auto-pay") + '</div>'
          + '</div>'
          + '<button type="button" data-del-sub="' + esc(s.id) + '" class="del-sub-btn px-3 py-1.5 rounded-xl bg-white hover:bg-rose-50 border border-slate-200 hover:border-rose-200 text-xs font-semibold text-slate-600 hover:text-rose-700 transition">Remove</button>'
          + '</div>';
      }).join("");

      el.querySelectorAll(".del-sub-btn").forEach(function (btn) {
        btn.addEventListener("click", async function () {
          var id = btn.getAttribute("data-del-sub");
          await fetch("/api/subscriptions/" + encodeURIComponent(id), { method: "DELETE" });
          toast("Subscription removed");
          await loadSubs();
        });
      });
    }

    document.getElementById("toggleAddSubBtn").addEventListener("click", function () {
      document.getElementById("addSubForm").classList.toggle("hidden");
    });

    document.getElementById("addSubForm").addEventListener("submit", async function (ev) {
      ev.preventDefault();
      var merchant = document.getElementById("subNameInput").value.trim();
      var amount = Number(document.getElementById("subAmountInput").value || 0);
      var cycle = document.getElementById("subCycleInput").value;
      var r = await fetch("/api/subscriptions", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ merchant: merchant, amount_inr: amount, billing_cycle: cycle })
      });
      if (r.ok) {
        document.getElementById("addSubForm").reset();
        document.getElementById("addSubForm").classList.add("hidden");
        toast("Subscription saved");
        await loadSubs();
      }
    });

    document.getElementById("checkTrapsBtn").addEventListener("click", async function () {
      var banner = document.getElementById("trapAuditBanner");
      banner.textContent = "Checking your recurring auto-pays for sneaky renewals...";
      banner.classList.remove("hidden");
      try {
        var r = await fetch("/api/subscriptions/audit", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ language: getLang() })
        });
        var d = await r.json();
        banner.textContent = d.summary || d.advice || d.audit || "Review any unused OTT or UPI AutoPay mandates inside your UPI app under Autopay > Pause or Revoke.";
      } catch (e) {
        banner.textContent = "Could not complete trap check right now.";
      }
    });

    function renderBudgets() {
      var el = document.getElementById("budgetsList");
      var list = STATE.budgets.length ? STATE.budgets : [
        { category: "Dining", monthly_limit_inr: 6000 },
        { category: "Groceries", monthly_limit_inr: 12000 },
        { category: "Utilities", monthly_limit_inr: 5000 },
        { category: "Health", monthly_limit_inr: 4000 }
      ];

      el.innerHTML = list.map(function (b) {
        var cap = Math.max(1, Number(b.monthly_limit_inr || b.limit_inr || 1));
        var spent = STATE.bills.filter(function (x) {
          return String(x.category || "").toLowerCase() === String(b.category || "").toLowerCase();
        }).reduce(function (a, x) { return a + Number(x.total_inr || 0); }, 0);
        var pct = Math.min(100, Math.round((spent / cap) * 100));
        var bar = pct >= 90 ? "bg-rose-500" : pct >= 70 ? "bg-amber-500" : "bg-[#059669]";
        return '<div class="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-2">'
          + '<div class="flex items-center justify-between text-xs">'
          + '<span class="font-bold text-slate-900">' + esc(b.category) + '</span>'
          + '<span class="text-slate-600 tabular">' + inr(spent) + ' of <strong class="text-slate-900">' + inr(cap) + '</strong></span>'
          + '</div>'
          + '<div class="w-full h-2 rounded-full bg-slate-200 overflow-hidden"><div class="budget-bar h-full rounded-full ' + bar + '" data-pct="' + pct + '"></div></div>'
          + '</div>';
      }).join("");
      animateBudgetBars();
    }

    document.getElementById("toggleAddBudgetBtn").addEventListener("click", function () {
      document.getElementById("addBudgetForm").classList.toggle("hidden");
    });

    document.getElementById("addBudgetForm").addEventListener("submit", async function (ev) {
      ev.preventDefault();
      var cat = document.getElementById("budgetCategoryInput").value;
      var limit = Number(document.getElementById("budgetLimitInput").value || 0);
      var r = await fetch("/api/budgets", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ category: cat, monthly_limit_inr: limit })
      });
      if (r.ok) {
        document.getElementById("addBudgetForm").reset();
        document.getElementById("addBudgetForm").classList.add("hidden");
        toast("Budget updated");
        await loadMe();
      }
    });

    // ---------------------------------------------------------
    // TAB 4: FAMILY & ASK
    // ---------------------------------------------------------
    var LANG_NAMES = {
      "mr-IN": "Marathi", "hi-IN": "Hindi", "ta-IN": "Tamil",
      "te-IN": "Telugu", "kn-IN": "Kannada", "gu-IN": "Gujarati",
      "bn-IN": "Bengali", "en-IN": "English"
    };

    function renderFamily() {
      var el = document.getElementById("familyList");
      if (!STATE.family.length) {
        el.innerHTML = '<div class="sm:col-span-2 p-6 rounded-2xl bg-[#F8FAFC] border border-dashed border-slate-200 text-center text-xs text-slate-500">Add Aai, Papa, or any family member to send warm spoken bill alerts in their language.</div>';
        return;
      }

      el.innerHTML = STATE.family.map(function (m) {
        var langLabel = LANG_NAMES[m.language] || m.language || "Hindi";
        return '<div class="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 flex items-center justify-between gap-3">'
          + '<div class="flex items-center gap-3 min-w-0">'
          + '<div class="w-10 h-10 rounded-full bg-emerald-50 border border-emerald-200 text-[#047857] flex items-center justify-center font-extrabold text-sm shrink-0">' + esc((m.name || "F").charAt(0).toUpperCase()) + '</div>'
          + '<div class="min-w-0">'
          + '<div class="text-sm font-bold text-slate-900 truncate">' + esc(m.name) + '</div>'
          + '<div class="text-xs text-slate-500 truncate">' + esc(m.relation || "Family") + ' · ' + esc(langLabel) + '</div>'
          + '</div></div>'
          + '<button type="button" data-fam-id="' + esc(m.id) + '" class="send-fam-alert px-3.5 py-2 rounded-xl bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-200 text-[#047857] text-xs font-bold shrink-0 transition">Send Voice Alert</button>'
          + '</div>';
      }).join("");

      el.querySelectorAll(".send-fam-alert").forEach(function (btn) {
        btn.addEventListener("click", async function () {
          var id = btn.getAttribute("data-fam-id");
          btn.textContent = "Sending...";
          try {
            var r = await fetch("/api/family/alert", {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({
                member_id: id,
                merchant: "Restaurant & Pharmacy Check",
                amount_inr: 295,
                issue: "Optional 10% service charge detected — please do not pay extra"
              })
            });
            var d = await r.json();
            document.getElementById("familyAlertText").textContent = d.localized_message || d.english_message || "Voice alert sent to family member.";
            document.getElementById("familyAlertBanner").classList.remove("hidden");
            if (d.audio_base64) playAudioB64(d.audio_base64, d.content_type || "audio/wav", document.getElementById("familyWave"));
          } catch (e) {
            toast("Could not send voice alert right now.");
          }
          btn.textContent = "Send Voice Alert";
        });
      });
    }

    document.getElementById("toggleAddFamilyBtn").addEventListener("click", function () {
      document.getElementById("addFamilyForm").classList.toggle("hidden");
    });

    document.getElementById("addFamilyForm").addEventListener("submit", async function (ev) {
      ev.preventDefault();
      var name = document.getElementById("famNameInput").value.trim();
      var relation = document.getElementById("famRelationInput").value.trim() || "Family";
      var language = document.getElementById("famLangInput").value;
      var r = await fetch("/api/family", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: name, relation: relation, language: language, channel: "whatsapp" })
      });
      if (r.ok) {
        document.getElementById("addFamilyForm").reset();
        document.getElementById("addFamilyForm").classList.add("hidden");
        toast(name + " added to your family circle");
        await loadFamily();
      }
    });

    // Ask Lekha Chat + Voice Input
    async function sendAsk(promptText) {
      var q = (promptText != null ? promptText : document.getElementById("askInput").value).trim();
      if (!q) return;
      document.getElementById("askInput").value = "";

      var feed = document.getElementById("askChatFeed");
      var userBubble = document.createElement("div");
      userBubble.className = "ml-auto p-3.5 rounded-2xl bg-[#059669] text-white max-w-[85%] leading-relaxed";
      userBubble.textContent = q;
      feed.appendChild(userBubble);

      var botBubble = document.createElement("div");
      botBubble.className = "p-3.5 rounded-2xl bg-white border border-slate-200 text-slate-700 max-w-[90%] leading-relaxed";
      botBubble.textContent = "Thinking...";
      feed.appendChild(botBubble);
      feed.scrollTop = feed.scrollHeight;

      try {
        var r = await fetch("/api/coach", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ message: q, language: getLang(), tts: true })
        });
        var d = await r.json();
        botBubble.innerHTML = '<div class="text-[11px] font-bold text-[#059669] mb-1">Lekha</div>' + esc(d.reply || d.answer || "Here is what I found for you.");
        if (d.audio_b64 || d.audio_base64) {
          playAudioB64(d.audio_b64 || d.audio_base64, "audio/wav", document.getElementById("askWave"));
        }
      } catch (e) {
        botBubble.textContent = "Sorry, I could not answer that right now. Please try again.";
      }
      feed.scrollTop = feed.scrollHeight;
    }

    document.getElementById("askForm").addEventListener("submit", function (ev) {
      ev.preventDefault();
      sendAsk();
    });
    document.querySelectorAll(".ask-chip").forEach(function (c) {
      c.addEventListener("click", function () { sendAsk(c.getAttribute("data-q")); });
    });

    // Optional Voice Recording via /api/dictate
    var recState = { recorder: null, chunks: [] };
    document.getElementById("askMicBtn").addEventListener("click", async function () {
      var lbl = document.getElementById("askMicLabel");
      if (recState.recorder && recState.recorder.state === "recording") {
        recState.recorder.stop();
        lbl.textContent = "Speak";
        return;
      }
      try {
        var stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        recState.chunks = [];
        var mr = new MediaRecorder(stream);
        recState.recorder = mr;
        mr.ondataavailable = function (e) { if (e.data.size) recState.chunks.push(e.data); };
        mr.onstop = async function () {
          stream.getTracks().forEach(function (t) { t.stop(); });
          var blob = new Blob(recState.chunks, { type: "audio/webm" });
          var fd = new FormData();
          fd.append("audio", blob, "question.webm");
          fd.append("language", getLang());
          lbl.textContent = "Transcribing...";
          try {
            var r = await fetch("/api/dictate", { method: "POST", body: fd });
            var d = await r.json();
            if (d.transcript) sendAsk(d.transcript);
            else toast("Could not hear clearly — try again or type your question.");
          } catch (e) {
            toast("Voice input unavailable right now.");
          }
          lbl.textContent = "Speak";
        };
        mr.start();
        lbl.textContent = "Stop";
      } catch (e) {
        toast("Please allow microphone access to speak.");
      }
    });

    // ---------------------------------------------------------
    // ACCOUNT & SETTINGS SHEET + DISCREET DEVELOPER KEYS
    // ---------------------------------------------------------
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
      if (!STATE.keys.length) {
        el.innerHTML = '<div class="text-slate-400">No API keys created.</div>';
        return;
      }
      el.innerHTML = STATE.keys.map(function (k) {
        return '<div class="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-2">'
          + '<span class="font-semibold text-slate-800 truncate">' + esc(k.name || "Key") + '</span>'
          + '<button type="button" data-del-key="' + esc(k.id) + '" class="del-key-btn text-rose-600 font-bold">Revoke</button>'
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
      var name = document.getElementById("keyNameInput").value.trim();
      var r = await fetch("/api/keys", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: name })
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

    // Boot
    switchTab("home");
    if (window.lucide) lucide.createIcons();
    Promise.all([loadMe(), loadDisputes(), loadSubs(), loadFamily()]);
  })();
  </script>
</body>
</html>`;
