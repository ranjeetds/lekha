export const LANDING_HTML = `<!DOCTYPE html>
<html lang="en" class="dark scroll-smooth">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<title>Lekha — AI Bill Auditor &amp; Refund Negotiator for India</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" />
<script src="https://cdn.tailwindcss.com"></script>
<script>
tailwind.config = {
  darkMode: 'class',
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
    background: #060813;
    color: #f1f5f9;
  }
  .tabular { font-variant-numeric: tabular-nums; }
  .hero-glow {
    background:
      radial-gradient(60% 50% at 78% 12%, rgba(99, 102, 241, 0.20), transparent 65%),
      radial-gradient(45% 45% at 12% 28%, rgba(16, 185, 129, 0.12), transparent 60%),
      #060813;
  }
  .glass-card {
    background: linear-gradient(180deg, rgba(15, 23, 42, 0.80), rgba(9, 13, 26, 0.94));
    border: 1px solid rgba(255, 255, 255, 0.08);
    box-shadow: 0 1px 0 rgba(255, 255, 255, 0.05) inset, 0 24px 48px -20px rgba(0, 0, 0, 0.78);
  }
  .mock-frame {
    background: linear-gradient(180deg, #0d1326 0%, #070a15 100%);
    border: 1px solid rgba(129, 140, 248, 0.28);
    box-shadow: 0 0 0 6px rgba(15, 23, 42, 0.9), 0 32px 72px -18px rgba(99, 102, 241, 0.28);
  }
</style>
</head>
<body class="hero-glow antialiased selection:bg-indigo-500/30 selection:text-indigo-200">

<!-- Sticky Nav -->
<header class="sticky top-0 z-40 bg-[#060813]/80 backdrop-blur-xl border-b border-white/[0.07]">
  <div class="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
    <a href="/" class="flex items-center gap-2.5">
      <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-emerald-400 flex items-center justify-center text-white font-black text-lg shadow-lg shadow-indigo-500/25">ले</div>
      <div class="leading-tight">
        <span class="font-extrabold text-lg tracking-tight text-white">Lekha</span>
        <span class="hidden sm:inline-block ml-2 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-300">Save More Money</span>
      </div>
    </a>
    <nav class="hidden md:flex items-center gap-7 text-xs font-medium text-slate-400">
      <a href="#features" class="hover:text-white transition">Features</a>
      <a href="#sarvam-stack" class="hover:text-white transition">10 Sarvam Services</a>
      <a href="#pricing" class="hover:text-white transition">Pricing</a>
      <a href="https://github.com/ranjeetds/lekha" target="_blank" class="hover:text-white transition">GitHub</a>
    </nav>
    <div class="flex items-center gap-2.5">
      <a href="/login" class="text-xs sm:text-sm font-medium text-slate-300 hover:text-white px-3 py-2 transition">Sign In</a>
      <a href="/signup" class="px-4 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-xs sm:text-sm font-bold transition shadow-lg shadow-indigo-500/25">Start Free</a>
    </div>
  </div>
</header>

<!-- Hero -->
<section class="max-w-6xl mx-auto px-5 pt-12 pb-16 lg:pt-20 lg:pb-24 grid lg:grid-cols-12 gap-12 items-center">
  <div class="lg:col-span-7 space-y-6">
    <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-200 text-[11px] font-mono tracking-wide">
      <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
      SARVAM YEAR-END HACKATHON 2026 · 10 LIVE AI SERVICES · 22 INDIAN LANGUAGES
    </div>
    <h1 class="text-4xl sm:text-5xl lg:text-[54px] font-black tracking-tight leading-[1.06] text-white">
      Catch hidden bill leaks.<br/>
      <span class="bg-gradient-to-r from-indigo-300 via-violet-300 to-emerald-300 bg-clip-text text-transparent">Negotiate refunds in your language.</span>
    </h1>
    <p class="text-base sm:text-lg text-slate-300/90 max-w-xl leading-relaxed">
      Upload any Indian restaurant bill, pharmacy invoice, or UPI statement — or dictate cash spend by voice. Lekha catches illegal service charges &amp; duplicates with Sarvam Prism, practices live refund negotiation with you, and tracks household savings in Cloudflare D1.
    </p>
    <div class="flex flex-wrap items-center gap-3 pt-1">
      <a href="/signup" class="px-6 py-3.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-extrabold text-sm transition shadow-xl shadow-indigo-500/25">
        Create Free Account →
      </a>
      <button id="heroDemoBtn" class="px-6 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-white border border-white/15 font-semibold text-sm transition">
        ⚡ Launch Instant Demo Workspace
      </button>
    </div>
    <div class="grid grid-cols-3 gap-4 pt-4 max-w-md border-t border-white/[0.08]">
      <div>
        <div class="font-mono text-xl font-bold text-emerald-400 tabular">₹18,400</div>
        <div class="text-[11px] text-slate-400">Avg annual leak caught</div>
      </div>
      <div>
        <div class="font-mono text-xl font-bold text-white tabular">10</div>
        <div class="text-[11px] text-slate-400">Sarvam AI services</div>
      </div>
      <div>
        <div class="font-mono text-xl font-bold text-indigo-300 tabular">22</div>
        <div class="text-[11px] text-slate-400">Indian languages</div>
      </div>
    </div>
  </div>

  <!-- Interactive Workspace Preview -->
  <div class="lg:col-span-5 flex justify-center">
    <div class="w-full max-w-[390px] rounded-[2rem] mock-frame p-4 space-y-3.5">
      <div class="flex items-center justify-between px-1 text-[11px] font-mono text-slate-400">
        <span class="flex items-center gap-1.5 text-emerald-400 font-semibold"><span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>LEKHA LIVE AUDIT</span>
        <span>Cloud D1 · 10 AI</span>
      </div>

      <div class="grid grid-cols-3 gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/[0.07] text-[11px] font-semibold">
        <button type="button" data-mock="audit" class="mock-tab py-1.5 rounded-lg bg-indigo-500 text-white transition">🧾 Bill Audit</button>
        <button type="button" data-mock="neg" class="mock-tab py-1.5 rounded-lg text-slate-300 hover:text-white transition">⚖️ Negotiate</button>
        <button type="button" data-mock="flex" class="mock-tab py-1.5 rounded-lg text-slate-300 hover:text-white transition">💎 Flex Card</button>
      </div>

      <div id="mock-audit" class="mock-panel space-y-3">
        <div class="p-3.5 rounded-2xl bg-slate-950/90 border border-white/[0.08] space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-white">Bawarchi Resto · Pune</span>
            <span class="px-2 py-0.5 rounded-full bg-rose-500/20 border border-rose-500/35 text-rose-300 font-mono text-[10px] font-bold">₹485 LEAK</span>
          </div>
          <div class="text-[11px] text-slate-300">Mandatory 10% Service Charge (₹320) + GST on Service Charge + Duplicate Bottle (₹165).</div>
          <div class="grid grid-cols-2 gap-2 pt-1 font-mono text-[10px]">
            <div class="p-2 rounded-lg bg-rose-500/10 border border-rose-500/25 text-rose-200">PRISM OVERCHARGE · 94%</div>
            <div class="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/25 text-indigo-200">CCPA VIOLATION · YES</div>
          </div>
        </div>
      </div>

      <div id="mock-neg" class="mock-panel hidden space-y-3">
        <div class="p-3.5 rounded-2xl bg-slate-950/90 border border-white/[0.08] space-y-2.5">
          <div class="flex items-center justify-between text-[10px] font-mono">
            <span class="text-indigo-300">105B CONVERSATIONS · ROLEPLAY</span>
            <span class="text-emerald-400 font-bold">86% REFUND ODDS</span>
          </div>
          <div class="p-2.5 rounded-xl bg-white/[0.04] text-[11px] text-slate-200">
            <span class="text-slate-400 font-mono">Merchant:</span> "Sir, service charge is standard policy on our menu."
          </div>
          <div class="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-[11px] text-emerald-200">
            💡 Coach Tip: Cite CCPA 2022 voluntary guideline &amp; ask for a revised GST invoice politely.
          </div>
        </div>
      </div>

      <div id="mock-flex" class="mock-panel hidden space-y-3">
        <div class="p-4 rounded-2xl bg-gradient-to-br from-indigo-950 via-slate-950 to-emerald-950/80 border border-indigo-400/30 space-y-2.5">
          <div class="text-[10px] font-mono uppercase tracking-widest text-indigo-300">LEKHA SAVINGS FLEX CARD</div>
          <div class="font-mono text-3xl font-black text-emerald-400 tabular">₹22,680 / yr</div>
          <div class="text-xs text-slate-300">Projected annual household savings from 14 audited bills.</div>
          <div class="text-[10px] font-mono text-slate-400">1080×1080 PNG ready for WhatsApp &amp; IG →</div>
        </div>
      </div>

      <div class="p-3 rounded-xl bg-slate-950/90 border border-white/[0.07] flex items-center justify-between text-[11px]">
        <span class="text-slate-400">Active Translation Engine</span>
        <span class="font-mono text-emerald-400 font-semibold">Mayura + 22-Lang Translate</span>
      </div>
    </div>
  </div>
</section>

<!-- Features -->
<section id="features" class="max-w-6xl mx-auto px-5 py-14 space-y-8">
  <div>
    <div class="text-[11px] font-mono uppercase tracking-widest text-indigo-400">End-to-End Household Savings</div>
    <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mt-1">Built to recover real rupees, not just show pie charts</h2>
  </div>
  <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
    <div class="glass-card rounded-2xl p-5 space-y-2.5">
      <div class="text-2xl">🧾</div>
      <h3 class="font-bold text-white text-sm">Document AI + Gemma 4 Vision</h3>
      <p class="text-xs text-slate-400 leading-relaxed">Scan crumpled thermal receipts, hospital PDFs, or UPI screenshots. Extracts every line item, GST mismatch, and silent renewal.</p>
    </div>
    <div class="glass-card rounded-2xl p-5 space-y-2.5">
      <div class="text-2xl">⚖️</div>
      <h3 class="font-bold text-white text-sm">Live Negotiation Roleplay</h3>
      <p class="text-xs text-slate-400 leading-relaxed">Rehearse your refund call by voice or text against an AI merchant, with live refund-likelihood % and CCPA coach tips.</p>
    </div>
    <div class="glass-card rounded-2xl p-5 space-y-2.5">
      <div class="text-2xl">🔎</div>
      <h3 class="font-bold text-white text-sm">Semantic Ledger Search</h3>
      <p class="text-xs text-slate-400 leading-relaxed">Search across months of bills in plain language ("service charge", "duplicate Netflix", "pharmacy 80D") via EmbeddingGemma 2.</p>
    </div>
    <div class="glass-card rounded-2xl p-5 space-y-2.5">
      <div class="text-2xl">💎</div>
      <h3 class="font-bold text-white text-sm">Savings Flex Card &amp; Voice Coach</h3>
      <p class="text-xs text-slate-400 leading-relaxed">Export 1080×1080 PNG savings cards and ask your voice money coach questions in 13+ Indian languages including Assamese &amp; Urdu.</p>
    </div>
  </div>
</section>

<!-- 10-Service Sarvam AI Architecture Strip -->
<section id="sarvam-stack" class="max-w-6xl mx-auto px-5 py-12">
  <div class="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/[0.08] pb-5">
      <div>
        <div class="text-[11px] font-mono uppercase tracking-widest text-emerald-400">Full-Stack Sarvam AI Pipeline</div>
        <h2 class="text-xl sm:text-2xl font-extrabold text-white mt-1">All 10 Live Sarvam AI Services Wired End-to-End</h2>
      </div>
      <span class="self-start sm:self-auto px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-[11px] font-mono text-indigo-200">Cloudflare Workers + D1</span>
    </div>
    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-xs">
      <div class="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"><div class="font-mono text-indigo-300 font-semibold">01 · Document AI</div><div class="text-slate-400 text-[11px] mt-0.5">Bill &amp; PDF OCR tables</div></div>
      <div class="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"><div class="font-mono text-indigo-300 font-semibold">02 · Gemma 4 Vision</div><div class="text-slate-400 text-[11px] mt-0.5">Receipt &amp; UPI photo audit</div></div>
      <div class="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"><div class="font-mono text-indigo-300 font-semibold">03 · EmbedGemma 2</div><div class="text-slate-400 text-[11px] mt-0.5">Semantic ledger search</div></div>
      <div class="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"><div class="font-mono text-indigo-300 font-semibold">04 · Sarvam Prism</div><div class="text-slate-400 text-[11px] mt-0.5">Overcharge &amp; 80D scoring</div></div>
      <div class="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"><div class="font-mono text-indigo-300 font-semibold">05 · Sarvam 105B</div><div class="text-slate-400 text-[11px] mt-0.5">Structured audit &amp; dispute</div></div>
      <div class="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"><div class="font-mono text-emerald-400 font-semibold">06 · 105B Convo</div><div class="text-slate-400 text-[11px] mt-0.5">Negotiation &amp; Voice Coach</div></div>
      <div class="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"><div class="font-mono text-emerald-400 font-semibold">07 · Saaras v4</div><div class="text-slate-400 text-[11px] mt-0.5">Voice dictation &amp; STT</div></div>
      <div class="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"><div class="font-mono text-emerald-400 font-semibold">08 · Mayura + 22L</div><div class="text-slate-400 text-[11px] mt-0.5">sarvam-translate:v1</div></div>
      <div class="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"><div class="font-mono text-emerald-400 font-semibold">09 · Bulbul v3</div><div class="text-slate-400 text-[11px] mt-0.5">Multilingual voice audio</div></div>
      <div class="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"><div class="font-mono text-emerald-400 font-semibold">10 · Text LID</div><div class="text-slate-400 text-[11px] mt-0.5">Auto language detection</div></div>
    </div>
  </div>
</section>

<!-- Pricing -->
<section id="pricing" class="max-w-6xl mx-auto px-5 py-12">
  <div class="grid md:grid-cols-2 gap-5 max-w-3xl mx-auto">
    <div class="glass-card rounded-3xl p-6 space-y-3">
      <div class="text-xs font-mono uppercase text-slate-400">Personal</div>
      <div class="font-mono text-3xl font-black text-white">₹0 <span class="text-xs font-normal text-slate-400">/ forever</span></div>
      <p class="text-xs text-slate-400">Unlimited manual/voice entries, 25 AI bill audits/month, Dispute drafts &amp; Savings Flex Cards.</p>
      <a href="/signup" class="inline-block mt-2 px-5 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-white text-xs font-bold transition">Start Free →</a>
    </div>
    <div class="glass-card rounded-3xl p-6 border-indigo-400/40 space-y-3">
      <div class="text-xs font-mono uppercase text-indigo-300">Household Pro</div>
      <div class="font-mono text-3xl font-black text-white">₹149 <span class="text-xs font-normal text-slate-400">/ month</span></div>
      <p class="text-xs text-slate-400">Unlimited Document AI &amp; Gemma 4 Vision scans, Live Refund Negotiator, 80D/GST exports &amp; 22-language voice coach.</p>
      <button id="pricingDemoBtn" class="inline-block mt-2 px-5 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-bold transition">Try Instant Demo →</button>
    </div>
  </div>
</section>

<footer class="border-t border-white/[0.07] py-6 text-center text-xs text-slate-500">
  Lekha · Built for Sarvam Year-End Hackathon 2026 (Save More Money Track) · Powered by 10 Sarvam AI Services &amp; Cloudflare D1
</footer>

<script>
document.querySelectorAll(".mock-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.getAttribute("data-mock");
    document.querySelectorAll(".mock-tab").forEach((b) => {
      b.className = "mock-tab py-1.5 rounded-lg text-slate-300 hover:text-white transition";
    });
    btn.className = "mock-tab py-1.5 rounded-lg bg-indigo-500 text-white transition";
    document.querySelectorAll(".mock-panel").forEach((p) => p.classList.add("hidden"));
    const target = document.getElementById("mock-" + key);
    if (target) target.classList.remove("hidden");
  });
});

async function launchDemo(btn) {
  const orig = btn.textContent;
  btn.disabled = true;
  btn.textContent = "⏳ Opening demo workspace...";
  try {
    const r = await fetch("/api/auth/demo", { method: "POST" });
    if (r.ok) { window.location.href = "/app"; return; }
  } catch {}
  btn.disabled = false;
  btn.textContent = orig;
}
document.getElementById("heroDemoBtn").onclick = function () { launchDemo(this); };
document.getElementById("pricingDemoBtn").onclick = function () { launchDemo(this); };
</script>
</body>
</html>`;

