# Payment and contribution rules

Status: Core model accepted. Joining-month applicability is accepted in ADR-0005; arrears, waiver and reversal policy still require M0 approval.

## Obligations
One family obligation per applicable calendar month. Initial rate ₹100 = 10,000 paise. January–December; constant-rate full-year baseline ₹1,200. Persist expected amount as snapshot so future policy changes do not rewrite history. Generate idempotently; unique familyId+year+month. For a family joining during a calendar year, the first obligation is the joining calendar month. Example: a family joining in July owes from July onward; January–June are not back-billed. This does not itself decide arrears for obligations validly raised after joining.

## Payment recording
Every confirmed payment references a valid obligation and family, has positive integer paise, method, paidAt, server recordedAt, authenticated recorder, idempotency key, and unique receipt number. Enforce family scope and permission. Persist payment and audit event as one logical transaction.

## Derived status
received = sum(confirmed payment amounts) − valid reversals.
outstanding = expectedAmount − received.
UNPAID if received=0; PARTIAL if 0<received<expected; PAID if received=expected; OVERPAID if received>expected. Never make status manually editable.

## Partial and multiple payments
Multiple payments can settle one obligation: ₹40 + ₹60 = ₹100. Each confirmed transaction has its own receipt.

## Advance/overpayment
If ₹150 is received against ₹100, report ₹100 settled and ₹50 unallocated credit. Do not silently allocate to another month.

## Reversal/correction
Never edit/delete a confirmed payment. Record reversal/adjustment with reason, actor, timestamp and approval. Preserve original receipt and mark void/corrected where policy permits. Full/partial reversal and dual approval threshold remain M0 decisions.

## Arrears and reports
Outstanding remains visible. Carry-forward, waiver, write-off and hardship adjustment require explicit policy, reason, permission and audit event. Reports separate obligations raised, confirmed collections, reversals/refunds, unallocated credit and outstanding. Collections are not profit. Treasurer reconciles cash/UPI/bank references; a receipt is not independent bank settlement evidence.
