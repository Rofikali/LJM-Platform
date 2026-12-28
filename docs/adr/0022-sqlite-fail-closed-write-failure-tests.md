# ADR-0022: Test-only SQLite fail-closed write-failure simulations

- Status: Accepted as test-only qualification evidence; not physical filesystem or production operations qualification
- Date: 2026-12-28

## Context

The M3 test adapter needs deterministic evidence that bounded lock contention and SQLite-level write rejection do not result in partial financial records. Real filesystem ENOSPC and read-only mount tests require a representative disposable target-like environment and must not be approximated by overstated CI claims.

## Decision

1. PR #45 holds an independent SQLite write lock while the adapter uses a 25 ms busy timeout. The adapter must reject transaction acquisition before entering the repository callback; existing synthetic records remain unchanged.
2. PR #46 applies SQLite `PRAGMA max_page_count` to an in-memory test database, forcing a SQLite page-quota exhaustion error during a synthetic multi-row transaction. The entire transaction must roll back.
3. PR #46 enables SQLite `PRAGMA query_only` on the test connection, attempts a synthetic payment write, and verifies read-only rejection and unchanged records.
4. Keep these controls in `infrastructure/testing` and test suites only. They are not runtime fallback mechanisms or production monitoring.
5. Label page-quota exhaustion as a SQLite-level simulation, not physical disk-full/ENOSPC. Label query-only as a SQLite connection-level simulation, not OS file permissions or a read-only mount.
6. Continue to require representative disposable filesystem testing for physical ENOSPC, read-only mount/permission denial, storage failure, alerting and operator escalation before production qualification.

## Evidence

- PR #45 exact-head engineering CI #183 and post-merge main CI #184 passed.
- PR #46 exact-head engineering CI #185 and post-merge main CI #186 passed.

## Consequences and limitations

The tests demonstrate only same-host behavior of the pinned Node SQLite test adapter in CI. They do not qualify physical storage exhaustion, filesystem quotas, read-only mounts, kernel/device failures, production alerts, target-filesystem semantics, power-loss durability, multi-host locking or disaster recovery. No production storage, real data or live financial write path is authorized.
