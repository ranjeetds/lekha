const enc = new TextEncoder();

function toHex(buf) {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function randomId(prefix = "id") {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return `${prefix}_${toHex(bytes)}`;
}

export async function hashPassword(password, saltHex = null) {
  const salt = saltHex
    ? new Uint8Array(saltHex.match(/.{1,2}/g).map((b) => parseInt(b, 16)))
    : crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt, iterations: 100000, hash: "SHA-256" },
    key,
    256
  );
  return { hash: toHex(bits), salt: toHex(salt) };
}

export async function verifyPassword(password, storedHash, saltHex) {
  const { hash } = await hashPassword(password, saltHex);
  return hash === storedHash;
}

export function parseCookie(request, name) {
  const header = request.headers.get("cookie") || "";
  for (const part of header.split(";")) {
    const [k, ...rest] = part.trim().split("=");
    if (k === name) return decodeURIComponent(rest.join("="));
  }
  return null;
}

export function sessionCookieHeader(token, maxAgeSec = 60 * 60 * 24 * 7) {
  return `lekha_session=${encodeURIComponent(token)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAgeSec}`;
}

export function clearSessionCookieHeader() {
  return `lekha_session=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`;
}

export async function createSession(db, userId) {
  const token = randomId("sess");
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
  await db
    .prepare("INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)")
    .bind(token, userId, expiresAt)
    .run();
  return token;
}

export async function getSessionUser(request, db) {
  const token = parseCookie(request, "lekha_session");
  if (!token) return null;
  const row = await db
    .prepare(
      `SELECT u.id, u.name, u.email, u.preferred_lang, u.monthly_savings_goal, u.plan, s.expires_at
       FROM sessions s JOIN users u ON u.id = s.user_id
       WHERE s.token = ?`
    )
    .bind(token)
    .first();
  if (!row || row.email==="demo@lekha.app") return null;
  if (!(new Date(row.expires_at).getTime() > Date.now())) {
    await db.prepare("DELETE FROM sessions WHERE token = ?").bind(token).run();
    return null;
  }
  return row;
}

