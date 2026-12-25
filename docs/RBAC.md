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


## Owner-proposed access model: least privilege and read-only viewers

All create, update, modify, delete/archive, approval, payment, receipt, export and settings operations require an authenticated account with the exact permission for that operation and the applicable resource scope. There is no blanket "member can edit" capability.

- **Primary superuser / system administrator:** manages system configuration, security, user and role administration, and appointment/revocation of operators. Financial permissions remain separate and must be explicitly granted.
- **Admin:** can perform only the CRUD and management actions explicitly granted to that account. Global scope is not implied by the role label.
- **Permissioned operator:** receives narrowly scoped permissions (for example, families.create, persons.update, payments.record) and only the family/region/resource scope required.
- **Treasurer/collector:** financial operations only where explicitly granted; no automatic system or role administration.
- **Member/family account:** read-only access to its own authorized family records by default. Any profile self-service edit must be a separately granted, field-limited permission.
- **Viewer/auditor:** read-only access to explicitly assigned records and fields; no create, update, delete, payment, receipt-void, role, settings, or export permission unless a separate export permission is granted.
- **Anonymous public visitor:** can read only the approved public website and explicitly published public records. No account or private API access.

### Field-level visibility classes

1. **Public content:** approved organization information and approved public gallery media.
2. **Public directory (optional, off by default):** only records explicitly approved for publication. Candidate fields: display name, approved image, and broad locality/area. Exact residential address and phone number are excluded by default.
3. **Authenticated viewer/member fields:** only the fields explicitly authorized for the viewer's assigned scope. Payment status (paid, unpaid, partially paid) is financial personal information and is not public by default.
4. **Restricted administrative/financial fields:** exact address/contact, full family roster, obligation ledger, payment amount, receipts, bank/UPI references, audit events and private notes. Visible only to explicitly permissioned roles.

Public publication of a person's name, image, locality, or payment status requires a documented purpose and appropriate notice/consent or organizational approval. A public payment-status badge must not be enabled by default. Prefer aggregate, non-identifying public collection summaries where public transparency is needed.

### Enforcement requirements

- Enforce permissions and field-level projections in server APIs; do not fetch private fields and merely hide them in the UI.
- Deny by default. Missing permission or missing scope means no access.
- List, detail, search, export, image/media and report endpoints must apply the same scope and field filters.
- Never treat a hidden button, route middleware, obscure URL or client-supplied role/family ID as authorization.
- Audit privileged mutations, permission grants/revocations, financial actions and changes to public visibility.
- Public and viewer experiences must not reveal private records through counts, search suggestions, error messages, URLs, metadata, cached responses or image paths.
