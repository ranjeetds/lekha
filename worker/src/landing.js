export const LANDING_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Lekha — AI Bill & Spend Auditor for Indian Households</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600&display=swap" rel="stylesheet">
<script src="https://cdn.tailwindcss.com"></script>
<style>
  body { font-family: 'Inter', ui-sans-serif, system-ui, sans-serif; }
  .font-mono { font-family: 'JetBrains Mono', ui-monospace, monospace; }
</style>
</head>
<body class="bg-white text-slate-900 antialiased">
  <!-- Navbar -->
  <nav class="sticky top-0 z-30 bg-white/85 backdrop-blur border-b border-slate-200/80">
    <div class="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
      <a href="/" class="flex items-center gap-2.5">
        <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white font-bold text-lg shadow-sm">ले</div>
        <span class="font-extrabold text-xl tracking-tight">Lekha</span>
      </a>
      <div class="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
        <a href="#features" class="hover:text-slate-900">Features</a>
        <a href="#sarvam-stack" class="hover:text-slate-900">Sarvam AI Stack</a>
        <a href="#pricing" class="hover:text-slate-900">Pricing</a>
        <a href="https://github.com/ranjeetds/lekha" target="_blank" class="hover:text-slate-900">GitHub</a>
      </div>
      <div class="flex items-center gap-2.5">
        <a href="/login" class="px-3.5 py-2 text-sm font-semibold text-slate-700 hover:text-slate-900">Sign In</a>
        <a href="/signup" class="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold shadow-sm transition">Start Free</a>
      </div>
    </div>
  </nav>

  <!-- Hero -->
  <section class="relative overflow-hidden bg-gradient-to-b from-indigo-50/60 via-white to-white pt-16 pb-20">
    <div class="max-w-6xl mx-auto px-5 grid lg:grid-cols-12 gap-12 items-center">
      <div class="lg:col-span-7 space-y-6">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200/80 text-indigo-700 text-xs font-semibold">
          <span>🇮🇳</span> Built for India · Powered by 7 Sarvam AI Services · 10 Indian Languages
        </div>
        <h1 class="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-950 leading-[1.1]">
          Stop losing thousands to hidden fees, duplicate bills &amp; silent renewals.
        </h1>
        <p class="text-lg text-slate-600 leading-relaxed max-w-xl">
          Lekha audits your Indian restaurant bills, pharmacy invoices, UPI statements, and dictated cash expenses — catches CCPA-violating service charges &amp; leaks with calibrated probabilities, drafts refund disputes in your merchant's language, and coaches you by voice.
        </p>
        <div class="flex flex-wrap items-center gap-3 pt-1">
          <a href="/signup" class="px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-lg shadow-indigo-600/20 transition">Create Free Account →</a>
          <button id="heroDemoBtn" class="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-900 font-semibold text-sm border border-slate-300 shadow-sm transition">Try Instant Demo Workspace</button>
        </div>
        <div class="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500 pt-2">
          <span>✓ Real Cloudflare D1 cloud ledger</span>
          <span>✓ 10 Indian languages + Hinglish</span>
          <span>✓ WhatsApp refund drafts</span>
        </div>
      </div>

      <!-- Hero Product Preview -->
      <div class="lg:col-span-5">
        <div class="bg-slate-950 rounded-3xl p-5 shadow-2xl border border-slate-800 text-white space-y-4">
          <div class="flex items-center justify-between border-b border-slate-800 pb-3">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
              <span class="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
              <span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
              <span class="text-xs text-slate-400 font-mono ml-2">lekha.app / audit</span>
            </div>
            <span class="text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">Sarvam Prism 98%</span>
          </div>
          <div class="space-y-3">
            <div class="p-3.5 rounded-2xl bg-slate-900 border border-slate-800">
              <div class="flex justify-between text-xs text-slate-400">
                <span>Sharma Supermarket &amp; Cafe, Pune</span>
                <span class="font-mono text-white font-bold">₹2,886</span>
              </div>
              <div class="mt-2.5 space-y-1.5 text-xs">
                <div class="flex justify-between text-rose-300 bg-rose-500/10 px-2.5 py-1.5 rounded-lg">
                  <span>Duplicate: Organic Chia Seeds</span><span class="font-mono font-bold">-₹380</span>
                </div>
                <div class="flex justify-between text-amber-300 bg-amber-500/10 px-2.5 py-1.5 rounded-lg">
                  <span>Optional 10% Service Charge (CCPA)</span><span class="font-mono font-bold">-₹182</span>
                </div>
                <div class="flex justify-between text-amber-300 bg-amber-500/10 px-2.5 py-1.5 rounded-lg">
                  <span>Convenience Packaging Fee</span><span class="font-mono font-bold">-₹65</span>
                </div>
              </div>
            </div>
            <div class="p-3.5 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 text-xs text-indigo-100 leading-relaxed">
              <div class="text-[10px] uppercase tracking-wider text-indigo-300 font-semibold mb-1">Mayura + Bulbul Spoken Brief (Marathi)</div>
              "तुमच्या ₹2,886 बिलामध्ये ₹380 duplicate charge आणि ₹182 optional service charge आहे. WhatsApp dispute पाठवून ₹627 लगेच परत मिळवा."
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 10 Indian Languages Strip -->
  <section class="border-y border-slate-200 bg-slate-50/70 py-6">
    <div class="max-w-6xl mx-auto px-5 flex flex-wrap items-center justify-center gap-3 text-sm font-medium text-slate-700">
      <span class="text-xs uppercase tracking-wider text-slate-400 mr-2">Native in 10 Indian Languages:</span>
      <span class="px-3 py-1 rounded-full bg-white border border-slate-200">हिन्दी</span>
      <span class="px-3 py-1 rounded-full bg-white border border-slate-200">मराठी</span>
      <span class="px-3 py-1 rounded-full bg-white border border-slate-200">தமிழ்</span>
      <span class="px-3 py-1 rounded-full bg-white border border-slate-200">తెలుగు</span>
      <span class="px-3 py-1 rounded-full bg-white border border-slate-200">বাংলা</span>
      <span class="px-3 py-1 rounded-full bg-white border border-slate-200">ગુજરાતી</span>
      <span class="px-3 py-1 rounded-full bg-white border border-slate-200">ಕನ್ನಡ</span>
      <span class="px-3 py-1 rounded-full bg-white border border-slate-200">മലയാളം</span>
      <span class="px-3 py-1 rounded-full bg-white border border-slate-200">ਪੰਜਾਬੀ</span>
      <span class="px-3 py-1 rounded-full bg-white border border-slate-200">ଓଡ଼ିଆ</span>
    </div>
  </section>

  <!-- Features -->
  <section id="features" class="py-20 max-w-6xl mx-auto px-5">
    <div class="text-center max-w-2xl mx-auto mb-14">
      <h2 class="text-3xl font-extrabold tracking-tight text-slate-950">Everything a modern Indian household needs to plug spend leaks</h2>
      <p class="text-slate-600 mt-3">Not a toy wrapper — a complete cloud-persisted spend ledger, budget tracker, dispute engine, and multilingual voice coach.</p>
    </div>
    <div class="grid md:grid-cols-3 gap-6">
      <div class="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm space-y-2">
        <div class="text-2xl">🧾</div>
        <h3 class="font-bold text-slate-900">Receipt OCR + Voice Dictation</h3>
        <p class="text-sm text-slate-600">Snap a restaurant, supermarket, or hospital bill (Document AI) or dictate cash/UPI expenses in Hinglish/Marathi (Saaras v4) straight into your cloud ledger.</p>
      </div>
      <div class="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm space-y-2">
        <div class="text-2xl">🎯</div>
        <h3 class="font-bold text-slate-900">Calibrated Leak &amp; Tax Scoring</h3>
        <p class="text-sm text-slate-600">Sarvam Prism scores every bill across 4 axes: junk fees, subscription leaks, discretionary ratio, and Indian Section 80D / GST tax deductibility.</p>
      </div>
      <div class="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm space-y-2">
        <div class="text-2xl">⚖️</div>
        <h3 class="font-bold text-slate-900">One-Click Multilingual Disputes</h3>
        <p class="text-sm text-slate-600">Auto-drafts polite merchant refund requests citing CCPA rules, translates into the merchant's local language via Mayura, and launches WhatsApp with refund tracking.</p>
      </div>
    </div>
  </section>

  <!-- Deep Sarvam Stack -->
  <section id="sarvam-stack" class="py-20 bg-slate-950 text-white">
    <div class="max-w-6xl mx-auto px-5">
      <div class="max-w-2xl mb-12">
        <span class="text-xs font-semibold uppercase tracking-wider text-indigo-400">Deep Architecture</span>
        <h2 class="text-3xl font-extrabold mt-2">7 Sarvam AI services chained in one live pipeline</h2>
        <p class="text-slate-400 mt-2">Every step feeds the next — no isolated toy endpoints.</p>
      </div>
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
        <div class="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <div class="text-xs font-mono text-indigo-400">01 · Document AI</div>
          <div class="font-bold mt-1">sarvam-vision-v1</div>
          <p class="text-xs text-slate-400 mt-1.5">Parses printed &amp; mixed Indian bills, PDFs, and invoices into structured markdown.</p>
        </div>
        <div class="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <div class="text-xs font-mono text-indigo-400">02 · Text LID</div>
          <div class="font-bold mt-1">identify-language</div>
          <p class="text-xs text-slate-400 mt-1.5">Detects the user's input script/language automatically so replies match naturally.</p>
        </div>
        <div class="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <div class="text-xs font-mono text-indigo-400">03 · Sarvam Prism</div>
          <div class="font-bold mt-1">sarvam-prism</div>
          <p class="text-xs text-slate-400 mt-1.5">Produces calibrated probabilities for junk fees, recurring leaks, discretionary spend, and 80D/GST deductibility.</p>
        </div>
        <div class="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <div class="text-xs font-mono text-indigo-400">04 · Sarvam 105B</div>
          <div class="font-bold mt-1">sarvam-105b</div>
          <p class="text-xs text-slate-400 mt-1.5">Extracts itemized JSON, CCPA legal flags, dispute drafts, and budget-aware financial coaching.</p>
        </div>
        <div class="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <div class="text-xs font-mono text-indigo-400">05 · Mayura</div>
          <div class="font-bold mt-1">mayura:v1</div>
          <p class="text-xs text-slate-400 mt-1.5">Modern-colloquial translation for summaries, coach responses, and merchant dispute letters.</p>
        </div>
        <div class="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <div class="text-xs font-mono text-indigo-400">06 · Saaras v4</div>
          <div class="font-bold mt-1">saaras:v4 (codemix)</div>
          <p class="text-xs text-slate-400 mt-1.5">Powers both spoken Voice Finance Coach questions and hands-free Voice Expense Dictation.</p>
        </div>
        <div class="p-5 rounded-2xl bg-slate-900 border border-slate-800 sm:col-span-2">
          <div class="text-xs font-mono text-indigo-400">07 · Bulbul v3</div>
          <div class="font-bold mt-1">bulbul:v3</div>
          <p class="text-xs text-slate-400 mt-1.5">Synthesizes natural spoken WAV savings briefs and voice coach answers across all 10 Indian languages.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Pricing -->
  <section id="pricing" class="py-20 max-w-6xl mx-auto px-5">
    <div class="text-center max-w-xl mx-auto mb-12">
      <h2 class="text-3xl font-extrabold text-slate-950">Simple, honest pricing</h2>
      <p class="text-slate-600 mt-2">Pays for itself on your very first disputed overcharge.</p>
    </div>
    <div class="grid md:grid-cols-3 gap-6">
      <div class="p-6 rounded-2xl border border-slate-200 bg-white flex flex-col justify-between">
        <div>
          <div class="text-sm font-bold">Personal</div>
          <div class="text-3xl font-extrabold mt-2">₹0 <span class="text-sm font-normal text-slate-500">/ month</span></div>
          <ul class="mt-5 space-y-2 text-sm text-slate-600">
            <li>✓ Unlimited manual &amp; receipt audits</li>
            <li>✓ Cloud D1 spend ledger &amp; CSV export</li>
            <li>✓ 10 Indian languages + Bulbul audio</li>
          </ul>
        </div>
        <a href="/signup" class="mt-6 block text-center py-2.5 rounded-xl border border-slate-300 font-semibold text-sm hover:bg-slate-50">Get Started Free</a>
      </div>
      <div class="p-6 rounded-2xl border-2 border-indigo-600 bg-indigo-50/30 flex flex-col justify-between shadow-lg">
        <div>
          <div class="flex justify-between items-center">
            <span class="text-sm font-bold text-indigo-700">Family Pro</span>
            <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-indigo-600 text-white">Popular</span>
          </div>
          <div class="text-3xl font-extrabold mt-2">₹249 <span class="text-sm font-normal text-slate-500">/ month</span></div>
          <ul class="mt-5 space-y-2 text-sm text-slate-700">
            <li>✓ Everything in Personal + 4 family members</li>
            <li>✓ Unlimited Voice Dictation &amp; Voice Coach</li>
            <li>✓ WhatsApp dispute tracking &amp; budget alerts</li>
          </ul>
        </div>
        <a href="/signup" class="mt-6 block text-center py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm">Start 14-Day Free Trial</a>
      </div>
      <div class="p-6 rounded-2xl border border-slate-200 bg-white flex flex-col justify-between">
        <div>
          <div class="text-sm font-bold">CA &amp; Freelancer</div>
          <div class="text-3xl font-extrabold mt-2">₹799 <span class="text-sm font-normal text-slate-500">/ month</span></div>
          <ul class="mt-5 space-y-2 text-sm text-slate-600">
            <li>✓ Section 80D &amp; GST deductibility tagging</li>
            <li>✓ Multi-client ledger workspaces</li>
            <li>✓ Priority Document AI batch processing</li>
          </ul>
        </div>
        <a href="/signup" class="mt-6 block text-center py-2.5 rounded-xl border border-slate-300 font-semibold text-sm hover:bg-slate-50">Start Free Account</a>
      </div>
    </div>
  </section>

  <footer class="border-t border-slate-200 py-8 text-center text-xs text-slate-500">
    Built by Ranjeet Dhumal for the Sarvam Year-End Hackathon 2026 · <a href="https://github.com/ranjeetds/lekha" target="_blank" class="underline hover:text-slate-800">GitHub</a>
  </footer>

