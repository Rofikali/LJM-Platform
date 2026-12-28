# ADR-0019: Concurrent SQLite bootstrap and migration serialization

- Status: Accepted and implemented for test-only evaluation through PR #34; exact-head CI #158/docs #202 and post-merge main CI #159/docs #203 passed. Not production persistence approval
- Date: 2026-12-28

## Context

The test-only SQLite adapter reads `PRAGMA user_version` before it acquires a write transaction. Two processes can therefore observe the same old version while starting against one file. Without a second version check under the write lock, a waiting process could replay schema-v1 bootstrap statements after another process has migrated to v2, or attempt to insert a duplicate migration-history row.

## Decision

1. Keep SQLite initialization and migration inside explicit `BEGIN IMMEDIATE` transactions.
2. After acquiring the write lock, re-read `PRAGMA user_version` before executing schema DDL.
3. Bootstrap schema v1 only when the locked version is 0. Treat already initialized v1 or migrated v2 as a no-op; reject an unexpected version.
4. For v1-to-v2 migration, apply migration DDL only when the locked version is still 1. If another process has already committed v2, commit the no-op transaction and continue. Reject any other version.
5. Add two-process tests for concurrent first-open of a new file and concurrent startup against a schema-v1 file.
6. Verify final schema version 2, exactly one migration-history row, retained synthetic records, SQLite integrity and foreign-key checks.

## Consequences and limitations

The test adapter avoids duplicate bootstrap/migration work when two Node processes start against the same local SQLite file. This evidence is limited to the pinned Node runtime and CI filesystem. It does not qualify network filesystems, multi-host deployments, container orchestration, host/power-loss recovery, production backup policy, throughput, latency or production durability. No production database or server write API is enabled.
