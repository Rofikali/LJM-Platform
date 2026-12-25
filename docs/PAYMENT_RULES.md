# Payment and contribution rules

Status: Contribution, joining-month, arrears, cash/UPI-only and core reversal/receipt authority decisions are owner-approved. Expense limits, individual grants and Committee-reserved categories remain to be formally documented.

## Obligations

One family obligation per applicable calendar month. Initial rate ₹100 = 10,000 paise. January–December; constant-rate full-year baseline ₹1,200. Persist expected amount as snapshot so future policy changes do not rewrite history. Generate idempotently; unique familyId+year+month. For a family joining during a calendar year, the first obligation is the joining calendar month; no earlier months are back-billed.

## Daily expenses, cash/UPI and bills

**Accepted methods: cash and UPI only. Cheques are excluded** from the product and operating workflow. Do not implement cheque preparation, signing, clearing, cheque deposits or cheque reconciliation.

Use distinct permissions for expense preparation, recording, submission, review, approval, execution and reconciliation. Secretary or President provide organizational oversight within documented authority. A matter reserved to the Committee requires a recorded Committee decision in addition to the actor's technical permission.

Recommended record fields: expense ID; transaction date; category; payee; purpose; amount in integer paise; method (cash/UPI); UPI transaction reference where applicable; bill/voucher evidence reference; preparer; recorder; reviewer; approver; executor/recipient; Committee decision reference if required; reconciliation status; created/updated timestamps. Do not store UPI PINs, passwords, OTPs or bank credentials.

Until categories and amount limits are formally approved, do not invent thresholds. Route uncertain, exceptional, unbudgeted or policy-changing commitments to Committee review. A missing bill must be explained and flagged; it must not be silently treated as supported.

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

A change requires Whole Committee approval before taking effect. It must be decided in a Committee meeting or documented Committee group discussion, with participants, date, agenda, decision, dissent/abstention if recorded, minutes/evidence reference, approved rate, reason, approval date and prospective effective calendar month. Never rewrite historical obligation snapshots. Numeric quorum, voting threshold and notice rules remain unspecified; do not invent or enforce numeric values until formally approved.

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

For any Committee-reserved expense, rate change, exceptional commitment or governance action, store a durable Committee decision reference before execution. The system must verify the decision exists, applies to the action and is effective. A user's role or permission cannot bypass this gate. Committee decisions are made through meetings or documented Committee group discussions; an undocumented one-to-one instruction is not sufficient.

## Reporting invariants

Separate original obligations, confirmed collections, reversals/refunds, waivers/write-offs, unallocated credit, daily expenses and outstanding. Collections are not profit. Reconciliation and receipt controls preserve audit history.
