# Roles and access control

Status: Owner-approved initial authority model; detailed operational grants and reversal/void dual-control rules remain subject to M0 approval.

## Roles
- super_admin: system governance, bootstrap and appointment of additional administrators/treasurers; must not implicitly receive financial approval authority merely by being a system administrator.
- admin: approved family/person operations and reports.
- treasurer: record/reconcile payments and receipts.
- family_admin: update permitted profile details and approved family invitations within own family.
- member: read permitted family data, obligations, payments and receipts.
- viewer: explicit read-only scope.

Use permissions plus family-scoped FamilyAccess. Role grants capability; FamilyAccess scopes records. No self-assigned roles or public privilege-granting registration.

## Permission vocabulary
system.manage; users.read/create/update/suspend; roles.read/assign; families.read/create/update/archive; persons.read/create/update/deactivate; family_access.manage; obligations.read/generate; payments.read/record/reverse/reconcile; receipts.read/issue/void; reports.read/export; audit.read; settings.manage; backups.manage.

## Baseline
Super Admin: system.manage, user/role administration, security configuration and operator appointment; strong authentication and audit. Financial permissions are granted separately and explicitly, not inherited automatically.
Admin: family/person operations, approved invitations and reports; no unreviewed payment reversal or audit mutation.
Treasurer: payments, reconciliation, receipts and financial reports; no role administration.
Family Admin: permitted updates/invitations for assigned family; no global reports or payment recording by default.
Member: own authorized family and account settings.
Viewer: explicit read-only scope.

## Mandatory request checks
Authenticate; check account/session; check permission; verify family scope; verify target belongs to scope; validate state transition; audit mutation. Never trust familyId supplied by client. Prevent IDOR/BOLA and privilege escalation. Use non-enumerating denials where appropriate.

## Owner-approved authority model
- The initial owner-designated primary system administrator is the accountable system operator and data owner.
- This administrator may appoint additional administrators and treasurers.
- System administration and financial operations are separate permission domains. A system administrator does not automatically become a treasurer or financial approver.
- Each appointment must identify the person/account, role, scope, grantor, effective time and review/revocation path; all grants and changes are audited.
- No public self-registration or self-granting of privileged roles.

## Separation of duties
The owner-approved separation between system administration and financial authority is mandatory. Role combinations and dual approval for reversals, receipt voids, role elevation and backup export remain M0 decisions. Where dual approval is required, the second approver must be a distinct account; one person cannot approve the same action twice.
