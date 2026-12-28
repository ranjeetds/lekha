import { normalizeIndicNumerals, detectUtteranceLanguage } from "../src/buddy.js";
import test from "node:test";
import assert from "node:assert/strict";

import worker from "./fixture-worker.mjs";
import { LANGUAGES, SARVAM_BASE } from "../src/sarvam.js";
import {
  COWORK_MCP_TOOLS,
  buildSamvaadAgentSpec,
  handleSamvaadToolCall,
  getCoworkDiscoveryManifest,
  getCoworkOpenApiSpec,
  handleCoworkMcpRequest,
} from "../src/sarvam-studio.js";
import { hashPassword, verifyPassword, parseCookie } from "../src/auth.js";
import {
  ensureV3Tables,
  seedV3StarterData,
  annotateReceiptLines,
  buildNchComplaintPacket,
} from "../src/v3-recovery.js";

function createMockDb() {
  const bills = [
    {
      id: "bill_001",
      user_id: "usr_demo",
      merchant: "Bawarchi Spice Bistro",
      category: "Dining",
      total_inr: 2450,
      recoverable_inr: 295,
      audit_json: JSON.stringify({ flags: ["Illegal 10% mandatory service charge (CCPA 2022)"] }),
      raw_text: "Paneer Tikka 450, Service Charge 10% 250, GST on SC 45",
      created_at: "2026-12-26T09:00:00Z",
    },
  ];
  const subscriptions = [
    { id: "sub_001", user_id: "usr_demo", merchant: "OTT Bundle", amount_inr: 699, billing_cycle: "monthly" },
  ];
  const disputes = [
    { id: "dsp_001", user_id: "usr_demo", merchant: "Urban Brew Cafe", claim_inr: 240, recovered_inr: 240, status: "recovered" },
  ];
  const executedSql = [];

  return {
    executedSql,
    prepare(sql) {
      executedSql.push(sql);
      const handlers = {
        async first() {
          if (sql.includes("bills_count") && sql.includes("FROM bills")) {
            return { bills_count: bills.length, leaks_inr: 295 };
          }
          if (sql.includes("disputes_count") && sql.includes("FROM disputes")) {
            return { disputes_count: disputes.length, recovered_inr: 240 };
          }
          if (sql.includes("COUNT(*)") && sql.includes("FROM bills")) {
            return { count: bills.length, c: bills.length, spent: 2450, leaks: 295 };
          }
          if (sql.includes("COUNT(*)") && sql.includes("FROM subscriptions")) {
            return { count: subscriptions.length, c: subscriptions.length, monthly: 699 };
          }
          if (sql.includes("COUNT(*)") && sql.includes("FROM disputes")) {
            return { c: 0, claimed: 240, recovered: 240 };
          }
          if (sql.includes("COUNT(*)") && sql.includes("FROM family_members")) {
            return { c: 0 };
          }
          if (sql.includes("FROM bills")) return bills[0];
          return null;
        },
        async all() {
          if (sql.includes("FROM bills")) return { results: bills };
          if (sql.includes("FROM subscriptions")) return { results: subscriptions };
          if (sql.includes("FROM disputes")) return { results: disputes };
          return { results: [] };
        },
        async run() {
          return { success: true };
        },
      };
      return {
        ...handlers,
        bind() {
          return handlers;
        },
      };
    },
  };
}

test("Sarvam language matrix supports 10+ Indian languages + English", () => {
  assert.equal(SARVAM_BASE, "https://api.sarvam.ai");
  const codes = Object.keys(LANGUAGES);
  assert.ok(codes.length >= 10, `Expected >=10 languages, got ${codes.length}`);
  assert.ok(codes.includes("hi-IN"));
  assert.ok(codes.includes("mr-IN"));
  assert.ok(codes.includes("ta-IN"));
  assert.ok(codes.includes("en-IN"));
});

test("Auth PBKDF2 password hashing and verification round-trip", async () => {
  const { hash, salt } = await hashPassword("Lekha#2026Strong");
  assert.ok(await verifyPassword("Lekha#2026Strong", hash, salt));
  assert.equal(await verifyPassword("WrongPassword", hash, salt), false);
  const req = new Request("https://lekha.ranjeetrdhumal.workers.dev/app", {
    headers: { cookie: "a=1; lekha_session=tok_xyz; theme=light" },
  });
  assert.equal(parseCookie(req, "lekha_session"), "tok_xyz");
});

test("Sarvam Cowork MCP Discovery & OpenAPI 3.1 manifests are valid", () => {
  const manifest = getCoworkDiscoveryManifest("https://lekha.ranjeetrdhumal.workers.dev");
  assert.equal(manifest.ok, true);
  assert.equal(manifest.status, "ready");
  assert.equal(manifest.protocol, "mcp-streamable-http");
  assert.equal(manifest.mcp_endpoint, "https://lekha.ranjeetrdhumal.workers.dev/mcp");
  assert.equal(manifest.cowork_manifest, "cowork/lekha-cfo-agent.json");
  assert.equal(manifest.tools.length, COWORK_MCP_TOOLS.length);
  assert.ok(manifest.tools.some((t) => t.name === "lekha_audit_bill"));

  const openapi = getCoworkOpenApiSpec("https://lekha.ranjeetrdhumal.workers.dev");
  assert.equal(openapi.openapi, "3.1.0");
  assert.ok(openapi.paths["/mcp"]);
  assert.ok(openapi.paths["/api/public/stats"]);
  assert.ok(openapi.paths["/api/annotate"]);
  assert.ok(openapi.paths["/api/content-studio/voiceover"]);
});

test("Sarvam Cowork MCP JSON-RPC initialize, ping, tools/list, invalid request, and tools/call work end-to-end", async () => {
  const db = createMockDb();
  const user = { id: "usr_demo", name: "Demo Household", preferred_lang: "hi-IN" };

  const init = await handleCoworkMcpRequest({ jsonrpc: "2.0", id: 1, method: "initialize" }, db, null, "");
  assert.equal(init.result.serverInfo.name, "lekha-sarvam-cowork-mcp");
  assert.equal(init.result.serverInfo.version, "3.0.0");

  const ping = await handleCoworkMcpRequest({ jsonrpc: "2.0", id: 11, method: "ping" }, db, null, "");
  assert.deepEqual(ping.result, {});

  const badReq = await handleCoworkMcpRequest({}, db, null, "");
  assert.equal(badReq.error.code, -32600);

  const list = await handleCoworkMcpRequest({ jsonrpc: "2.0", id: 2, method: "tools/list" }, db, null, "");
  assert.equal(list.result.tools.length, 6);

  const unauth = await handleCoworkMcpRequest(
    { jsonrpc: "2.0", id: 3, method: "tools/call", params: { name: "lekha_savings_summary", arguments: {} } },
    db,
    null,
    ""
  );
  assert.equal(unauth.error.code, -32001);

  const summary = await handleCoworkMcpRequest(
    { jsonrpc: "2.0", id: 4, method: "tools/call", params: { name: "lekha_savings_summary", arguments: {} } },
    db,
    user,
    ""
  );
  assert.equal(summary.result.structuredContent.total_leaks_found_inr, 295);
  assert.equal(summary.result.structuredContent.monthly_subscription_burn_inr, 699);
});

test("Sarvam Voice Agents (Samvaad) spec and tool webhooks return topic-aware citations, bill leaks, and refund promises", async () => {
  const db = createMockDb();
  const user = { id: "usr_demo", name: "Ranjeet Dhumal", preferred_lang: "hi-IN" };
  const spec = buildSamvaadAgentSpec("https://lekha.ranjeetrdhumal.workers.dev", user, {
    merchant: "Bawarchi Spice Bistro",
    recoverable_inr: 295,
  });
  assert.equal(spec.ok, true);
  assert.equal(spec.mode, "authenticated");
  assert.equal(spec.platform, "Sarvam Voice Agents (Samvaad)");
  assert.equal(spec.llm.model, "sarvam-105b-conversations");
  assert.equal(spec.tools.length, 3);

  const publicSpec = buildSamvaadAgentSpec("https://lekha.ranjeetrdhumal.workers.dev");
  assert.equal(publicSpec.mode, "public_preview");

  const cite = await handleSamvaadToolCall("cite_ccpa_guideline", { topic: "service_charge" }, db, user.id);
  assert.equal(cite.ok, true);
  assert.ok(cite.citation.includes("CCPA"));

  const citeHosp = await handleSamvaadToolCall("cite_ccpa_guideline", { topic: "hospital" }, db, user.id);
  assert.equal(citeHosp.ok, true);
  assert.ok(citeHosp.citation.includes("IRDAI"));

  const lookup = await handleSamvaadToolCall("lookup_bill_leaks", {}, db, user.id);
  assert.equal(lookup.ok, true);
  assert.equal(lookup.bill.recoverable_inr, 295);

  const promise = await handleSamvaadToolCall(
    "record_refund_promise",
    { bill_id: "bill_001", promised_amount: 295, reference_note: "Manager confirmed UPI refund" },
    db,
    user.id
  );
  assert.equal(promise.ok, true);
  assert.equal(promise.recorded.promised_amount, 295);
  assert.equal(promise.recorded.status, "promised");
});

