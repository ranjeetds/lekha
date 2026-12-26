export const LANDING_HTML = `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<title>Lekha — Autonomous Bill Auditing &amp; Refund Recovery for India</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" />
<script src="https://cdn.tailwindcss.com"></script>
<script src="https://unpkg.com/lucide@latest"></script>
<script>
tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
    },
  },
};
</script>
<style>
  body {
    font-family: 'Inter', system-ui, sans-serif;
    background: #ffffff;
    color: #111827;
  }
  h1, h2, h3 { letter-spacing: -0.03em; }
  .tabular { font-variant-numeric: tabular-nums; }
  .card-minimal {
    background: #ffffff;
    border: 1px solid #e5e7eb;
    box-shadow: 0 1px 2px rgba(17, 24, 39, 0.03);
    transition: border-color 180ms ease-out, box-shadow 180ms ease-out, transform 180ms ease-out;
  }
  .card-minimal:hover {
    border-color: #d1d5db;
    box-shadow: 0 8px 24px -12px rgba(17, 24, 39, 0.08);
  }
  .reveal {
    opacity: 0;
    transform: translateY(14px);
    transition: opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1), transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .reveal.is-visible {
    opacity: 1;
    transform: translateY(0);
  }
</style>
</head>
<body class="bg-white text-[#111827] antialiased selection:bg-emerald-100 selection:text-emerald-900">

<!-- Minimal Light Navigation -->
<header class="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-200">
  <div class="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
    <a href="/" class="flex items-center gap-2.5">
      <div class="w-8 h-8 rounded-lg bg-[#059669] flex items-center justify-center text-white font-bold text-sm">ले</div>
      <span class="font-bold text-base tracking-tight text-gray-900">Lekha</span>
      <span class="hidden sm:inline-block text-[11px] font-mono text-gray-500 border border-gray-200 bg-gray-50 px-2 py-0.5 rounded-full">Save More Money</span>
    </a>
    <nav class="hidden md:flex items-center gap-7 text-xs font-medium text-gray-600">
      <a href="#capabilities" class="hover:text-gray-900 transition">Capabilities</a>
      <a href="#bots" class="hover:text-gray-900 transition">Messaging Bots</a>
      <a href="#architecture" class="hover:text-gray-900 transition">Sarvam AI</a>
      <a href="#pricing" class="hover:text-gray-900 transition">Pricing</a>
      <a href="https://github.com/ranjeetds/lekha" target="_blank" class="hover:text-gray-900 transition inline-flex items-center gap-1">
        GitHub <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
      </a>
    </nav>
    <div class="flex items-center gap-2.5">
      <a href="/login" class="text-xs font-medium text-gray-600 hover:text-gray-900 px-3 py-2 transition">Sign in</a>
      <a href="/signup" class="px-4 py-2 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold transition">Get started</a>
    </div>
  </div>
</header>

<!-- Sunlit Editorial Hero -->
<section class="max-w-6xl mx-auto px-5 sm:px-8 pt-14 pb-20 lg:pt-20 lg:pb-24 grid lg:grid-cols-12 gap-12 items-center">
  <div class="lg:col-span-6 space-y-6">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#059669] text-[11px] font-mono">
      <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
      10 LIVE SARVAM AI MODELS · 22 INDIAN LANGUAGES
    </div>

    <h1 class="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-[1.06]">
      Catch hidden bill leaks.<br />
      <span class="text-[#059669]">Recover every rupee.</span>
    </h1>

    <p class="text-base text-gray-600 leading-relaxed max-w-lg">
      Lekha audits Indian restaurant bills, pharmacy invoices, UPI statements, and recurring subscriptions in seconds — flagging CCPA-violating service charges, rehearsing refund calls by voice, and logging spend via Telegram and WhatsApp.
    </p>

    <div class="flex flex-wrap items-center gap-3 pt-1">
      <a href="/signup" class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-semibold text-sm transition">
        Create free account
        <i data-lucide="arrow-right" class="w-4 h-4"></i>
      </a>
      <button id="heroDemoBtn" class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-gray-50 text-gray-900 border border-gray-300 font-semibold text-sm transition">
        <i data-lucide="play" class="w-4 h-4 text-[#059669]"></i>
        Launch instant demo
      </button>
    </div>

    <!-- Animated KPI Tickers -->
    <div class="grid grid-cols-3 gap-6 pt-6 border-t border-gray-200 max-w-md">
      <div>
        <div class="font-mono text-2xl font-bold text-gray-900 tabular">₹<span class="kpi-counter" data-target="18400">0</span></div>
        <div class="text-[11px] text-gray-500 mt-1">Avg. annual recovery</div>
      </div>
      <div>
        <div class="font-mono text-2xl font-bold text-[#059669] tabular"><span class="kpi-counter" data-target="10">0</span></div>
        <div class="text-[11px] text-gray-500 mt-1">Sarvam AI services</div>
      </div>
      <div>
        <div class="font-mono text-2xl font-bold text-gray-900 tabular"><span class="kpi-counter" data-target="22">0</span></div>
        <div class="text-[11px] text-gray-500 mt-1">Indian languages</div>
      </div>
    </div>
  </div>

  <!-- Sunlit Minimal Studio Hero Photo -->
  <div class="lg:col-span-6">
    <div class="relative rounded-3xl overflow-hidden border border-gray-200 bg-[#FAFAFA] shadow-[0_24px_60px_-24px_rgba(17,24,39,0.12)]">
      <img src="/assets/lekha-hero.jpg" alt="Lekha sunlit minimal receipt auditing preview" class="w-full aspect-[16/10] object-cover" />
      <div class="p-4 sm:p-5 bg-white border-t border-gray-200 flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600 shrink-0">
            <i data-lucide="shield-alert" class="w-4 h-4"></i>
          </div>
          <div>
            <div class="font-mono text-xs font-bold text-gray-900 tabular">₹627 Illegal Service Charge Flagged</div>
            <div class="text-[11px] text-gray-500 font-mono">Sarvam Prism · 94% Confidence · CCPA 2022</div>
          </div>
        </div>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#059669] font-mono text-[11px] font-semibold">Cloud D1 Live</span>
      </div>
    </div>
  </div>
</section>

<!-- Capabilities -->
<section id="capabilities" class="bg-[#FAFAFA] border-y border-gray-200 py-16 reveal">
  <div class="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <div class="text-[11px] font-mono uppercase tracking-widest text-[#059669]">Real Financial Recovery</div>
        <h2 class="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">Built for clarity, accuracy, and real rupee savings</h2>
      </div>
      <p class="text-sm text-gray-600 max-w-md">Cloudflare Workers + D1 persistence, calibrated overcharge detection, and multilingual dispute tools.</p>
    </div>

    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="card-minimal rounded-2xl p-6 space-y-3">
        <div class="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#059669]">
          <i data-lucide="scan-line" class="w-4 h-4"></i>
        </div>
        <h3 class="font-semibold text-gray-900 text-sm">Document AI + Gemma 4</h3>
        <p class="text-xs text-gray-600 leading-relaxed">Reads crumpled receipts, pharmacy PDFs, and UPI screenshots to flag overcharges, duplicates, and 80D eligibility.</p>
      </div>

      <div class="card-minimal rounded-2xl p-6 space-y-3">
        <div class="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#059669]">
          <i data-lucide="scale" class="w-4 h-4"></i>
        </div>
        <h3 class="font-semibold text-gray-900 text-sm">Negotiation Roleplay</h3>
        <p class="text-xs text-gray-600 leading-relaxed">Practice refund calls by voice or text against an AI merchant rep with live refund-odds tracking and CCPA coaching.</p>
      </div>

      <div class="card-minimal rounded-2xl p-6 space-y-3">
        <div class="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#059669]">
          <i data-lucide="radar" class="w-4 h-4"></i>
        </div>
        <h3 class="font-semibold text-gray-900 text-sm">Subscription Trap Radar</h3>
        <p class="text-xs text-gray-600 leading-relaxed">Tracks Indian OTT, gym, and delivery memberships to catch silent renewals and overlapping plans early.</p>
      </div>

      <div class="card-minimal rounded-2xl p-6 space-y-3">
        <div class="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#059669]">
          <i data-lucide="code-2" class="w-4 h-4"></i>
        </div>
        <h3 class="font-semibold text-gray-900 text-sm">CSV Exports &amp; API Keys</h3>
        <p class="text-xs text-gray-600 leading-relaxed">Export clean tax-ready ledgers, print executive audit summaries, and mint SHA-256 hashed developer API keys.</p>
      </div>
    </div>
  </div>
</section>

<!-- Omnichannel Messaging Bots -->
<section id="bots" class="max-w-6xl mx-auto px-5 sm:px-8 py-16 reveal">
  <div class="grid lg:grid-cols-12 gap-10 items-center">
    <div class="lg:col-span-5 space-y-4">
      <div class="text-[11px] font-mono uppercase tracking-widest text-[#059669]">Omnichannel Bots</div>
      <h2 class="text-2xl sm:text-3xl font-bold text-gray-900">Audit receipts directly on WhatsApp &amp; Telegram.</h2>
      <p class="text-sm text-gray-600 leading-relaxed">
        Forward a bill or drop a quick Hinglish, Marathi, or Tamil message right after paying. Lekha's webhook bot audits it via Sarvam AI, replies with Bulbul v3 voice audio, and syncs the entry straight to your Cloudflare D1 ledger.
      </p>
      <div class="flex flex-wrap gap-2 pt-2 text-[11px] font-mono text-gray-600">
        <span class="px-3 py-1 rounded-full bg-gray-50 border border-gray-200">Telegram Webhook Ready</span>
        <span class="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#059669]">Live Sandbox Included</span>
      </div>
    </div>

    <div class="lg:col-span-7 space-y-3">
      <div class="inline-flex p-1 rounded-xl bg-gray-100 border border-gray-200 text-xs font-medium">
        <button type="button" data-bot-tab="whatsapp" class="bot-tab px-3.5 py-1.5 rounded-lg bg-white text-gray-900 shadow-sm transition">WhatsApp Bot</button>
        <button type="button" data-bot-tab="telegram" class="bot-tab px-3.5 py-1.5 rounded-lg text-gray-600 hover:text-gray-900 transition">Telegram Bot</button>
      </div>

      <div class="rounded-2xl bg-[#FAFAFA] border border-gray-200 overflow-hidden">
        <div class="px-5 py-3.5 bg-white border-b border-gray-200 flex items-center justify-between">
          <div class="flex items-center gap-2.5">
            <div class="w-8 h-8 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#059669] font-bold text-xs">ले</div>
            <div>
              <div id="botPreviewTitle" class="text-xs font-semibold text-gray-900">Lekha Official · WhatsApp</div>
              <div class="text-[10px] font-mono text-[#059669]">Online · Saaras v4 + 105B + Bulbul v3</div>
            </div>
          </div>
          <i data-lucide="shield-check" class="w-4 h-4 text-[#059669]"></i>
        </div>

        <div id="botPreviewBody" class="p-5 space-y-3.5 text-xs">
          <div class="flex justify-end">
            <div class="max-w-[82%] rounded-2xl rounded-tr-sm bg-emerald-50 border border-emerald-200 px-4 py-3 text-gray-900 space-y-1">
              <div class="text-[10px] font-mono text-[#059669]">Voice Note · 0:04 · Hinglish</div>
              <p>"Paid 2450 at Cafe Goodluck Pune, unhone 10% service charge aur duplicate water bottle add kiya hai."</p>
            </div>
          </div>
          <div class="flex justify-start">
            <div class="max-w-[88%] rounded-2xl rounded-tl-sm bg-white border border-gray-200 px-4 py-3.5 text-gray-700 space-y-2">
              <div class="flex items-center justify-between gap-3">
                <span class="font-semibold text-gray-900">Audit Complete · Cafe Goodluck</span>
                <span class="font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 tabular">₹315 Recoverable</span>
              </div>
              <p class="leading-relaxed">Flagged illegal mandatory 10% service charge (<span class="font-mono text-gray-900">₹245</span>) under CCPA 2022 guidelines + duplicate mineral water (<span class="font-mono text-gray-900">₹70</span>). Saved to your Cloud D1 Spend Ledger.</p>
              <div class="flex items-center justify-between p-2.5 rounded-xl bg-[#FAFAFA] border border-gray-200 text-[11px] font-mono text-[#059669]">
                <span>Bulbul v3 Voice Summary (Hindi)</span>
                <span class="text-gray-500">0:09</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- 10 Sarvam AI Services -->
<section id="architecture" class="bg-[#FAFAFA] border-y border-gray-200 py-16 reveal">
  <div class="max-w-6xl mx-auto px-5 sm:px-8 space-y-7">
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
      <div>
        <div class="text-[11px] font-mono uppercase tracking-widest text-[#059669]">Sarvam AI Architecture</div>
        <h2 class="text-2xl font-bold text-gray-900 mt-1">All 10 Live Sarvam AI Services Wired End-to-End</h2>
      </div>
      <span class="text-xs font-mono text-gray-500">Cloudflare Workers + D1</span>
    </div>
    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-xs">
      <div class="card-minimal p-3.5 rounded-xl"><div class="font-mono text-[11px] text-[#059669] font-semibold">01 · Document AI</div><div class="text-gray-600 text-[11px] mt-1">PDF &amp; invoice OCR tables</div></div>
      <div class="card-minimal p-3.5 rounded-xl"><div class="font-mono text-[11px] text-[#059669] font-semibold">02 · Gemma 4 Vision</div><div class="text-gray-600 text-[11px] mt-1">Receipt &amp; UPI photo audit</div></div>
      <div class="card-minimal p-3.5 rounded-xl"><div class="font-mono text-[11px] text-[#059669] font-semibold">03 · EmbedGemma 2</div><div class="text-gray-600 text-[11px] mt-1">Semantic ledger search</div></div>
      <div class="card-minimal p-3.5 rounded-xl"><div class="font-mono text-[11px] text-[#059669] font-semibold">04 · Sarvam Prism</div><div class="text-gray-600 text-[11px] mt-1">Calibrated leak &amp; 80D score</div></div>
      <div class="card-minimal p-3.5 rounded-xl"><div class="font-mono text-[11px] text-[#059669] font-semibold">05 · Sarvam 105B</div><div class="text-gray-600 text-[11px] mt-1">Structured audit &amp; disputes</div></div>
      <div class="card-minimal p-3.5 rounded-xl"><div class="font-mono text-[11px] text-[#059669] font-semibold">06 · 105B Convo</div><div class="text-gray-600 text-[11px] mt-1">Negotiation &amp; voice coach</div></div>
      <div class="card-minimal p-3.5 rounded-xl"><div class="font-mono text-[11px] text-[#059669] font-semibold">07 · Saaras v4</div><div class="text-gray-600 text-[11px] mt-1">Multilingual STT &amp; dictate</div></div>
      <div class="card-minimal p-3.5 rounded-xl"><div class="font-mono text-[11px] text-[#059669] font-semibold">08 · Mayura + 22L</div><div class="text-gray-600 text-[11px] mt-1">sarvam-translate:v1</div></div>
      <div class="card-minimal p-3.5 rounded-xl"><div class="font-mono text-[11px] text-[#059669] font-semibold">09 · Bulbul v3</div><div class="text-gray-600 text-[11px] mt-1">Natural Indian voice TTS</div></div>
      <div class="card-minimal p-3.5 rounded-xl"><div class="font-mono text-[11px] text-[#059669] font-semibold">10 · Text LID</div><div class="text-gray-600 text-[11px] mt-1">Instant script detection</div></div>
    </div>
  </div>
</section>

<!-- Pricing -->
<section id="pricing" class="max-w-4xl mx-auto px-5 sm:px-8 py-16 reveal">
  <div class="grid md:grid-cols-2 gap-6">
    <div class="card-minimal rounded-2xl p-7 space-y-4">
      <div class="text-xs font-mono uppercase tracking-wider text-gray-500">Personal</div>
      <div class="font-mono text-3xl font-bold text-gray-900 tabular">₹0 <span class="text-xs font-normal text-gray-500">/ forever</span></div>
      <p class="text-xs text-gray-600 leading-relaxed">Unlimited voice &amp; manual ledger entries, 25 AI bill audits/month, Subscription Trap Radar, and 1080×1080 Savings Flex Cards.</p>
      <a href="/signup" class="inline-flex items-center gap-1.5 mt-1 px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-900 text-xs font-semibold transition">Start free <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i></a>
    </div>
    <div class="card-minimal rounded-2xl p-7 border-[#059669] space-y-4">
      <div class="flex items-center justify-between">
        <span class="text-xs font-mono uppercase tracking-wider text-[#059669]">Household Pro</span>
        <span class="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-50 text-[#059669] border border-emerald-200">POPULAR</span>
      </div>
      <div class="font-mono text-3xl font-bold text-gray-900 tabular">₹149 <span class="text-xs font-normal text-gray-500">/ month</span></div>
      <p class="text-xs text-gray-600 leading-relaxed">Unlimited Document AI &amp; Gemma 4 scans, Telegram &amp; WhatsApp Bot webhooks, Live Refund Negotiator, CSV exports &amp; Developer API Keys.</p>
      <button id="pricingDemoBtn" class="inline-flex items-center gap-1.5 mt-1 px-4 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold transition">Try instant demo <i data-lucide="play" class="w-3.5 h-3.5"></i></button>
    </div>
  </div>
</section>

<footer class="border-t border-gray-200 py-8 text-center text-xs text-gray-500">
  Lekha · Sarvam Year-End Hackathon 2026 (Save More Money Track) · Powered by 10 Live Sarvam AI Services &amp; Cloudflare D1
</footer>

<script>
if (window.lucide) lucide.createIcons();

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

document.querySelectorAll(".kpi-counter").forEach((el) => {
  const target = Number(el.getAttribute("data-target") || 0);
  const start = performance.now();
  const duration = 900;
  function step(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(target * eased).toLocaleString("en-IN");
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
});

const botCopy = {
  whatsapp: {
    title: "Lekha Official · WhatsApp",
    badge: "Voice Note · 0:04 · Hinglish",
    user: '"Paid 2450 at Cafe Goodluck Pune, unhone 10% service charge aur duplicate water bottle add kiya hai."',
    merchant: "Audit Complete · Cafe Goodluck",
    amount: "₹315 Recoverable",
    reply: 'Flagged illegal mandatory 10% service charge (<span class="font-mono text-gray-900">₹245</span>) under CCPA 2022 guidelines + duplicate mineral water (<span class="font-mono text-gray-900">₹70</span>). Saved to your Cloud D1 Spend Ledger.',
    audio: "Bulbul v3 Voice Summary (Hindi)"
  },
  telegram: {
    title: "@LekhaAuditBot · Telegram",
    badge: "Receipt Photo + Caption · Marathi",
    user: '"Apollo Pharmacy bill ₹1,890 — duplicate strip charge ani 80D eligible ahe ka check kar."',
    merchant: "Audit Complete · Apollo Pharmacy",
    amount: "₹280 Recoverable",
    reply: 'Detected duplicate strip entry (<span class="font-mono text-gray-900">₹280</span>) and flagged bill as <span class="font-mono text-[#059669]">Section 80D Tax Eligible</span> via Sarvam Prism. Dispute draft ready in Marathi.',
    audio: "Bulbul v3 Voice Summary (Marathi)"
  }
};
document.querySelectorAll(".bot-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    const c = botCopy[btn.getAttribute("data-bot-tab")];
    if (!c) return;
    document.querySelectorAll(".bot-tab").forEach((b) => {
      b.className = "bot-tab px-3.5 py-1.5 rounded-lg text-gray-600 hover:text-gray-900 transition";
    });
    btn.className = "bot-tab px-3.5 py-1.5 rounded-lg bg-white text-gray-900 shadow-sm transition";
    document.getElementById("botPreviewTitle").textContent = c.title;
    document.getElementById("botPreviewBody").innerHTML = \`
      <div class="flex justify-end">
        <div class="max-w-[82%] rounded-2xl rounded-tr-sm bg-emerald-50 border border-emerald-200 px-4 py-3 text-gray-900 space-y-1">
          <div class="text-[10px] font-mono text-[#059669]">\${c.badge}</div>
          <p>\${c.user}</p>
        </div>
      </div>
      <div class="flex justify-start">
        <div class="max-w-[88%] rounded-2xl rounded-tl-sm bg-white border border-gray-200 px-4 py-3.5 text-gray-700 space-y-2">
          <div class="flex items-center justify-between gap-3">
            <span class="font-semibold text-gray-900">\${c.merchant}</span>
            <span class="font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 tabular">\${c.amount}</span>
          </div>
          <p class="leading-relaxed">\${c.reply}</p>
          <div class="flex items-center justify-between p-2.5 rounded-xl bg-[#FAFAFA] border border-gray-200 text-[11px] font-mono text-[#059669]">
            <span>\${c.audio}</span>
            <span class="text-gray-500">0:09</span>
          </div>
        </div>
      </div>\`;
  });
});

async function launchDemo(btn) {
  const orig = btn.innerHTML;
  btn.disabled = true;
  btn.textContent = "Opening workspace...";
  try {
    const r = await fetch("/api/auth/demo", { method: "POST" });
    if (r.ok) { window.location.href = "/app"; return; }
  } catch {}
  btn.disabled = false;
  btn.innerHTML = orig;
}
document.getElementById("heroDemoBtn").onclick = function () { launchDemo(this); };
document.getElementById("pricingDemoBtn").onclick = function () { launchDemo(this); };
</script>
</body>
</html>`;

