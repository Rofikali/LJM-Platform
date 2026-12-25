# Roles and access control

Status: Owner-approved authority and login-boundary decisions; detailed operational grants and reversal/void dual-control rules remain subject to M0 approval.

## Authentication eligibility — owner-approved

**Only these four account categories may authenticate to LJM:**
- **superuser** — the owner-designated primary system administrator.
- **admin** — an administrator explicitly appointed by the owner or an authorized superuser.
- **treasurer** — a financial operator explicitly appointed and granted financial permissions.
- **permissioned operator** — an individual account explicitly granted one or more narrowly scoped operational permissions.

No other category may sign in. In particular:
- There is no member login, family login, family-admin login, viewer login, auditor login, public-user login, or public self-registration.
- Family members and family representatives do not receive credentials or authenticated portal access.
- A person who needs to perform work must be appointed to one of the four eligible account categories and receive explicit permissions and scope.
- A public visitor may browse only approved public website pages and content. Public browsing does not create an account or session.
- A public-facing “Sign in” link, if present, leads only to the restricted staff/operator authentication entry point. It is not an invitation to register.

## Roles and separation of authority

- **superuser:** system governance, bootstrap, security configuration and appointment/revocation of admins, treasurers and permissioned operators. Financial permissions are not inherited.
- **admin:** only the administrative operations explicitly granted to that account; global scope is not implied by the role name.
- **treasurer:** financial operations explicitly granted, such as payment recording, reconciliation and receipt issuance. No automatic system or role administration.
- **permissioned operator:** narrowly scoped permissions such as families.create, persons.update or payments.record, limited to the resources/families required.

Role grants capability; resource scope further limits access. No self-assigned roles, self-registration, or self-granted privileges.

## Permission vocabulary

system.manage; users.read/create/update/suspend; roles.read/assign; families.read/create/update/archive; persons.read/create/update/deactivate; family_access.manage; obligations.read/generate; payments.read/record/reverse/reconcile; receipts.read/issue/void; reports.read/export; audit.read; settings.manage; backups.manage.

A permission is effective only when explicitly granted to an eligible authenticated account and constrained by its assigned scope.

## Baseline

- Superuser: system governance and appointment permissions; financial permissions separately granted.
- Admin: explicitly granted administrative operations; no automatic financial authority.
- Treasurer: explicitly granted financial operations; no automatic system/role administration.
- Permissioned operator: only named permissions and assigned resource/family scope.
- No member, family-admin, viewer, auditor or public-user application role may authenticate.

## Mandatory request checks

Authenticate an eligible active account; validate account/session; check exact permission; verify assigned resource/family scope; verify target belongs to scope; validate state transition; audit the mutation. Never trust familyId or role supplied by the client. Prevent IDOR/BOLA and privilege escalation. Deny by default.

## Owner-approved authority model

- The initial owner-designated primary system administrator is the accountable system operator and data owner.
- This administrator may appoint additional administrators and treasurers, and may authorize permissioned operators.
- System administration and financial operations are separate permission domains. A system administrator does not automatically become a treasurer or financial approver.
- Each appointment must identify the person/account, eligible category, exact permissions, scope, grantor, effective time and review/revocation path; all grants and changes are audited.
- No public self-registration or self-granting of privileged roles.

## Separation of duties

The owner-approved separation between system administration and financial authority is mandatory. Role combinations and dual approval for reversals, receipt voids, role elevation and backup export remain M0 decisions. Where dual approval is required, the second approver must be a distinct account; one person cannot approve the same action twice.

## Field-level visibility classes

1. **Public content:** approved organization information and approved public gallery media.
2. **Restricted operational data:** family/person records and internal contact details, visible only to eligible authenticated accounts with the relevant permission and scope.
3. **Restricted financial data:** obligations, paid/unpaid/partial status, payment amounts, receipts, bank/UPI references and reconciliation details; visible only to eligible authenticated accounts with explicit financial permissions and scope.
4. **Security/audit data:** role grants, access events, audit events, private notes and security configuration; visible only to specifically authorized eligible accounts.

There is no member/viewer account class. Do not publish individual names, images, addresses, contact details, family rosters, payment status or receipts by default. Any proposed public disclosure requires a separately approved purpose, exact field allowlist, notice/consent or organizational authority, and removal process. Public payment-status disclosure is not enabled.

## Enforcement requirements

- Enforce authentication eligibility, permissions and field-level projections in server APIs; do not fetch private fields and merely hide them in the UI.
- Deny by default. Missing permission or missing scope means no access.
- List, detail, search, export, image/media and report endpoints must apply the same scope and field filters.
- Never treat a hidden button, route middleware, obscure URL or client-supplied role/family ID as authorization.
- Audit privileged mutations, permission grants/revocations, financial actions and changes to public visibility.
- Public experiences must not reveal private records through counts, search suggestions, error messages, URLs, metadata, cached responses or image paths.
