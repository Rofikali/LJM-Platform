# ADR-0018: Cross-process SQLite contention test

- Status: Proposed for test-only evaluation in PR #32; not production multi-instance qualification
- Date: 2026-12-27

## Context

The SQLite test adapter now has transaction, worker-thread contention, snapshot/restore, worker-thread termination, OS-process termination and schema migration coverage. A separate test is needed to verify that two independent operating-system processes opening separate SQLite connections cannot both allocate the same remaining obligation balance.

## Decision

1. Seed one synthetic family and one monthly obligation in a temporary SQLite file.
2. Start two independent Node child processes, each with its own SqliteTransactionalStore and distinct payment/idempotency identifiers.
3. Release both processes to attempt a full-value allocation against the same obligation.
4. Require exactly one transaction to commit and the competing transaction to fail with OBLIGATION_ALLOCATION_EXCEEDS_REMAINING_DUE.
5. Reopen the file and verify one payment, SQLite integrity and foreign-key consistency.
6. Keep the test under infrastructure/testing and tests/fixtures; do not connect it to server routes or production storage.

## Consequences and limitations

This is process-level locking evidence on the CI runner and filesystem only. It does not establish multi-host coordination, network filesystem semantics, Cloudflare Workers compatibility, production queueing, failover or disaster recovery. Production topology requires a separate architecture decision and independent review.
