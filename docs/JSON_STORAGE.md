# JSON storage adapter

Status: Prototype-only. Not approved for production concurrent multi-admin use.

## Runtime layout
storage/data/{users,families,persons,family-access,contribution-policies,obligations,payments,reversals,receipts,audit-events}.json; storage/media/private/; storage/backups/; storage/manifests/. Runtime storage is excluded from Git and outside public root.

## Required behavior
Repository ports defined outside infrastructure; schemaVersion; runtime validation; stable IDs and uniqueness checks; serialized write queue; atomic temp write + fsync + rename where supported; recovery journal/aggregate transaction for payment+audit; least privilege; backpressure; backup and restore; no paths returned to clients.

## Concurrency boundary
Process-local mutex coordinates only one process. It does not coordinate multiple Node workers, containers or hosts. JSON mode is single-instance controlled pilot only. Do not assume network filesystem locking semantics.

## Migration
Implement repository contract tests first. SQLite adapter must pass same suite. Migration preserves IDs, timestamps, payment references, receipt numbers, audit order and checksums. Dry-run, count and financial reconciliation, backup, cutover and rollback rehearsal required.

## Exit gate
Use only synthetic or explicitly approved limited pilot data with one instance and tested recovery. SQLite or stronger transactional persistence is required before production multi-admin financial operations.