export function authPageHtml(mode = "login") {
  const isSignup = mode === "signup";
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${isSignup ? "Create Account" : "Sign In"} — Lekha</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600&display=swap" rel="stylesheet" />
<script src="https://cdn.tailwindcss.com"></script>
<style>
  body { font-family: 'Inter', system-ui, sans-serif; background: #FAFAFA; color: #111827; }
</style>
</head>
<body class="min-h-screen flex items-center justify-center p-4 antialiased">
  <div class="w-full max-w-md bg-white rounded-2xl border border-gray-200 p-7 sm:p-8 shadow-sm space-y-6">
    <div class="text-center space-y-2">
      <a href="/" class="inline-flex items-center gap-2.5">
        <div class="w-9 h-9 rounded-lg bg-[#059669] flex items-center justify-center text-white font-bold text-base">ले</div>
        <span class="font-bold text-lg tracking-tight text-gray-900">Lekha</span>
      </a>
      <h1 class="text-xl font-bold text-gray-900 pt-1">${isSignup ? "Create your workspace" : "Sign in to Lekha"}</h1>
      <p class="text-xs text-gray-500">${isSignup ? "Audit bills, track subscriptions &amp; negotiate refunds in 22 Indian languages." : "Access your Cloud D1 spend ledger, bots, and dispute center."}</p>
    </div>

    <form id="authForm" class="space-y-4">
      ${isSignup ? `<div><label class="block text-xs font-medium text-gray-700 mb-1.5">Full Name</label><input id="nameInput" required placeholder="Ranjeet Dhumal" class="w-full rounded-xl bg-white border border-gray-300 focus:border-[#059669] focus:outline-none px-3.5 py-2.5 text-sm text-gray-900" /></div>` : ""}
      <div>
        <label class="block text-xs font-medium text-gray-700 mb-1.5">Email</label>
        <input id="emailInput" type="email" required placeholder="you@example.com" class="w-full rounded-xl bg-white border border-gray-300 focus:border-[#059669] focus:outline-none px-3.5 py-2.5 text-sm text-gray-900" />
      </div>
      <div>
        <label class="block text-xs font-medium text-gray-700 mb-1.5">Password</label>
        <input id="passInput" type="password" required minlength="6" placeholder="••••••••" class="w-full rounded-xl bg-white border border-gray-300 focus:border-[#059669] focus:outline-none px-3.5 py-2.5 text-sm text-gray-900" />
      </div>
      ${isSignup ? `<div><label class="block text-xs font-medium text-gray-700 mb-1.5">Preferred Language</label><select id="langInput" class="w-full rounded-xl bg-white border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900"><option value="hi-IN">Hindi (हिन्दी)</option><option value="mr-IN">Marathi (मराठी)</option><option value="en-IN">English</option><option value="ta-IN">Tamil (தமிழ்)</option><option value="te-IN">Telugu (తెలుగు)</option><option value="bn-IN">Bengali (বাংলা)</option><option value="gu-IN">Gujarati (ગુજરાતી)</option><option value="kn-IN">Kannada (ಕನ್ನಡ)</option><option value="ml-IN">Malayalam (മലയാളം)</option><option value="pa-IN">Punjabi (ਪੰਜਾਬੀ)</option><option value="od-IN">Odia (ଓଡ଼ିଆ)</option><option value="as-IN">Assamese (অসমীয়া)</option><option value="ur-IN">Urdu (اردو)</option></select></div>` : ""}
      <div id="errMsg" class="hidden p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700"></div>
      <button id="submitBtn" type="submit" class="w-full py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-semibold text-sm transition">${isSignup ? "Create Free Account" : "Sign In"}</button>
    </form>

    <div class="relative flex items-center justify-center">
      <div class="border-t border-gray-200 w-full"></div>
      <span class="px-3 text-[11px] font-mono text-gray-400 bg-white">OR</span>
      <div class="border-t border-gray-200 w-full"></div>
    </div>

    <button id="demoBtn" class="w-full py-2.5 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200 text-xs font-semibold text-gray-900 transition">Try Instant Demo Account</button>

    <p class="text-center text-xs text-gray-500">
      ${isSignup
        ? 'Already have an account? <a href="/login" class="text-[#059669] font-semibold hover:underline">Sign In</a>'
        : 'New to Lekha? <a href="/signup" class="text-[#059669] font-semibold hover:underline">Create Free Account</a>'}
    </p>
  </div>

<script>
document.getElementById("authForm").onsubmit = async (e) => {
  e.preventDefault();
  const errEl = document.getElementById("errMsg");
  errEl.classList.add("hidden");
  const btn = document.getElementById("submitBtn");
  btn.disabled = true;
  try {
    const payload = {
      email: document.getElementById("emailInput").value.trim(),
      password: document.getElementById("passInput").value,
      ${isSignup ? 'name: document.getElementById("nameInput").value.trim(), preferred_lang: document.getElementById("langInput").value,' : ""}
    };
    const resp = await fetch("${isSignup ? "/api/auth/signup" : "/api/auth/login"}", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await resp.json();
    if (!resp.ok) throw new Error(data.error || "Authentication failed");
    window.location.href = "/app";
  } catch (err) {
    errEl.textContent = err.message;
    errEl.classList.remove("hidden");
    btn.disabled = false;
  }
};

document.getElementById("demoBtn").onclick = async () => {
  const btn = document.getElementById("demoBtn");
  btn.disabled = true;
  btn.textContent = "Opening demo...";
  const resp = await fetch("/api/auth/demo", { method: "POST" });
  if (resp.ok) window.location.href = "/app";
  else { btn.disabled = false; btn.textContent = "Try Instant Demo Account"; }
};
</script>
</body>
</html>`;
}
