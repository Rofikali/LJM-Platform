# Payment and contribution rules

Status: Core model accepted. Joining-month applicability and the no-penalty carry-forward default are owner-approved. Optional penalty settings and detailed waiver/reversal authority still require separate approval.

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
Never edit/delete a confirmed payment. Record reversal/adjustment with reason, actor, timestamp and approval. Preserve original receipt and mark void/corrected where policy permits. Full/partial reversal and dual approval threshold require M0 decision.

## Arrears policy
Default policy: carry unpaid contributions forward indefinitely as outstanding until paid or formally waived. No interest, late fee, compounding or penalty applies under this default. Do not silently erase, age off, or backdate an outstanding obligation.

The product may expose an optional alternative policy setting, penalty_enabled, but it must be disabled by default. Enabling it requires a separate explicit owner approval and a fully specified policy: legal review, penalty basis and formula, rate/amount, cap, grace period, effective date, prospective-only application, notice, exemptions/waivers, rounding, and audit requirements. Never infer or invent a penalty amount or calculate penalties while the option is disabled. Changing policy must not retroactively alter historical balances without an audited correction process.

Formal waivers/write-offs require an authorized decision, reason, actor, timestamp, amount and audit event. The exact authority and workflow remain subject to M0 approval. Reports separate original obligations, confirmed collections, reversals/refunds, penalties (only if explicitly enabled), waivers/write-offs, unallocated credit and outstanding. Collections are not profit. Treasurer reconciles cash/UPI/bank references; a receipt is not independent bank settlement evidence.
