# M3 — Domain contracts and persistence boundary

**Status:** Design baseline merged through PR #19; runtime schemas and repository ports merged through PR #21; test-only Node SQLite adapter and qualification slices merged through PRs #22–#26, #29, #30 and #34. PR #30's test-only schema v1-to-v2 migration and SQL resource-scope guards passed exact-head CI #146/docs #190 and post-merge main CI #148/docs #192. PR #29's separate-process write contention/allocation serialization passed exact-head CI #152/docs #196 and post-merge main CI #154/docs #198. PR #34's concurrent fresh-schema bootstrap and migration re-checks passed exact-head CI #158/docs #202 and post-merge docs #203; post-merge main CI #159 was pending at the 2026-12-28 checkpoint. No production database, production records or live write path is implemented. All fixtures remain synthetic.

## Scope and non-goals

M3 defines stable domain contracts before storage implementation. It does not integrate an identity provider, create staff accounts, activate real permissions, accept production HOF data, execute payments, issue receipts, deploy, or implement retention disposition.

The product remains an anonymous public website plus a restricted staff console. Family is the contribution unit. Family-member count is an aggregate, not a person roster. There is no member login, family login, portal, public self-registration or per-member account.

## Bounded contexts

| Context | Owns | Must not own |
|---|---|---|
| Identity & authority | Staff account reference, appointment/delegation evidence reference, exact grants | Family login or inferred office permissions |
| Family registry | Family aggregate, six approved HOF fields, aggregate member count, archive state | Dependent/person roster |
| Contributions | Versioned contribution policy, monthly obligations, allocation state | Payment execution or arbitrary balance edits |
| Cash & UPI receipts | Recorded receipts, allocations, reversal links, receipt numbering | Bank credentials, UPI PIN/OTP, gateway execution |
| Expenses | Expense request/approval evidence and policy evaluation | Implicit authority from UI role labels |
| Governance | Committee decision and delegation references | Public storage of private minutes/attendance |
| Audit | Append-only business/security event references | Secrets, unrestricted PII snapshots |

Cross-context references use stable opaque IDs. A context may not mutate another context's aggregate by writing directly to its storage representation.

## Core aggregate boundaries

- **Family:** opaque ID, non-semantic family code, HOF name, only the approved HOF whitelist, integer member count >= 1, joining date, lifecycle state, verification evidence reference and audit metadata. No child Person collection.
- **Contribution policy:** immutable version with INR amount in integer paise, effective month, supersession link and Committee decision reference. Rate changes are prospective.
- **Obligation:** one family + calendar year + month, expected amount snapshot and policy version reference. Unique key is familyId + year + month. Joining month is the first obligation month; no earlier back-billing; full baseline month, no proration.
- **Payment:** immutable receipt of money received, integer paise > 0, CASH or UPI only, received/recorded timestamps, idempotency key and explicit obligation allocations. No cheque, UPI secret, PIN or OTP.
- **Reversal/adjustment:** a new linked record referencing the original payment/allocation, amount, reason and separately authorized approval. Never edit or delete the original.
- **Receipt:** unique non-reusable number bound to a payment. Correction/void is a new audited state transition; number is never recycled.
- **Expense:** request/commitment and approvals as distinct evidence; tier, budget aggregate, conflicts and Committee decision are re-evaluated server-side at commit.
- **Audit event:** immutable event identity, actor reference, action, target reference, timestamp, reason/authority reference, correlation ID and minimized change summary. No secret material.

## Money, time and balance invariants

- Persist money as integer paise; reject non-integers, negative amounts and unsafe numeric ranges.
- Persist instants as UTC ISO-8601; obligation period is explicit calendar year + month, never derived from server timezone.
- Baseline ₹100 = 10,000 paise per applicable family-month. At a constant rate, full calendar year = ₹1,200. Historical obligations retain their original amount/policy snapshot.
- A payment allocation cannot exceed the unallocated payment amount or the obligation's remaining amount unless the excess is explicitly represented as unallocated credit.
- Outstanding = expected obligation amount − valid net allocations. Net allocations = confirmed allocations − approved linked reversals.
- Status is derived, never independently writable: UNPAID, PARTIAL, PAID or OVERPAID. Excess remains explicit credit and is never silently shifted to another month.
- Payment, allocation, receipt-number reservation and audit record form one transaction boundary. A failed transaction commits none of them.

## Repository ports and application services

Define ports in the application/domain boundary, with infrastructure adapters behind them. Initial contracts should cover FamilyRepository, ContributionPolicyRepository, ObligationRepository, PaymentRepository, ExpenseRepository, ReceiptRepository, GovernanceDecisionRepository and AuditEventRepository.

The transaction abstraction must provide runInTransaction(work) semantics with commit/rollback. ID generation and clock are injected ports for deterministic tests. Domain services accept trusted actor context supplied by the server authentication boundary; they never accept actor roles, grants or approval identities from browser payloads.

No repository method should expose arbitrary filesystem paths, raw SQL, or unrestricted entity serialization to route handlers. Queries must be explicitly scoped and paginated. Public handlers must not query private family, HOF, payment, expense, governance or audit stores.

## Consistency and concurrency

Use database-enforced unique constraints for family-period obligations, receipt numbers and idempotency keys. Use transactions and row-level/optimistic concurrency controls for allocation, approval and reversal. Re-check current account/grant status, budget aggregate and approval evidence inside the commit transaction for sensitive writes.

An idempotency key is scoped to actor + command type + request key and stores a canonical request hash plus result reference. Reuse with a different request hash is rejected. A retry with the same hash returns the original outcome, not a second payment.

No process-local mutex is considered a multi-instance concurrency control.

## M3 exit criteria

- [x] Domain boundaries and aggregate ownership documented.
- [x] Six-field HOF and family-centric privacy boundary documented.
- [x] Money, time, obligation, allocation and append-only correction invariants documented.
- [x] Repository/transaction/clock/ID ports and idempotency rules documented.
- [x] Storage decision criteria and migration/restore controls documented.
- [x] Typed runtime schemas and repository contract tests implemented against the test-only in-memory reference adapter.
- [x] Test-only file-backed SQLite adapter with reopen, transaction rollback, uniqueness, idempotency, allocation and append-only trigger tests.
- [x] Test-only separate-process allocation contention and schema migration qualification, including concurrent fresh-file bootstrap and concurrent v1-to-v2 migration re-checks (PRs #29, #30 and #34).
- [ ] Production persistence qualification: worker isolation, cross-process concurrency, backup/restore, crash recovery, migrations and independent review.
- [ ] Independent review of schema, access boundary and financial invariants.
- [ ] Explicit owner/Committee approval before production data or live operations.

M3 documentation completion is not M3 implementation completion. The unchecked items remain blockers.
