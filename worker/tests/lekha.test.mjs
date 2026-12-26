import test from "node:test";
import assert from "node:assert/strict";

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
import { annotateReceiptLines, buildNchComplaintPacket } from "../src/v3-recovery.js";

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
  return {
    prepare(sql) {
      return {
        bind(...args) {
          return {
            async first() {
              if (sql.includes("COUNT(*)") && sql.includes("FROM bills")) {
                return { count: bills.length, spent: 2450, leaks: 295 };
              }
              if (sql.includes("COUNT(*)") && sql.includes("FROM subscriptions")) {
                return { count: subscriptions.length, monthly: 699 };
              }
              if (sql.includes("FROM bills")) return bills[0];
              return null;
            },
            async all() {
              if (sql.includes("FROM bills")) return { results: bills };
              if (sql.includes("FROM subscriptions")) return { results: subscriptions };
              return { results: [] };
            },
            async run() {
              return { success: true };
            },
          };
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
  assert.equal(manifest.protocol, "mcp-streamable-http");
  assert.equal(manifest.mcp_endpoint, "https://lekha.ranjeetrdhumal.workers.dev/mcp");
  assert.equal(manifest.tools.length, COWORK_MCP_TOOLS.length);
  assert.ok(manifest.tools.some((t) => t.name === "lekha_audit_bill"));

  const openapi = getCoworkOpenApiSpec("https://lekha.ranjeetrdhumal.workers.dev");
  assert.equal(openapi.openapi, "3.1.0");
  assert.ok(openapi.paths["/mcp"]);
  assert.ok(openapi.paths["/api/content-studio/voiceover"]);
});

test("Sarvam Cowork MCP JSON-RPC initialize, tools/list, and tools/call work end-to-end", async () => {
  const db = createMockDb();
  const user = { id: "usr_demo", name: "Demo Household", preferred_lang: "hi-IN" };

  const init = await handleCoworkMcpRequest({ jsonrpc: "2.0", id: 1, method: "initialize" }, db, null, "");
  assert.equal(init.result.serverInfo.name, "lekha-sarvam-cowork-mcp");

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

test("Sarvam Voice Agents (Samvaad) spec and tool webhooks return CCPA citations and bill leaks", async () => {
  const db = createMockDb();
  const user = { id: "usr_demo", name: "Ranjeet Dhumal", preferred_lang: "hi-IN" };
  const spec = buildSamvaadAgentSpec("https://lekha.ranjeetrdhumal.workers.dev", user, {
    merchant: "Bawarchi Spice Bistro",
    recoverable_inr: 295,
  });
  assert.equal(spec.platform, "Sarvam Voice Agents (Samvaad)");
  assert.equal(spec.llm.model, "sarvam-105b-conversations");
  assert.equal(spec.tools.length, 3);

  const cite = await handleSamvaadToolCall("cite_ccpa_guideline", {}, db, user.id);
  assert.equal(cite.ok, true);
  assert.ok(cite.citation.includes("CCPA"));

  const lookup = await handleSamvaadToolCall("lookup_bill_leaks", {}, db, user.id);
  assert.equal(lookup.ok, true);
  assert.equal(lookup.bill.recoverable_inr, 295);
});

test("Visual Annotated Receipt Canvas flags CCPA service charges, GST-on-SC, and UPI Autopay traps", () => {
  const lines = annotateReceiptLines("Paneer Tikka 450\nService Charge 10% 250\nGST on Service Charge 45\nUPI Autopay Auto-Renew 699");
  assert.equal(lines.length, 4);
  assert.equal(lines[0].severity, "ok");
  assert.equal(lines[1].severity, "danger");
  assert.equal(lines[2].severity, "danger");
  assert.equal(lines[3].severity, "warn");
});

test("NCH 1915 / CCPA Complaint Packet generates valid legal citation and WhatsApp demand notice", () => {
  const pkt = buildNchComplaintPacket(
    { name: "Ranjeet Dhumal", email: "ranjeetrdhumal@gmail.com" },
    { merchant: "Bawarchi Spice Bistro", claim_inr: 295, leak_reason: "Mandatory 10% service charge", nch_ref: "NCH-2026-84192" }
  );
  assert.equal(pkt.packet_id, "NCH-2026-84192");
  assert.equal(pkt.claim_amount_inr, 295);
  assert.ok(pkt.legal_grounds[0].includes("CCPA"));
  assert.ok(pkt.whatsapp_demand_text.includes("₹295"));
});
