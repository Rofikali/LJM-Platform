# Data retention and backup schedule

**Policy status:** GOV-09 was ratified on 2026-12-26 subject to qualified Indian Chartered Accountant and legal review. The durations below are conditional Committee baselines, not statements of universal statutory requirements. **No retention-driven deletion, contact masking, backup expiry or rotation capability is authorized or enabled.**

## 1. Conditional Committee baseline — not an executable schedule

| Record/copy | Committee baseline for professional review | Unresolved matters |
|---|---|---|
| Financial and contribution ledgers | Minimum 8 financial years | Applicable record classes, commencement event, longer holds and source evidence |
| Inactive/archived HOF | Proposed contact-field masking 2 years after archival/inactivity | Exact trigger, fields, reversibility, financial traceability and legal basis |
| Encrypted daily backups | Proposed 30-day lifecycle | Backup inventory, restore requirements, legal holds and secure destruction design |
| Encrypted monthly backups | Proposed 12-month lifecycle | Same review required |
| Annual audited encrypted snapshot | Proposed 8-year lifecycle | Audit scope, integrity, legal holds and secure destruction design |
| Receipts, vouchers, invoices, bank/UPI reconciliation, grievance, media consent, governance, access/security logs | No final duration adopted here | Category-specific period and trigger must be specified by qualified reviewers |

These are review inputs only. They must not be translated into automatic expiry, masking, deletion, purge, overwrite or rotation jobs. The schedule is not a maximum retention rule and does not displace longer legal, audit, dispute, investigation, claim or organizational preservation duties.

## 2. M0 technical boundary — mandatory

During M0 and until a separately approved later release:
- No delete-request or delete-execution permission key.
- No hard-delete endpoint, destructive migration, record-deletion UI or bulk-disposition tool.
- No automated record deletion, expiry, contact masking, export purge or backup expiry/rotation.
- No background job or administrator override that bypasses these prohibitions.
- `data.retention.review` is a read-only review permission only; it may inventory records, document categories, identify holds and prepare recommendations. It cannot change records, access grants or backup lifecycle.
- Financial corrections remain append-only linked reversals/adjustments. Preserve original transactions and evidence.
- Annual retention review is inventory and recommendation only; it is not an instruction to delete or mask.

## 3. Professional review required before a future disposition proposal

A qualified Indian CA and qualified Indian legal professional must separately review:
1. responsible legal/organizational entity and applicable record classes;
2. applicable statutory, contractual, tax, audit, limitation, dispute and claim obligations and commencement triggers;
3. ledger, receipt, expense, contribution, governance, HOF, grievance, media, security, access and backup categories;
4. minimum/maximum periods, longer retention, legal holds, investigation and dispute exceptions;
5. whether HOF contact fields may be masked while preserving accounting and governance integrity;
6. backup inventory, encryption, key custody, recovery, rotation and destruction evidence;
7. approval authority, execution scope, exception handling, notice and audit requirements.

Reconcile disagreements in a written issue log. A professional memorandum is not itself a Committee amendment; the Committee must formally adopt any revised schedule. Store full opinions and private evidence in restricted offline records. Public Git records only redacted status and evidence references.

## 4. No inferred deletion authority

No person or role has a current M0 permission to delete, mask or expire records or backups. Secretary/President authority over other organizational matters must not be interpreted as technical disposition authority. A future proposal requires, at minimum, accepted CA/legal advice, category-specific schedule, legal-hold and dependency controls, independent security review, recovery testing, separate Committee decision, explicit later-phase authorization and separately reviewed implementation. Until all gates are met, do not build or enable the capability.

## 5. Annual non-destructive review

The review may inventory record categories, systems, copies, exports and processors; identify purpose and evidence needs; check disputes/holds; assess access minimization; and recommend retain, restrict or archive. It must not perform destructive action. Record reviewer, date, scope, findings, recommendations and restricted evidence reference.

## 6. Current release status

GOV-09's CA/legal gate remains OPEN. No professional opinion is certified by this document. No automated deletion, contact masking, backup expiry/rotation, hard-delete endpoint or disposition permission may be enabled. M0 formal closure remains OPEN; M1 and production use remain gated.
