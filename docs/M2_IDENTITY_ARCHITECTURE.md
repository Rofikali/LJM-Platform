# M2 — Identity, authentication and permission architecture

**Status:** Design and pure-policy scaffold only. No authentication provider, credential store, staff account, session issuer, recovery flow or production permission activation is implemented.

## 1. Objective and boundary

M2 defines the trust model for individually authenticated privileged staff. Eligible account categories remain SUPERUSER, ADMIN, TREASURER and PERMISSIONED_OPERATOR. Organizational offices remain President, Secretary, Treasurer, Data_Tech_Steward and Audit_SubCommittee. Neither an office title nor an account category creates application permissions.

No member, family, public visitor or general auditor account is permitted. No self-registration or shared credentials. Public browsing remains anonymous and separate from the staff console.

M2 does not authorize production identity, production personal data, persistence, financial execution or deployment. All examples and tests use synthetic identifiers.

## 2. Identity and authority chain

Every privileged request must establish this chain on the server:

1. A verified individual identity from an approved identity provider.
2. An active account whose account category is eligible.
3. A current, verified appointment/delegation record held in the restricted organizational register.
4. A current individual grant with an exact permission key and resource scope.
5. A valid session with required MFA assurance and current account/grant status.
6. A domain authorization decision, including conflict, maker-checker and Committee evidence where applicable.

The browser may request an operation but cannot assert the principal, account category, office role, permission, resource scope, approver identity or governance evidence. Resolve these from trusted server-side records.

## 3. Provisioning and lifecycle

The private operator must verify and record, outside the public repository:

- individual identity and unique account ownership;
- appointment instrument, office, term and succession status;
- authority/delegation and exact permitted actions;
- resource scopes, conflicts, grantor and reason;
- effective and expiry timestamps;
- MFA enrollment and tested recovery;
- independent review of proposed grants;
- suspension, revocation and periodic access-review owner.

M2 adds a pure readiness evaluator in domain/identity/lifecycle.ts. It rejects missing evidence, ineligible account categories, self-provisioning, invalid terms, future appointments and expired appointments. It does not verify documents or activate accounts.

Account lifecycle states are INVITED, ACTIVE, SUSPENDED, EXPIRED and REVOKED. Suspension may be reversed only after a fresh review. Expired accounts cannot be reactivated. Revocation is terminal; a later appointment requires a new lifecycle record and new grants. Preserve revocation history.

## 4. Authentication and session requirements for a later implementation

Provider selection is intentionally deferred until a documented comparison and independent security review. Do not create a custom password system merely to avoid selecting a provider.

The implementation decision must evaluate:
- phishing-resistant MFA support (prefer WebAuthn/passkeys; define a controlled fallback);
- secure account recovery and administrator recovery separation;
- session revocation and global logout;
- device/session inventory and audit events;
- rate limiting, abuse detection and account lockout controls;
- data location, privacy terms, export/deletion controls and vendor incident response;
- availability, cost, operational ownership and exit/migration path;
- compatibility with server-side Nuxt/Nitro authentication.

A later session implementation must use server-issued opaque sessions, server-side revocation, HttpOnly, Secure and appropriately restrictive SameSite cookies, CSRF protection for state-changing requests, session rotation after authentication and privilege changes, idle and absolute expiry, and re-authentication for sensitive actions. Tokens, passwords, OTPs, recovery codes and session identifiers must never enter logs, URLs, analytics or browser local storage.

MFA is mandatory for privileged staff. Require step-up authentication for account/grant changes, high-value approvals, refunds, receipt voids, sensitive exports and recovery operations. Exact session timeouts and provider settings remain configuration decisions for the reviewed implementation milestone; values must be documented and tested, not guessed in this design document.

## 5. Grant administration

Grant lifecycle must be append-only in its audit history: proposed, approved, issued, changed, suspended and revoked events. No self-grant, self-elevation or grantor/recipient identity collision. Grant changes require documented authority and independent review. An account administrator may manage technical account status only within a separately delegated scope; that does not confer financial authority.

Use exact permission identifiers and resource scopes. No wildcard grants. Do not derive a grant from an office title. Do not allow a user to broaden their own scope or approve their own grant. Committee-reserved matters require a durable Committee decision reference in addition to technical permission.

## 6. Authorization and revocation

Every request must resolve current account status and current grants server-side. Cache only with a short, bounded lifetime and reliable invalidation; high-risk operations must re-check current status immediately before commit. Suspension, appointment expiry, conflict, suspected compromise or Committee/office change must invalidate sessions and grants promptly.

Authorization must fail closed for missing identity, stale appointment, unknown account category, missing grant, mismatched resource scope, conflict, expired session, insufficient MFA assurance or missing Committee evidence. A UI route guard is never a security boundary.

## 7. Required audit events

Record actor account ID, event type, target account/grant ID, timestamp, outcome, reason/reference and correlation ID for authentication success/failure, MFA challenges, session creation/rotation/revocation/expiry, account lifecycle changes, grant lifecycle changes, recovery operations, denied sensitive access and security configuration changes.

Never log secrets or unnecessary personal data. Protect audit integrity against alteration by the actor being audited. Audit access itself is permissioned and logged.

## 8. M2 exit criteria

- [x] Identity and office authority separated from application grants.
- [x] Eligible account categories and prohibited public/member login documented.
- [x] Provisioning evidence checklist and lifecycle states documented.
- [x] Pure provisioning-readiness and terminal-revocation policies implemented with unit tests.
- [ ] Identity-provider decision supported by current vendor/security/legal review.
- [ ] Independent application-security review of identity design and M1 authorization boundary.
- [ ] Owner/Committee approval of final provider, recovery ownership and operating procedure.
- [ ] Production identity/session implementation in a later explicitly authorized milestone.
- [ ] No real accounts or production credentials until all release gates are satisfied.

A passing M2 test suite is not proof of identity verification, secure provider configuration or production readiness.