test("annotateReceiptLines flags restaurant service charge, GST-on-SC, hospital consumables, and UPI Autopay traps with summary", () => {
  const { lines, summary } = annotateReceiptLines(
    [
      "Paneer Tikka ₹450",
      "Service Charge 10% ₹250",
      "GST on Service Charge 18% ₹45",
      "PPE Kit & Gloves Consumables ₹850",
      "OTT Bundle UPI Autopay Auto-Renew ₹699",
    ].join("\n")
  );

  assert.equal(lines.length, 5);
  assert.equal(lines[0].severity, "ok");
  assert.equal(lines[1].severity, "danger");
  assert.equal(lines[1].category, "service_charge");
  assert.equal(lines[2].severity, "danger");
  assert.equal(lines[2].category, "gst_on_service_charge");
  assert.equal(lines[3].severity, "danger");
  assert.equal(lines[3].category, "hospital_consumables");
  assert.equal(lines[4].severity, "warn");
  assert.equal(lines[4].category, "upi_autopay_trap");

  assert.equal(summary.total_flagged_lines, 4);
  assert.equal(summary.estimated_recoverable_inr, 250 + 45 + 850 + 699);
  assert.ok(summary.primary_law.includes("IRDAI") || summary.primary_law.includes("CCPA"));

  const clean = annotateReceiptLines("Masala Dosa ₹180\nFilter Coffee ₹60");
  assert.equal(clean.summary.total_flagged_lines, 0);
  assert.equal(clean.summary.estimated_recoverable_inr, 0);
});

test("NCH 1915 / CCPA Complaint Packet and v3 table seeding work cleanly", async () => {
  const db = createMockDb();
  await ensureV3Tables(db);
  await seedV3StarterData(db, "usr_demo");
  assert.ok(db.executedSql.some((s) => s.includes("INSERT INTO disputes")));
  assert.ok(db.executedSql.some((s) => s.includes("INSERT INTO family_members")));

  const pkt = buildNchComplaintPacket(
    { name: "Ranjeet Dhumal", email: "ranjeetrdhumal@gmail.com" },
    { merchant: "Bawarchi Spice Bistro", claim_inr: 295, leak_reason: "Mandatory 10% service charge", nch_ref: "NCH-2026-84192" }
  );
  assert.equal(pkt.packet_id, "NCH-2026-84192");
  assert.equal(pkt.claim_amount_inr, 295);
  assert.ok(pkt.legal_grounds[0].includes("CCPA"));
  assert.ok(pkt.whatsapp_demand_text.includes("₹295"));
});

test("Public Worker endpoints (/api/annotate, /api/public/stats, /api/voice-agents/spec, /.well-known/mcp.json) work without auth", async () => {
  const db = createMockDb();
  const env = { DB: db, SARVAM_API_KEY: "test-key" };

  // 1. Public POST /api/annotate without cookie
  const annResp = await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/annotate", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ text: "Butter Naan ₹120\nService Charge 10% ₹250\nGST on Service Charge ₹45" }),
    }),
    env
  );
  assert.equal(annResp.status, 200);
  const annData = await annResp.json();
  assert.equal(annData.ok, true);
  assert.equal(annData.lines.length, 3);
  assert.equal(annData.summary.total_flagged_lines, 2);
  assert.equal(annData.summary.estimated_recoverable_inr, 295);

  // 2. Public GET /api/public/stats without cookie
  const statsResp = await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/public/stats"),
    env
  );
  assert.equal(statsResp.status, 200);
  const stats = await statsResp.json();
  assert.equal(stats.products_integrated, 11);
  assert.equal(stats.languages_supported, 11);
  assert.equal(stats.mcp_endpoint, "/mcp");
  assert.equal(stats.voice_agent_spec, "/api/voice-agents/spec");
  assert.equal(stats.cowork_manifest, "cowork/lekha-cfo-agent.json");

  // 3. Public GET /api/voice-agents/spec without cookie
  const specResp = await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/voice-agents/spec"),
    env
  );
  assert.equal(specResp.status, 200);
  const spec = await specResp.json();
  assert.equal(spec.platform, "Sarvam Voice Agents (Samvaad)");
  assert.equal(spec.mode, "public_preview");

  // 4. Public GET /.well-known/mcp.json
  const mcpResp = await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/.well-known/mcp.json"),
    env
  );
  assert.equal(mcpResp.status, 200);
  const mcp = await mcpResp.json();
  assert.equal(mcp.protocol, "mcp-streamable-http");
  assert.equal(mcp.version, "3.0.0");
});

test("Public POST /api/xray parses multi-line SMS/bill leaks, scams, and waterfall without auth", async () => {
  const db = createMockDb();
  const env = { DB: db, SARVAM_API_KEY: "test-key" };
  const sampleSms = [
    "HDFC Credit Card: Rs.590 debited for Annual Renewal Fee on Card XX4821",
    "ICICI Bank: Rs.450 Forex Markup surcharge on international spend",
    "Airtel Fiber: Monthly broadband plan price hike of Rs.300 applied",
    "Bawarchi Bistro: Service Charge 10% Rs.250",
    "Bawarchi Bistro: GST on Service Charge Rs.45",
    "Apollo Hospital: PPE Kit & Consumables Rs.650",
    "Netflix India: Rs.649 UPI Autopay Auto-Renew debited",
    "ALERT: Enter your UPI PIN to receive Rs.14,999 refund collect request — expires in 5 minutes",
  ].join("\n");

  const resp = await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/xray", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ text: sampleSms }),
    }),
    env
  );
  assert.equal(resp.status, 200);
  assert.equal(resp.headers.get("access-control-allow-origin"), "*");
  const data = await resp.json();
  assert.equal(data.ok, true);
  assert.equal(data.scam_count, 1);
  assert.equal(data.scam_blocked_inr, 14999);
  assert.equal(data.leak_count, 7);
  assert.equal(data.total_recoverable_inr, 590 + 450 + 300 + 250 + 45 + 650 + 649);
  assert.equal(data.waterfall.length, 3);
  assert.ok(data.items.some((i) => i.kind === "scam" && i.severity === "critical" && i.recommended_action === "scam_shield"));
  assert.ok(data.items.some((i) => i.kind === "fee" && i.negotiate_scenario === "credit_card_fee"));
  assert.ok(data.items.some((i) => i.kind === "subscription" && i.recommended_action === "cancel"));
});

test("Public POST /api/negotiate runs multi-turn scenarios without auth and returns full contract", async () => {
  const db = createMockDb();
  const env = { DB: db, SARVAM_API_KEY: "test-key" };

  const resp = await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/negotiate", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        scenario: "credit_card_fee",
        merchant: "HDFC Bank Retention Desk",
        amount_inr: 590,
        language: "hi-IN",
        turn: 1,
      }),
    }),
    env
  );
  assert.equal(resp.status, 200);
  assert.equal(resp.headers.get("access-control-allow-origin"), "*");
  const data = await resp.json();
  assert.equal(data.ok, true);
  assert.equal(data.turn, 1);
  assert.equal(data.merchant, "HDFC Bank Retention Desk");
  assert.equal(data.amount_inr, 590);
  assert.equal(data.language, "hi-IN");
  assert.ok(data.merchant_line.includes("590"));
  assert.ok(data.lekha_reply_english.length > 20);
  assert.ok(data.lekha_reply_local.length > 20);
  assert.ok(data.tactic_badge.length > 0);
  assert.equal(data.estimated_savings_inr, 590);
  assert.equal(data.next_pushback_options.length, 3);
  assert.ok(data.whatsapp_followup.includes("590"));

  // Turn 2 with pushback
  const resp2 = await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/negotiate", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        scenario: "restaurant_service_charge",
        amount_inr: 295,
        language: "mr-IN",
        turn: 2,
        merchant_pushback: "Merchant agrees to full waiver!",
      }),
    }),
    env
  );
  assert.equal(resp2.status, 200);
  const data2 = await resp2.json();
  assert.equal(data2.turn, 2);
  assert.ok(data2.tactic_badge.includes("Confirmation"));
});

