# ADR-0014: Node SQLite snapshot and restore test harness

- Status: Accepted and implemented for test-only evaluation through PR #24; not a production backup policy
- Date: 2026-12-27

## Context

The M3 Node SQLite reference adapter now exercises transactions, file reopen, SQL constraints, append-only triggers and independent worker-thread contention. A deterministic snapshot/restore test is needed to validate that a test database can be copied, checked and reopened without introducing a paid service, native addon or production backup scheduler.

Node.js v24.23.0 exposes sqlite.backup(sourceDb, path[, options]), which returns a Promise when the SQLite backup operation completes. The API is part of the node:sqlite module, which remains Stability 1.2 (release candidate).

## Decision

1. Use sqlite.backup() only in the non-production infrastructure/testing adapter.
2. Serialize backup operations through the same adapter queue as transactions. A requested snapshot waits for preceding writes to commit and later writes wait until the snapshot finishes.
3. Reject a backup destination equal to the source file and reject an already-existing target rather than overwriting either file.
4. Test a SHA-256 checksum, SQLite integrity_check, foreign_key_check, schema version and restored repository records.
5. Keep all fixtures synthetic and all backup/restore files temporary.
6. Do not implement backup scheduling, retention, encryption, offsite replication, deletion or production restore operations.

## Consequences and limitations

The test verifies a local file-level snapshot/restore path for this adapter and Node runtime. It does not establish encrypted backups, key custody, manifest authenticity, offsite storage, backup scheduling, RPO/RTO, cross-process consistency, disaster recovery or production filesystem durability.

Any production backup proposal requires a separate design, security/privacy/legal review, independent restore rehearsal and explicit owner/Committee authorization.
