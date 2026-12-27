# M3 ADR — Persistence selection and migration boundary

**Status:** Proposed. No production database has been selected or provisioned.

## Context

The application has concurrent privileged operators and financial records. Payment, allocation, receipt numbering and audit evidence must commit atomically. JSON files are useful for local synthetic fixtures but are not a safe production multi-admin database. A process-local mutex cannot coordinate multiple workers or hosts.

## Decision

1. Keep storage behind repository ports and a transaction boundary.
2. Permit JSON only as a local, single-process, synthetic prototype adapter. It is not production approved.
3. Evaluate SQLite as the minimum transactional candidate for a controlled single-instance deployment; require WAL/locking behavior, durability, backup consistency, restore testing and concurrent-write tests to be demonstrated.
4. Do not select PostgreSQL by default. Reconsider it if measured multi-instance/high-concurrency requirements, managed operations or availability needs exceed a single-instance SQLite design.
5. Do not implement a production adapter until independent application-security review, data classification, operational ownership and explicit owner/Committee approval are recorded.
6. Never use a public web root, Git-tracked file, browser storage or Cloudflare static asset bucket as the authoritative financial database.

## Required qualification before selection

Compare candidate databases on atomic commit/rollback for payment + allocation + receipt + audit; uniqueness and idempotency enforcement; concurrent approvals and allocation races; crash consistency and durability; encryption-at-rest and key custody options; least-privilege access, patching and auditability; backup consistency, restore time and tested point-in-time recovery; data location, privacy terms, operational cost and exit/export; single-instance versus multi-instance deployment constraints.

## Migration contract

Any later migration must freeze writes and take a verified backup; run a read-only dry-run mapping source IDs and schema versions; preserve stable IDs, timestamps, receipt numbers, policy snapshots, allocations, governance references and audit ordering; verify counts, totals, per-family balances, per-period totals, receipt uniqueness and audit-chain/checksum evidence; reconcile source and target independently with zero unexplained difference; run restore and rollback rehearsals before cutover; record approval, operator, artifact checksum, start/end and outcome; and keep the source read-only until acceptance.

## Consequences

This decision avoids premature infrastructure and prevents a JSON prototype from being mistaken for a production-grade ledger. SQLite is a candidate, not an approval. No cloud database, credentials, schema migration or production data import is authorized by this ADR.
