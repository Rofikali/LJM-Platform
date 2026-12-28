# M3 runtime domain and repository contracts

**Status:** Runtime contracts and test-only Node SQLite reference adapters merged through PRs #21–#26. PR #25 worker-thread termination and PR #26 OS-process termination recovery tests passed exact-head and post-merge CI/docs checks. PR #30 merged a test-only v1-to-v2 schema migration with preflight validation and SQL-level scope guards; exact-head CI #146/docs #190 and post-merge main CI #148/docs #192 passed. PR #29 merged separate-process contention/allocation serialization tests; exact-head CI #152/docs #196 and post-merge main CI #154/docs #198 passed. PR #34 merged re-reads of `PRAGMA user_version` inside the SQLite write-lock transaction so concurrent processes cannot replay v1 bootstrap DDL over a v2 schema or apply the same v1-to-v2 migration twice; exact-head CI #158/docs #202 and post-merge main CI #159/docs #203 passed. PR #40 merged a committed-WAL recovery test after abrupt process termination; exact-head CI #173/docs #217 and post-merge main CI #174/docs #218 passed (92 unit tests across 12 files; 8 Playwright smoke tests). It does not qualify power-loss durability. All data remains synthetic and none of these adapters is a production data service.

## Implemented runtime schemas

- Family: wraps the existing exact six-field HOF whitelist with family join date, active/archive state, verification reference, actor and UTC audit timestamps. Archive metadata must be complete; no person roster is created.
- Contribution policy: positive integer-paise amount, effective calendar month, Committee decision reference, approving actor, reason code and optional superseded policy ID.
- Monthly obligation: one family/year/month, positive integer-paise expected amount, policy ID snapshot, resource scope and creation audit metadata.
- Payment: positive integer-paise amount, CASH or UPI only, received/recorded UTC instants, actor, scoped idempotency key, canonical request hash, unique obligation allocations and explicit unallocated credit. Allocations plus credit must equal the payment amount.
- Receipt: immutable issuance fact with a unique non-reusable receipt number, payment reference and issuance actor/time. Correction or void must be a separate append-only audited event; this slice adds no receipt transition API.
- Audit event: actor, action, target, time, reason, authority, correlation and resource scope. The changedFields array contains field names only; raw before/after values and PII snapshots are rejected.

Unknown properties are rejected at every schema boundary. Monetary values are safe integer paise. Obligation periods are explicit calendar year/month values, not inferred from server timezone. A family joining month is chargeable in full; earlier months are rejected.

## Application ports

The application boundary now defines scoped repository contracts for families, contribution policies, obligations, payments, receipts and audit events. TransactionManager exposes one runInTransaction callback whose infrastructure implementation must commit every write or roll all writes back. Payment idempotency is scoped by resource scope, actor, command type and request key; a repeated key with a different request hash is rejected.

## Test-only reference adapter

The infrastructure/testing adapter is intentionally process-local and non-durable. It serializes transactions within one process, clones state before a transaction, commits the clone only after successful completion and discards it on failure. Contract tests cover:

- Stable family IDs, exact resource-scope reads and cursor pagination.
- Unique family/year/month obligations and unique receipt numbers.
- Family, policy, obligation and payment reference checks.
- Idempotent replay and request-hash mismatch rejection.
- Allocation limits under competing concurrent writes.
- Append-only audit insertion and defensive copies.
- Atomic rollback of payment, receipt and audit writes after injected failure.

This adapter exists to test port semantics. It is not safe for multiple instances, has no durability, backup, encryption or recovery, and is not connected to Nuxt server routes. It must never be used as production persistence.

## Test-only SQLite reference adapter

A second test adapter uses Node's built-in node:sqlite API against a temporary file. It exercises file reopen/persistence, foreign-key constraints, unique constraints, idempotency, allocation limits, transaction rollback, transaction-handle expiry and database triggers that reject update/delete attempts against immutable ledger/audit/receipt records. It uses one synchronous connection with serialized transactions, WAL for file-backed tests, FULL synchronous mode, a busy timeout, foreign-key enforcement, defensive mode and extension loading left disabled.

The adapter merged through PR #22 is not wired into Nuxt server routes. PR #34's startup qualification exercises two independent OS processes concurrently opening a fresh file and a v1 file; the bootstrap and migration re-check schema version only after acquiring `BEGIN IMMEDIATE`. Node 24.23.0 documents node:sqlite as Stability 1.2 (release candidate), and DatabaseSync operations are synchronous. This creates an event-loop blocking concern and prevents treating the adapter as a production-ready service. PR #23 merged test-only independent-connection worker-thread contention, resource-scope checks, complete append-only trigger coverage and future-schema rejection before file mutation. PR #24 merged a serialized test-only snapshot operation and a restore rehearsal using a checksum, SQLite integrity check and foreign-key check. PR #25 terminates a worker thread during an uncommitted write and verifies rollback/integrity after reopen. PR #26 merged the test-only SIGKILL of a separate OS process during an uncommitted write, followed by database reopen and rollback/integrity checks. PR #40 commits a synthetic payment in WAL mode, kills the owning process before graceful close, then reopens and verifies that the committed payment and database integrity survive. PR #29 merged two independent OS processes contending for a write transaction and verified that the competing payment cannot over-allocate an obligation after the first process commits. These tests do not establish production worker/process architecture, multi-instance deployment, host or power-loss recovery, scheduled/encrypted backups, disaster recovery, cross-host durability or production filesystem guarantees.

## Explicitly not implemented

- A production durable database adapter or production database selection.
- Production authentication, staff sessions, account provisioning or production permission grants.
- Server-side payment, receipt issuance, expense or family write APIs.
- Live payment execution, bank/UPI integration or production data import.
- Receipt correction/void workflow, payment reversal persistence or financial reconciliation service.
- Backup scheduler, restore automation, retention disposition, contact masking or deletion.
- Production deployment.

## Remaining M3 gates

1. Qualify production worker/process isolation, multi-host locking, target-filesystem durability, host/power-loss recovery and API-stability strategy.
2. Prove durable backup/restore, crash recovery, migration and reconciliation behavior before any production qualification.
3. Obtain independent application-security review of M1/M2/M3 and remediate findings.
4. Obtain explicit owner/Committee authorization before any production identity, storage, real records or live financial write path.

Neither test adapter nor passing unit/integration tests constitute production qualification or an independent security audit.