<script>
document.getElementById("heroDemoBtn").onclick = async () => {
  const btn = document.getElementById("heroDemoBtn");
  btn.disabled = true;
  btn.textContent = "Launching demo workspace...";
  const resp = await fetch("/api/auth/demo", { method: "POST" });
  if (resp.ok) window.location.href = "/app";
  else { btn.disabled = false; btn.textContent = "Try Instant Demo Workspace"; alert("Could not launch demo."); }
};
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
<script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-50 min-h-screen flex items-center justify-center p-4">
  <div class="w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-xl p-8 space-y-6">
    <div class="text-center">
      <a href="/" class="inline-flex items-center gap-2">
        <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white font-bold text-xl">ले</div>
        <span class="font-extrabold text-2xl text-slate-900">Lekha</span>
      </a>
      <h1 class="text-xl font-bold text-slate-900 mt-4">${isSignup ? "Create your free account" : "Welcome back"}</h1>
      <p class="text-xs text-slate-500 mt-1">${isSignup ? "Cloud-backed spend ledger, budgets & multilingual voice coach" : "Sign in to access your cloud spend ledger & disputes"}</p>
    </div>

    <form id="authForm" class="space-y-4">
      ${isSignup ? `
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
        <input id="nameInput" required type="text" placeholder="e.g. Ranjeet Dhumal" class="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
      </div>` : ""}
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Email</label>
        <input id="emailInput" required type="email" placeholder="you@example.com" class="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Password</label>
        <input id="passInput" required type="password" minlength="6" placeholder="Minimum 6 characters" class="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
      </div>
      ${isSignup ? `
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Preferred Language</label>
        <select id="langInput" class="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white">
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
      </div>` : ""}
      <p id="errMsg" class="text-xs text-rose-600 hidden"></p>
      <button id="submitBtn" type="submit" class="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-sm transition">
        ${isSignup ? "Create Account & Launch Workspace" : "Sign In"}
      </button>
    </form>

    <div class="relative flex items-center justify-center">
      <div class="border-t border-slate-200 w-full"></div>
      <span class="bg-white px-3 text-xs text-slate-400">or</span>
      <div class="border-t border-slate-200 w-full"></div>
    </div>

    <button id="demoBtn" type="button" class="w-full py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold text-sm transition">
      Try Instant Demo Account
    </button>

    <p class="text-center text-xs text-slate-500">
      ${isSignup
        ? 'Already have an account? <a href="/login" class="text-indigo-600 font-semibold hover:underline">Sign In</a>'
        : 'New to Lekha? <a href="/signup" class="text-indigo-600 font-semibold hover:underline">Create Free Account</a>'}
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
