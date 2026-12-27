# M0 HOF field necessity and privacy assessment

**Status:** M0-E06 field-necessity/privacy acceptance is owner-reported COMPLETE (2026-12-27). Production collection remains separately gated; this assessment does not authorize data import.
**Decision reference:** GOV-08, `LJM-RES-2026-12-26`
**Data rule:** M0-E06 acceptance is owner-reported complete; synthetic fixtures only until separate production release gates pass.

## 1. Purpose and boundaries

The Head of Family (HOF) registry supports family-level contribution administration and limited organizational verification. It is not a public directory, member portal, household census or individual dependent registry.

The ratified whitelist is closed to additional fields:

- `hof_full_name`
- `family_id`
- `ward_or_para`
- `primary_phone`
- `family_member_count` — integer aggregate only
- `contribution_category`

Any new field, purpose, use, export or recipient requires a separate documented necessity, authority, privacy and retention review. No dependent names, individual dependent records, identity documents, photos, dates of birth, personal financial circumstances or arbitrary free-text notes are permitted by this baseline.

## 2. Field-by-field assessment

| Field | Purpose to validate | Classification | Proposed access | Minimization / validation | Open decision |
|---|---|---|---|---|---|
| `hof_full_name` | Identify the HOF for authorized family administration | Personal data; restricted | Explicitly permissioned staff with operational need | Store only one HOF name; avoid duplicate name copies and public display | Confirm necessity, correction route and retention |
| `family_id` | Stable internal family reference | Linkable identifier; restricted | Authorized staff; public use only if a separate non-linkable publication purpose is approved | System-generated, non-semantic, immutable; do not encode ward, phone, sequence meaning or personal details | Confirm generation and exposure policy |
| `ward_or_para` | Support jurisdiction and uniqueness checks | Potentially identifying location data; restricted | Verification roles and staff with explicit need | Use the least granular value that satisfies verification; do not store a street address | Confirm exact granularity and necessity |
| `primary_phone` | Operational contact with HOF | Personal/contact data; highly restricted | Only roles explicitly granted contact access | One number only; validate format; no public display; avoid logs/exports | Confirm necessity, consent/notice, change and masking process |
| `family_member_count` | Aggregate family-level count and annual review | Household-level personal information; restricted | Verification roles and staff with explicit need | Non-negative integer; no individual names or dependent rows | Accepted under M0-E06 as an aggregate-only integer; production purpose and notice remain required |
| `contribution_category` | Category used by contribution administration | Potentially sensitive inference depending on category design | Minimum authorized financial/administrative roles | Define neutral codes; do not encode religion, health, poverty, disability, caste, political view or other sensitive circumstance | Accepted under M0-E06 only as a neutral, non-sensitive operational code; define the permitted code set before any production collection |

**Important:** A field being ratified by the Committee does not prove that collection is necessary, proportionate, lawful or safe. `contribution_category` requires particular scrutiny. If the category reveals personal hardship or another sensitive circumstance, remove or redesign it rather than collecting explanatory details.

## 3. Verification workflow

1. Two designated Mahalla/Ward representatives perform onboarding jurisdiction and uniqueness checks and the annual pre-Ramadan aggregate-count review.
2. They should receive only the minimum data needed for that verification; do not create duplicate registers or take copies of unrelated identity documents.
3. Secretary or President remains the final authoritative verifier under the owner-confirmed rule.
4. Record verification outcome, date, role IDs and evidence reference. Do not put representatives' names, signatures or private notes in GitHub.
5. Corrections must preserve an audit trail: prior value access restricted; new value, reason, requester, verifier and timestamp recorded.
6. A failed or disputed verification is held for authorized review; it must not silently create a duplicate family or overwrite the existing record.

## 4. Access and disclosure matrix

| Actor | HOF identity | Phone | Ward/para | Member count | Contribution category | Public disclosure |
|---|---:|---:|---:|---:|---:|---|
| Public visitor | No | No | No | No | No | No HOF roster or individual contribution information |
| Mahalla/Ward verifier | Minimum required for assigned verification | Only if strictly needed and separately authorized | Yes, if needed | Yes, aggregate only | No by default | None |
| Secretary / President | Only through explicit approved operational scope | Only through explicit approved operational scope | Only through explicit approved operational scope | Only through explicit approved operational scope | Only through explicit approved operational scope | No automatic public disclosure |
| Treasurer | Only fields needed for financial administration | No by default | No by default | No by default | Only if required and approved | No |
| Data_Tech_Steward | No routine business access; synthetic data preferred | No routine access | No routine access | No routine access | No routine access | No |
| Audit_SubCommittee | Read-only, specifically scoped and minimized | Masked unless an approved audit need requires access | Minimized | Aggregate where possible | Masked unless necessary | No |

This is a policy target, not an implemented permission matrix. Every actual account requires an individual appointment and exact server-enforced permission/resource scope. Role titles alone grant nothing.

## 5. Required privacy notice and individual handling

Before production collection, the organization must approve a clear notice in appropriate languages explaining:

- The organization responsible for the registry and a verified contact route.
- Each field collected and its specific purpose.
- Who may access each field and when disclosure may occur.
- How to request correction and how identity/authority is verified.
- Retention and masking rules, including unresolved CA/legal review.
- How to raise a grievance and how confidentiality is handled.
- What information is not collected: no dependent roster, no HOF/contribution photos, and no public individual payment status.

Verified grievance route (owner-reported E04/E05, 2026-12-27): ljmcommitte@gmail.com and the locked grievance drop-box at Lokampur Jame Masjid Office, Lakhimpur, Assam 787031, Fridays post-Jumu'ah. Access is restricted to the Secretary/Grievance Officer; keep recovery details and complaint records private. Do not promise deletion where accounting, governance, legal-hold or audit duties may require preservation.

## 6. Retention and lifecycle dependencies

- Apply the final CA/legal-approved category matrix, not a guessed period.
- GOV-09 proposes HOF contact masking two years after archival/inactivity; the trigger, fields, exceptions and restoration implications remain subject to professional review.
- Preserve financial ledger integrity and historical transaction linkage when contact fields are masked.
- Do not mask identifiers automatically if doing so would break legally required audit trails; obtain a reviewed pseudonymization design.
- No automated masking, deletion, export purge or backup expiry is enabled.
- Any future disposition requires approved authority, scope validation, legal-hold check, tested recovery and immutable audit evidence.

## 7. Production-readiness checklist

- [ ] Each field has a documented necessity and specific purpose.
- [ ] `contribution_category` has been redesigned or justified without sensitive inference.
- [ ] Field-level access matrix is approved and translated into server-side authorization tests.
- [ ] Family ID is generated, non-semantic and not guessable.
- [ ] Input validation, duplicate detection and correction workflow are tested.
- [ ] Two-representative verification and Secretary/President final verification are operationally documented.
- [ ] Privacy notice and grievance route are approved and available before collection.
- [ ] Retention and legal-hold rules are accepted by qualified CA/legal reviewers.
- [ ] Audit logging excludes unnecessary PII and protects access to sensitive fields.
- [ ] Security review and independent acceptance are complete.

Owner reports the E06 field necessity/privacy acceptance complete. The remaining production-readiness checklist still governs notice, implemented access controls, validation, security and release; keep production collection disabled and use synthetic fixtures only.
