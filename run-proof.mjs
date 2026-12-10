#!/usr/bin/env node
/**
 * Offline Verifier for Energetics DC Ledger Published Receipts:
 *   1. v1.0 Live Business Central OAuth 2.0 S2S & CPA-01..CPA-11 Parity Receipt
 *   2. v2.0 Pure-Physics Core (17 DB Triggers · 31/31 Offline Assertions) Receipt
 *
 * Pure Node.js (zero external dependencies). Run with: `node run-proof.mjs`
 */
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function sha256File(relPath) {
  const raw = fs.readFileSync(path.join(__dirname, relPath), "utf8").replace(/\r\n/g, "\n");
  return crypto.createHash("sha256").update(raw, "utf8").digest("hex");
}

const protocol = JSON.parse(fs.readFileSync(path.join(__dirname, "cpa-stress-test-protocol.json"), "utf8"));
const receipt = JSON.parse(fs.readFileSync(path.join(__dirname, "parity-receipt.json"), "utf8"));
const v2Receipt = JSON.parse(fs.readFileSync(path.join(__dirname, "dc-ledger-v2-receipt.json"), "utf8"));

console.log("=== ENERGETICS DC LEDGER — PUBLISHED PARITY & V2.0 RECEIPT VERIFIER ===");

// 1. Verify SHA-256 checksums of all bundled specification artifacts
for (const [file, expectedHash] of Object.entries(receipt.artifact_sha256)) {
  const actualHash = sha256File(file);
  assert.equal(actualHash, expectedHash, `SHA-256 mismatch for ${file}`);
  console.log(`  [PASS] SHA-256 verified: ${file} (${actualHash.slice(0, 12)}...)`);
}

// 2. Verify all 11 protocol scenarios are present and passed with $0.00 variance
assert.equal(protocol.scenarios.length, 11, "Protocol must define exactly 11 CPA scenarios");
assert.equal(receipt.cpa11_matrix.length, 11, "Receipt must verify all 11 CPA scenarios");
assert.equal(receipt.parity_tolerance_cents, 0, "Parity tolerance must be $0.00 (0 cents)");
assert.equal(receipt.security_invariants.ai_delegation_of_authority_usd, 0, "AI Delegation of Authority must be $0.00");

let liveBcCount = 0;
let internalSuiteCount = 0;
const receiptById = new Map(receipt.cpa11_matrix.map((r) => [r.id, r]));
for (const sc of protocol.scenarios) {
  const row = receiptById.get(sc.id);
  assert.ok(row, `Missing receipt row for ${sc.id}`);
  assert.equal(row.passed, true, `${sc.id} did not pass`);
  assert.equal(row.variance_cents, 0, `${sc.id} variance must be 0 cents`);
  if (String(row.mode).toUpperCase().includes("LIVE")) liveBcCount++;
  else internalSuiteCount++;
  console.log(`  [PASS] ${sc.id} (${row.mode}) | variance=$0.00 | ${sc.name}`);
}

// 3. Verify DC Ledger v2.0 Receipt (17 DB Triggers · 31/31 Offline Assertions)
assert.equal(v2Receipt.db_immutability_triggers, 17, "DC Ledger v2.0 must enforce 17 DB immutability triggers");
assert.equal(v2Receipt.security_invariants.ai_delegation_of_authority_usd, 0, "v2.0 AI Delegation of Authority must be $0.00");
assert.equal(v2Receipt.parity_tolerance_cents, 0, "v2.0 parity tolerance must be 0 cents");
let v2Passed = 0;
for (const suite of v2Receipt.offline_suites) {
  assert.equal(suite.assertions_passed, suite.assertions_total, `Suite ${suite.id} incomplete`);
  assert.equal(suite.variance_cents, 0, `Suite ${suite.id} variance must be 0 cents`);
  v2Passed += suite.assertions_passed;
  console.log(`  [PASS] v2.0 ${suite.id}: ${suite.assertions_passed}/${suite.assertions_total} | ${suite.name}`);
}
assert.equal(v2Passed, 31, "DC Ledger v2.0 total offline assertions must equal 31");
assert.equal(v2Receipt.total_offline_assertions_passed, 31);

console.log("-------------------------------------------------------------------------");
console.log(`V1.0 RECEIPT: 11/11 SCENARIOS (${liveBcCount} LIVE BC OAUTH S2S + ${internalSuiteCount} INTERNAL SUITE) · ${receipt.live_bc_checks_verified} LIVE BC CHECKS ($0.00 VARIANCE)`);
console.log(`V2.0 RECEIPT: ${v2Receipt.db_immutability_triggers} DB TRIGGERS · ${v2Passed}/31 OFFLINE ASSERTIONS · CPA AUP: ${v2Receipt.independent_cpa_aup_status}`);
console.log("Request the full DC Ledger v2.0 Vetted Package: https://energeticshq.com/dc-ledger/");
