# Backup and recovery

**Status:** Design requirements only. No production backup scheduler, restore job, retention-disposition operation or data import is implemented. Production qualification remains gated at M9.

## Scope and security
Back up data, private media, schema/application versions and manifest; exclude transient caches. Encrypt before off-host transfer; restrict access; keep credentials separate; never store backups in Git or web root. Log backup creation, authorized access, verification and restore attempts. Do not implement backup deletion, expiry or rotation until a separate category-specific policy, qualified review and explicit authorization permit it.

## Consistency
Backup at a consistent write boundary: pause/drain writes or use a snapshot/journal protocol. Copying JSON files independently during a payment can produce an inconsistent snapshot.

## Manifest
Include backup ID, timestamp, app/schema version, file list, byte sizes, SHA-256 checksums and completion state. Checksums provide integrity evidence, not encryption.

## Restore
Select authorized backup; verify manifest/checksums; restore to isolated clean environment; validate schema; check IDs, family links, obligation uniqueness, payment totals, receipt uniqueness and audit references; compare record counts/control totals; run smoke and authorization tests; obtain owner approval before cutover; record result.

## Recovery objectives
RPO/RTO, backup frequency and retention must be explicitly approved by the organization; engineering must not invent targets. Test restore periodically and after schema changes. Record exact source/target versions, artifact checksum, operator, approver, timestamps, reconciliation results and latest successful restore evidence.

## Failure-class distinction
A process kill is not an OS crash, power-loss or storage-device failure test. Production qualification must separately test transaction rollback, OS/kernel crash or forced VM reset, controlled power-loss/storage fault in a disposable synthetic environment, and representative target-filesystem durability. Never conduct destructive fault injection against production data. See `M3_PRODUCTION_QUALIFICATION_PLAN.md` for the evidence matrix and gates.