test("Public POST /api/scam-shield detects UPI refund PIN scam and returns 1930 freeze kit without auth", async () => {
  const db = createMockDb();
  const env = { DB: db, SARVAM_API_KEY: "test-key" };

  const resp = await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/scam-shield", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        text: "Urgent: Approve this UPI collect request and enter your UPI PIN to receive ₹14,999 refund. Link expires in 5 minutes!",
        language: "mr-IN",
        member_name: "Aai",
      }),
    }),
    env
  );
  assert.equal(resp.status, 200);
  assert.equal(resp.headers.get("access-control-allow-origin"), "*");
  const data = await resp.json();
  assert.equal(data.ok, true);
  assert.equal(data.verdict, "SCAM");
  assert.ok(data.risk_score >= 90);
  assert.equal(data.amount_at_risk_inr, 14999);
  assert.ok(data.red_flags.length >= 2);
  assert.ok(data.senior_warning_english.includes("Aai"));
  assert.equal(data.freeze_kit.helpline, "1930");
  assert.equal(data.freeze_kit.portal, "https://cybercrime.gov.in");
  assert.ok(data.freeze_kit.steps.length >= 3);
  assert.ok(data.freeze_kit.prefilled_report.includes("14999"));
});

test("Public POST /api/intercept computes behavioral metrics and persona responses without auth", async () => {
  const db = createMockDb();
  const env = { DB: db, SARVAM_API_KEY: "test-key" };

  for (const persona of ["aai", "friend", "coach"]) {
    const resp = await worker.fetch(
      new Request("https://lekha.ranjeetrdhumal.workers.dev/api/intercept", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          item: "Nike Air Sneakers",
          amount_inr: 4999,
          persona,
          language: "mr-IN",
          hourly_wage_inr: 450,
          goal_name: "Goa Emergency Fund",
        }),
      }),
      env
    );
    assert.equal(resp.status, 200);
    assert.equal(resp.headers.get("access-control-allow-origin"), "*");
    const data = await resp.json();
    assert.equal(data.ok, true);
    assert.equal(data.item, "Nike Air Sneakers");
    assert.equal(data.amount_inr, 4999);
    assert.equal(data.persona, persona);
    assert.equal(data.language, "mr-IN");
    assert.equal(data.metrics.work_hours, +(4999 / 450).toFixed(1));
    assert.equal(data.metrics.goal_delay_days, Math.round(4999 / 550));
    assert.equal(data.metrics.sip_5yr_inr, Math.round(4999 * Math.pow(1.12, 5)));
    assert.equal(data.metrics.sip_10yr_inr, Math.round(4999 * Math.pow(1.12, 10)));
    assert.equal(data.metrics.verdict_level, "high");
    assert.ok(data.reply_english.length > 20);
    assert.ok(data.reply_local.length > 20);
  }
});

test("Public POST /api/voice-log and GET /api/runway parse natural spend/save sentences and return runway stats", async () => {
  const db = createMockDb();
  const env = { DB: db, SARVAM_API_KEY: "test-key" };

  const resp = await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/voice-log", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        text: "₹380 Swiggy, ₹120 chai, skipped ₹500 shirt",
        language: "hi-IN",
      }),
    }),
    env
  );
  assert.equal(resp.status, 200);
  assert.equal(resp.headers.get("access-control-allow-origin"), "*");
  const data = await resp.json();
  assert.equal(data.ok, true);
  assert.equal(data.spent_items.length, 2);
  assert.equal(data.saved_items.length, 1);
  assert.equal(data.total_spent_inr, 500);
  assert.equal(data.total_saved_inr, 500);
  assert.ok(data.nudge_local.length > 10);
  assert.equal(typeof data.daily_safe_inr, "number");
  assert.equal(typeof data.month_budget_inr, "number");
  assert.equal(typeof data.banked_total_inr, "number");

  const runwayResp = await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/runway"),
    env
  );
  assert.equal(runwayResp.status, 200);
  const runway = await runwayResp.json();
  assert.equal(runway.ok, true);
  assert.ok(Array.isArray(runway.daily_logs));
  assert.ok(runway.daily_logs.length >= 2);
  assert.ok(runway.streak_days >= 1);
});

test("Authenticated cooloff_vault seeding, parking (POST /api/vault), and resolution (PATCH /api/vault/:id)", async () => {
  const vaultRows = [];
  const logRows = [];
  const demoUser = {
    id: "usr_demo",
    name: "Demo Household",
    email: "vault-fixture@example.org",
    expires_at:"2099-01-01T00:00:00Z",
    preferred_lang: "hi-IN",
    monthly_savings_goal: 15000,
    plan: "free",
  };

  const statefulDb = {
    prepare(sql) {
      return {
        bind(...args) {
          return {
            async first() {
              if (sql.includes("FROM sessions")) return demoUser;
              if (sql.includes("COUNT(*)") && sql.includes("FROM cooloff_vault")) {
                return { c: vaultRows.length };
              }
              if (sql.includes("COUNT(*)") && sql.includes("FROM daily_logs")) {
                return { c: logRows.length };
              }
              return null;
            },
            async all() {
              if (sql.includes("FROM cooloff_vault")) return { results: [...vaultRows] };
              if (sql.includes("FROM daily_logs")) return { results: [...logRows] };
              return { results: [] };
            },
            async run() {
              if (sql.includes("INSERT INTO cooloff_vault")) {
                const status = sql.includes("'banked'") ? "banked" : "cooling";
                vaultRows.unshift({
                  id: args[0],
                  user_id: args[1],
                  item: args[2],
                  amount_inr: args[3],
                  sip_5yr_inr: args[4],
                  persona: args[5],
                  status,
                  expires_at: args[6],
                  created_at: args[7],
                });
              } else if (sql.includes("UPDATE cooloff_vault SET status")) {
                const [nextStatus, id] = args;
                const row = vaultRows.find((r) => r.id === id);
                if (row) row.status = nextStatus;
              } else if (sql.includes("INSERT INTO daily_logs")) {
                logRows.unshift({ id: args[0], user_id: args[1] });
              }
              return { success: true };
            },
          };
        },
        async run() {
          return { success: true };
        },
      };
    },
  };

  const env = { DB: statefulDb, SARVAM_API_KEY: "test-key" };
  const authHeaders = { cookie: "lekha_session=tok_demo", "content-type": "application/json" };

  // 1. GET /api/vault seeds 2 starter items (1 cooling, 1 banked)
  const getResp = await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/vault", { headers: authHeaders }),
    env
  );
  assert.equal(getResp.status, 200);
  const getData = await getResp.json();
  assert.equal(getData.ok, true);
  assert.equal(getData.items.length, 2);
  assert.equal(getData.summary.cooling_count, 1);
  assert.equal(getData.summary.cooling_inr, 4999);
  assert.equal(getData.summary.banked_count, 1);
  assert.equal(getData.summary.banked_inr, 680);

  // 2. POST /api/vault parks a new cooling impulse
  const postResp = await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/vault", {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify({ item: "Noise Smartwatch", amount_inr: 2999, persona: "friend" }),
    }),
    env
  );
  assert.equal(postResp.status, 200);
  const postData = await postResp.json();
  assert.equal(postData.ok, true);
  assert.equal(postData.item.status, "cooling");
  assert.equal(postData.summary.cooling_count, 2);

  // 3. PATCH /api/vault/:id resolves it to "banked"
  const patchResp = await worker.fetch(
    new Request(`https://lekha.ranjeetrdhumal.workers.dev/api/vault/${postData.item.id}`, {
      method: "PATCH",
      headers: authHeaders,
      body: JSON.stringify({ status: "banked" }),
    }),
    env
  );
  assert.equal(patchResp.status, 200);
  const patchData = await patchResp.json();
  assert.equal(patchData.ok, true);
  assert.equal(patchData.summary.cooling_count, 1);
  assert.equal(patchData.summary.banked_count, 2);
  assert.equal(patchData.summary.banked_inr, 680 + 2999);
  assert.ok(patchData.summary.sip_projected_inr > 6000);
});


