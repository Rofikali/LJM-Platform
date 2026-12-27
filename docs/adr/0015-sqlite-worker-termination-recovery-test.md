# ADR-0015: Worker-thread termination rollback test

- Status: Accepted and implemented for test-only evaluation in PR #25; exact-head CI #136/docs #180 and post-merge main CI #137/docs #181 passed. Not production crash-recovery qualification.
- Date: 2026-12-27

## Context

The Node SQLite test adapter now has transaction, independent-connection contention and snapshot/restore coverage. It is useful to verify that an uncommitted write is not committed when its owning worker thread is forcibly terminated and the database is subsequently reopened.

## Decision

1. Use a synthetic fixture and a temporary SQLite file.
2. Open a separate DatabaseSync connection in a Node worker thread.
3. Begin a repository transaction, insert a synthetic payment, and pause before commit.
4. Terminate the worker thread without allowing the transaction callback to commit or roll back normally.
5. Reopen the database with a bounded busy timeout.
6. Verify the uncommitted payment and dependent rows are absent, and SQLite integrity_check and foreign_key_check pass.
7. Keep this test separate from production routes and all production flags disabled.

## Consequences and limitations

This verifies SQLite rollback after worker-thread termination in the pinned Node runtime. It does not simulate an OS-process kill, host crash, power loss, storage corruption, kernel failure, cross-process deployment or disaster recovery. Production crash-recovery qualification requires a separate process-level and target-filesystem test plan, independent review and explicit owner/Committee authorization.
