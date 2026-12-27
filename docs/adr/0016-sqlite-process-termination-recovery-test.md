# ADR-0016: OS-process termination rollback test

- Status: Accepted and implemented for test-only evaluation through PR #26; exact-head CI #138/docs #182 and post-merge main CI #140/docs #184 passed. Not production crash-recovery qualification
- Date: 2026-12-27

## Context

PR #25 verifies SQLite rollback after worker-thread termination. Worker termination does not terminate the owning Node OS process, so it does not establish that SQLite releases file locks and recovers after abrupt process death.

## Decision

1. Use only synthetic fixtures and a temporary SQLite file.
2. Seed the database using the test-only Node SQLite adapter, then close the seed connection.
3. Start a separate Node child process with its own SQLite connection.
4. Begin a repository transaction, insert a synthetic payment, and hold the transaction open without committing.
5. Send SIGKILL to the child process and wait for the operating system to report process exit.
6. Reopen the SQLite file with a bounded busy timeout.
7. Verify the uncommitted payment and dependent rows are absent; require SQLite integrity_check and foreign_key_check to pass.
8. Keep the test outside production routes, skip SIGKILL execution on Windows, and leave every production safety flag disabled.

## Consequences and limitations

This verifies rollback and database reopen after SIGKILL of a separate Node process on the supported Linux CI runner. It does not simulate host restart, power loss, filesystem or storage corruption, kernel failure, multi-host access, backup restoration after disaster or production durability. Production qualification still requires target-filesystem and host-restart testing, independent review, approved migration and reconciliation procedures, and explicit owner/Committee authorization.