function createBuddyMockDb() {
  const states = new Map();
  const missions = [];
  const wishlists = [];
  const gardens = [];
  const quizzes = [];
  const commitments = [];
  const saves = [];
  const waitlist = [];

  return {
    prepare(sql) {
      let args = [];
      const handlers = {
        async first() {
          if (sql.includes("SELECT * FROM buddy_state WHERE user_key = ?")) {
            return states.get(args[0]) || null;
          }
          if (sql.includes("SELECT COUNT(*) as c FROM buddy_missions")) {
            return { c: missions.filter((m) => m.user_key === args[0]).length };
          }
          if (sql.includes("SELECT COUNT(*) as c FROM buddy_wishlist") && sql.includes("status = 'banked'")) {
            return { c: wishlists.filter((w) => w.user_key === args[0] && w.status === "banked").length };
          }
          if (sql.includes("SELECT COUNT(*) as c FROM buddy_wishlist")) {
            return { c: wishlists.filter((w) => w.user_key === args[0]).length };
          }
          if (sql.includes("SELECT COUNT(*) as c FROM shared_garden")) {
            return { c: gardens.filter((g) => g.user_key === args[0]).length };
          }
          if (sql.includes("FROM buddy_quiz_scores")) {
            const mine = quizzes.filter((q) => q.user_key === args[0]);
            const best = mine.reduce((a, q) => Math.max(a, q.score), 0);
            return { best_score: best, attempts: mine.length };
          }
          if (sql.includes("SELECT * FROM shared_garden WHERE user_key = ? AND lower(member_name)")) {
            return gardens.find((g) => g.user_key === args[0] && g.member_name.toLowerCase() === String(args[1]).toLowerCase()) || null;
          }
          if (sql.includes("FROM buddy_saves WHERE id = ? AND user_key = ? AND undone = 0")) {
            return saves.find((s) => s.id === args[0] && s.user_key === args[1] && s.undone === 0) || null;
          }
          if (sql.includes("COUNT(*) as c FROM buddy_saves")) {
            return { c: saves.filter((s) => s.user_key === args[0]).length };
          }
          if (sql.includes("COUNT(*) as c FROM early_access_waitlist")) {
            return { c: waitlist.length };
          }
          if (sql.includes("SELECT id FROM buddy_missions WHERE user_key = ? AND status = 'queued'")) {
            return missions.find((m) => m.user_key === args[0] && m.status === "queued") || null;
          }
          return null;
        },
        async all() {
          if (sql.includes("FROM buddy_missions WHERE user_key = ?")) {
            return { results: missions.filter((m) => m.user_key === args[0]) };
          }
          if (sql.includes("FROM buddy_wishlist WHERE user_key = ?")) {
            return { results: wishlists.filter((w) => w.user_key === args[0]) };
          }
          if (sql.includes("FROM shared_garden WHERE user_key = ?")) {
            return { results: gardens.filter((g) => g.user_key === args[0]) };
          }
          if (sql.includes("FROM buddy_saves WHERE user_key = ? AND undone = 0")) {
            return { results: saves.filter((s) => s.user_key === args[0] && s.undone === 0) };
          }
          if (sql.includes("FROM buddy_saves WHERE user_key = ?")) {
            return { results: saves.filter((s) => s.user_key === args[0]).slice().reverse() };
          }
          if (sql.includes("FROM buddy_commitments WHERE user_key = ?")) {
            return { results: commitments.filter((c) => c.user_key === args[0] && c.status === "pending") };
          }
          return { results: [] };
        },
        async run() {
          if (sql.includes("INSERT INTO buddy_state")) {
            const isZero = sql.includes("'My Savings Goal'") || sql.includes(", 0, 0, 1, 0,");
            states.set(args[0], {
              user_key: args[0],
              goal_name: isZero ? "My Savings Goal" : "Goa trip",
              goal_target: 10000,
              saved_amount: isZero ? 0 : 4750,
              streak_days: isZero ? 0 : 4,
              island_stage: 1,
              xp: isZero ? 0 : 450,
              persona: "hype",
              language: isZero ? "en-IN" : "hi-IN",
              world_theme: "goa",
              stamps_json: isZero ? "[]" : '["first_acorn","streak_4"]',
              unlocked_milestones_json: isZero ? "[]" : '["sandy_shore"]',
            });
          } else if (sql.includes("UPDATE buddy_state") && sql.includes("saved_amount = ?")) {
            if (args.length === 8) {
              const st = states.get(args[7]);
              if (st) {
                st.saved_amount = args[0];
                st.island_stage = args[1];
                st.xp = args[2];
                st.streak_days = args[3];
                st.last_save_date = args[4];
                st.stamps_json = args[5];
                st.unlocked_milestones_json = args[6];
              }
            } else if (args.length === 3) {
              const st = states.get(args[2]);
              if (st) {
                st.saved_amount = args[0];
                st.island_stage = args[1];
              }
            }
          } else if (sql.includes("UPDATE buddy_missions SET status = 'completed'")) {
            missions.forEach((m) => {
              if (m.id === args[0] && m.user_key === args[1]) m.status = "completed";
            });
          } else if (sql.includes("UPDATE buddy_missions SET status = 'active'")) {
            missions.forEach((m) => {
              if (m.id === args[0]) m.status = "active";
            });
          } else if (sql.includes("INSERT INTO buddy_commitments")) {
            commitments.push({ id: args[0], user_key: args[1], amount: args[2], source: args[3], mission_id: args[4], status: "pending" });
          } else if (sql.includes("UPDATE buddy_commitments SET status =")) {
            const newStatus = sql.includes("'confirmed'") ? "confirmed" : "dismissed";
            commitments.forEach((c) => {
              if (c.id === args[0] && c.user_key === args[1]) c.status = newStatus;
            });
          } else if (sql.includes("UPDATE buddy_state SET xp = xp + ?")) {
            const st = states.get(args[2]);
            if (st) {
              st.xp += args[0];
              st.stamps_json = args[1];
            }
          } else if (sql.includes("SET goal_name = ?, goal_target = ?")) {
            const st = states.get(args[5] ?? args[4]);
            if (st) {
              st.goal_name = args[0];
              st.goal_target = args[1];
              if (args.length >= 6) {
                st.world_theme = args[2];
                if (args[3]) st.language = args[3];
                if (args[4]) st.persona = args[4];
              } else {
                if (args[2]) st.language = args[2];
                if (args[3]) st.persona = args[3];
              }
            }
          } else if (sql.includes("DELETE FROM buddy_missions WHERE user_key = ?")) {
            for (let i = missions.length - 1; i >= 0; i--) {
              if (missions[i].user_key === args[0]) missions.splice(i, 1);
            }
          } else if (sql.includes("INSERT INTO buddy_saves")) {
            saves.push({
              id: args[0],
              user_key: args[1],
              amount_inr: args[2],
              source: args[3],
              goal_name: args[4] || "Goa trip",
              xp_earned: args[5] ?? 50,
              undone: 0,
              created_at: new Date().toISOString(),
            });
          } else if (sql.includes("UPDATE buddy_saves SET amount_inr = ?")) {
            saves.forEach((s) => {
              if (s.id === args[1] && s.user_key === args[2]) s.amount_inr = args[0];
            });
          } else if (sql.includes("UPDATE buddy_saves SET undone = 1")) {
            saves.forEach((s) => {
              if (s.id === args[0] && s.user_key === args[1]) s.undone = 1;
            });
          } else if (sql.includes("INSERT INTO early_access_waitlist")) {
            waitlist.push({ id: args[0], email: args[1], plan: args[2], billing_cycle: args[3] });
          } else if (sql.includes("UPDATE buddy_state SET persona = ?")) {
            const st = states.get(args[2]);
            if (st) {
              st.persona = args[0];
              st.language = args[1];
            }
          } else if (sql.includes("INSERT INTO buddy_missions")) {
            missions.push({
              id: args[0],
              user_key: args[1],
              title: args[2],
              description: args[3],
              save_amount: args[4],
              category: args[5],
              status: args[6] || "active",
            });
          } else if (sql.includes("UPDATE buddy_missions SET status = 'skipped'")) {
            missions.forEach((m) => {
              if (m.user_key === args[0] && m.status === "active") m.status = "skipped";
            });
          } else if (sql.includes("INSERT INTO buddy_wishlist")) {
            wishlists.push({
              id: args[0],
              user_key: args[1],
              item: args[2],
              amount_inr: args[3],
              persona: "hype",
              status: "cooling",
              expires_at: args[4],
            });
          } else if (sql.includes("INSERT INTO shared_garden")) {
            if (args.length === 4) {
              gardens.push({
                id: args[0],
                user_key: args[1],
                member_name: args[2],
                goal_name: "Goa trip",
                contributed_amount: args[3],
                emoji_plant: "🌴",
              });
            } else {
              gardens.push({
                id: args[0],
                user_key: args[1],
                member_name: args[2],
                goal_name: args[3],
                contributed_amount: args[4],
                emoji_plant: args[5] || "🌱",
              });
            }
          } else if (sql.includes("INSERT INTO buddy_quiz_scores")) {
            quizzes.push({ id: args[0], user_key: args[1], score: args[2], total: args[3], xp_earned: args[4] });
          }
          return { success: true };
        },
      };
      return {
        ...handlers,
        bind(...b) {
          args = b;
          return handlers;
        },
      };
    },
  };
}

