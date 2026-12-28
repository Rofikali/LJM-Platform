# M3 — Domain and persistence test strategy

**Status:** Runtime schema and in-memory repository contracts are merged through PR #21; the test-only file-backed Node SQLite adapter is merged through PR #22. Exact-head CI #121 and post-merge main CI #122 passed. PR #23 worker-thread contention, scope, append-only and future-schema tests passed exact-head CI #130/docs #174 and post-merge main CI #131/docs #175. PR #24 snapshot/restore tests passed exact-head CI #133/docs #177 and post-merge main CI #134/docs #178. PR #25 worker-thread termination rollback/reopen passed exact-head CI #136/docs #180 and post-merge main CI #137/docs #181. PR #26 OS-process SIGKILL rollback/reopen tests passed exact-head CI #138/docs #182 and post-merge main CI #140/docs #184. PR #30 test-only schema v1-to-v2 migration, migration-history immutability, preflight rejection of invalid legacy scope relationships, and SQL-level insert guards passed exact-head CI #146/docs #190 and post-merge main CI #148/docs #192. PR #29 separate-process write contention/allocation serialization passed exact-head CI #152/docs #196 and post-merge main CI #154/docs #198 (89 tests across 12 files; 8 Playwright smoke tests). PR #34 simultaneous fresh-database bootstrap and schema-v1 migration tests across two independent OS processes passed exact-head CI #158/docs #202 and post-merge main CI #159/docs #203 (91 unit tests across 12 files; 8 Playwright smoke tests). PR #40 committed-WAL recovery after abrupt OS-process termination passed exact-head CI #173/docs #217 and post-merge main CI #174/docs #218 (92 unit tests across 12 files; 8 Playwright smoke tests). PR #43 adds a test-only integer-paise reconciliation control-total test across payments, allocations, unallocated credit, obligations, receipts and payment audit links. Production worker isolation, host/power-loss recovery, scheduled/encrypted backup, production migration and independent review remain outstanding.

## Domain invariant tests

- HOF input accepts exactly the six approved fields; unknown keys and dependent-person fields are rejected.
- Family member count is an integer >= 1; it never creates person rows.
- Family joining month is chargeable in full; prior months are not generated.
- Obligation key is unique by family/year/month; generation is idempotent.
- Contribution rate changes are prospective; historical snapshots remain unchanged.
- Money uses integer paise only; decimal rupees, NaN, Infinity, negative and unsafe integers are rejected.
- Payment amount is positive; methods are CASH or UPI only.
- Allocation totals cannot exceed confirmed payment; excess credit is explicit and not auto-carried to other months.
- Reversal references an existing payment/allocation, does not mutate original, and requires separate eligible approval.
- Receipt number is unique and remains reserved after void/correction.
- Expense tier, monthly aggregation, annual budget, anti-splitting, conflicts and approval matrix are evaluated server-side.
- Derived status is UNPAID/PARTIAL/PAID/OVERPAID; callers cannot set it.

## Repository contract tests

Run the same suite against every adapter: create/get/update/archive behavior and stable IDs; uniqueness and conflict handling; pagination and resource scoping; transaction rollback on injected failure; atomic payment + allocations + receipt + audit; idempotent retry and request-hash mismatch rejection; concurrent payment allocation and receipt-number reservation; append-only reversal and audit event history; schema version rejection and supported migration; backup manifest validation and restore reconciliation.

## Security and privacy tests

- Missing/expired identity, appointment, grant or MFA assurance fails closed.
- Actor, account category, role, grant and scope supplied by client are ignored/rejected.
- No self-approval or self-provisioning.
- Cross-family and cross-tenant IDOR attempts are denied.
- Public routes serialize only explicit public content; no family/HOF/payment/audit/governance data leaks.
- No secret or PII appears in logs, error messages, URLs or test snapshots.
- No DELETE route, hard-delete handler, masking job or backup-expiry scheduler is introduced.

## Fault injection and concurrency

Inject failure before and after each persistence operation and prove transaction rollback. Run concurrent duplicate idempotency requests and competing allocations; exactly one valid payment outcome must be recorded. Simulate process termination during commit and verify database recovery plus audit continuity.

## Implemented initial contract suite

The initial suite validates strict family/HOF, contribution policy, monthly obligation, payment/allocation, receipt issuance and minimized audit schemas. The in-memory reference adapter exercises scoped reads, stable IDs, family-period uniqueness, idempotency, allocation race rejection and rollback. The Node SQLite reference adapter adds file reopen/persistence, database uniqueness and foreign keys, transaction rollback and append-only trigger checks. Both remain test-only; neither qualifies production storage.

## SQLite qualification extension in PR #23

