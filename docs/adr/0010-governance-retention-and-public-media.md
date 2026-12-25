# ADR-0010: Governance authorities, retention review and public media controls

- Status: Partially accepted; operational details and legal review remain open
- Date: 2026-12-25
- Decision owner: LJM accountable data owner

## Context

LJM needs explicit organizational authority for contribution waivers, family/person verification, accounting operations, receipts, rate changes, retention, privacy contact and public media. These decisions must be reflected in server-enforced permissions and auditable workflows.

## Owner-approved authority decisions

- Superuser approves contribution waivers and write-offs. The original obligation, payment and receipt history is preserved.
- Secretary or President verifies family/person information before authoritative staff creation or material change.
- Treasurer(s) lead contribution payment confirmation and reconciliation. Secretary or President are the principal oversight authorities.
- A payment reversal requires separate approval by Secretary or President. The initiator cannot approve their own reversal.
- Secretary or President may independently issue, correct and void receipts, with explicit permissions and an immutable reasoned audit trail.
- Secretary or President provide daily-expense and bill-payment oversight within documented authority. Supported payment methods are cash and UPI only; cheque workflows are excluded.
- Expense actions use granular prepare/record/submit/review/approve/execute/reconcile permissions. Committee-reserved matters require a separate recorded Committee decision; technical permission alone is insufficient.
- Whole Committee approval is required before contribution-rate changes. Changes are prospective and preserve historical obligation snapshots.
- Whole Committee quorum and voting threshold apply; their numeric values and procedure must be recorded in governing committee rules before implementation.
- Current permissioned-operator scope is accounting-related work only, with individually granted permissions and resource scope.
- Appointments may be established through election, hiring or Board/Whole Committee appointment as appropriate to governing rules. Appointment and technical permission grant are separate.
- Conduct a retention review at least annually. Annual review is not automatic annual deletion.
- Permanent deletion may be approved by Whole Committee or Secretary/President within a formally approved delegation, subject to retention schedules and legal holds.
- End-user restore/undelete is deferred and excluded from the current release.
- Secretary, President or a specifically designated person may serve as the official privacy/grievance contact.
- Secretary or President has final approval authority for public photographs. Publication requires documented consent/permission appropriate to the subject and purpose.

## Private appointment register

The owner has identified the current office-holders as Secretary and President in the private appointment register. Personal names are intentionally excluded from this public repository. The appointment route, supporting instrument, term/effective dates and exact delegated permissions must still be recorded privately. Do not infer bank-signatory or application permissions from office title alone.

## Operating procedures still required

- Expense preparation/recording, review, authorization limits and supporting voucher rules.
- Expense preparation/recording/review/approval/execution/reconciliation, cash/UPI evidence, permitted categories and amount limits. Cheque-signing and cheque workflows are excluded.
- Payment reversal partial/full cases, evidence and emergency procedure.
- Receipt numbering, correction/void reason codes and audit.
- Whole Committee quorum, voting threshold, notice, minutes and effective-date procedure. Committee-reserved decisions must arise from a Committee meeting or documented Committee group discussion; exact numeric rules remain unspecified.
- Deletion delegation by category, approval evidence, legal holds and backup expiry.
- Privacy/grievance intake, official contact channel and response procedure.
- Photograph consent wording, authorized guardian verification where relevant, permitted channels, withdrawal and removal.

## Retention decision

Exact category-specific retention periods have not been specified. Do not invent fixed durations or automate deletion. Until formally approved after qualified legal/accounting review, use minimisation, restricted access, purpose limitation, legal-hold protection and annual review.

Use category-specific retention schedules for family/person profiles, financial obligations/payments/receipts, committee approvals, audit/security logs, sessions, media/permission records and backups. At each annual review, classify records as retain, minimize/anonymize or delete, considering purpose, applicable law, accounting requirements, disputes, security needs and legal holds.

Do not automatically delete all records after one year. Do not delete financial evidence or audit history merely because a calendar year ends. Exact periods and deletion approval delegation require qualified Indian legal/accounting review. Deletion must be previewed, reason-coded, dependency-checked and audited. Disaster-recovery backups are distinct from an end-user restore feature.

## Public content and media

Provisional recommendation: use a minimal public-content allowlist, publish only organization-level information and approved activities/notices, prefer non-identifying imagery, require documented purpose/channel-specific permission for identifiable people, avoid identifiable children's imagery by default, and provide withdrawal/removal controls. Recommended interim privacy routing is Secretary first-line and President escalation, pending formal designation and an official organization-controlled channel.

Public content may include approved organization description/history, public activities/events, general public contact/location information and official notices. Avoid family rosters, private addresses/phone numbers, individual payment status, receipts, donor lists or contribution histories.

Secretary or President provides final approval for public photographs. Record the image asset, purpose, permission/consent basis and evidence reference, approving office-holder, approval date, permitted channels, review/expiry date if relevant, and removal/withdrawal route. Avoid identifiable images of children by default; where genuinely necessary, obtain specific parent/guardian authorization and apply heightened review. Keep consent evidence and personal details out of the public repository.

## Legal/privacy qualification

The DPDP Act, 2023 and DPDP Rules, 2025 have phased commencement. Confirm provisions in force at launch, the responsible legal/organizational entity, and applicable Indian privacy and recordkeeping obligations with a qualified Indian legal/accounting professional. This ADR is a product governance record, not legal advice.

## Consequences

- Role names do not automatically grant technical permissions; appointments and permission grants are separate and audited.
- Financial and organizational approval authority must be represented in workflow state and audit records, not merely described in UI text.
- No production personal-data collection or public identifiable media publication until open legal/privacy and consent decisions are resolved.