test("Bachat Buddy GET /api/buddy/state and POST /api/buddy/save unlock Beach Hut at ₹5,000", async () => {
  const db = createBuddyMockDb();
  const env = { DB: db, SARVAM_API_KEY: "" };
  const hdrs = { "x-buddy-key": "demo:test_goa_1" };

  const stResp = await worker.fetch(new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/state", { headers: hdrs }), env);
  assert.equal(stResp.status, 200);
  const st = await stResp.json();
  assert.equal(st.goal_name, "Goa trip");
  assert.equal(st.saved_amount, 4750);
  assert.equal(st.goal_target, 10000);
  assert.equal(st.streak_days, 4);
  assert.equal(st.active_mission.title, "Cook dinner at home");

  // Unconfirmed save MUST be rejected with 400
  const badResp = await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/save", {
      method: "POST",
      headers: { ...hdrs, "content-type": "application/json" },
      body: JSON.stringify({ amount: 250, source: "Cook dinner at home", confirmed: false }),
    }),
    env,
  );
  assert.equal(badResp.status, 400);

  // Confirmed save succeeds, completes mission, unlocks Beach Hut, and advances next_milestone to Sunset Hammock
  const saveResp = await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/save", {
      method: "POST",
      headers: { ...hdrs, "content-type": "application/json" },
      body: JSON.stringify({ confirmed: true, amount: 250, source: "Cook dinner at home", mission_id: st.active_mission.id }),
    }),
    env,
  );
  assert.equal(saveResp.status, 200);
  const saved = await saveResp.json();
  assert.equal(saved.ok, true);
  assert.equal(saved.state.saved_amount, 5000);
  assert.equal(saved.state.progress_pct, 50);
  assert.equal(saved.unlocked_milestone.id, "beach_hut");
  assert.equal(saved.state.next_milestone.id, "sunset_hammock");
  assert.notEqual(saved.state.active_mission?.title, "Cook dinner at home");
  assert.equal(saved.badge_text, "Beach hut unlocked");
  assert.ok(saved.celebration_headline.includes("Halfway"));

  // Second confirmed save on same day must NOT inflate streak_days again
  const save2 = await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/save", {
      method: "POST",
      headers: { ...hdrs, "content-type": "application/json" },
      body: JSON.stringify({ confirmed: true, amount: 100, source: "Skip café" }),
    }),
    env,
  );
  const saved2 = await save2.json();
  assert.equal(saved2.state.streak_days, saved.state.streak_days);
});

test("Bachat Buddy POST /api/buddy/ask responds to ₹500 ka order karun with ₹250 save CTA", async () => {
  const db = createBuddyMockDb();
  const env = { DB: db, SARVAM_API_KEY: "" };
  const resp = await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/ask", {
      method: "POST",
      headers: { "x-buddy-key": "demo:test_ask_1", "content-type": "application/json" },
      body: JSON.stringify({ text: "₹500 ka order karun?", persona: "hype", language: "hi-IN" }),
    }),
    env,
  );
  assert.equal(resp.status, 200);
  const body = await resp.json();
  assert.equal(body.ok, true);
  assert.equal(body.save_amount, 250);
  assert.equal(body.new_total, 5000);
  assert.equal(body.language, "hi-IN");
  assert.equal(body.sarvam_live, false);
  assert.ok(/[\u0900-\u097F]/.test(body.reply_text), "Hindi reply must be in Devanagari, not English");
  assert.ok(body.reply_text.includes("250"));
});

test("Bachat Buddy mission reroll, Money IQ quiz, and Shared Garden work end-to-end", async () => {
  const db = createBuddyMockDb();
  const env = { DB: db, SARVAM_API_KEY: "" };
  const hdrs = { "x-buddy-key": "test_hub_1", "content-type": "application/json" };

  const rerollResp = await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/mission/reroll", { method: "POST", headers: hdrs }),
    env,
  );
  assert.equal(rerollResp.status, 200);
  const reroll = await rerollResp.json();
  assert.equal(reroll.ok, true);
  assert.ok(reroll.mission.title.length > 3);

  const qGenResp = await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/quiz/generate", { method: "POST", headers: hdrs }),
    env,
  );
  const qGen = await qGenResp.json();
  assert.equal(qGen.questions.length, 5);

  const qSubResp = await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/quiz/submit", {
      method: "POST",
      headers: hdrs,
      body: JSON.stringify({ answers: [1, 2, 2, 1, 1] }),
    }),
    env,
  );
  const qSub = await qSubResp.json();
  assert.equal(qSub.score, 5);
  assert.equal(qSub.stamp_earned.id, "money_iq_whiz");

  const gResp = await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/garden/contribute", {
      method: "POST",
      headers: hdrs,
      body: JSON.stringify({ member_name: "Kabir", amount: 750, emoji_plant: "🌻" }),
    }),
    env,
  );
  const gBody = await gResp.json();
  assert.equal(gBody.ok, true);
  assert.ok(gBody.state.garden.some((g) => g.member_name === "Kabir" && g.contributed_amount === 750));
});


test("normalizeIndicNumerals converts Devanagari and regional Indian digits to ASCII", () => {
  assert.equal(normalizeIndicNumerals("₹३२० आणि ₹४०"), "₹320 आणि ₹40");
  assert.equal(normalizeIndicNumerals("₹৪,৯৯৯ and ₹૨૮૦"), "₹4,999 and ₹280");
  assert.equal(detectUtteranceLanguage("कॅबने जायला ₹३२० लागतील, बसने ₹४०. बसने गेलो तर किती वाचतील?", "hi-IN"), "mr-IN");
});

test("Bachat Buddy POST /api/buddy/ask accurately computes ₹320 cab vs ₹40 bus = ₹280 saved (₹5,030 total) in English and Marathi Devanagari", async () => {
  const db = createBuddyMockDb();
  const env = { DB: db, SARVAM_API_KEY: "" };

  // 1. English
  const enResp = await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/ask", {
      method: "POST",
      headers: { "x-buddy-key": "demo:test_cab_en", "content-type": "application/json" },
      body: JSON.stringify({ text: "₹320 cab versus ₹40 bus", persona: "hype", language: "en-IN" }),
    }),
    env,
  );
  assert.equal(enResp.status, 200);
  const en = await enResp.json();
  assert.equal(en.save_amount, 280);
  assert.equal(en.new_total, 5030);
  assert.ok(!/dinner|cook/i.test(en.reply_text), "Must not hallucinate dinner for cab vs bus");

  // 2. Marathi with Devanagari numerals
  const mrResp = await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/ask", {
      method: "POST",
      headers: { "x-buddy-key": "demo:test_cab_mr", "content-type": "application/json" },
      body: JSON.stringify({
        text: "कॅबने जायला ₹३२० लागतील, बसने ₹४०. बसने गेलो तर किती वाचतील?",
        persona: "hype",
        language: "mr-IN",
      }),
    }),
    env,
  );
  assert.equal(mrResp.status, 200);
  const mr = await mrResp.json();
  assert.equal(mr.language, "mr-IN");
  assert.equal(mr.save_amount, 280);
  assert.equal(mr.new_total, 5030);
  assert.ok(/[\u0900-\u097F]/.test(mr.reply_text));
  assert.ok(!/dinner|cook/i.test(mr.reply_text));
});

test("Bachat Buddy pending commitment records ₹0 credited until explicitly confirmed", async () => {
  const db = createBuddyMockDb();
  const env = { DB: db, SARVAM_API_KEY: "" };
  const hdrs = { "x-buddy-key": "demo:test_cmt_1", "content-type": "application/json" };

  const cmtResp = await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/commitment", {
      method: "POST",
      headers: hdrs,
      body: JSON.stringify({ amount: 280, source: "Take bus instead of cab" }),
    }),
    env,
  );
  assert.equal(cmtResp.status, 200);
  const cmt = await cmtResp.json();
  assert.equal(cmt.credited, 0);
  assert.equal(cmt.state.saved_amount, 4750);
  assert.equal(cmt.state.pending_commitments.length, 1);
});

test("Multi-page Lekha routes (/, /demo, /onboarding, /app, /technology, /privacy, /terms, /about) return 200 HTML", async () => {
  const db = createBuddyMockDb();
  const env = { DB: db, SARVAM_API_KEY: "" };
  const routes = ["/", "/demo", "/onboarding", "/app", "/technology", "/privacy", "/terms", "/about"];
  for (const r of routes) {
    const resp = await worker.fetch(new Request("https://lekha.ranjeetrdhumal.workers.dev" + r), env);
    assert.equal(resp.status, 200, "Route " + r + " should return 200");
    assert.ok((resp.headers.get("content-type") || "").includes("text/html"), "Route " + r + " should return HTML");
    const html = await resp.text();
    assert.ok(html.includes("Lekha"), "Route " + r + " HTML should include Lekha");
  }
});

