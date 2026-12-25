# JSON storage adapter

Status: Prototype-only. Not approved for production concurrent multi-admin use. Storage design is a later milestone, not M1 implementation.

## Runtime layout
storage/data/{users,families,committee-terms,delegations,contribution-policies,obligations,payments,reversals,receipts,expenses,governance-decisions,audit-events}.json; storage/media/private/; storage/backups/; storage/manifests/. Runtime storage is excluded from Git and outside public root.

The initial family aggregate contains HOF name, only approved necessary HOF details and family-member count. There is no default persons.json roster or family-access/member-account store.

## Required behavior
Repository ports defined outside infrastructure; schemaVersion; runtime validation; stable IDs and uniqueness checks; serialized write queue; atomic temp write + fsync + rename where supported; recovery journal/aggregate transaction for payment+audit; least privilege; backpressure; backup and restore; no paths returned to clients.

## Retention and deletion
Retain records by default; no automatic deletion or expiry. Deletion requires explicit Committee, Secretary or President instruction, authority/scope/reason checks, legal-hold and mandatory-retention checks, explicit technical permission and audit evidence. No destructive bulk deletion until later approved gates.

## Concurrency boundary
Process-local mutex coordinates only one process. It does not coordinate multiple Node workers, containers or hosts. JSON mode is single-instance controlled pilot only. Do not assume network filesystem locking semantics.

## Migration
Implement repository contract tests first. SQLite adapter must pass the same suite. Migration preserves IDs, timestamps, payment references, receipt numbers, governance references, audit order and checksums. Dry-run, count and financial reconciliation, backup, cutover and rollback rehearsal required.

## Exit gate
Use only synthetic or explicitly approved limited pilot data with one instance and tested recovery. SQLite or stronger transactional persistence is required before production multi-admin financial operations.
