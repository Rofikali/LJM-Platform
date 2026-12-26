## Committee ratification cross-reference — GOV-05

The proposed Treasurer+Secretary dual sign-off, seven-working-day original-source refund target and ₹25,000 emergency override are pending Committee decision in `M0_DECISION_REGISTER.md` and the ratification worksheet.

The accepted owner rule remains separate reversal approval by Secretary OR President, with no self-approval. Changing that approver set requires explicit owner confirmation as well as valid Committee ratification. No refund SLA or emergency bypass is active. Confirmed payments remain immutable and corrections remain linked append-only events.

# Payment reversal and correction workflow

Status: Existing owner-approved reversal authority remains Secretary OR President as separate approver, with no self-approval. The 2026-12-26 draft proposes dual Treasurer+Secretary approval and a 7-working-day refund target; these are NOT adopted and conflict with the current baseline. See `M0_GOVERNANCE_OPERATIONS_POLICY_DRAFT.md` Section 5 and ratification blocker GOV-06.

## 1. Invariants

- A confirmed payment is immutable.
- Never delete or overwrite a payment to correct an error.
- A reversal is a new linked financial event.
- Treasurer or explicitly permissioned accounting operator may request a reversal only within granted scope; the currently operative approval authority is Secretary or President, separate from the requester. The proposed Treasurer+Secretary dual approval is pending ratification.
- No self-approval.
- Keep original payment, receipt and audit history.
- Payment methods remain cash and UPI only.

## 2. Proposed lifecycle

REQUESTED → UNDER_REVIEW → APPROVED → POSTED → RECONCILED

Terminal alternatives: REJECTED, CANCELLED. An approved request must not be posted twice; enforce idempotency.

## 3. Request fields

Reversal ID; original payment ID; family and obligation references; requested amount paise; full/partial flag; reason code and explanation; supporting evidence reference; requester; request timestamp; proposed effect; status; approver; approval/rejection reason; posting actor/time; reconciliation result; audit references.

## 4. Approval checks

Before approval:
- requester is not the approver;
- approver is Secretary or President with active appointment and explicit permission;
- original payment exists, is confirmed and has not been fully reversed;
- requested amount is positive and no greater than remaining reversible amount;
- family/obligation linkage is consistent;
- reason and evidence are present or an exception is documented;
- no duplicate request or prior posting exists;
- if the underlying action is Committee-reserved, a valid Committee decision reference is also present.

## 5. Full and partial reversals

A full reversal reverses the remaining unreversed amount. A partial reversal reverses a positive amount smaller than or equal to the remaining amount. Multiple partial reversals may be allowed only if cumulative reversals never exceed the original confirmed amount. The system must derive the remaining reversible amount; users cannot type it as a trusted value.

## 6. Cash and UPI evidence

- Cash refund: record custodian, recipient acknowledgement, date and voucher evidence.
- UPI refund: record the minimal transaction reference and status evidence. Do not collect credentials, PINs or OTPs.
- Do not mark a refund completed solely because a request was approved. Approval and actual execution are separate states.

## 7. Emergency path

No emergency reversal bypass is currently approved. The new draft proposes emergency expense disbursement up to ₹25,000 jointly authorized by President and Secretary, recorded within 24 hours and ratified at the next Committee meeting. This is an expense proposal, not a payment-reversal exception. Preserve the original transaction, obtain the currently required reversal approval before posting, and do not invent retrospective ratification.

## 8. Accounting treatment

Record reversal as a separate contra/adjustment event linked to the original payment. Recompute received, outstanding and credit from the ledger. Preserve receipt number; issue a correction/void linkage as appropriate, never reuse a number. Reports must show gross receipts, reversals/refunds and net collections separately.

## 9. Tests required before M5

- self-approval rejected;
- unauthorized approver rejected;
- over-reversal rejected;
- duplicate posting idempotently rejected;
- original payment immutable;
- partial reversals sum cannot exceed original amount;
- missing Committee decision blocks reserved action;
- audit event commits atomically with reversal;
- cash and UPI evidence rules enforced;
- receipt history remains linked and non-reusable.


## 10. Draft refund target — not operative

The 2026-12-26 draft proposes refunds to the original source/account within seven working days. Before adoption, define cash refund evidence, failed/pending UPI handling, inaccessible original sources and the working-day calendar. Separate approval, execution and reconciliation. Do not promise this target or automate it until ratified.