test("Onboarding POST /api/buddy/state persists custom goal, language, and persona in D1", async () => {
  const db = createBuddyMockDb();
  const env = { DB: db, SARVAM_API_KEY: "" };
  const hdrs = { "x-buddy-key": "test_onb_1", "content-type": "application/json" };

  const resp = await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/state", {
      method: "POST",
      headers: hdrs,
      body: JSON.stringify({ goal_name: "New Laptop", goal_target: 55000, language: "mr-IN", persona: "aai" }),
    }),
    env,
  );
  assert.equal(resp.status, 200);
  const body = await resp.json();
  assert.equal(body.ok, true);
  assert.equal(body.state.goal_name, "New Laptop");
  assert.equal(body.state.goal_target, 55000);
  assert.equal(body.state.language, "mr-IN");
  assert.equal(body.state.persona, "aai");
});


test("P0 Isolation & Honest Zero-Start: demo:* starts at ₹4,750 Goa while user:* starts at ₹0, 0 XP, 0 streak and Phone goal has ZERO Goa references", async () => {
  const db = createBuddyMockDb();
  const env = { DB: db, SARVAM_API_KEY: "" };

  // 1. Personalised /onboarding -> /app user key
  const userHdr = { "x-buddy-key": "user:phone_e2e_1", "content-type": "application/json" };
  const onbResp = await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/state", {
      method: "POST",
      headers: userHdr,
      body: JSON.stringify({
        goal_name: "New Phone",
        goal_target: 25000,
        world_theme: "phone",
        language: "en-IN",
        persona: "aai",
        reset_missions: true,
      }),
    }),
    env,
  );
  assert.equal(onbResp.status, 200);
  const onb = await onbResp.json();
  assert.equal(onb.state.saved_amount, 0);
  assert.equal(onb.state.xp, 0);
  assert.equal(onb.state.streak_days, 0);
  assert.equal(onb.state.world_theme, "phone");
  assert.equal(onb.state.goal_name, "New Phone");
  assert.equal(onb.state.goal_target, 25000);

  // Verify ZERO "Goa" references in milestones or missions
  const blob = JSON.stringify({ milestones: onb.state.milestones, missions: onb.state.missions });
  assert.ok(!/\bgoa\b|beach hut/i.test(blob), "Phone goal must have ZERO Goa/Beach Hut text: " + blob);

  // 2. Demo key in same DB remains 100% isolated at ₹4,750 Goa trip
  const demoResp = await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/state", {
      headers: { "x-buddy-key": "demo:judge_1" },
    }),
    env,
  );
  const demo = await demoResp.json();
  assert.equal(demo.goal_name, "Goa trip");
  assert.equal(demo.saved_amount, 4750);
  assert.equal(demo.xp, 450);
  assert.equal(demo.streak_days, 4);
});

test("P0 Directional Financial Reasoning: ₹320 cab vs ₹40 bus extra-cost question returns decision_type='extra_cost', is_saving=false, extra_cost_amount=280", async () => {
  const db = createBuddyMockDb();
  const env = { DB: db, SARVAM_API_KEY: "" };

  const resp = await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/ask", {
      method: "POST",
      headers: { "x-buddy-key": "demo:dir_1", "content-type": "application/json" },
      body: JSON.stringify({
        text: "How much extra will a ₹320 cab cost compared with a ₹40 bus?",
        persona: "hype",
        language: "en-IN",
      }),
    }),
    env,
  );
  assert.equal(resp.status, 200);
  const data = await resp.json();
  assert.equal(data.decision_type, "extra_cost");
  assert.equal(data.is_saving, false);
  assert.equal(data.credit_allowed_for_asked_option, false);
  assert.equal(data.extra_cost_amount, 280);
  assert.equal(data.primary_action_type, "switch_to_cheaper");
  assert.ok(/extra/i.test(data.reply_text), "Reply should state extra spend");
  assert.ok(/switch|bus/i.test(data.primary_cta_label), "CTA should offer switching to cheaper option");
});

test("P1 Savings History Ledger: confirm save -> edit amount -> undo save updates saved_amount accurately", async () => {
  const db = createBuddyMockDb();
  const env = { DB: db, SARVAM_API_KEY: "" };
  const hdrs = { "x-buddy-key": "user:ledger_1", "content-type": "application/json" };

  // Confirm a ₹280 save (from ₹0 -> ₹280)
  const s1 = await (
    await worker.fetch(
      new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/save", {
        method: "POST",
        headers: hdrs,
        body: JSON.stringify({ confirmed: true, amount: 280, source: "Took ₹40 bus instead of ₹320 cab" }),
      }),
      env,
    )
  ).json();
  assert.equal(s1.ok, true);
  assert.equal(s1.state.saved_amount, 280);
  assert.ok(s1.save_id);

  // Edit entry from ₹280 -> ₹250
  const s2 = await (
    await worker.fetch(
      new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/history/" + s1.save_id, {
        method: "PATCH",
        headers: hdrs,
        body: JSON.stringify({ amount: 250 }),
      }),
      env,
    )
  ).json();
  assert.equal(s2.ok, true);
  assert.equal(s2.state.saved_amount, 250);

  // Undo entry -> returns to ₹0
  const s3 = await (
    await worker.fetch(
      new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/history/" + s1.save_id + "/undo", {
        method: "POST",
        headers: hdrs,
      }),
      env,
    )
  ).json();
  assert.equal(s3.ok, true);
  assert.equal(s3.state.saved_amount, 0);
  assert.equal(s3.state.saves_history.filter((r) => !r.undone).length, 0);
});

test("P1 /pricing route returns 200 HTML and POST /api/waitlist persists early-access interest in D1", async () => {
  const db = createBuddyMockDb();
  const env = { DB: db, SARVAM_API_KEY: "" };

  const pResp = await worker.fetch(new Request("https://lekha.ranjeetrdhumal.workers.dev/pricing"), env);
  assert.equal(pResp.status, 200);
  assert.ok((pResp.headers.get("content-type") || "").includes("text/html"));

  const wResp = await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/waitlist", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: "judge@example.com", plan: "plus", billing_cycle: "annual" }),
    }),
    env,
  );
  assert.equal(wResp.status, 200);
  const w = await wResp.json();
  assert.equal(w.ok, true);
  assert.equal(w.plan, "plus");
  assert.equal(w.billing_cycle, "annual");
  assert.equal(w.count, 1);
});


// ===== V4 DESIGN & ENGINEERING REVIEW: 9 REGRESSION TESTS (RT-1 .. RT-9) =====

test("RT-1 & RT-2: Strict /demo vs /app isolation and honest zero-start (₹0, 0 XP, 0 streak) for fresh user:*", async () => {
  const db = createBuddyMockDb();
  const env = { DB: db, SARVAM_API_KEY: "" };

  const freshUser = await (
    await worker.fetch(
      new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/state", {
        headers: { "x-buddy-key": "user:rt12_fresh" },
      }),
      env,
    )
  ).json();

  assert.equal(freshUser.is_demo, false);
  assert.equal(freshUser.saved_amount, 0);
  assert.equal(freshUser.xp, 0);
  assert.equal(freshUser.streak_days, 0);

  const demoUser = await (
    await worker.fetch(
      new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/state", {
        headers: { "x-buddy-key": "demo:rt12_demo" },
      }),
      env,
    )
  ).json();

  assert.equal(demoUser.is_demo, true);
  assert.equal(demoUser.goal_name, "Goa trip");
  assert.equal(demoUser.saved_amount, 4750);
});

test("RT-3: Emergency Buffer (₹25,000) with ₹280 saved computes exact next_milestone threshold ₹6,250 and remaining ₹5,970 (NEVER ₹1,220)", async () => {
  const db = createBuddyMockDb();
  const env = { DB: db, SARVAM_API_KEY: "" };
  const hdrs = { "x-buddy-key": "user:rt3_emg", "content-type": "application/json" };

  await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/state", {
      method: "POST",
      headers: hdrs,
      body: JSON.stringify({
        goal_name: "Emergency Buffer",
        goal_target: 25000,
        world_theme: "emergency",
        language: "en-IN",
        reset_missions: true,
      }),
    }),
    env,
  );

  const saved = await (
    await worker.fetch(
      new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/save", {
        method: "POST",
        headers: hdrs,
        body: JSON.stringify({ confirmed: true, amount: 280, source: "Bus instead of cab" }),
      }),
      env,
    )
  ).json();

  assert.equal(saved.state.saved_amount, 280);
  assert.equal(saved.state.world_theme, "emergency");
  assert.equal(saved.state.next_milestone.threshold_inr, 6250);
  assert.equal(saved.state.next_milestone.remaining_inr, 5970);
  assert.notEqual(saved.state.next_milestone.remaining_inr, 1220);
});

