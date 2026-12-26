# Cash and UPI expense workflow

**Policy status:** GOV-01/GOV-02 ratified by `LJM-RES-2026-12-26`, effective 2026-12-26. This is a policy specification only; no application permissions, live payment execution or production flags are enabled.

## 1. Scope and payment methods

Covers routine organizational expenses, bills/vouchers, cash disbursements and UPI transfers. Accepted methods are CASH and UPI only. Cheques and all other methods remain excluded. Never collect UPI PIN, OTP, password, card credentials or internet-banking credentials.

## 2. Ratified approval matrix

| Tier | Amount/category | Organizational authority | Treasurer's role |
|---|---|---|---|
| Category A — Routine/utilities | Aggregate maximum ₹5,000 per calendar month across related routine/utilities expenses; within Committee-approved annual budget | Treasurer may independently approve Category A | Approver for Category A; records/reconciles |
| Category B1 | ₹5,001–₹10,000 | President OR Secretary independently approves | Countersign for recording/budget/reconciliation; not a substitute approver |
| Category B2 | ₹10,001–₹25,000 | President AND Secretary jointly approve | Verifies budget/ledger evidence; not a substitute approver |
| Category C | Above ₹25,000 | Formal Committee resolution | Records/reconciles after required decision and execution authority |
| Emergency expense | Up to ₹25,000 per incident | Joint President AND Secretary authorization; record within 24 hours as `EMERGENCY_OVERRIDE`; submit to next Committee meeting for ratification | May record/reconcile; cannot authorize alone |

Thresholds are evaluated against the total related commitment/incident, not invoice fragments. Splitting, staged invoicing or multiple vouchers to evade a threshold is prohibited. Category A is a monthly aggregate cap, not a per-invoice or per-vendor allowance. No expense may exceed the approved annual budget without the appropriate Committee budget decision. Committee-reserved categories require Committee resolution regardless of an otherwise lower amount.

Conflict of interest applies to all tiers: no person may approve an expense benefiting themselves, immediate family, an owned/controlled business or a material interest. A conflicted person must disclose and recuse. Do not infer an alternate approver where the required approver is conflicted or unavailable; route for a valid Committee decision or defer.

## 3. Separation of duties and permissions

Organizational authority and technical permission are independent requirements. The relevant approver must hold an explicit, active, resource-scoped application permission. A role title, login category or Committee resolution does not automatically grant that permission. No permission is activated by this document.

Treasurer may record contributions and expenses, approve Category A only within the exact monthly and annual budget constraints, and reconcile cash/UPI. Treasurer cannot unilaterally approve expenses above ₹5,000, emergency overrides, or their own reversal. Admin, Superuser and Permissioned Operator gain no expense approval by account category.

## 4. Workflow states

`DRAFT → SUBMITTED → UNDER_REVIEW → APPROVED → EXECUTED → RECONCILED`

Terminal alternatives: `REJECTED`, `CANCELLED`. Preserve submitted/approved/executed records. Never silently delete or overwrite a financial event. Post-execution corrections use linked append-only adjustment/reversal records.

| State | Required action | Evidence |
|---|---|---|
| DRAFT | Preparer enters expense | Purpose, category, payee, amount, proposed method |
| SUBMITTED | Preparer submits | Date, supporting bill/voucher or missing-evidence explanation |
| UNDER_REVIEW | Reviewer checks | Category, total related commitment, budget, conflicts and decision requirement |
| APPROVED | Correct tier approver(s) approve | Authority reference, explicit scoped technical permission, approver identities, timestamp and evidence |
| EXECUTED | Authorized executor records payment | Cash acknowledgement or UPI transaction reference/status |
| RECONCILED | Treasurer/reconciler matches evidence | Cash book/UPI record and discrepancy outcome |

## 5. Minimum fields and audit

Store immutable expense ID, timestamps, transaction date, category, payee, purpose, integer-paise amount, CASH/UPI method, minimal UPI reference or cash voucher, evidence reference, preparer/approver/executor/reconciler IDs, budget and Committee decision references, workflow state, reasons and audit IDs. Never store payment credentials. Every transition and approval is auditable.

## 6. Cash, UPI and evidence

Cash: record custodian, handover, recipient acknowledgement, sequential voucher reference and cash-book reconciliation. Explain voucher gaps and discrepancies; do not silently alter balances.

UPI: verify available transaction status before marking executed; retain only minimal reference/evidence. A screenshot alone may not conclusively prove settlement if disputed. Reject/investigate duplicate references and submissions.

Bills: record issuer, date, amount, purpose, category and evidence reference. If unavailable, record reason and review; never fabricate a bill.

## 7. Rejection, cancellation and correction

Rejection/cancellation requires reason and actor. Before execution, preserve cancellation history. After execution, use the approved GOV-05 reversal/adjustment workflow. Preserve original values and audit evidence; never hard-delete a financial event.

## 8. Activation gate

Before implementation or live use, require M0 formal closure, private appointment and permission-scope evidence, server-side authorization tests, maker/checker tests, budget/anti-splitting tests, audit integrity, and later release/security approvals. No live payment execution, payment gateway or production financial workflow is authorized at this stage.
