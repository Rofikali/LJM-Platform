# ADR-0017: Test-only SQLite schema v2 and resource-scope guards

- Status: Accepted and implemented for test-only evaluation through PR #30; exact-head CI #146/docs #190 and post-merge main CI #148/docs #192 passed. Not a production schema decision
- Date: 2026-12-27

## Context

The test adapter's schema v1 relied on repository-level resource-scope validation. A direct SQL writer could bypass those checks and create a family/obligation/payment/receipt relationship whose resource_scope values did not agree. A versioned additive migration is needed to validate legacy rows before enforcing the invariant at the database boundary.

## Decision

1. Advance the test adapter from schema version 1 to version 2.
2. Before migration, count legacy scope inconsistencies across obligations, payments, payment allocations and receipts.
3. Abort and roll back the entire migration if any legacy inconsistency exists; do not silently rewrite or delete records.
4. Add database triggers that reject new cross-scope obligations, payments, allocations and receipts.
5. Record migration version, name and applied timestamp in an append-only schema_migrations table.
6. Keep all fixtures synthetic and all migration code in infrastructure/testing.

## Consequences and limitations

The migration adds defense in depth to the test adapter and demonstrates transactional migration/rollback behavior. It does not select or qualify a production database, production schema, real-data migration, deployment process, cross-process locking strategy or disaster-recovery policy. Production migration requires a separate inventory, dry-run, reconciliation, independent review and explicit owner/Committee approval.
