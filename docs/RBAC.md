# Roles and access control

Status: Owner-approved privileged-only authentication and governance authority boundaries. Individual appointment records and exact permission grants remain private M0 requirements.

## Authentication eligibility

Only four account categories may authenticate: superuser, admin, treasurer and permissioned operator. No member, family, family-admin, viewer, auditor or public-user login; no public self-registration. Public visitors browse approved public pages without an account. Family/person records do not create accounts or access rights.

## Authority matrix

| Operation | Authorized role / boundary |
|---|---|
| System configuration and privileged account appointment/revocation | Superuser; admin only if separately granted |
| Contribution waiver/write-off approval | Superuser only |
| Verify family/person information | Secretary or President |
| Create/update family/person records | Eligible staff with explicit permission; record prior verification by Secretary or President |
| Daily expense recording oversight, cheque signing and bill-payment authorization | Secretary or President within formal committee resolution and bank mandate; technical execution requires explicit permission and audit |
| Accounting operations by delegated operators | Treasurer or permissioned operator with explicit accounting-only permission and scope |
| Record/confirm received contribution payment | Treasurer with payments.record/confirm and scope |
| Reconcile cash/UPI/bank records | Treasurer with payments.reconcile; Secretary/President oversight |
| Initiate payment reversal | Treasurer with payments.reverse.request |
| Approve payment reversal | Secretary or President, separately from initiator; no self-approval |
| Issue/correct/void receipts | Secretary or President; either may independently correct or void with explicit permission, reason and audit |
| Change contribution rate | Whole Committee approval; staff configures only after approval evidence is recorded |
| Permanent deletion of eligible records | Whole Committee or Secretary/President only within formally approved delegation and retention policy |
| Privacy/grievance contact | Secretary, President or specifically designated person |
| Approve public photographs | Secretary or President; documented consent/permission and publication scope required |
| Export financial/member data | Explicit export permission, minimum scope and audit |

An office title alone does not grant a technical permission. Each person must have an eligible account, explicit permission, appropriate scope and active appointment. Election, hiring or Board/Whole Committee appointment may establish an office or engagement, but the appointment instrument, term and delegated powers must be recorded. If an office-holder does not have an eligible account, an eligible operator may execute only a documented decision within granted permissions; never use shared credentials.

## Named appointments

The owner has identified the office-holders for the private appointment register: Secretary and President. Their names are deliberately excluded from this public repository. Keep the name-to-office mapping, appointment evidence, terms and exact permission grants in an access-restricted register. Do not grant technical permissions or infer cheque-signing authority from an office title.

## Treasurer and permissioned-operator boundary

For the current phase, permissioned operators are limited to accounting-related tasks. Example grants, individually assigned:
- payments.read
- payments.record
- payments.confirm
- payments.reconcile
- receipts.read
- reports.financial.read

Do not implicitly grant reversal approval, receipt void, role assignment, system management, settings management or unrestricted export. Record each appointment and scope in a private register.

## Permission vocabulary

system.manage; users.read/create/update/suspend; roles.read/assign; families.read/create/update/archive; persons.read/create/update/deactivate; obligations.read/generate; payments.read/record/confirm/reconcile/reversal.request/reversal.approve; expenses.read/record; bills.read/record/approve/pay; cheques.prepare/sign; receipts.read/issue/correct/void; reports.read/export; audit.read; settings.manage; backups.manage; data.retention.review; data.delete.request; data.delete.approve; media.read/approve/publish/remove.

## Mandatory request checks

Authenticate active eligible account; validate session; check exact permission; verify resource scope; verify target belongs to scope; validate state transition; audit mutation. Never trust client-supplied role, permission, familyId or approver identity. Deny by default; prevent IDOR/BOLA and privilege escalation.

## Financial and governance controls

- Superuser approves waivers/write-offs; preserve original obligation and payment history.
- Treasurer leads contribution payment recording and reconciliation; Secretary or President provide oversight.
- A payment reversal requires a separate Secretary or President approval; the initiator cannot approve their own reversal.
- Secretary or President may independently issue/correct/void receipts, subject to explicit permission; preserve original receipt, reason, actor and timestamp.
- Daily expense, cheque and bill-payment actions must match formal committee resolutions and the bank's current signatory mandate. Do not infer cheque-signing authority from application role.
- Rate changes require Whole Committee approval evidence and prospective effective date.
- Permanent deletion requires Whole Committee or Secretary/President authority within a documented delegation, category schedule and legal-hold check.
- Public photographs require Secretary or President final approval and documented consent/permission basis.
- System administration does not imply financial authority; Treasurer does not imply system/role administration.
- Audit role grants, approvals, financial operations, receipt actions, deletion and public-media publication.

## Field-level visibility

Public visitors see approved organizational content only. Family/person details, addresses, contacts, family links, payment status, amounts, receipts, references and audit data are restricted to eligible staff with exact permissions and scope. No public directory or payment-status badge.

## Retention and deletion

Annual review is required; this is not automatic annual deletion. Retain records where legal/accounting/dispute/security requirements or continuing purpose requires it. Deletion must be permission-gated, category-aware, previewed, reason-coded and audited. The approving authority is Whole Committee or Secretary/President under a formally documented delegation. Restore is deferred and unavailable in the current release.

## Enforcement

Enforce authentication eligibility, permissions, scope and field projection in server APIs. Apply identical scope checks to list, detail, search, export, media and reports. UI hiding is not authorization. Public endpoints, caches, metadata and errors must not leak private records.
