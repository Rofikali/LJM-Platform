# ADR-0010: Governance authorities, retention review and public media controls

- Status: Partially accepted; operational details and legal review remain open
- Date: 2026-12-25
- Decision owner: LJM accountable data owner

## Context

LJM needs explicit organizational authority for contribution waivers, family/person verification, accounting operations, receipts, rate changes, retention and public media. These decisions must be reflected in server-enforced permissions and auditable workflows.

## Owner-approved authority decisions

- Superuser approves contribution waivers and write-offs. The original obligation, payment and receipt history is preserved.
- Secretary or President verifies family/person information before authoritative staff creation or material change. The verification actor, time, method/source category and outcome are recorded.
- Treasurer(s) lead payment confirmation and reconciliation. Secretary or President are the principal oversight authorities.
- Secretary or President are the authorized organizational roles for issuing, correcting and voiding receipts. Technical permission and account eligibility remain mandatory.
- Whole Committee approval is required before contribution-rate changes. Changes are prospective and preserve historical obligation snapshots.
- Current permissioned-operator scope is accounting-related work only, with individually granted permissions and resource scope.
- Conduct a retention review at least annually. Annual review is not automatic annual deletion.
- End-user restore/undelete is deferred and excluded from the current release.

## Recommended controls requiring further confirmation

- Treasurer initiates a payment reversal; a distinct Secretary or President account approves it. No self-approval.
- Receipt correction/void and the question of whether one office-holder can act alone need a documented approval threshold.
- Whole Committee quorum, voting threshold, minute/evidence format and effective-date notice remain to be defined.
- Secretary is recommended as first-line privacy/grievance contact; President is recommended as escalation authority. Publish only verified organization-controlled contact details, not personal contact details.
- Committee approval is recommended for identifiable public media; Secretary maintains the media permission, publication and removal register.

## Retention decision

Use category-specific retention schedules for family/person profiles, financial obligations/payments/receipts, committee approvals, audit/security logs, sessions, media/permission records and backups. At each annual review, classify records as retain, minimize/anonymize or delete, considering purpose, applicable law, accounting requirements, disputes, security needs and legal holds.

Do not automatically delete all records after one year. Do not delete financial evidence or audit history merely because a calendar year ends. Exact periods and deletion approval authority require qualified Indian legal/accounting review. Deletion must be previewed, reason-coded, dependency-checked and audited. Disaster-recovery backups are distinct from an end-user restore feature.

## Public content and media recommendation

Public content may include approved organization description/history, public activities/events, general public contact/location information, official notices and non-identifying premises/activity images.

Do not publish family rosters, private addresses/phone numbers, individual payment status, receipts, donor lists or contribution histories. Identifiable adult images require a documented permission basis where consent is relied upon. Identifiable images of children should be avoided by default; where genuinely necessary, obtain parent/guardian authorization and specific purpose review. Record asset, purpose, approver, permission basis, channels, date and removal route.

## Legal/privacy qualification

The DPDP Act, 2023 and DPDP Rules, 2025 have phased commencement. The organization must confirm the legal entity/organizational status, applicable Indian privacy and recordkeeping obligations, privacy notice, contact and retention periods with a qualified Indian legal/accounting professional before live data collection. This ADR is a product governance record, not legal advice.

## Consequences

- Role names do not automatically grant permissions; appointments and permission grants are separate and audited.
- Financial and organizational approval authority must be represented in workflow state and audit records, not merely described in UI text.
- No production personal-data collection or public identifiable media publication until open legal/privacy and consent decisions are resolved.
