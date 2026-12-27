# ADR-0013: Node built-in SQLite for non-production repository tests

- Status: Accepted and implemented for test-only evaluation through PR #22; not a production database decision
- Date: 2026-12-27

## Context

M3 now has typed domain contracts, repository ports and an in-memory transaction reference adapter. A file-backed SQL test adapter is needed to exercise actual SQL constraints, reopen persistence and database transaction rollback without introducing a third-party native addon or paid service.

The project pins Node.js 24.23.0. Its built-in node:sqlite API supports file-backed databases and configurable foreign-key/defensive settings, but the versioned documentation marks the API Stability 1.2 (release candidate). DatabaseSync operations execute synchronously.

## Decision

1. Use Node's built-in node:sqlite only in infrastructure/testing for file-backed repository integration tests.
2. Do not add a SQLite npm dependency, third-party native addon, C/C++/Rust source or external database service.
3. Keep one synchronous connection per test adapter instance and serialize transactions within that instance.
4. Use explicit transactions, savepoints, parameterized statements, foreign keys, unique constraints and append-only triggers.
5. Keep the adapter out of Nuxt server routes and production runtime wiring.
6. Do not treat this adapter or its tests as production persistence qualification.

## Consequences

The adapter can test actual SQLite constraints, file reopen, idempotency, allocation limits, rollback and append-only triggers. PR #23 adds independent worker-thread connections to exercise write-lock contention, but this does not establish process-level concurrency or production worker isolation. PR #24 adds a test-only sqlite.backup() snapshot/restore rehearsal with checksum and integrity validation. This does not qualify production backup/restore, encryption, key custody, crash recovery, offsite storage, production filesystem durability or API stability.

Any production proposal requires a new ADR, stable runtime assessment, worker/process isolation design, cross-process tests, migration and backup/restore rehearsal, independent application-security review and explicit owner/Committee authorization.
