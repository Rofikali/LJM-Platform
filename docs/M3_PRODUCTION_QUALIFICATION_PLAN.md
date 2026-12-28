# M3 — Production persistence qualification plan

**Status:** Proposed design and evidence plan only. This document does not select or approve production storage, authorize production data, or implement operational controls. Existing Node SQLite adapters remain test-only.

## 1. Release boundary

Qualification must assess the exact runtime, SQLite engine/build, operating system, kernel, filesystem, storage device, deployment topology, backup process and operator procedures. A green unit suite or process-kill test on GitHub-hosted CI does not prove host power-loss durability, storage-controller behavior, multi-host coordination or production backup recoverability.

No real family/HOF/staff/financial records, production credentials, live payment execution, production import/deployment, automated retention disposition, contact masking or backup expiry is permitted.

## 2. Qualification matrix

| Area | Required evidence | Acceptance criterion | Current state |
|---|---|---|---|
| Runtime identity | Exact Node, SQLite library/engine, OS/kernel, build flags and lockfile | Reproducible pinned environment; dependency/license/security review | Test runtime only |
| Atomicity | Fault injection at payment, allocation, receipt and audit write boundaries | All related records commit together or none do | Test adapter only |
| Concurrency | Independent processes/connections contend on allocations, receipts, obligations, idempotency and migrations | No over-allocation, duplicate receipt, lost update or duplicate outcome | Same-host CI tests only |
| Lock behavior | Long transactions, busy timeout/retry, lock contention and process termination | Bounded observable failures; safe idempotent retry; no weakened fallback | PR #45 same-host 25 ms busy-timeout fail-closed test passed; production topology unqualified |
| Crash recovery | Process crash, OS/kernel crash, VM reset and controlled power-loss/storage fault | Integrity and ledger invariants survive representative target conditions | Process termination only: PR #26 uncommitted rollback and PR #40 committed-WAL recovery on CI; OS/power-loss not tested |
| Filesystem durability | Target filesystem, mount options, sync semantics, device cache and power-loss protection assumptions | Platform supports documented durability requirements; tests confirm behavior | Not qualified |
| Backup consistency | Snapshot under representative read/write load and transaction boundaries | Consistent artifact; authenticated manifest and checksum verify | Test snapshot only |
| Restore | Isolated clean restore, schema/integrity checks and independent financial reconciliation | Zero unexplained difference; explicit acceptance before cutover | Production drill absent |
| Migration | Versioned preflight, dry run, atomic/recoverable migration, rollback and restore rehearsal | IDs, receipts, allocations, policy snapshots and audit history preserved | Test-only v1→v2 |
| Access and secrets | Least privilege, encryption, key custody, rotation and access audit | No unauthorized host access; no secrets in repo/logs/backups | Design only |
| Operations | Disk-full, read-only filesystem, corruption, lock and backup failure behavior | Fail closed, alert safely, documented escalation | PR #46 SQLite max_page_count and query_only simulations passed; physical ENOSPC, OS read-only mount/permissions, production alerts and escalation remain unqualified |
| Independent review | Schema, adapter, threat model, deployment and evidence review | No unresolved critical/high findings before go/no-go | Outstanding |

## 3. Required campaigns

### Q1 — Transaction fault injection
Use synthetic fixtures. Inject failure before and after each step: validate idempotency hash; reserve receipt number; insert payment; insert allocations; append audit event; commit. Reopen storage after each failure. Prove no partial state is visible. Same-key/same-hash retry returns the original result; same key with a different hash is rejected.

### Q2 — Multi-process contention
Use independent OS processes and database connections, not only promises or worker threads. Cover allocation, receipt reservation, obligation creation, idempotent replay, migration and concurrent startup. Record process count, iterations, seed, runtime, engine, filesystem, busy configuration and outcomes. Prove no lost update, over-allocation, duplicate receipt/migration or silent timeout. Do not infer multi-host safety from same-host processes.

### Q3 — Crash and power-loss classes
Test separately: application exception; process termination during an uncommitted transaction; OS/kernel crash or forced VM reset; controlled power removal or equivalent storage fault; storage device/controller failure. Only use disposable synthetic environments and explicit safety controls. Record journaling/synchronous settings, device cache and power-loss protection assumptions, procedure, logs, integrity results and financial control totals. Never run destructive fault injection against production or personal data. A process kill is not a power-loss test.

### Q4 — Backup and restore
Create a consistent backup artifact and manifest containing opaque backup ID, schema/application/runtime versions, timestamp, source instance, adapter, checksum algorithm/value, authenticated manifest/signature reference, encrypted artifact reference, aggregate counts, ledger control totals, audit high-water mark and restore-test status. Do not include names, phone numbers, raw records, secrets or key material. Restore to an isolated clean environment, never over the only source. Validate authenticity, integrity, schema, foreign keys, obligation uniqueness, payment/allocation totals, receipt uniqueness, audit continuity and aggregate control totals. Independently reconcile source and target. Record operator, approver, artifacts, versions, results and discrepancies.

### Q5 — Migration and rollback
Require versioned preconditions/postconditions, read-only preflight, dry-run report, verified pre-migration backup, restore rehearsal, stable ID/receipt/policy/allocation/governance/audit preservation, interrupted-migration tests, invalid legacy-row tests, future-version rejection, independent count and financial reconciliation, and a rollback/forward-recovery plan that never destroys the only recoverable copy. Production migration requires exact source/target versions, artifact checksums, operator, approver, maintenance window and recovery path to be approved.

## 4. Fail-closed operations

Fail closed on unknown schema versions, failed integrity checks, missing keys, invalid permissions, corrupt manifests, unsupported filesystem configuration or unresolved migration state. Never silently fall back to JSON, memory, a second database file or weakened synchronous settings. Disk-full, read-only filesystem, permission denial, lock timeout and backup failure must be observable without PII/secrets in logs.

## 5. Evidence packet

Record exact commit, lockfile hash, runtime/engine build, OS/kernel/filesystem/mount/storage topology, commands, parameters, seed, run count, timestamps, exit codes, sanitized logs, integrity/foreign-key results, financial control totals, backup/restore evidence, known limitations and corrective actions. Keep reviewer identity and restricted reports offline; publish only approved redacted status. Never commit real records, backups, credentials or private reports.

## 6. Gate sequence

1. Owner confirms deployment constraints and target platform; no production data.
2. Accept a candidate-selection ADR; compare SQLite single-instance and PostgreSQL only if measured needs justify it.
3. Independent reviewer assesses adapter, schema, authorization integration, migration, backup and operations.
4. Complete Q1–Q5 on representative non-production infrastructure.
5. Obtain explicit owner/Committee authorization and required qualified CA/legal review before real data or financial operations.
6. Go/no-go requires all release gates, no unresolved critical/high findings, verified restore, rollback rehearsal, operator training and explicit human approval.

A green CI run, engineering agent or merged documentation PR cannot substitute for these approvals.

## 7. Open blockers

Production topology/filesystem and database candidate are not selected; host/OS/power-loss durability evidence is absent; production backup encryption, key custody, restore drill and RPO/RTO are not approved; production migration/reconciliation and independent security review are outstanding; owner/Committee authorization for production persistence/data is outstanding. Until closed, SQLite remains test-only and production flags remain false.
