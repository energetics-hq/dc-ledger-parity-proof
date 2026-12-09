# Energetics DC Ledger — Public CPA-01..CPA-11 & Business Central Parity Proof

> **Empower your People to own and control your Data, Workflows, and Intelligence — or hand the keys to a vendor and move on with your day.**

This repository publishes the **open, machine-verifiable CPA Stress-Test Protocol**, the **Business Central Accounting Pattern Catalog**, and the **verified `$0.00` differential parity receipt** for **[DC Ledger](https://energeticshq.com/dc-ledger/)** — the deterministic double-entry financial core built inside **[Energetics](https://energeticshq.com/)**.

## Quick Verification (Zero Dependencies · `<1s`)

```bash
node run-proof.mjs
```

Requires Node.js 20+ (tested on Node 24). Verifies every artifact's SHA-256 digest and confirms all 11 CPA scenarios (`CPA-01` through `CPA-11`) plus 13 live Microsoft Dynamics 365 Business Central Cloud differential checks match to **`$0.00` (0 cents)** variance.

## What Is Inside

| File | Purpose |
|---|---|
| `cpa-stress-test-protocol.json` | All 11 public CPA audit & multi-site standard-cost stress-test scenarios (`CPA-01`..`CPA-11`) |
| `bc-pattern-catalog.json` | Machine-readable accounting architecture patterns distilled from Microsoft Dynamics 365 Business Central |
| `PATTERNS-FROM-BC.md` | Architectural write-up of GL control accounts, subledgers, Location SKU standard costing, PPV, GRNI, and hard period close |
| `parity-receipt.json` | Sanitized, zero-PII verification receipt from live Business Central Cloud OAuth 2.0 S2S + CPA-01..11 audit |
| `run-proof.mjs` | Zero-dependency offline integrity & parity verifier |

## Five Non-Negotiable Financial Invariants

1. **`$0.00` AI Posting Authority:** AI models draft, reconcile, and flag anomalies; they never mutate sealed ledgers.
2. **Cryptographic Human Separation of Duties (Coupler Seal):** Protected financial & release transitions require human FIDO2/WebAuthn (`ES256`), `Ed25519`, or NIST FIPS 204 (`ML-DSA-65`) Passkey verification with `prepared_by != approved_by`.
3. **Database-Enforced Immutability:** 14 SQLite triggers + hard period-close locks + canonical GL hash chains prevent silent edits or back-dated mutations.
4. **Zero-AI Continuity:** Turn every LLM socket off and 100% of deterministic accounting and operational workflows continue running normally.
5. **One Authoritative Financial Writer:** Run Hybrid (`1/1`) beside Microsoft Dynamics 365 Business Central, NetSuite, or SAP with zero shadow GL, or evaluate DC Ledger (`0/1`) under our CPA parity protocol.

## Request the Full DC Ledger Vetted Seed

The full runnable **DC Ledger v1.0 Vetted Seed** (SQLite ERP-SOR engine, InvenTree floor WMS reconciliation adapter, and FIPS 204/205 post-quantum encrypted backup vault) is distributed free to vetted operators, controllers, and CPAs following a 60-second Stewardship Charter handshake:

- **DC Ledger (Free Vetted Seed):** https://energeticshq.com/dc-ledger/
- **Energetics Operating Engine (B.O.S.S. · FlowCraft · The Collective):** https://energeticshq.com/
- **HARA (Standalone Sovereign Intelligence Control Plane):** https://harahq.com/
- **Field Notes & Architecture Dispatches (Robert Paddock / idigdata):** https://idigdata.com/agentic-ai/

## License

MIT License — Data Integration Group LLC / Energetics HQ.
