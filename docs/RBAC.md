# Roles and access control

Status: Proposed baseline; final authority and separation-of-duties rules require M0 approval.

## Roles
- super_admin: system governance and bootstrap.
- admin: approved family/person operations and reports.
- treasurer: record/reconcile payments and receipts.
- family_admin: update permitted profile details and approved family invitations within own family.
- member: read permitted family data, obligations, payments and receipts.
- viewer: explicit read-only scope.

Use permissions plus family-scoped FamilyAccess. Role grants capability; FamilyAccess scopes records. No self-assigned roles or public privilege-granting registration.

## Permission vocabulary
system.manage; users.read/create/update/suspend; roles.read/assign; families.read/create/update/archive; persons.read/create/update/deactivate; family_access.manage; obligations.read/generate; payments.read/record/reverse/reconcile; receipts.read/issue/void; reports.read/export; audit.read; settings.manage; backups.manage.

## Baseline
Super Admin: all capabilities with strong authentication and audit.
Admin: family/person operations, approved invitations and reports; no unreviewed payment reversal or audit mutation.
Treasurer: payments, reconciliation, receipts and financial reports; no role administration.
Family Admin: permitted updates/invitations for assigned family; no global reports or payment recording by default.
Member: own authorized family and account settings.
Viewer: explicit read-only scope.

## Mandatory request checks
Authenticate; check account/session; check permission; verify family scope; verify target belongs to scope; validate state transition; audit mutation. Never trust familyId supplied by client. Prevent IDOR/BOLA and privilege escalation. Use non-enumerating denials where appropriate.

## Separation of duties
Role combinations and dual approval for reversals, receipt voids, role elevation and backup export must be approved in M0.
