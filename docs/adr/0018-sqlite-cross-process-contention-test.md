# ADR-0018: Cross-process SQLite contention test

- Status: Accepted and implemented for test-only evaluation through PR #29; exact-head CI #152/docs #196 and post-merge main CI #154/docs #198 passed. Not production multi-instance qualification
- Date: 2026-12-27

## Context

PR #23 verifies SQLite write contention between independent connections in Node worker threads. PR #26 verifies rollback after a separate Node process is terminated. PR #30 adds schema v2 resource-scope guards. A separate test is needed to exercise two independent OS processes contending for the same SQLite file and to verify that the second process re-evaluates allocation limits after the first transaction commits.

## Decision

1. Use synthetic fixtures and a temporary SQLite database.
2. Seed the family, contribution policy and monthly obligation, then close the seed connection.
3. Start holder and contender processes with independent DatabaseSync connections before either process begins a write.
4. Start the holder transaction and insert one payment without committing.
5. Start the contender transaction for a second payment against the same obligation.
6. Verify the contender cannot complete while the holder owns the write lock.
7. Commit the holder transaction; verify the contender observes the committed allocation and rejects the over-allocation.
8. Reopen the database and verify exactly one payment remains.
9. Keep the test-only fixture outside Nuxt routes and leave all production safety flags disabled.

## Consequences and limitations

This verifies cross-process SQLite locking and application-level allocation revalidation in the pinned Node runtime on the CI filesystem. It does not qualify multi-instance production deployment, network filesystems, container orchestration, host/power-loss recovery, throughput, latency, monitoring or production durability. Production qualification still requires target-environment testing, independent review and explicit owner/Committee authorization.
