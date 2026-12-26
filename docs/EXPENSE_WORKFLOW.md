## Committee ratification cross-reference — GOV-01 / GOV-02

The Committee's proposed Category A/B/C limits and President/Secretary approval matrix are recorded in `M0_DECISION_REGISTER.md`, `M0_COMMITTEE_RATIFICATION_DECISION_WORKSHEET.md` and the printable `COMMITTEE_RATIFICATION_SHEET.md`. Every proposed value remains `[COMMITTEE_DECISION_PENDING]` until formally adopted.

**No policy activation:** the accepted owner rule remains that only Secretary and President may authorize expenses. Proposed Treasurer authority in Category A or joint Secretary+Treasurer approval in Category B changes that baseline and requires explicit owner confirmation in addition to Committee ratification. No threshold or role permission is to be configured from the draft.

# Cash and UPI expense workflow

Status: Existing owner-approved baseline remains operative pending Committee ratification. Cash and UPI are the only accepted payment methods. Cheques are excluded. **Only the Secretary and President may authorize expenses under the currently operative baseline.** The new draft in `M0_GOVERNANCE_OPERATIONS_POLICY_DRAFT.md` proposes Category A Treasurer/Cashier authority, Category B Secretary+Treasurer approval and new thresholds. Those proposals are NOT adopted and do not change this workflow until a valid Committee resolution and explicit owner confirmation are recorded.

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
| APPROVED | Secretary or President approves, and only if the account has the exact scoped technical permission | Permission plus Committee decision if reserved |
| EXECUTED | Authorized executor records payment | Cash handover acknowledgement or UPI transaction reference |
| RECONCILED | Treasurer/reconciler matches evidence | Cash book/UPI record and discrepancy result |

Only the Secretary or President may perform the expense-authorization step. A Treasurer, Admin, Superuser or Permissioned Operator must not approve an expense solely because of their account category or other permissions. The Secretary or President must also hold an explicit scoped application permission. Whether one of them may approve alone or both must approve for specified categories remains unresolved. A single person may perform non-approval steps only where the formally approved procedure permits it; record every actor and use independent compensating review where separation is not practical.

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

The owner has confirmed that some actions require Committee permission and that only the Secretary and President may authorize expenses. The Committee decision gate is an additional organizational requirement, not a substitute for the named expense authorizer. The exact reserved categories and amount thresholds are not yet known. Until those are formally approved:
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

## 10. Owner-approved boundary and M0 items still requiring formal decision

**Accepted boundary:** Only the Secretary and President may authorize organizational expenses. The application must deny expense-approval actions to all other account categories unless a future explicit owner/Committee decision changes this policy. An account category, system-administrator status or Treasurer role does not itself confer expense-approval authority.

The following details remain open:

1. Approved expense categories and prohibited categories.
2. Amount limits and who may approve each tier.
3. Which categories/exception types require Whole Committee approval.
4. Budget creation and variance authority.
5. Whether either Secretary or President may approve alone, or whether both must jointly approve particular categories; do not assume either model until formally decided.
6. Frequency and evidence standard for physical cash counts.
7. UPI account ownership/mandate and who may execute transfers.
8. Emergency expense process and retrospective reporting boundaries.
9. Required bill/voucher threshold and missing-bill exception process.

No live financial execution should be enabled until these controls are formally approved and tested.


## 11. New Committee-ratification proposal (not operative)

The owner supplied a Governance & Operations Policy draft on 2026-12-26. It proposes Category A/B/C limits, a ₹10,000 independent/joint approval threshold, Committee approval above ₹25,000, conflict-of-interest controls and a ₹25,000 emergency path. See `M0_GOVERNANCE_OPERATIONS_POLICY_DRAFT.md` Sections 1, 2, 10 and 12. The draft contains unresolved overlaps between category authority, amount thresholds and Committee sign-off. Until ratification, retain the currently operative Secretary/President-only expense-authority rule. Do not grant Treasurer/Cashier expense-approval permissions or enable numeric threshold enforcement from the draft.
