# ADR-0020: Committed WAL recovery after process termination test

- Status: Accepted and implemented for test-only evaluation through PR #40; exact-head CI #173/docs #217 and post-merge main CI #174/docs #218 passed. Not OS-crash or power-loss qualification
- Date: 2026-12-28

## Context

PR #26 verifies rollback of an uncommitted SQLite transaction after the owning OS process is terminated. That does not prove that a transaction which has already committed to the WAL remains visible after the process exits abruptly before a graceful connection close or checkpoint.

## Decision

1. Seed only synthetic family, policy and obligation records in a temporary database.
2. Start a child Node process with an independent SQLite connection.
3. Commit one synthetic payment while the adapter is in WAL mode and keep the connection open.
4. Verify from the parent process that a non-empty -wal file exists before termination.
5. Send SIGKILL to the child before graceful close/checkpoint.
6. Reopen the database through a new adapter connection.
7. Verify that the committed payment remains, record counts are exact, PRAGMA integrity_check returns ok, and PRAGMA foreign_key_check returns no rows.
8. Keep the test fixture outside Nuxt routes and leave all production safety flags disabled.

## Consequences and limitations

This tests committed-WAL recovery after abrupt application-process termination on the pinned Node runtime and CI filesystem. It does not test an OS/kernel crash, forced VM reset, physical power loss, storage-controller/device failure, filesystem durability semantics, multi-host deployment or production disaster recovery. A process kill is not a power-loss test. No production database or server write API is enabled.
