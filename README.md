# Energetics DC Ledger — Public Parity & v2.0 Verification Receipts

> **Books AI can't touch. Workflows your people own. AI you can meter or switch off — beside your existing ERP or instead of it.**

This repository publishes the **open, machine-verifiable CPA Stress-Test Protocol**, the **Business Central Accounting Pattern Catalog**, the **v1.0 live Microsoft Dynamics 365 Business Central parity receipt**, and the **DC Ledger v2.0 (`17` DB triggers · `31/31` offline assertions) receipt** for **[DC Ledger](https://energeticshq.com/dc-ledger/)** — the deterministic double-entry financial core built inside **[Energetics](https://energeticshq.com/)**.

## Verify the Published Receipts (`<1s` · Zero Dependencies)

```bash
node run-proof.mjs
```

Requires Node.js 20+ (tested on Node 24). Verifies every specification artifact's SHA-256 digest and checks both published receipts:
- **v1.0 Parity Receipt (`parity-receipt.json`):** `11/11` audit scenarios (**5 live Microsoft Dynamics 365 Business Central Cloud OAuth 2.0 S2S + 6 internal audit-suite**; `7` live transactions, `13` live checks) tied to **`$0.00` (0 cents)** variance.
- **v2.0 Pure-Physics Receipt (`dc-ledger-v2-receipt.json`):** **`17` SQLite DB-level immutability triggers** and **`31/31` offline assertions** (`15` CPA-01..11 + `5` v2.0 MEM/ASC 830/CONSOL_ELIM/Period 13/SOX Shaping + `6` WMS-SOR + `5` PQC Vault).
- **Independent CPA Status:** Independent CPA AICPA AT-C §215 Agreed-Upon Procedures (AUP) engagement scope is prepared and **pending external CPA attestation** before commercial All-In release.

## What Is Inside

| File | Purpose |
|---|---|
| `cpa-stress-test-protocol.json` | All 11 public CPA audit & multi-site standard-cost stress-test scenarios (`CPA-01`..`CPA-11`) |
| `bc-pattern-catalog.json` | Machine-readable accounting architecture patterns distilled from Microsoft Dynamics 365 Business Central |
| `PATTERNS-FROM-BC.md` | Architectural write-up of GL control accounts, subledgers, Location SKU standard costing, PPV, GRNI, and hard period close |
| `parity-receipt.json` | Sanitized, zero-PII verification receipt from live Business Central Cloud OAuth 2.0 S2S (5 live + 6 suite = 11/11, 7 txns, 13 live checks) |
| `dc-ledger-v2-receipt.json` | Sanitized, zero-PII DC Ledger v2.0 receipt (17 DB triggers, 31/31 offline assertions, MEM, ASC 830 FX, Period 13, SOX Shaping) |
| `run-proof.mjs` | Zero-dependency offline integrity & published-receipt verifier |

## Five Non-Negotiable Financial Invariants

1. **`$0.00` AI Posting Authority:** AI models draft, reconcile, and flag anomalies; they never mutate sealed ledgers.
2. **Cryptographic Human Separation of Duties (Coupler Seal):** Protected financial & release transitions require human FIDO2/WebAuthn (`ES256`), `Ed25519`, or NIST FIPS 204 (`ML-DSA-65`) Passkey verification with `prepared_by != approved_by`.
3. **Database-Enforced Immutability:** `17` SQLite DB-level triggers + hard period-close locks + canonical GL hash chains prevent silent edits or back-dated mutations.
4. **Zero-AI Continuity:** Flip `DARK` mode anytime and 100% of deterministic accounting and operational workflows continue running normally.
5. **One Authoritative Financial Writer:** Run beside Microsoft Dynamics 365 Business Central, SAP, IFS, or NetSuite with zero shadow GL, or evaluate DC Ledger v2.0 under our open parity protocol.

## Request the Full DC Ledger v2.0 Vetted Package

The full runnable **DC Ledger v2.0 Vetted Package** (SQLite ERP-SOR engine, 2 reference outside-in finance workflows, InvenTree floor WMS reconciliation adapter, FIPS 204/205 post-quantum encrypted backup vault, and AICPA AT-C §215 AUP Engagement Kit) is distributed free to vetted operators, controllers, and CPAs:

- **DC Ledger v2.0 (Free Vetted Package):** https://energeticshq.com/dc-ledger/
- **Energetics (Workflows & Data):** https://energeticshq.com/
- **HARA (Standalone AI Control Plane):** https://harahq.com/
- **Field Notes & Architecture Dispatches (idigdata.com):** https://idigdata.com/agentic-ai/

## License

MIT License — Data Integration Group LLC / Energetics HQ.