test("RT-4: Undoing ₹280 save reverts saved_amount=0, xp=0, streak_days=0, stamps & milestones and persists across fresh reload", async () => {
  const db = createBuddyMockDb();
  const env = { DB: db, SARVAM_API_KEY: "" };
  const hdrs = { "x-buddy-key": "user:rt4_undo", "content-type": "application/json" };

  await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/state", {
      method: "POST",
      headers: hdrs,
      body: JSON.stringify({ goal_name: "Emergency Buffer", goal_target: 25000, world_theme: "emergency" }),
    }),
    env,
  );

  const s1 = await (
    await worker.fetch(
      new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/save", {
        method: "POST",
        headers: hdrs,
        body: JSON.stringify({ confirmed: true, amount: 280, source: "Skipped surge cab" }),
      }),
      env,
    )
  ).json();
  assert.equal(s1.state.saved_amount, 280);
  assert.equal(s1.state.xp, 50);
  assert.equal(s1.state.streak_days, 1);

  const undone = await (
    await worker.fetch(
      new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/history/" + s1.save_id + "/undo", {
        method: "POST",
        headers: hdrs,
      }),
      env,
    )
  ).json();
  assert.equal(undone.state.saved_amount, 0);
  assert.equal(undone.state.xp, 0);
  assert.equal(undone.state.streak_days, 0);
  assert.equal(undone.state.island_stage, 1);

  // Fresh reload check
  const reloaded = await (
    await worker.fetch(
      new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/state", { headers: hdrs }),
      env,
    )
  ).json();
  assert.equal(reloaded.saved_amount, 0);
  assert.equal(reloaded.xp, 0);
  assert.equal(reloaded.streak_days, 0);
  assert.equal(reloaded.next_milestone.remaining_inr, 6250);
});

test("RT-5: Editing save (280 -> 500) updates saved_amount=500, xp, and next_milestone.remaining_inr=5750 accurately", async () => {
  const db = createBuddyMockDb();
  const env = { DB: db, SARVAM_API_KEY: "" };
  const hdrs = { "x-buddy-key": "user:rt5_edit", "content-type": "application/json" };

  await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/state", {
      method: "POST",
      headers: hdrs,
      body: JSON.stringify({ goal_name: "Emergency Buffer", goal_target: 25000, world_theme: "emergency" }),
    }),
    env,
  );

  const s1 = await (
    await worker.fetch(
      new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/save", {
        method: "POST",
        headers: hdrs,
        body: JSON.stringify({ confirmed: true, amount: 280, source: "Commute swap" }),
      }),
      env,
    )
  ).json();

  const edited = await (
    await worker.fetch(
      new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/history/" + s1.save_id, {
        method: "PATCH",
        headers: hdrs,
        body: JSON.stringify({ amount: 500 }),
      }),
      env,
    )
  ).json();
  assert.equal(edited.state.saved_amount, 500);
  assert.equal(edited.state.xp, 50);
  assert.equal(edited.state.next_milestone.remaining_inr, 5750);
});

test("RT-6: Directional extra-spend (₹400 increase) returns decision_type='extra_cost', is_saving=false, extra_cost_amount=400, and ZERO celebratory phrases", async () => {
  const db = createBuddyMockDb();
  const env = { DB: db, SARVAM_API_KEY: "" };

  const resp = await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/ask", {
      method: "POST",
      headers: { "x-buddy-key": "user:rt6_extra", "content-type": "application/json" },
      body: JSON.stringify({
        text: "What if I take a ₹700 cab instead of a ₹300 train?",
        persona: "hype",
        language: "en-IN",
      }),
    }),
    env,
  );
  assert.equal(resp.status, 200);
  const data = await resp.json();
  assert.equal(data.decision_type, "extra_cost");
  assert.equal(data.is_saving, false);
  assert.equal(data.extra_cost_amount, 400);
  assert.ok(!/wonderful|opportunity to boost|awesome|congrat|yay|fantastic/i.test(data.reply_text), "Must not use celebratory tone for extra spend");
});

test("RT-7: Marathi Devanagari numerals (₹३२० vs ₹४०) compute exact ₹280 saved in mr-IN", async () => {
  const db = createBuddyMockDb();
  const env = { DB: db, SARVAM_API_KEY: "" };

  const resp = await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/ask", {
      method: "POST",
      headers: { "x-buddy-key": "user:rt7_mr", "content-type": "application/json" },
      body: JSON.stringify({
        text: "कॅबने जायला ₹३२० लागतील, बसने ₹४०. बसने गेलो तर किती वाचतील?",
        persona: "hype",
        language: "mr-IN",
      }),
    }),
    env,
  );
  assert.equal(resp.status, 200);
  const data = await resp.json();
  assert.equal(data.language, "mr-IN");
  assert.equal(data.save_amount, 280);
});

test("RT-8: All 5 Goal Worlds return distinct world-specific artwork with ZERO Goa beach artwork on non-Goa goals", async () => {
  const db = createBuddyMockDb();
  const env = { DB: db, SARVAM_API_KEY: "" };
  const worlds = [
    ["emergency", "Emergency Buffer", "/assets/worlds/world-emergency-"],
    ["home", "Dream Home", "/assets/worlds/world-home-"],
    ["education", "Education Fund", "/assets/worlds/world-education-"],
    ["phone", "New Phone", "/assets/worlds/world-phone-"],
    ["goa", "Goa trip", "/assets/buddy/"],
  ];

  for (const [theme, goalName, expectedPrefix] of worlds) {
    const hdrs = { "x-buddy-key": "user:rt8_" + theme, "content-type": "application/json" };
    const st = await (
      await worker.fetch(
        new Request("https://lekha.ranjeetrdhumal.workers.dev/api/buddy/state", {
          method: "POST",
          headers: hdrs,
          body: JSON.stringify({ goal_name: goalName, goal_target: 25000, world_theme: theme }),
        }),
        env,
      )
    ).json();
    assert.equal(st.state.world_theme, theme);
    assert.ok(st.state.current_island.image.startsWith(expectedPrefix), `Expected ${theme} image to start with ${expectedPrefix}, got ${st.state.current_island.image}`);
    if (theme !== "goa") {
      for (const ms of st.state.milestones) {
        assert.ok(!ms.image.includes("hero-goa") && !ms.image.includes("island-"), `Non-Goa world ${theme} leaked Goa art: ${ms.image}`);
      }
    }
  }
});

test("RT-9: /pricing, /api/waitlist, /manifest.webmanifest, /sw.js return 200 OK and zero-history Wrapped never fabricates '100 days'", async () => {
  const db = createBuddyMockDb();
  const env = { DB: db, SARVAM_API_KEY: "" };

  const pResp = await worker.fetch(new Request("https://lekha.ranjeetrdhumal.workers.dev/pricing"), env);
  assert.equal(pResp.status, 200);

  const wResp = await worker.fetch(
    new Request("https://lekha.ranjeetrdhumal.workers.dev/api/waitlist", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: "rt9@example.com", plan: "family", billing_cycle: "annual" }),
    }),
    env,
  );
  assert.equal(wResp.status, 200);
  const wData = await wResp.json();
  assert.equal(wData.ok, true);

  // Verify app.js zero-history pace forecast never says "100 days"
  const fs = await import("node:fs");
  const appJsSource = fs.readFileSync(new URL("../public/app.js", import.meta.url), "utf8");
  assert.ok(
    appJsSource.includes("Log your first confirmed saving to unlock your pace forecast"),
    "Zero-history Money Wrapped must show honest pace message",
  );
  assert.ok(
    fs.existsSync(new URL("../public/manifest.webmanifest", import.meta.url)) &&
      fs.existsSync(new URL("../public/sw.js", import.meta.url)),
    "PWA manifest and service worker files must exist",
  );
});


// ============================================================================
// REAL SQLITE (node:sqlite) D1-COMPATIBLE REGRESSION SUITE (7410b79 QA FIXES)
// ============================================================================
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import {
  extractComparisonNumbers,
  computeConsecutiveStreakDays,
  computeWeeklyWrapped,
  getCurrentIstWeekBounds,
} from "../src/buddy.js";

function createRealSqliteD1() {
  const sql = new DatabaseSync(":memory:");
  return {
    _sql: sql,
    async exec(q) {
      sql.exec(q);
    },
    prepare(q) {
      let params = [];
      return {
        bind(...a) {
          params = a;
          return this;
        },
        async run() {
          return sql.prepare(q).run(...params);
        },
        async first() {
          return sql.prepare(q).get(...params) || null;
        },
        async all() {
          return { results: sql.prepare(q).all(...params) };
        },
      };
    },
  };
}

async function sqliteReq(db, user, route, method = "GET", body) {
  const res = await worker.fetch(
    new Request("https://example.test/api/buddy/" + route, {
      method,
      headers: { "x-buddy-key": user, "content-type": "application/json" },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    }),
    { DB: db, SARVAM_API_KEY: "" },
  );
  const data = await res.json();
  if (!res.ok) throw new Error(JSON.stringify(data));
  return data;
}

