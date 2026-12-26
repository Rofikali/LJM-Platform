# Payment reversal, adjustment and refund workflow

**Policy status:** GOV-05 ratified by `LJM-RES-2026-12-26`, effective 2026-12-26. Standard reversal approval is separately given by President OR Secretary. Owner explicitly retained Option 1. No live refund execution or permissions are enabled.

## 1. Invariants

- A confirmed payment is immutable.
- No silent deletion, overwrite or mutation of the original financial event.
- Every correction is a new append-only `REVERSAL` or `ADJUSTMENT` linked to the original transaction ID.
- Standard reversal/adjustment requires separate approval by President OR Secretary; both are not required for a standard reversal.
- Requester/maker cannot self-approve. The approver must be a different, non-conflicted authorized person.
- Treasurer records the ledger adjustment and may execute an approved refund to the original source within 7 working days.
- Treasurer cannot independently approve a standard reversal, approve their own reversal, or authorize an emergency override alone.
- Cash and UPI only; no cheque workflow.

## 2. Lifecycle

`REQUESTED → UNDER_REVIEW → APPROVED → POSTED → REFUND_EXECUTED (if applicable) → RECONCILED`

Terminal alternatives: `REJECTED`, `CANCELLED`. Enforce idempotency; an approved request cannot be posted twice.

## 3. Approval and posting checks

Before approval:
- requester differs from approver;
- approver is President OR Secretary, has active appointment and explicit scoped technical permission;
- approver has no relevant conflict of interest;
- original payment exists, is confirmed and has remaining reversible amount;
- amount is positive and no greater than remaining reversible amount;
- reason and evidence exist or a documented exception is accepted;
- no duplicate request/posting exists;
- any Committee-reserved requirement has a valid Committee decision reference.

Treasurer records the approved adjustment. Posting must preserve original payment/receipt and append audit evidence atomically. No self-approval under any role.

## 4. Full and partial reversals

A full reversal reverses the remaining unreversed amount. A partial reversal is positive and no greater than the remaining reversible amount. Cumulative reversals must never exceed the original confirmed amount. Derive remaining reversible amount server-side; do not trust client input.

## 5. Refund execution

Refund destination is the original payment source. Treasurer may execute only after the separate President OR Secretary approval and must record the execution evidence. Target: within 7 working days. If the original source is unavailable, payment is pending/disputed, or a cash refund cannot be safely evidenced, stop and escalate; do not redirect funds or fabricate completion. Cash refund requires custodian, recipient acknowledgement, date and voucher evidence. UPI refund requires minimal transaction reference/status evidence. Never collect credentials, PINs or OTPs.

## 6. Emergency expense path (not a reversal shortcut)

Emergency expense up to ₹25,000 per incident requires joint President AND Secretary authorization. Record the event within 24 hours as `EMERGENCY_OVERRIDE` and submit it to the next Committee meeting for ratification. This emergency expense route does not bypass standard reversal approval or permit retrospective fabrication. Treasurer may record/reconcile but cannot authorize the override alone.

## 7. Accounting and receipts

Record reversal as a separate contra/adjustment event linked to original payment. Derive received, outstanding and unallocated credit from the ledger. Preserve receipt numbers and correction/void links; never reuse a number. Reports show gross receipts, reversals/refunds and net collections separately.

## 8. Tests required before implementation

- self-approval rejected;
- unauthorized or conflicted approver rejected;
- only President OR Secretary may separately approve standard reversal;
- Treasurer cannot approve own or another reversal as sole approver;
- over-reversal and duplicate posting rejected;
- original payment immutable;
- refund cannot execute before approval and destination must be original source;
- emergency override requires joint President+Secretary and 24-hour logging/next-meeting ratification evidence;
- audit event commits atomically;
- cash/UPI evidence rules enforced;
- receipt history remains linked and non-reusable.

## 9. Activation gate

This policy does not create permissions or authorize live payment execution. Require M0 formal closure, verified private appointments and scoped grants, server-side maker/checker tests, audit integrity, and later release/security approval before enabling any live workflow.
