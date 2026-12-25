# Backup and recovery

Status: Operational design required; implementation begins M2 and is release-gated at M9.

## Scope and security
Back up data, private media, schema/application versions and manifest; exclude transient caches. Encrypt before off-host transfer; restrict access; keep credentials separate; never store backups in Git or web root. Log create/access/restore/delete.

## Consistency
Backup at a consistent write boundary: pause/drain writes or use a snapshot/journal protocol. Copying JSON files independently during a payment can produce an inconsistent snapshot.

## Manifest
Include backup ID, timestamp, app/schema version, file list, byte sizes, SHA-256 checksums and completion state. Checksums provide integrity evidence, not encryption.

## Restore
Select authorized backup; verify manifest/checksums; restore to isolated clean environment; validate schema; check IDs, family links, obligation uniqueness, payment totals, receipt uniqueness and audit references; compare record counts/control totals; run smoke and authorization tests; obtain owner approval before cutover; record result.

## Recovery objectives
RPO/RTO and retention must be approved by organization. Test restore periodically and after schema changes. Record latest successful restore evidence.