- Two independent `DatabaseSync` connections in separate Node worker threads contend for a write transaction; a competing payment must observe the committed allocation and fail rather than over-allocate the obligation.
- Resource-scope checks reject cross-scope family, obligation, payment and receipt operations.
- Append-only triggers are exercised for family, policy, obligation, payment, allocation, receipt and audit tables.
- A future schema version is rejected before journal-mode changes or schema creation; invalid busy-timeout values are rejected before opening the database.
- These remain non-production tests. They do not prove process-level deployment, crash recovery, backup/restore, or production worker isolation.

## SQLite snapshot/restore qualification in PR #24

- Snapshot operations share the adapter's serialized queue: a backup requested during an open write transaction starts only after that transaction commits, and later writes remain queued.
- The test adapter refuses same-file and existing-target destinations rather than overwriting source or existing files.
- A synthetic backup is hashed with SHA-256, checked with SQLite integrity_check and foreign_key_check, copied to a restore target, and reopened through the repository adapter.
- Restored synthetic family, policy, obligation, payment, receipt and audit records are compared with expected values.
- This is an isolated test rehearsal only. It does not establish encryption, key custody, offsite storage, backup scheduling, retention, restore-point objectives, recovery-time objectives, disaster recovery or production filesystem guarantees.

## Abrupt termination recovery qualification in PR #25

- A worker thread opens an independent SQLite connection, inserts a synthetic payment inside an uncommitted transaction and pauses while holding the write transaction.
- The test forcibly terminates the worker, reopens the database with a bounded busy timeout, and verifies the uncommitted payment, receipt and audit rows were not committed.
- SQLite integrity_check and foreign_key_check must pass after reopen.
- This is worker-thread termination evidence only. It does not simulate an OS-process kill, host crash, power loss, filesystem failure or production disaster-recovery event.

## OS-process termination recovery qualification in PR #26

- A separate Node child process opens an independent SQLite connection, inserts a synthetic payment inside an uncommitted transaction and pauses while the transaction remains open.
- The test sends SIGKILL to the child process, waits for the OS process exit, reopens the SQLite file and verifies that the uncommitted payment and dependent rows were not committed.
- SQLite integrity_check and foreign_key_check must pass after reopen.
- The SIGKILL test is skipped on Windows runners; CI validation uses the supported Linux runner. It does not simulate host restart, power loss, filesystem corruption, kernel failure, multi-host storage or a production disaster-recovery event.

## Reconciliation control totals in PR #43

- Seed two synthetic monthly obligations and two synthetic payments: one fully allocated payment and one payment with an unallocated credit balance.
- Reconcile total payments = total allocations + total unallocated credit using integer paise; verify aggregate obligation due and remaining balance.
- Check per-payment allocation/credit equality, no overallocated obligation, no cross-family/scope allocation, no unlinked receipt and no payment without a matching audit event.
- The expected synthetic control totals are ₹250.00 received, ₹200.00 allocated, ₹50.00 unallocated credit, ₹200.00 obligations and ₹0.00 remaining due.
- This is a test-only database query, not a production reconciliation service or independent CA reconciliation.

## SQLite write-failure qualification in PR #45 and PR #46

- PR #45 holds a write transaction from an independent SQLite connection while the test adapter uses a 25 ms busy timeout. The adapter fails at transaction acquisition, the repository callback is not entered, and no partial payment/receipt/audit state is written. Exact-head CI #183 and post-merge main CI #184 passed.
- PR #46 uses SQLite `PRAGMA max_page_count` on an in-memory test database to force `SQLITE_FULL`-class page-quota exhaustion. The multi-row transaction rolls back and original synthetic control totals remain unchanged. This is not physical disk-full or filesystem ENOSPC testing.
- PR #46 enables SQLite `PRAGMA query_only` on the test connection, attempts a payment write and verifies read-only rejection and unchanged synthetic control totals. This is not OS file permissions or a read-only mount test.
- PR #46 exact-head CI #185 and post-merge main CI #186 passed. All controls are confined to the test-only adapter; no production failover or fallback is implemented.

## Committed WAL recovery qualification in PR #40

- A child process opens the synthetic SQLite file, commits one synthetic payment while WAL mode is active, and deliberately keeps its connection open.
- The parent verifies that a non-empty -wal file exists, then terminates the child with SIGKILL before graceful close/checkpoint.
- A new adapter connection must recover the committed payment from the WAL; record counts, integrity_check and foreign_key_check must pass.
- This demonstrates same-host committed-WAL recovery after process termination on the CI filesystem only. Exact-head CI #173/docs #217 and post-merge main CI #174/docs #218 passed. It is not an OS/kernel crash, power-loss, storage-device failure or target-filesystem durability test.

## Concurrent startup and migration qualification in PR #34

