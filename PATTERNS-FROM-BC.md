# The Secret Sauce: 12 Navision / Business Central Patterns Codified Into Energetics

Every pattern below was extracted directly from our live Microsoft Dynamics 365 Business Central Cloud deployment (`HIOD Specialty Contracting`) and mapped 1-to-1 into Energetics' clean-room engines (`@energetics/erp-sor v1.0.0`, `@energetics/wms-sor v1.0.0`, and `engines/code-units/`).

## The 3-Pillar Architecture Core

1. **2D Posting Matrices (`BC-PAT-01`) — Operations Never Pick G/L Accounts**
   - In NAV/Business Central, no buyer, warehouse clerk, or project manager ever types `542100` or `121100`. Every posting resolves deterministically from **WHO** (`Gen. Bus. Posting Group`) × **WHAT** (`Gen. Prod. Posting Group`) × **WHERE** (`Location` × `Inv. Posting Group`).
   - **Energetics Mirror:** `posting_matrix_general`, `posting_matrix_inventory`, and `posting_groups_party` inside [schema.sql](file:///C:/energetics/engines/sor/erp/schema.sql).

2. **Codeunits (`BC-PAT-02`) — Deterministic Atomic Posting Verbs**
   - Navision stayed bulletproof for 30+ years because business documents never edit ledger tables directly — they execute a single deterministic **Codeunit** (`Codeunit 12`, `Codeunit 80`, `Codeunit 90`).
   - **Energetics Mirror:** Zero-AI deterministic code units in [engines/code-units/](file:///C:/energetics/engines/code-units/index.mjs) (`CU-*`) and `ErpSorEngine._commitBatch()` protected by 10 SQLite database-level immutability triggers.

3. **Clean-Core Extensions (`BC-PAT-09`) — Industry Delta Without Kernel Surgery**
   - Industry rules (truck fleet locations for HIOD, FDA lot CoA quarantine holds for KABO / Mezzetta, Coupler approval seals) attach via event subscribers and enterprise overlays rather than forking the accounting kernel.
   - **Energetics Mirror:** 20-object Business Central AL extension ([business-central-al](file:///C:/energetics/engines/valves/business-central-al/app.json)) + enterprise `coupler/` SoD Fence + declarative COA profiles ([digops-live-coa.mjs](file:///C:/energetics/engines/sor/erp/profiles/digops-live-coa.mjs)).

---

## Full 12-Pattern Parity & Roadmap Matrix

| Pattern ID | Business Central Pattern | Live in BC (`HIOD`) | Live in Energetics `ERP-SOR / WMS-SOR v1.0` | Target |
| :--- | :--- | :---: | :---: | :--- |
| `BC-PAT-01` | 2D Posting Group Matrix (General + Inventory + Party) | Yes | Yes | Proven `\$0.00` parity |
| `BC-PAT-02` | Atomic Posting Codeunits (`CU 12/80/90`) | Yes | Yes (`CU-*` + `_commitBatch`) | Proven `\$0.00` parity |
| `BC-PAT-03` | Control-Account Subledger Lock (`Direct Posting = No`) | Yes | Yes | Proven (`CPA-11`) |
| `BC-PAT-04` | Standard Costing + Automatic Cost Adjustment PPV | Yes (`ITM-1002` +`\$200` PPV) | Yes | Proven `\$0.00` parity |
| `BC-PAT-05` | Location SKUs & Service Truck Mobile Bins | Yes (`WH-*` + `TRUCK-*` + `IN-TRANSIT`) | Yes (`location_skus` + `InvenTree`) | Proven `\$0.00` parity |
| `BC-PAT-06` | Append-Only Ledger + Reversal-Only Corrections | Yes | Yes (10 SQLite triggers + SHA-256 chain) | Proven (`CPA-10`) |
| `BC-PAT-07` | Hard Period Close & Posting Window Lock | Yes | Yes (`accounting_periods`) | Proven (`CPA-09`) |
| `BC-PAT-08` | Multi-Dimensional Analysis (`ENTITY/HUB/JOB/COSTCODE/TRUCK`) | Yes (5 shortcuts) | Yes (`dimensions` + `dimensions_json`) | Proven |
| `BC-PAT-09` | Clean-Core Extensions & Event Subscribers | AL source built (20 objs) | `coupler/` SoD Fence + Profiles | 1-time VS Code `.app` compile |
| `BC-PAT-10` | Headless RapidStart Provisioning | Yes (`rapidstart.mjs`, 40+ tables) | Yes (`applyProfile()`) | Proven |
| `BC-PAT-11` | Project / Job Tasks & Construction WIP (`131000`) | Yes (`HIOD-JOB-4102..4115`) | `project_code` tagging live; full WIP in `v1.1` | `ERP-SOR v1.1` |
| `BC-PAT-12` | Fixed Asset Depreciation Books & Service Contracts | Yes (`FA-TRUCK-14..68` + `COMPANY` book) | Scheduled for `EAM-SOR v1.0` / `ERP-SOR v1.2` | `ERP-SOR v1.2` |

## Live Hard-Won Business Central API & RapidStart Gotchas (Never Repeat)
1. **Always use English enum captions in RapidStart XML** (`"Standard"`, `"Always"`, `"Payments"`, `"Cash Receipts"`, `"G/L Account"`, `"Straight-Line"`) — never raw integers (`Costing Method = 3` is Average, not Standard!).
2. **`Inventory Setup` (Table 313)** must set `Automatic Cost Posting = true` AND `Automatic Cost Adjustment = "Always"` for real-time Standard-Cost PPV entries to fire on invoice post.
3. **`Location.Code`** is strictly `Code[10]` max (`WH-TX-N`, `WH-AZ-WEST`, `IN-TRANSIT`).
4. **Posting Vendor Payments & Cash Receipts via API v2.0:** Write lines through `/vendorPaymentJournals({id})/vendorPayments` (or `/customerPaymentJournals({id})/customerPayments`), then post via `/journals({id})/Microsoft.NAV.post` using the batch's `SystemId`.
5. **Pre-post line guard:** Always check `netAmount` (not `amountExcludingTax`, which stays `0` until post) and `PATCH` `unitCost`/`unitPrice` if BC defaults reset the line.