test("SQLite QA-1: Demo save 125 -> edit 150 -> edit 300 (crosses Beach Hut) -> undo -> reload restores exact [4750, 450, 4]", async () => {
  const db = createRealSqliteD1();
  const user = "demo:sqlite_qa1";
  const snap = async () => {
    const s = await sqliteReq(db, user, "state");
    return { saved: s.saved_amount, xp: s.xp, streak: s.streak_days, beachHut: s.milestones.find((m) => m.id === "beach_hut")?.unlocked };
  };

  const start = await snap();
  assert.deepEqual([start.saved, start.xp, start.streak, start.beachHut], [4750, 450, 4, false]);

  const r = await sqliteReq(db, user, "save", "POST", { confirmed: true, amount: 125, source: "Cook dinner at home" });
  const saved = await snap();
  assert.deepEqual([saved.saved, saved.xp, saved.streak, saved.beachHut], [4875, 500, 5, false]);

  await sqliteReq(db, user, "history/" + r.save_id, "PATCH", { amount: 150 });
  const edited = await snap();
  assert.deepEqual([edited.saved, edited.xp, edited.streak, edited.beachHut], [4900, 500, 5, false]);

  // Cross ₹5,000 Beach Hut milestone (+120 XP)
  await sqliteReq(db, user, "history/" + r.save_id, "PATCH", { amount: 300 });
  const crossed = await snap();
  assert.deepEqual([crossed.saved, crossed.xp, crossed.streak, crossed.beachHut], [5050, 620, 5, true]);

  // Undo and reread -> exact baseline restored!
  await sqliteReq(db, user, "history/" + r.save_id + "/undo", "POST");
  const restored = await snap();
  assert.deepEqual([restored.saved, restored.xp, restored.streak, restored.beachHut], [4750, 450, 4, false]);
});

test("SQLite QA-2: Personal account save/edit/undo restores [0, 0, 0] and never treats personal rows as demo seeds", async () => {
  const db = createRealSqliteD1();
  const user = "user:sqlite_qa2";
  const snap = async () => {
    const s = await sqliteReq(db, user, "state");
    return [s.saved_amount, s.xp, s.streak_days];
  };

  assert.deepEqual(await snap(), [0, 0, 0]);
  const r = await sqliteReq(db, user, "save", "POST", {
    confirmed: true,
    amount: 125,
    source: "Skipped weekend lounge & hosted at home", // identical to demo seed text, must NOT be treated as seed!
  });
  assert.deepEqual(await snap(), [125, 50, 1]);
  await sqliteReq(db, user, "history/" + r.save_id, "PATCH", { amount: 150 });
  assert.deepEqual(await snap(), [150, 50, 1]);
  await sqliteReq(db, user, "history/" + r.save_id + "/undo", "POST");
  assert.deepEqual(await snap(), [0, 0, 0]);
});

test("SQLite QA-3: Consecutive calendar days handle same-day duplicates and gaps accurately", () => {
  assert.equal(computeConsecutiveStreakDays([]), 0);
  assert.equal(computeConsecutiveStreakDays(["2026-12-27", "2026-12-27"]), 1); // two saves on one day -> 1
  assert.equal(computeConsecutiveStreakDays(["2026-12-27", "2026-12-26", "2026-12-25"]), 3);
  assert.equal(computeConsecutiveStreakDays(["2026-12-27", "2026-12-26", "2026-12-24"]), 2); // gap on Dec 25 -> 2
});

test("SQLite QA-4: Comparison extraction separates counts/durations from currency, keeps equal/zero fares, and detects missing alternatives", async () => {
  const db = createRealSqliteD1();
  const user = "user:sqlite_qa4";

  const cases = [
    ["equal-both", "Bus and metro both cost ₹50. What do I save if I take the metro?", 0, "no_difference"],
    ["equal-explicit", "₹50 bus versus ₹50 metro", 0, "no_difference"],
    ["missing-bus", "I could take a bus instead of a ₹320 taxi. What do I save?", 0, "needs_clarification"],
    ["missing-unknown", "₹320 taxi, unknown bus fare", 0, "needs_clarification"],
    ["count-per-trip", "I take 2 trips this week. Cab ₹320 versus bus ₹40. How much do I save per trip?", 280, "saving"],
    ["count-both-trips", "I take 2 trips this week. Cab ₹320 versus bus ₹40. How much do I save for both trips?", 560, "saving"],
    ["free-walk", "Should I walk instead of a ₹320 taxi?", 320, "saving"],
  ];

  for (const [id, text, expectedSave, expectedType] of cases) {
    const r = await sqliteReq(db, user, "ask", "POST", { text, language: "en-IN", persona: "hype" });
    assert.equal(r.save_amount ?? 0, expectedSave, `[${id}] save_amount mismatch: got ${r.save_amount}, reply: ${r.reply_text}`);
    assert.equal(r.decision_type, expectedType, `[${id}] decision_type mismatch: got ${r.decision_type}`);
    if (expectedSave === 0) {
      assert.equal(r.is_saving, false, `[${id}] must not be is_saving when save_amount is 0`);
      assert.equal(r.credit_allowed_for_asked_option, false);
    }
  }

  // Unit check: currency with explicit ₹0 fare
  const z = extractComparisonNumbers("₹320 cab versus ₹0 walking");
  assert.equal(z.expensive, 320);
  assert.equal(z.cheap, 0);
  assert.equal(z.diff, 320);
});

test("SQLite QA-5: Weekly Money Wrapped scopes strictly to current IST week from full ledger, excludes undone, and preserves all-time progress", async () => {
  const db = createRealSqliteD1();
  const user = "user:sqlite_qa5";
  // Initialize user
  await sqliteReq(db, user, "state");

  // Insert a prior-week ₹1,000 save (10 days ago), a current-week ₹280 save (now), and an undone current-week ₹500 save
  const priorTs = new Date(Date.now() - 10 * 86400 * 1000).toISOString();
  const nowTs = new Date().toISOString();
  db._sql
    .prepare(
      "INSERT INTO buddy_saves (id, user_key, amount_inr, source, goal_name, xp_earned, is_seed, undone, created_at) VALUES (?, ?, ?, ?, 'My Savings Goal', 50, 0, 0, ?)",
    )
    .run("sav_prior", user, 1000, "Prior week flight switch", priorTs);
  db._sql
    .prepare(
      "INSERT INTO buddy_saves (id, user_key, amount_inr, source, goal_name, xp_earned, is_seed, undone, created_at) VALUES (?, ?, ?, ?, 'My Savings Goal', 50, 0, 0, ?)",
    )
    .run("sav_curr", user, 280, "Bus instead of cab", nowTs);
  db._sql
    .prepare(
      "INSERT INTO buddy_saves (id, user_key, amount_inr, source, goal_name, xp_earned, is_seed, undone, created_at) VALUES (?, ?, ?, ?, 'My Savings Goal', 50, 0, 1, ?)",
    )
    .run("sav_undone", user, 500, "Undone coffee save", nowTs);

  // Recompute state via an edit/noop or direct recompute by updating buddy_state via save+undo
  const tmp = await sqliteReq(db, user, "save", "POST", { confirmed: true, amount: 10, source: "temp" });
  await sqliteReq(db, user, "history/" + tmp.save_id + "/undo", "POST");

  const st = await sqliteReq(db, user, "state");
  assert.equal(st.saved_amount, 1280);
  assert.ok(st.weekly_wrapped, "weekly_wrapped must be present on /api/buddy/state");
  assert.equal(st.weekly_wrapped.weekly_decisions, 1);
  assert.equal(st.weekly_wrapped.weekly_saved_inr, 280);
  assert.equal(st.weekly_story.money_set_aside_this_week_inr, 280);
  assert.equal(st.weekly_wrapped.all_time_saved_inr, 1280);
  assert.equal(st.weekly_wrapped.all_time_decisions, 2);
  assert.equal(st.weekly_wrapped.weekly_top_habit, "Bus instead of cab");
  assert.ok(st.weekly_wrapped.week_range_label.includes("–"), "week_range_label must include date range");
});

test("QA-6: Frontend has ZERO falsy '|| 4750' fallbacks in app.js and landing.js", () => {
  const appJs = readFileSync(new URL("../public/app.js", import.meta.url), "utf8");
  const landingJs = readFileSync(new URL("../public/landing.js", import.meta.url), "utf8");
  assert.ok(!/\|\|\s*4750/.test(appJs), "app.js must not contain '|| 4750' fallback");
  assert.ok(!/\|\|\s*4750/.test(landingJs), "landing.js must not contain '|| 4750' fallback");
});
