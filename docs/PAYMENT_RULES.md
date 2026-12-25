# Payment and contribution rules

Status: Core contribution, joining-month and default arrears policies are owner-approved. Governance role authorities are recorded; exact reversal controls and operator appointments remain to be finalized.

## Obligations
One family obligation per applicable calendar month. Initial rate ₹100 = 10,000 paise. January–December; constant-rate full-year baseline ₹1,200. Persist expected amount as snapshot so future policy changes do not rewrite history. Generate idempotently; unique familyId+year+month. For a family joining during a calendar year, the first obligation is the joining calendar month; no earlier months are back-billed.

## Payment recording and confirmation
A treasurer with explicit permission records/confirms money actually received and links it to the correct family/obligation. Capture method, received date/time, server-recorded timestamp, recorder, reference/evidence metadata and idempotency key. Do not store full bank credentials, UPI PINs or unnecessary sensitive payment data. A receipt is not proof of bank settlement by itself.

Secretary or President are principal oversight authorities. Permissioned accounting operators may assist only within explicit accounting permissions and scope; appointment does not grant reversal approval, receipt void or general administration.

## Reconciliation
Treasurer performs cash/UPI/bank reconciliation and records discrepancies, date, evidence reference, preparer and review status. Secretary or President provide oversight. Never silently overwrite a mismatch; preserve the original record and create an adjustment workflow.

## Reversal/correction
Never edit/delete a confirmed payment. Record reversal/adjustment with amount, reason, evidence, initiator, approver, timestamp and immutable audit. Preserve original payment and receipt history. Owner identified Treasurer and Secretary or President as main responsible roles. Recommended separation: Treasurer initiates; distinct Secretary or President account approves. Final dual-control details, partial/full reversal cases and emergency procedure remain M0 decisions. No one approves their own reversal.

## Receipts
Secretary or President are authorized roles for issue, correction and void, subject to explicit permission. Receipt numbers are unique and non-reusable. Corrections/voids preserve original receipt, reason, actor, timestamp and linked transaction; never hard-delete or reuse a number. Confirm whether either office-holder may act independently or a second approval is required.

## Waivers and write-offs
Superuser is the approving authority. Record affected obligations, amount/period, reason, decision actor, timestamp and audit event. A waiver changes amount due through an explicit adjustment; it does not erase original obligation, payment or receipt history.

## Contribution-rate changes
A change requires Whole Committee approval before taking effect. Preserve decision evidence/minutes, approved rate, reason, approval date and effective calendar month. Apply prospectively; never rewrite historical obligation snapshots. Quorum, voting threshold and notice remain to be defined.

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

## Reporting invariants
Separate original obligations, confirmed collections, reversals/refunds, waivers/write-offs, unallocated credit and outstanding. Collections are not profit. Reconciliation and receipt controls preserve audit history.
