# ADR-0021: Test-only SQLite reconciliation control totals

- Status: Proposed for test-only evaluation in PR #43; not a production reconciliation service or independent financial audit
- Date: 2026-12-28

## Context

M3 repository tests verify payment, allocation, obligation, receipt and audit records individually. A focused control-total rehearsal is needed to show that aggregate integer-paise amounts reconcile and that persisted cross-record relationships have no unexplained variance.

## Decision

1. Use only synthetic family, obligation, payment, receipt and audit records in a temporary SQLite database.
2. Include one fully allocated payment and one overpayment represented by a bounded unallocated-credit balance; do not allocate beyond an obligation's expected due.
3. Calculate total payments, allocations, unallocated credit, obligation amounts and remaining due using integer paise.
4. Assert total payments equal total allocations plus unallocated credit.
5. Assert per-payment allocation/credit equality, no overallocated obligation, no cross-family/scope allocation, no unlinked receipt and no payment without a matching payment audit event.
6. Verify SQLite integrity and foreign-key integrity after the control-total query.
7. Keep this logic in tests only; do not expose it as a production API or claim it replaces independent accounting reconciliation.

## Consequences and limitations

This test provides deterministic control-total evidence for the test-only Node SQLite adapter on the CI filesystem. It does not reconcile production ledgers, reversals, expenses, bank statements, cash/UPI settlement, opening balances, or external financial records. It is not an independent CA review and does not qualify production persistence or financial controls.
