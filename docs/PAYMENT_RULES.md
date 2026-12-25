# Payment and contribution rules

Status: Core contribution, joining-month, arrears and cash/UPI-only payment policies are owner-approved. Granular permission boundaries are accepted in principle; expense limits, Committee-reserved categories and appointment scopes remain M0 requirements.

## Obligations

One family obligation per applicable calendar month. Initial rate ₹100 = 10,000 paise. January–December; constant-rate full-year baseline ₹1,200. Persist expected amount as snapshot so future policy changes do not rewrite history. Generate idempotently; unique familyId+year+month. For a family joining during a calendar year, the first obligation is the joining calendar month; no earlier months are back-billed.

## Daily expenses, cash/UPI and bills

Accepted payment methods are **cash and UPI only**. Cheques are outside the operating model: do not implement cheque preparation, cheque signing, cheque clearing or cheque reconciliation.

Use separate granular permissions for expense preparation, recording, submission, review, approval, execution and reconciliation. Secretary or President provide organizational oversight within their documented authority. A Committee-reserved expense, policy change, exceptional commitment or other matter requiring Committee authority must also have a recorded Committee decision; a technical permission does not replace that decision.

Provisional operating procedure (recommended baseline, subject to later owner/Committee revision):
- Record who prepares, records, reviews, approves, executes and reconciles each expense.
- Require a purpose, category, payee, amount, date, cash/UPI method, supporting bill/voucher or reason for missing evidence, and audit actor.
- Until written expense limits and reserved categories are approved, route uncertain, exceptional, unbudgeted or policy-changing items to Committee review. Do not invent amount thresholds.
- For UPI, record only the minimum transaction reference/evidence needed; never collect UPI PINs, passwords or bank credentials.
- For cash, record receipt/voucher evidence, custodian/recipient and reconciliation outcome.

Every expense/payment record should include date, payee, purpose/category, amount in integer paise, supporting evidence reference, preparer, authorizer, payment method (cash or UPI only), minimal reference/evidence and reconciliation state. Preserve corrections as audited adjustments; do not overwrite the original.

## Contribution payment recording and confirmation

A treasurer with explicit permission records/confirms contribution money actually received and links it to the correct family/obligation. Capture method (cash or UPI only), received date/time, server-recorded timestamp, recorder, reference/evidence metadata and idempotency key. Do not store full bank credentials, UPI PINs or unnecessary sensitive payment data. A receipt is not proof of bank settlement by itself.

Secretary or President are principal oversight authorities. Permissioned accounting operators may assist only within explicit accounting permissions and scope; appointment does not grant reversal approval, receipt void or general administration.

## Reconciliation

Treasurer performs contribution cash/UPI reconciliation and records discrepancies, date, evidence reference, preparer and review status. Secretary or President provide oversight. Never silently overwrite a mismatch; preserve the original record and create an adjustment workflow.

## Reversal/correction

Never edit/delete a confirmed contribution payment. Record reversal/adjustment with amount, reason, evidence, initiator, approver, timestamp and immutable audit. Preserve original payment and receipt history. A reversal requires separate approval by the Secretary or President; the initiator cannot approve their own reversal. Treasurer may initiate within explicit permission. Define partial/full reversal and emergency handling before implementation.

## Receipts

Secretary or President may issue, correct and void receipts. Either may independently correct or void a receipt, without requiring the other office-holder's second approval, provided the actor has explicit permission. Receipt numbers are unique and non-reusable. Corrections/voids preserve original receipt, reason, actor, timestamp and linked transaction; never hard-delete or reuse a number.

## Waivers and write-offs

Superuser is the approving authority. Record affected obligations, amount/period, reason, decision actor, timestamp and audit event. A waiver changes amount due through an explicit adjustment; it does not erase original obligation, payment or receipt history.

## Contribution-rate changes

A change requires Whole Committee approval before taking effect. Reserved decisions must be made through a Committee meeting or documented Committee group discussion; preserve participants, date, agenda, decision, dissent/abstention where applicable, minutes/evidence reference, approved rate, reason, approval date and effective calendar month. Apply prospectively; never rewrite historical obligation snapshots. Numeric quorum, vote threshold and notice rules remain unspecified and must be formally established before they can be enforced.

## Derived status

received = sum(confirmed payment amounts) − valid reversals.
outstanding = expectedAmount − received.
UNPAID if received=0; PARTIAL if 0<received<expected; PAID if received=expected; OVERPAID if received>expected. Never make status manually editable.

## Partial and multiple payments

Multiple payments can settle one obligation: ₹40 + ₹60 = ₹100. Each confirmed transaction has its own receipt.

## Advance/overpayment

If ₹150 is received against ₹100, report ₹100 settled and ₹50 unallocated credit. Do not silently allocate to another month.

## Arrears policy

Default: unpaid contributions carry forward indefinitely until paid or formally waived. No interest, late fee, compounding or penalty applies. Do not silently erase, age off or backdate an outstanding obligation. Optional penalty mode remains disabled pending separate explicit owner approval and complete legal review.

## Committee approval gate

A user's application permission is never sufficient for a matter reserved to the Committee. The system must require a durable reference to a Committee meeting or documented Committee group discussion before the action can proceed. Do not infer quorum, voting threshold, notice period or amount limits; these remain open until the organization formally records them.

## Reporting invariants

Separate original obligations, confirmed collections, reversals/refunds, waivers/write-offs, unallocated credit, daily expenses and outstanding. Collections are not profit. Reconciliation and receipt controls preserve audit history.