- Two independent Node OS processes are released together to open the same new SQLite file; both must complete without duplicate or partial schema creation.
- Two independent Node OS processes are released together to open the same schema-v1 file; both must complete without replaying the migration.
- The final database must report schema version 2, exactly one migration-history row, preserved synthetic legacy rows, `integrity_check = ok` and no foreign-key violations.
- The adapter re-reads `PRAGMA user_version` after acquiring `BEGIN IMMEDIATE`; it only initializes a version-0 database and only applies the v1-to-v2 migration when the locked version is still 1.
- This is test-adapter concurrency evidence on the CI filesystem, not production multi-host or network-filesystem qualification.

## Cross-process contention qualification in PR #29

- One Node child process holds a SQLite write transaction after recording a synthetic payment.
- A second independent Node process attempts a competing payment against the same obligation while the first transaction remains open.
- The second process must not complete while the first write lock is held. After the first process commits, the contender must observe the committed allocation and reject the over-allocation.
- Reopening the database must show exactly one payment. This is process-level contention evidence for the test adapter, not a multi-instance production deployment qualification.

## Schema migration qualification in PR #30

- New temporary databases initialize at schema version 1 and migrate transactionally to version 2.
- The migration preflights existing obligations, payments, allocations and receipts for resource-scope consistency before applying any schema change.
- Migration version/name/time are recorded in an append-only schema_migrations table.
- SQL triggers reject cross-scope obligation, payment, allocation and receipt inserts even when callers bypass repository validation.
- A deliberately invalid legacy row causes the migration to roll back: user_version remains 1, migration metadata/triggers are absent, and the invalid row remains available for explicit remediation.
- This remains a test adapter migration only. It does not authorize production data migration or imply that the production schema/provider has been selected.

## Acceptance evidence

A future production persistence decision must attach exact-head CI, cross-process concurrency and worker-isolation evidence, migration dry-run, backup/restore rehearsal, reconciliation report, crash-recovery evidence and independent review findings. Passing unit tests alone is insufficient for production qualification.

## Physical filesystem fault qualification — planned, not executed

The SQLite `max_page_count` test is a database page-quota simulation, and `PRAGMA query_only` is a connection-level read-only simulation. Neither exercises OS filesystem ENOSPC, read-only mounts or filesystem permissions.

A separate campaign is specified in `docs/M3_FILESYSTEM_FAULT_QUALIFICATION_RUNBOOK.md`. It requires a dedicated synthetic integration harness and a disposable Linux loopback filesystem. The harness must prove fail-closed transaction behavior and unchanged integer-paise control totals after each fault. The campaign has not run; no physical filesystem reliability claim is made. CI remains limited to the existing SQLite-level simulations until a safe, reproducible harness and isolated environment are available.


### OS directory-permission denial (automated CI test)

A Linux-only, non-root test denies write access to the disposable SQLite test directory after seeding synthetic baseline records. It attempts the normal adapter write, requires an observable OS/SQLite read-only or permission failure, restores test-directory permissions, reopens the database and verifies unchanged row counts, integer-paise financial control totals, SQLite integrity and foreign keys. This is an OS filesystem permission test, not a read-only mount test. It is skipped on Windows and when the test process is root because root can bypass ordinary mode-bit denial. Passing CI does not qualify physical ENOSPC, mount semantics, target-host storage or production durability.


## OS directory-permission denial qualification in PR #49

- PR #49 merged as `fc670b2e87d45c30f1f98ccbad14fbf5f1203e6c`.
- Exact-head engineering CI #193 and documentation validation #230 passed. Post-merge engineering CI #194 and documentation validation #231 passed.
- The Linux/non-root integration test removes write permission from its disposable SQLite test directory, requires an observable adapter write failure, restores permissions, reopens the database, and verifies unchanged synthetic row counts, integer-paise financial control totals, `integrity_check = ok` and no foreign-key violations.
- The test is skipped on Windows and root execution. It demonstrates directory permission denial on the CI runner only; it does not qualify read-only mounts, physical ENOSPC, production filesystems or target-host durability. The disposable loopback campaign remains NOT RUN.


## Disposable filesystem fault harness — prepared, not executed

- Added `scripts/m3-filesystem-fault-harness.ts` with explicit campaign ID/root inputs, non-root enforcement, exact ext4 mount validation, campaign-marker validation and a fixed database path confined to that mount.
- Added manual-only `.github/workflows/m3-filesystem-fault-qualification.yml` to create a disposable 128 MiB ext4 loopback image and exercise baseline, physical ENOSPC, read-only remount, directory permission denial and post-fault reopen/control-total/integrity checks.
- The workflow has not been dispatched. Independent review of path confinement, fault semantics and exact-resource cleanup is required before execution. No physical ENOSPC or read-only-mount result is claimed.
- The harness is for the test-only SQLite adapter and synthetic fixtures only. It does not qualify production storage, target-host durability, power-loss behavior or disaster recovery.
