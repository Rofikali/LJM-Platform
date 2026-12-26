# Data retention and backup schedule

**Policy status:** GOV-09 ratified on 2026-12-26, strictly subject to qualified Indian Chartered Accountant and legal review. Eight financial years is an adopted baseline proposal, not a universal statutory assertion. All automated deletion, HOF contact masking and backup expiry remain DISABLED.

## 1. Adopted conditional schedule

| Record/copy | Committee-adopted treatment | Activation status |
|---|---|---|
| Financial and contribution ledgers | minimum 8 financial years | Subject to CA/legal review; no automated expiry |
| Inactive/archived HOF | Archive; contact PII masking after 2 years from archival | Disabled pending CA/legal review, trigger/authority definition and privacy validation |
| Encrypted daily backups | 30-day schedule | Expiry/rotation disabled |
| Encrypted monthly backups | 12-month schedule | Expiry/rotation disabled |
| Annual audited encrypted snapshot | 8-year schedule | Destructive lifecycle disabled pending review |

The schedule is not a maximum retention rule and does not displace longer legal, audit, dispute, investigation or organizational preservation duties. Qualified reviewers must map each record category to applicable Indian requirements, commencement event, minimum/maximum period, limitation/dispute holds and masking constraints.

## 2. Governing principles

- Retain records by default. No automatic record deletion or expiry.
- Annual review is a review, not an automatic deletion event.
- Financial corrections use append-only linked adjustments/reversals; never delete original transactions.
- Legal holds, disputes, investigations, claims, audit requirements and mandatory retention duties block destructive treatment.
- Prefer archive, access restriction or minimization where deletion/masking is not yet approved.
- Backups are a separate recovery control; rotation destroys copies and is therefore disabled until the release gate is met.
- No automated contact masking or live-record deletion is enabled.

## 3. Mandatory CA/legal release gate

Before any retention duration, masking operation or backup expiry is implemented, record qualified Indian CA and legal review covering:
1. responsible legal/organizational entity and applicable record classes;
2. applicable statutory/contractual/limitation rules and commencement triggers;
3. ledger, receipt, expense, contribution, governance, HOF, grievance, media, security and backup categories;
4. minimum/maximum periods, tax/audit/dispute/claim/legal-hold exclusions;
5. whether and when HOF contact data may be masked while preserving accounting integrity;
6. backup inventory, encryption, key custody, rotation, restore tests and deletion evidence;
7. approval authority, execution scope, exception handling and audit trail.

The review reference and approved schedule must be stored in restricted governance records; public Git records only a redacted status/reference.

## 4. Explicit deletion authority and technical boundary

Any future deletion or destructive masking requires an explicit instruction by the Committee, Secretary or President within formally approved delegation, exact record scope, reason, dependency analysis, legal-hold check, separate technical permission and immutable audit evidence. No automatic bulk deletion, backup expiry or unattended masking. This schedule does not enable such capabilities.

## 5. Annual review

Inventory record categories, systems, copies, exports and processors; identify purpose and legal duty; check disputes/holds; recommend retain, restrict, archive, minimize or deletion; obtain the required authority; document outcome. Do not equate annual review with deletion.

## 6. M0 and release status

GOV-09 ratification is complete but its CA/legal gate is OPEN. No auto-delete, contact masking, backup expiry/rotation or hard-delete endpoint may be enabled. M0 formal closure remains open until qualified review and all other closure evidence are complete. Production data and M1 implementation remain gated.
