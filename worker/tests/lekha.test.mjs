import test from "node:test";
import assert from "node:assert/strict";

import worker from "../src/index.js";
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
