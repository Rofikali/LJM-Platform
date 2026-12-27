# M3 — Persistence threat and recovery requirements

**Status:** Design requirements only. No production storage, backup scheduler, restore job or data import is implemented.

## Threats and controls

| Threat | Required control / test |
|---|---|
| Duplicate payment on retry | Scoped idempotency key + canonical request hash + unique constraint; replay returns original result |
| Concurrent allocation overspend | Transactional conditional update/locking; race test proves total allocations never exceed payment or obligation constraints |
| Payment without audit | Same transaction for payment, allocation, receipt and audit; fault injection at every write boundary |
| Receipt number reuse | Database unique constraint; correction/void never releases number |
| Stale approval or changed authority | Re-check identity, appointment, grants, resource scope, conflicts and governance reference at commit |
| Unauthorized cross-family access | Server-derived scope; negative IDOR tests across every query and command |
| Private data in public response | Public DTO allowlist and serialization tests; public routes do not query private repositories |
| Corrupt or partial backup | Consistent snapshot/transaction boundary, checksums, manifest, restore verification |
| Malicious or mistaken restore | Restricted restore operator, isolated staging restore, explicit approval and post-restore reconciliation |
| Secret leakage | No secrets in logs, URLs, audit payloads, fixtures, screenshots or repository |
| Concurrent multi-instance JSON writes | JSON adapter explicitly single-process only; fail configuration if used in multi-instance mode |

## Backup manifest contract

A future backup manifest should record opaque backup ID, schema version, creation timestamp, source instance identifier, storage adapter/version, encrypted artifact reference, checksum algorithm/value, encryption key reference (never key material), record counts by aggregate, ledger totals, audit high-water mark, and restore-test status.

The manifest must not include names, phone numbers, raw records, secrets or storage credentials. Backups must be encrypted with separately controlled keys and access logged. Do not assume a checksum alone provides authenticity; protect manifest integrity and key custody.

## Recovery objectives

Do not invent RPO/RTO values. The system owner must set and approve service-specific recovery objectives after assessing operating hours, data-entry volume, acceptable re-entry and storage capabilities. Test against those approved targets.

Restore procedure: declare incident and freeze writes; preserve source storage and relevant logs as evidence; select a verified backup and validate checksum/signature and manifest; restore into an isolated environment, never directly over the only source; run schema validation, aggregate counts, receipt uniqueness, ledger reconciliation and audit continuity checks; obtain authorized acceptance before cutover; record restore operator, approver, timestamps, source/target versions and results; retain incident evidence under the approved schedule without automatic expiry.

## Prohibited until separately authorized

- Production import, real HOF/staff/financial data, live payment execution.
- Automated retention disposition, contact masking, deletion or backup expiry.
- Publicly accessible database or backup object.
- Unreviewed schema migration or destructive migration.
- Automatic production restore/cutover.
