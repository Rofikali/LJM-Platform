# Cash and UPI expense workflow

Status: Proposed operational baseline. Cash and UPI are the only accepted payment methods. Cheques are excluded. Expense categories, approval limits, role assignments and Committee-reserved categories have not yet been formally specified.

## 1. Scope

Covers routine organizational expenses, bills/vouchers, cash disbursements and UPI transfers. It does not authorize a payment merely because the software permits data entry. Organizational authority, approved budget and Committee decisions remain controlling.

## 2. Payment method policy

- Accepted: cash and UPI.
- Excluded: cheque, bank draft, card, cash-equivalent or any other method until separately approved and documented.
- Never collect UPI PIN, OTP, password, card credentials or internet-banking credentials.
- Store only a minimal UPI transaction reference and evidence needed for reconciliation. Mask or minimise account identifiers.

## 3. Recommended workflow states

`DRAFT → SUBMITTED → UNDER_REVIEW → APPROVED → EXECUTED → RECONCILED`

Alternative terminal states: `REJECTED`, `CANCELLED`. A submitted or approved item must not be silently deleted. A post-execution correction is an adjustment/reversal with linked audit evidence, not an overwrite.

| State | Required actor/action | Required evidence |
|---|---|---|
| DRAFT | Preparer enters expense | Purpose, category, payee, amount, proposed method |
| SUBMITTED | Preparer submits | Date, supporting bill/voucher or missing-evidence explanation |
| UNDER_REVIEW | Reviewer checks | Policy/budget/category check and review outcome |
| APPROVED | Authorized approver approves | Permission plus Committee decision if reserved |
| EXECUTED | Authorized executor records payment | Cash handover acknowledgement or UPI transaction reference |
| RECONCILED | Treasurer/reconciler matches evidence | Cash book/UPI record and discrepancy result |

A single person may perform multiple steps only where the organization's formally approved procedure permits it; record the actor for every step and use independent compensating review where separation is not practical.

## 4. Required expense fields

- Immutable expense ID and created timestamp.
- Transaction date and category.
- Payee/vendor display name and minimal necessary contact/reference.
- Business purpose and description.
- Amount as integer paise; currency INR.
- Method: CASH or UPI only.
- For UPI: transaction reference, transaction date/time and minimal proof reference.
- For cash: custodian, recipient acknowledgement and cash-voucher reference.
- Bill/voucher attachment reference or reason evidence is unavailable.
- Preparer, recorder, reviewer, approver, executor and reconciler account IDs.
- Budget/approval reference where applicable.
- Committee decision reference if the action is Committee-reserved.
- State, state-change timestamps, rejection/cancellation reason and audit IDs.

## 5. Approval and Committee gate

The user has confirmed that some actions require Committee permission. The exact reserved categories and amount thresholds are not yet known. Until those are formally approved:
- do not invent monetary limits;
- route uncertain, exceptional, unbudgeted, recurring, policy-changing or high-impact expenses for Committee discussion;
- record the Committee meeting or documented Committee group discussion reference;
- do not treat a one-to-one message or undocumented verbal instruction as Committee approval;
- do not execute if the required approval evidence is missing.

A Committee decision does not itself grant an application permission. Both the organizational approval and the actor's technical permission are required.

## 6. Cash-specific controls

- Record who held, handed over and received the cash.
- Use sequential voucher references; gaps must be explainable.
- Record opening balance, receipts, disbursements and closing balance in the cash book.
- Reconcile physical cash to the recorded balance at an approved frequency.
- Record shortages/overages as discrepancies; never silently alter the book balance.
- Do not assume a cash handover is complete without recipient acknowledgement or documented exception.

## 7. UPI-specific controls

- Verify transaction status from available transaction evidence before marking executed.
- Record the UPI reference and evidence location; do not store secrets or authentication factors.
- A screenshot alone may be supporting evidence but is not conclusive proof of settlement if transaction status is disputed.
- Reconcile UPI transaction references to the relevant statement/merchant record where available.
- Duplicate references and duplicate submissions must be rejected or investigated.

## 8. Bills and missing evidence

A bill record should include issuer/payee, date, amount, category, purpose, evidence reference and linked expense. If a bill is unavailable, record the reason, person responsible for follow-up and review decision. Do not fabricate invoices or mark missing documents as received.

## 9. Rejection, cancellation and correction

- Rejection requires a reason and actor.
- Cancellation before execution preserves the record and reason.
- After execution, use an adjustment/refund/reversal workflow with separate approval where required.
- Preserve original values, evidence references and all state transitions.
- Never hard-delete a financial event to conceal an error.

## 10. M0 items still requiring formal decision

1. Approved expense categories and prohibited categories.
2. Amount limits and who may approve each tier.
3. Which categories/exception types require Whole Committee approval.
4. Budget creation and variance authority.
5. Whether Secretary or President may approve alone for each category.
6. Frequency and evidence standard for physical cash counts.
7. UPI account ownership/mandate and who may execute transfers.
8. Emergency expense process and retrospective reporting boundaries.
9. Required bill/voucher threshold and missing-bill exception process.

No live financial execution should be enabled until these controls are formally approved and tested.