export function authPageHtml(mode = "login") {
  const isSignup = mode === "signup";
  return `<!DOCTYPE html>
<html lang="en" class="dark">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${isSignup ? "Create Account" : "Sign In"} — Lekha</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600&display=swap" rel="stylesheet" />
<script src="https://cdn.tailwindcss.com"></script>
<style>
  body {
    font-family: 'Inter', system-ui, sans-serif;
    background: radial-gradient(60% 50% at 50% 0%, rgba(99,102,241,0.18), transparent 65%), #060813;
  }
</style>
</head>
<body class="text-slate-100 min-h-screen flex items-center justify-center p-4 antialiased">
  <div class="w-full max-w-md bg-slate-900/85 backdrop-blur-xl rounded-3xl border border-white/10 p-7 sm:p-8 shadow-2xl space-y-6">
    <div class="text-center space-y-2">
      <a href="/" class="inline-flex items-center gap-2.5">
        <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-emerald-400 flex items-center justify-center text-white font-black text-lg shadow-lg">ले</div>
        <span class="font-extrabold text-xl tracking-tight text-white">Lekha</span>
      </a>
      <h1 class="text-xl font-bold text-white pt-1">${isSignup ? "Create your Lekha workspace" : "Welcome back"}</h1>
      <p class="text-xs text-slate-400">${isSignup ? "Audit bills, catch leaks &amp; negotiate refunds in 22 Indian languages." : "Sign in to your cloud D1 spend ledger &amp; dispute center."}</p>
    </div>

    <form id="authForm" class="space-y-4">
      ${isSignup ? `<div><label class="block text-xs font-medium text-slate-300 mb-1.5">Full Name</label><input id="nameInput" required placeholder="Ranjeet Dhumal" class="w-full rounded-xl bg-slate-950/90 border border-white/10 focus:border-indigo-400 focus:outline-none px-3.5 py-2.5 text-sm text-white" /></div>` : ""}
      <div>
        <label class="block text-xs font-medium text-slate-300 mb-1.5">Email</label>
        <input id="emailInput" type="email" required placeholder="you@example.com" class="w-full rounded-xl bg-slate-950/90 border border-white/10 focus:border-indigo-400 focus:outline-none px-3.5 py-2.5 text-sm text-white" />
      </div>
      <div>
        <label class="block text-xs font-medium text-slate-300 mb-1.5">Password</label>
        <input id="passInput" type="password" required minlength="6" placeholder="••••••••" class="w-full rounded-xl bg-slate-950/90 border border-white/10 focus:border-indigo-400 focus:outline-none px-3.5 py-2.5 text-sm text-white" />
      </div>
      ${isSignup ? `<div><label class="block text-xs font-medium text-slate-300 mb-1.5">Preferred Language</label><select id="langInput" class="w-full rounded-xl bg-slate-950/90 border border-white/10 px-3.5 py-2.5 text-sm text-white"><option value="hi-IN">Hindi (हिन्दी)</option><option value="mr-IN">Marathi (मराठी)</option><option value="en-IN">English</option><option value="ta-IN">Tamil (தமிழ்)</option><option value="te-IN">Telugu (తెలుగు)</option><option value="bn-IN">Bengali (বাংলা)</option><option value="gu-IN">Gujarati (ગુજરાતી)</option><option value="kn-IN">Kannada (ಕನ್ನಡ)</option><option value="ml-IN">Malayalam (മലയാളം)</option><option value="pa-IN">Punjabi (ਪੰਜਾਬੀ)</option><option value="od-IN">Odia (ଓଡ଼ିଆ)</option><option value="as-IN">Assamese (অসমীয়া)</option><option value="ur-IN">Urdu (اردو)</option></select></div>` : ""}
      <div id="errMsg" class="hidden p-3 rounded-xl bg-rose-500/15 border border-rose-500/35 text-xs text-rose-200"></div>
      <button id="submitBtn" type="submit" class="w-full py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-extrabold text-sm transition shadow-lg shadow-indigo-500/20">${isSignup ? "Create Free Account →" : "Sign In →"}</button>
    </form>

    <div class="relative flex items-center justify-center">
      <div class="border-t border-white/10 w-full"></div>
      <span class="px-3 text-[11px] font-mono text-slate-500 bg-slate-900">OR</span>
      <div class="border-t border-white/10 w-full"></div>
    </div>

    <button id="demoBtn" class="w-full py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-white transition">⚡ Try Instant Demo Account</button>

    <p class="text-center text-xs text-slate-400">
      ${isSignup
        ? 'Already have an account? <a href="/login" class="text-indigo-400 font-semibold hover:underline">Sign In</a>'
        : 'New to Lekha? <a href="/signup" class="text-indigo-400 font-semibold hover:underline">Create Free Account</a>'}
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
  else { btn.disabled = false; btn.textContent = "⚡ Try Instant Demo Account"; }
};
</script>
</body>
</html>`;
}
