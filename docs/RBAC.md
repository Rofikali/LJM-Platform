# Roles and access control

**Status:** Governance authority ratified. Technical grants remain individually unissued until private appointment/delegation evidence and implementation gates are accepted. This document does not activate accounts or permissions.

## 1. Authentication eligibility

Only four account categories may authenticate: SUPERUSER, ADMIN, TREASURER and PERMISSIONED_OPERATOR. No member, family, viewer, auditor or public-user login; no public self-registration. Public visitors browse approved public pages without an account. Family records and HOF details do not create login accounts or access rights.

Organizational office IDs are President, Secretary, Treasurer, Data_Tech_Steward and Audit_SubCommittee (two read-only members). These are governance designations, not additional login categories and not automatic technical grants. No shared accounts.

## 2. Authority and application permission are separate

Every protected action requires verified individual identity, current organizational authority/delegation, an active individual grant with exact resource scope, a valid MFA-backed session, and any required Committee decision evidence. Server-side records are authoritative; client-supplied actor, role, permission or approval claims are untrusted.

A role title, Committee resolution or technical account category alone is insufficient. A software administrator cannot override a governance decision or grant themselves authority.

## 3. Ratified organizational authority

Expense approval, reversal, refund, receipt, contribution-rate, grievance, media and HOF verification authority remain as ratified in the M0 decision register and detailed in the sections below. This summary does not create new authority.

### Expenses — GOV-01/GOV-02

| Tier | Amount/category | Required organizational approval | Treasurer role |
|---|---|---|---|
| Category A routine/utilities | Aggregate maximum ₹5,000 per calendar month, within Committee-approved annual budget | Treasurer may independently approve | Approver, recorder and reconciler within this exact cap |
| Category B1 | ₹5,001–₹10,000 | President OR Secretary independently approves | Countersign for recording/budget/reconciliation; not substitute authorization |
| Category B2 | ₹10,001–₹25,000 | President AND Secretary jointly approve | Budget/ledger verification; not substitute authorization |
| Category C | Above ₹25,000 | Formal Committee resolution | Records/reconciles after required authority and execution controls |
| Emergency | Up to ₹25,000 per incident | President AND Secretary jointly authorize; record within 24 hours as EMERGENCY_OVERRIDE; submit to next Committee meeting for ratification | May record/reconcile; cannot authorize alone |

Evaluate related commitments and incidents in aggregate; splitting to evade a threshold is prohibited. No self, immediate-family, owned-business or materially interested approval. Conflict definitions and recusal must be applied; do not invent an alternate approver.

### Reversals, refunds and receipts — GOV-05

- Standard payment reversal/adjustment is append-only, linked to the original and separately approved by President OR Secretary. Requester/maker cannot approve their own reversal.
- Treasurer records the approved adjustment and may execute an approved refund to the original payment source within 7 working days.
- Treasurer cannot approve own reversals or unilaterally authorize emergency overrides.
- Secretary or President may independently issue/correct/void receipts when explicitly permissioned; preserve original, reason, actor and timestamp.
- No silent overwrite or deletion of posted financial history.

### Other reserved authority

- Contribution rate changes require Whole Committee approval, prospective only, preserving historical obligation snapshots.
- Superuser approves contribution waivers/write-offs under the ratified governance design; this is not a general delete or data-disposition authority.
- Secretary or President verifies HOF/family information before authoritative creation or material change.
- Secretary is the designated Grievance Officer. If implicated/conflicted, route to President or an independent Committee-designated person.
- Secretary or President has final public-media approval authority subject to documented consent and an explicit technical permission.
- Audit_SubCommittee is read-only, two members; no Auditor login category.
- Data_Tech_Steward duties do not imply unmasked PII export, finance approval, or unrestricted Admin access.

## 4. Account lifecycle and provisioning

Every account is individual and tied to a verified appointment/delegation record held in the restricted offline register. Before activation, verify identity, appointment instrument and term, organizational authority, exact permission keys/resource scopes, conflicts, MFA enrollment, tested recovery and independent grant review. Grantor and recipient must be different individuals. No shared accounts or self-elevation.

Lifecycle states: INVITED, ACTIVE, SUSPENDED, EXPIRED and REVOKED. Revocation is terminal; expired accounts cannot be reactivated. A later appointment requires a new lifecycle record and fresh grants. Suspend promptly on suspected compromise, loss of authority or conflict; invalidate active sessions.

The M2 evaluator in domain/identity/lifecycle.ts is a pure policy check only. It does not authenticate identities, verify documents or activate accounts.

## 5. Permission assignment invariants

No delete permission key exists in the M0/M1 baseline. Retention review is non-destructive; this identity design creates no deletion, masking or backup-expiry grant.

- Deny by default. Each grant identifies individual account, exact permission key, resource scope, grantor, reason, appointment/delegation evidence, effective dates, review date and revocation path.
- No self-elevation, self-grant or shared credentials.
- Payment reversal requester and approver are different people.
- Expense approval must enforce the ratified tier and monthly aggregate cap server-side.
- Committee-reserved actions require separate recorded Committee decision evidence.
- Revoke/suspend access promptly on expiry, resignation, removal, conflict, compromise or loss of need.
- Keep names, appointment instruments, conflict declarations and exact grants in the private restricted register.

## 6. Mandatory server-side request checks

For every protected request:
1. authenticate an active eligible account and validate the session;
2. resolve current server-side individual grants;
3. check exact permission and resource scope;
4. validate target ownership/scope and workflow state;
5. validate organizational delegation/Committee evidence where required;
6. enforce maker-checker and conflict controls;
7. validate amount, input and idempotency;
8. commit atomically and append immutable audit event;
9. return only fields allowed for that caller.

Never trust client-supplied role, permission, family ID, actor ID, approver ID or Committee approval flag. Apply identical controls to list, search, detail, exports, media, reports and background jobs. UI hiding is not authorization.

## 7. Audit and field-level visibility

Record grant creation/change/revocation, authentication/session events, sensitive reads/exports, HOF changes, financial mutations, approvals/rejections, receipt issue/correction/void, Committee decision references, media publication/removal and retention reviews. Never log passwords, OTPs, tokens, UPI PINs or unnecessary PII.

Public visitors see approved organizational content only. HOF identity/contact, family count, obligations, payment status, amounts, receipts, references, grievance details and audit data are not public. Use explicit allowlisted public projections.

## 8. M0/M1/M2 status

M0 is formally closed by owner-reported offline evidence and Committee resolution. M1 is merged as a non-production foundation. M2 defines identity lifecycle and provisioning policy only. No individual grant or staff account is certified as active by this specification; no authentication provider or production session issuer exists.
