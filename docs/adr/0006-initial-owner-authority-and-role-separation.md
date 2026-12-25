# ADR-0006: Initial owner authority and separation of system and financial roles

- Status: Accepted
- Date: 2026-12-25
- Decision authority: Explicit owner approval in project conversation

## Context

LJM needs an accountable initial operator who can administer the system and appoint additional trusted operators. System administration and handling family contributions are different risk domains and must not be coupled by default.

## Decision

1. The owner designates themselves as LJM's initial primary system administrator and accountable data owner.
2. The initial primary system administrator may appoint additional administrators and treasurers.
3. System administration and financial permissions are separate capabilities. A system administrator does not automatically receive treasurer, payment-recording, payment-reversal, reconciliation, or receipt-void permissions.
4. All privileged appointments and permission changes must be scoped, attributable, time-recorded and audited.
5. No public self-registration or self-granting of privileged roles is permitted.
6. Where a policy requires dual approval, the second approver must be a distinct authenticated account.

## Consequences

- RBAC uses explicit permissions and family/resource scope, not role-name checks alone.
- The initial administrator can manage operator appointments but must grant financial permissions explicitly.
- Payment and receipt actions remain unavailable until the relevant financial-authority policies are approved in M0.
- Production privileged roles require MFA.
- Organizational/legal records identifying the accountable entity or contact must be handled separately from this public repository's technical decision record.
