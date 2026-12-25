# ADR-0009: Privileged-only authentication

- Status: Accepted
- Date: 2026-12-25
- Decision owner: LJM accountable data owner / primary system administrator

## Context

LJM maintains internal family/person records and financial operations. The owner clarified that family members and ordinary viewers must not have accounts or sign-in access. A public website is still required, but public browsing is distinct from authenticated access.

## Decision

Only four account categories are eligible to authenticate:
1. Superuser
2. Admin
3. Treasurer
4. Permissioned operator

All accounts must be explicitly appointed/created through an authorized administrative process, be active, and receive only the permissions and resource scope required for their duties.

There is no member, family-admin, family, viewer, auditor or public-user login. There is no public self-registration, member registration, or family invitation flow that creates a member login. Family/person records are maintained internally by authorized staff; inclusion in a record does not grant credentials.

The public website remains anonymously browseable for approved public content. Any Sign in entry is exclusively for the four eligible staff/operator categories and must not offer registration.

## Authorization consequences

Authentication eligibility is a server-side allowlist, not a client-side display rule. The server must reject inactive accounts and every account category outside the four eligible categories. Every request must then pass exact permission and resource-scope checks. A successful login does not imply blanket access.

System administration and financial authority remain separate. Superuser status alone does not grant treasurer/payment/reversal/receipt permissions.

## Consequences and safeguards

- No member portal or authenticated family experience is in scope.
- UI routes, API endpoints, exports, search, media and reports must enforce the same eligibility, permission and scope checks.
- No public endpoint may disclose private family, contact or financial information.
- Staff account provisioning, identity verification, MFA/session policy, recovery and deprovisioning remain M0/M1 design requirements.
- Tests must prove that disallowed account categories cannot authenticate and that eligible roles cannot exceed their grants.

## Rejected alternatives

- Member/family self-registration or member accounts: rejected.
- Read-only viewer/auditor accounts: rejected as login categories; any review must be performed by an explicitly permissioned operator account with scoped read permissions.
- Anonymous public access to private APIs: rejected.
