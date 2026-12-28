# M3 SQLite candidate evaluation

**Status:** Test-only Node SQLite adapter, snapshot/restore harness, worker-thread termination and OS-process SIGKILL recovery tests merged through PRs #22–#26. Exact-head and post-merge CI/docs checks passed. PR #30 merged a test-only v1-to-v2 migration with resource-scope preflight, append-only migration history, SQL guard triggers and atomic rollback tests. Exact-head CI #146/docs #190 and post-merge main CI #148/docs #192 passed. PR #29 merged separate-process contention/allocation serialization tests; exact-head CI #152/docs #196 and post-merge main CI #154/docs #198 passed. PR #34 merged concurrent process startup and migration re-check tests; exact-head CI #158/docs #202 and post-merge main CI #159/docs #203 passed. PR #40 merged committed-WAL recovery after abrupt process termination; exact-head CI #173/docs #217 and post-merge main CI #174/docs #218 passed. PR #43–#44 merged synthetic integer-paise reconciliation tests; PR #45 merged same-host lock-timeout fail-closed coverage; PR #46 merged SQLite page-quota and query-only write-failure simulations. Exact-head and post-merge engineering CI passed for PRs #43–#46; PR #44 documentation validation passed. These simulations do not establish physical ENOSPC, OS read-only mount, target-filesystem or production durability. Non-production evaluation only; no production database or persistence technology is selected.

## Evaluation summary

| Candidate | License / delivery | Relevant behavior | M3 conclusion |
|---|---|---|---|
| Node built-in node:sqlite | Bundled with the pinned Node runtime; no additional npm dependency or native addon | File-backed SQLite; foreign-key constraints and defensive mode can be enabled; busy timeout is configurable. Node 24.23.0 marks the API Stability 1.2 (release candidate), and DatabaseSync is synchronous. | Selected only for a test-only file-backed reference adapter. Not approved for production. |
| sql.js | MIT; SQLite compiled to WebAssembly | The virtual database is held in memory; changes do not persist automatically. It imports and exports SQLite database files, which means persistence requires exporting the database image. | Suitable for browser/local/offline experiments, not selected for the server persistence adapter. |
| @sqlite.org/sqlite-wasm | Apache-2.0 official SQLite Wasm package | Official package documentation says Node.js is supported only for in-memory databases without persistence. OPFS persistence is available in browser workers and requires cross-origin isolation headers. | Suitable for browser-local storage experiments, not selected for server persistence. |
| better-sqlite3 / sqlite3 native addons | Third-party native bindings | Separate native addon/build chain and platform-specific deployment considerations. | Not selected; no native addon is introduced. |

## Test-only adapter decision

The test-only adapter uses Node 24.23.0's built-in node:sqlite API because it provides a file-backed SQLite implementation without adding an npm dependency or separate native addon. It is used only by Vitest integration tests and lives under infrastructure/testing.

The adapter uses:
- A single DatabaseSync connection and serialized transaction callbacks.
- BEGIN IMMEDIATE, rollback on failure and savepoints around multi-row payment insertion.
- WAL for file-backed tests and FULL synchronous mode.
- Foreign-key constraints, defensive mode, a configurable busy timeout and extension loading left disabled.
- STRICT tables, unique constraints, JSON payload validation and append-only triggers for policy, obligation, payment, allocation, receipt and audit records.
- Synthetic fixtures and temporary database files that are deleted after tests.

## Limitations and production blockers

Node's v24.23.0 documentation labels node:sqlite Stability 1.2 (release candidate). DatabaseSync operations execute synchronously, so a production service must not run unbounded database work on the main HTTP event loop. The test adapter's one-connection serialization does not establish cross-process concurrency or safe multi-instance deployment. PR #45's bounded lock-timeout test covers one same-host independent-writer contention case only. PR #46's SQLite max_page_count and query_only controls simulate database-level write rejection; they are not physical disk-full or OS read-only filesystem tests. PR #23 merged a test using two independent SQLite connections in separate Node worker threads to exercise the write lock and prove a competing allocation cannot overrun the obligation. PR #24 adds a test-only snapshot/restore rehearsal using Node's sqlite.backup() API, a SHA-256 manifest, PRAGMA integrity_check, PRAGMA foreign_key_check and repository-level record verification after restore. PR #25 verifies rollback after worker-thread termination. PR #26 merged a separate child-process SIGKILL test and verified rollback/integrity after reopen. PR #29 merged competing writes from two independent OS processes and confirmed the second payment cannot over-allocate after the first commits; exact-head CI #152/docs #196 and post-merge main CI #154/docs #198 passed. PR #34 tests simultaneous fresh-file initialization and v1-to-v2 migration by two independent OS processes, with one final migration-history row and database integrity checks. These tests do not qualify host-crash, power-loss, storage-corruption, multi-host deployment or production disaster recovery; the backup rehearsal is not a production backup policy.

Before any production consideration, a separate design and independent review must establish:
1. Worker/process isolation for synchronous database calls and a bounded request queue.
2. Cross-process locking, busy timeout, WAL checkpoint and crash-recovery behavior.
3. Schema migration, backup, restore and reconciliation procedures.
4. File permissions, encryption-at-rest requirements, key custody and secure operational backups.
5. Load limits, monitoring, failure handling and disaster-recovery objectives.
6. Stable runtime API support and explicit owner/Committee approval.
7. A real process-level contention and crash-recovery test in the target deployment environment, including process termination and host restart.
8. Encrypted/offsite backup handling, signed or otherwise trusted manifests, key custody, backup scheduling, restore-point objectives, recovery-time objectives and an independently witnessed restore rehearsal.

The current adapter is not imported by server routes, does not hold real family/financial data, and does not enable any production feature flag. It is a test harness, not a production database decision.

## Source references

- Node.js v24.23.0 SQLite API, including sqlite.backup(): https://nodejs.org/download/release/v24.23.0/docs/api/sqlite.html
- sql.js README: https://github.com/sql-js/sql.js/
- Official SQLite Wasm README: https://github.com/sqlite/sqlite-wasm
- @sqlite.org/sqlite-wasm package metadata and license: https://www.npmjs.com/package/@sqlite.org/sqlite-wasm
