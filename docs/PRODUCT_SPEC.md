# Product specification

**Status:** Product direction and governance boundaries recorded. GOV-01 through GOV-09 were ratified under `LJM-RES-2026-12-26`. M0 formal closure is recorded COMPLETE by owner-reported E01–E08 offline acceptance and E08 Committee decision effective 2026-12-27. M1 non-production foundation is authorized; production use remains gated.

## 1. Purpose

LJM (Lokampur Jame Masjid) manages family-level records, privileged staff access, family contributions, receipts, collection and expense reports, public organizational information and auditable administration.

## 2. Ratified owner and Committee direction

- Family is the contribution unit; ₹100 per family per applicable month; January–December calendar year.
- Obligation history begins in the family's joining month; no earlier-month back-billing.
- Unpaid contributions carry forward indefinitely until paid or formally waived; no interest, late fee, compounding or penalty by default.
- Initial HOF whitelist: `hof_full_name`, `family_id`, `ward_or_para`, `primary_phone`, integer `family_member_count`, `contribution_category`. No dependent roster. Field necessity and sensitivity acceptance remain required before production collection.
- Only Superuser, Admin, Treasurer and explicitly permissioned Operator accounts may log in. No member/family login, public registration or member portal.
- Current Committee authority continues until a successor Committee formally takes over; preserve historical decisions and authority periods.
- Committee, specifically designated teams and explicitly authorized persons may decide only within documented delegation. Whole-Committee-reserved matters cannot be delegated away.
- Retain records by default. GOV-09 retention durations are conditional baselines subject to qualified Indian CA/legal review. Under M0, no delete permission, hard-delete endpoint, destructive migration, deletion UI, automated deletion, contact masking, export purge or backup-expiry/rotation job may be implemented or enabled.
- Superuser approves contribution waivers/write-offs under the ratified governance design; this is not disposition authority.
- Secretary or President verifies family/HOF information before authoritative creation or material change.
- Treasurer records contributions/expenses and reconciles; expense approval follows the ratified tiered matrix below.
- Standard payment reversal requires separate approval by President OR Secretary; no self-approval. Treasurer records the approved adjustment and may execute an approved original-source refund within 7 working days.
- Secretary or President may issue, correct and void receipts with explicit permission and audit.
- Cash and UPI only; cheque workflows excluded.
- Public visitors can browse approved public content without an account.

## 3. Ratified expense authority — GOV-01/GOV-02

| Tier | Amount/category | Organizational authority |
|---|---|---|
| Category A routine/utilities | Aggregate maximum ₹5,000 per calendar month within Committee-approved annual budget | Treasurer may independently approve |
| Category B1 | ₹5,001–₹10,000 | President OR Secretary approval with Treasurer countersign |
| Category B2 | ₹10,001–₹25,000 | President AND Secretary jointly approve plus Treasurer verification |
| Category C | Above ₹25,000 | Formal Committee resolution |
| Emergency | Up to ₹25,000 per incident | President AND Secretary jointly authorize; record within 24 hours as EMERGENCY_OVERRIDE and submit to next Committee meeting for ratification |

Anti-splitting and conflict-of-interest prohibitions apply. Organizational authority and explicit scoped technical permission are separate requirements. No permission is activated by this specification.

## 4. Roles and authentication

Only Superuser, Admin, Treasurer and explicitly permissioned Operator accounts authenticate. System administration and financial authority are separate. Office titles do not automatically grant technical permissions. The organizational role IDs are President, Secretary, Treasurer, Data_Tech_Steward and two-member Audit_SubCommittee; these are governance designations, not extra login categories. No shared accounts or Auditor login.

Record appointments, delegations, effective dates, exact grants, scope and revocation in private restricted registers; do not publish personal names or appointment evidence in this public repository. M0-E03 is owner-reported COMPLETE (2026-12-27); private evidence remains offline under restricted register `LJM-REG-2026-01`.

## 5. Product surfaces and scope

Public pages: Home, About, Activities, Gallery, Contact, Privacy, Terms and restricted staff Sign in.
Private staff console (future scope): dashboard, families/HOF, family contributions, obligations, payments, expenses, bills, receipts, reports, users, roles, governance decisions, audit and settings.

No member portal, member directory or authenticated family experience.

## 6. Core workflows — future implementation only

Privileged staff access → authorized staff creates/verifies a family/HOF record → family obligations generated → Treasurer records/confirms and reconciles contributions → authorized Secretary/President receipt action → separately approved reversal when required → cash/UPI expense workflow under ratified authority → permission-scoped reports → annual non-destructive retention review.

Any future record disposition is outside M0 and requires accepted qualified CA/legal advice, a category-specific Committee-approved schedule, legal-hold/dependency controls, independent security review, recovery testing and separate later-phase authorization.

## 7. Retention, privacy and publication

Retain records by default; no automatic deletion or expiry. GOV-09 is conditional on qualified Indian CA/legal review and is not a universal statutory assertion. M0 prohibits delete permissions, hard-delete endpoints, destructive migrations, deletion UI, automated deletion, contact masking, export purge and backup-expiry/rotation jobs.

Public content follows the approved allowlist. No public family roster, individual contribution status, amounts, receipts or donor history. No photos for HOF registry/contributions. Identifiable event/directory photos require explicit written/recorded consent for a specific purpose and channel; remove from LJM-controlled active/public channels within 48 hours after a verified request. Do not promise third-party copies/caches removal.

Secretary is the designated Grievance Officer under GOV-06. Acknowledge within 3 working days and target resolution within 15 working days. Verified grievance channels (owner-reported 2026-12-27): `ljmcommitte@gmail.com`; locked drop-box at Lokampur Jame Masjid Office, Lakhimpur, Assam 787031, Fridays post-Jumu'ah. Access is restricted to the Secretary/Grievance Officer and approved custody procedure.

## 8. M0 closure and later milestone gates

M0 formal closure requires accepted evidence for:
1. Qualified Indian CA review of GOV-09.
2. Qualified Indian legal review of GOV-09 and applicable privacy/recordkeeping obligations.
3. Private appointment/delegation instruments, terms, conflicts and exact individual permission/resource scopes.
4. M0-E04 mailbox verification is owner-reported complete (2026-12-27); keep custody/recovery evidence offline.
5. M0-E05 physical grievance desk inspection is owner-reported complete (2026-12-27); re-verify after custodian/location changes.
6. HOF field necessity/privacy acceptance, especially `contribution_category`.
7. Build-specific application security tests and independent competent review.
8. Formal Committee M0 closure decision after the preceding evidence is accepted or justified not-applicable.

Until then: synthetic fixtures only; no production data, payment execution, permission activation, M1 scaffold or production deployment. M1 may begin only after formal M0 closure and separate explicit Committee authorization.

## 9. Out of scope initially

Payment gateway and automatic UPI settlement; public family/HOF directory; public payment data; member/family login; public registration; end-user restore/undelete; individual family-member roster; native apps; microservices, Kubernetes, Redis, AI features, C/C++/Rust/native modules; multi-instance JSON persistence.