export async function seedStarterData(db, userId) {
  const starterBudgets = [
    ["Dining", 5000],
    ["Groceries", 10000],
    ["Subscriptions", 2000],
    ["Medical", 4000],
    ["Utilities", 4500],
  ];
  for (const [cat, limit] of starterBudgets) {
    await db
      .prepare("INSERT OR IGNORE INTO budgets (id, user_id, category, monthly_limit_inr) VALUES (?, ?, ?, ?)")
      .bind(randomId("bdg"), userId, cat, limit)
      .run();
  }

  const starterBills = [
    {
      date: "2026-12-24",
      merchant: "Sharma Supermarket & Cafe, Pune",
      category: "Dining",
      total_inr: 2886.28,
      recoverable_inr: 627,
      estimated_monthly_savings_inr: 800,
      dispute_status: "Draft",
      dispute_message:
        "Hi Sharma Supermarket & Cafe team, on Bill #SSC-9921 (24 Dec, ₹2,886.28), Organic Chia Seeds (₹380) was billed twice and an optional 10% service charge (₹182) + ₹65 packaging fee were added without consent. Requesting a ₹627 refund via UPI. Thank you!",
      localized_summary:
        "इस Pune cafe bill में ₹2,886 का total है, जिसमें ₹380 duplicate item, ₹182 optional service charge और ₹65 packaging fee है। Dispute करने पर ₹627 तुरंत वापस मिल सकते हैं।",
      prism_json: JSON.stringify({
        answers: {
          possible_overcharge_or_junk_fee: { choice: "yes", probabilities: { yes: 0.98 } },
          recurring_subscription_leak: { choice: "no", probabilities: { yes: 0.04 } },
          discretionary_spend: { choice: "yes", probabilities: { yes: 0.89 } },
          tax_deductible_business_expense: { choice: "no", probabilities: { yes: 0.11 } },
        },
      }),
      audit_json: JSON.stringify({
        flags: [
          "Optional 10% service charge (₹182) violates CCPA restaurant guidelines unless opted in",
          "Duplicate billing of Organic Chia Seeds 250g (₹380)",
          "Hidden Convenience Packaging Fee (₹65)",
        ],
        line_items: [
          { item: "Artisanal Cold Brew x 2", amount_inr: 540, flag: "high" },
          { item: "Imported Olive Oil 500ml", amount_inr: 899, flag: "ok" },
          { item: "Organic Chia Seeds 250g", amount_inr: 380, flag: "ok" },
          { item: "Staff Welfare / Service Charge", amount_inr: 182, flag: "junk_fee" },
          { item: "Convenience Packaging Fee", amount_inr: 65, flag: "junk_fee" },
          { item: "Duplicate: Organic Chia Seeds", amount_inr: 380, flag: "duplicate" },
        ],
        savings_actions: [
          "Ask restaurant to waive the optional ₹182 service charge citing CCPA guidelines.",
          "Claim immediate ₹380 refund for the duplicate Chia Seeds scan.",
          "Switch to local cold-pressed oil to save ~₹400/month.",
        ],
      }),
    },
    {
      date: "2026-12-20",
      merchant: "HDFC Recurring Subscriptions",
      category: "Subscriptions",
      total_inr: 3195,
      recoverable_inr: 1797,
      estimated_monthly_savings_inr: 1950,
      dispute_status: "Draft",
      dispute_message:
        "Hi Support, an unrequested Broadband Speed Booster VAS (₹199) and auto-renewed FitPulse Pro (₹1,299) were billed without prior e-mandate alert. Please cancel both immediately and reverse the charges.",
      localized_summary:
        "आपके recurring statement में ₹3,195 में से ₹1,797 बेकार auto-renewals और unrequested VAS charges हैं। e-mandate cancel करने से हर महीने लगभग ₹1,950 बचेंगे।",
      prism_json: JSON.stringify({
        answers: {
          possible_overcharge_or_junk_fee: { choice: "yes", probabilities: { yes: 0.91 } },
          recurring_subscription_leak: { choice: "yes", probabilities: { yes: 0.97 } },
          discretionary_spend: { choice: "yes", probabilities: { yes: 0.84 } },
          tax_deductible_business_expense: { choice: "no", probabilities: { yes: 0.19 } },
        },
      }),
      audit_json: JSON.stringify({
        flags: [
          "Unused Sports Add-On (₹299/mo) active for 4 months",
          "Unrequested Broadband Speed Booster VAS (₹199/mo)",
          "FitPulse Pro auto-renewed (₹1,299) without reminder",
        ],
        line_items: [
          { item: "StreamMax Ultra 4K", amount_inr: 649, flag: "ok" },
          { item: "StreamMax Sports Add-On", amount_inr: 299, flag: "junk_fee" },
          { item: "CloudVault 2TB Legacy Plan", amount_inr: 749, flag: "high" },
          { item: "FitPulse Pro Auto-Renew", amount_inr: 1299, flag: "junk_fee" },
          { item: "Broadband VAS Booster", amount_inr: 199, flag: "junk_fee" },
        ],
        savings_actions: [
          "Revoke unused UPI/card e-mandates on your bank portal to stop ₹1,797/mo in silent renewals.",
          "Downgrade CloudVault 2TB (₹749) to 200GB (₹210) since usage is only 42GB.",
          "Dispute the unrequested ₹199 broadband VAS charge with your ISP.",
        ],
      }),
    },
    {
      date: "2026-12-22",
      merchant: "CityCare Clinic & Pharmacy, Pune",
      category: "Medical",
      total_inr: 2130,
      recoverable_inr: 500,
      estimated_monthly_savings_inr: 450,
      dispute_status: "Sent",
      dispute_message:
        "Hi CityCare Billing Desk, on Invoice #CC-4418 (₹2,130), an unused PPE Kit (₹350) and Biomedical Handling Surcharge (₹150) were included for a routine OPD consultation. Requesting a ₹500 adjustment.",
      localized_summary:
        "CityCare के ₹2,130 बिल में ₹350 का unused PPE kit और ₹150 surcharge जुड़ा है। इसे dispute करके ₹500 बचाए जा सकते हैं।",
      prism_json: JSON.stringify({
        answers: {
          possible_overcharge_or_junk_fee: { choice: "yes", probabilities: { yes: 0.88 } },
          recurring_subscription_leak: { choice: "no", probabilities: { yes: 0.05 } },
          discretionary_spend: { choice: "no", probabilities: { yes: 0.12 } },
          tax_deductible_business_expense: { choice: "yes", probabilities: { yes: 0.72 } },
        },
      }),
      audit_json: JSON.stringify({
        flags: [
          "Unused Disposable PPE Kit billed on OPD visit (₹350)",
          "Arbitrary Biomedical Handling Surcharge (₹150)",
        ],
        line_items: [
          { item: "Consultation Fee", amount_inr: 600, flag: "ok" },
          { item: "Branded Multivitamin Strip", amount_inr: 480, flag: "high" },
          { item: "Disposable PPE Kit (OPD)", amount_inr: 350, flag: "junk_fee" },
          { item: "Biomedical Handling Surcharge", amount_inr: 150, flag: "junk_fee" },
          { item: "Complete Blood Count (CBC)", amount_inr: 550, flag: "ok" },
        ],
        savings_actions: [
          "Request removal of unused OPD PPE kit (₹350) and biomedical surcharge (₹150).",
          "Ask doctor for generic salt composition — Jan Aushadhi saves ~75% on multivitamins.",
          "Claim eligible preventive health check-up under Section 80D.",
        ],
      }),
    },
  ];

  for (const b of starterBills) {
    await db
      .prepare(
        `INSERT INTO bills (
          id, user_id, date, merchant, category, total_inr, recoverable_inr,
          estimated_monthly_savings_inr, dispute_status, dispute_message,
          localized_summary, detected_lang, prism_json, audit_json
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'en-IN', ?, ?)`
      )
      .bind(
        randomId("bill"),
        userId,
        b.date,
        b.merchant,
        b.category,
        b.total_inr,
        b.recoverable_inr,
        b.estimated_monthly_savings_inr,
        b.dispute_status,
        b.dispute_message,
        b.localized_summary,
        b.prism_json,
        b.audit_json
      )
      .run();
  }
}
