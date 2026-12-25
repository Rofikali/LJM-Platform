# Roles and access control

Status: Owner-approved privileged-only authentication and governance role boundaries. Named staff appointments, exact permission grants and some dual-control workflows remain M0 items.

## Authentication eligibility

Only four account categories may authenticate: superuser, admin, treasurer and permissioned operator. No member, family, family-admin, viewer, auditor or public-user login; no public self-registration. Public visitors browse approved public pages without an account. Family/person records do not create accounts or access rights.

## Authority matrix

| Operation | Authorized role / boundary |
|---|---|
| System configuration and privileged account appointment/revocation | Superuser; admin only if separately granted |
| Contribution waiver/write-off approval | Superuser only |
| Verify family/person information | Secretary or President |
| Create/update family/person records | Eligible staff with explicit permission; record prior verification by Secretary or President |
| Accounting operations by delegated operators | Treasurer or permissioned operator with explicit accounting-only permission and scope |
| Record/confirm received payment | Treasurer with payments.record/confirm and scope; Secretary/President oversight |
| Reconcile cash/UPI/bank records | Treasurer with payments.reconcile; Secretary/President oversight |
| Initiate payment reversal | Treasurer with payments.reverse.request |
| Approve payment reversal | Recommended distinct Secretary or President account; final dual-control workflow to be confirmed |
| Issue/correct/void receipts | Secretary or President with explicit receipt permissions |
| Change contribution rate | Whole Committee approval; staff configures only after approval evidence is recorded |
| Export financial/member data | Explicit export permission, minimum scope and audit |
| Publish identifiable public media | Committee-approved release/permission basis; Secretary maintains approval record |

An office title alone does not grant a technical permission. Each person must have an eligible account, explicit permission, appropriate scope and active appointment. If Secretary or President does not have an eligible account, an eligible operator may execute only a documented decision within granted permissions; never use shared credentials.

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

system.manage; users.read/create/update/suspend; roles.read/assign; families.read/create/update/archive; persons.read/create/update/deactivate; obligations.read/generate; payments.read/record/confirm/reconcile/reversal.request/reversal.approve; receipts.read/issue/correct/void; reports.read/export; audit.read; settings.manage; backups.manage; data.retention.review; data.delete.request; data.delete.approve.

## Mandatory request checks

Authenticate active eligible account; validate session; check exact permission; verify resource scope; verify target belongs to scope; validate state transition; audit mutation. Never trust client-supplied role, permission, familyId or approver identity. Deny by default; prevent IDOR/BOLA and privilege escalation.

## Financial and governance controls

- Superuser approves waivers/write-offs; preserve original obligation and payment history.
- Treasurer leads payment recording and reconciliation; Secretary or President provide oversight.
- Reversal requests and approvals should use distinct accounts; no actor approves their own reversal.
- Secretary or President issue/correct/void receipts; receipt numbers are unique and never reused.
- Rate changes require Whole Committee approval evidence and prospective effective date.
- System administration does not imply financial authority; Treasurer does not imply system/role administration.
- Audit role grants, approvals, financial operations, receipt actions, deletion and public-media publication.

## Field-level visibility

Public visitors see approved organizational content only. Family/person details, addresses, contacts, family links, payment status, amounts, receipts, references and audit data are restricted to eligible staff with exact permissions and scope. No public directory or payment-status badge.

## Retention and deletion

Annual review is required. Retain records where legal/accounting/dispute/security requirements or continuing purpose requires it. Deletion must be permission-gated, category-aware, previewed, reason-coded and audited; protect linked financial/audit evidence where retention is required. Restore is deferred and unavailable in the current release.

## Enforcement

Enforce authentication eligibility, permissions, scope and field projection in server APIs. Apply identical scope checks to list, detail, search, export, media and reports. UI hiding is not authorization. Public endpoints, caches, metadata and errors must not leak private records.
