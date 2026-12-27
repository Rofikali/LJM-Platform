# Roles and access control

**Status:** Governance authority ratified; technical grants remain individually unissued until private appointment/delegation verification and implementation evidence are accepted. This document does not activate accounts or permissions.

## 1. Authentication eligibility

Only four account categories may authenticate: Superuser, Admin, Treasurer and Permissioned Operator. No member, family, viewer, auditor or public-user login; no public self-registration. Public visitors browse approved public pages without an account. Family records and HOF details do not create login accounts or access rights.

Organizational office IDs are President, Secretary, Treasurer, Data_Tech_Steward and Audit_SubCommittee (two read-only members). These are governance designations, not additional login categories and not automatic technical grants. No shared accounts.

## 2. Authority and application permission are separate

Every protected action requires both:
1. valid organizational authority/delegation for the action and scope; and
2. an active individual application permission with matching resource scope.

A role title, Committee resolution or technical account category alone is insufficient. Committee-reserved matters additionally require durable Committee decision evidence. A software administrator cannot override a governance decision or grant themselves authority.

## 3. Ratified organizational authority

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

## 4. Proposed role/account boundary (no automatic grants)

| Account category | Permitted only after individual grant | Never implied |
|---|---|---|
| Superuser | System governance and account/role administration; waiver/write-off approval only when separately supported by authority | Unrestricted financial execution, Committee override, deletion/disposition |
| Admin | Narrow system operations explicitly delegated | Financial approvals, waivers, reversal approval, unrestricted PII export |
| Treasurer | Contribution/expense recording, reconciliation, Category A approval within cap, execution of separately approved original-source refunds | Role administration, approval above ₹5,000, emergency override, own reversal approval, delete/mask/expiry |
| Permissioned Operator | Narrow accounting-only work explicitly assigned | Non-accounting work, role assignment, system settings, expense approval, reversal approval, receipt void, deletion/disposition |

Secretary and President are organizational offices, not separate login categories. An office-holder may receive an eligible account only with a private verified appointment and exact scoped grant. The Data_Tech_Steward may receive an eligible account only after the organization confirms the account category and narrow task scope. Audit_SubCommittee members may receive separate eligible accounts only after individual appointment and read-only field/resource scope are verified.

## 5. Permission catalogue

Use `M0_PERMISSION_MATRIX.md` as the detailed permission-key catalogue. Its entries are candidate implementation identifiers, not active grants. No delete permission key exists in the M0 baseline. The only retention key is `data.retention.review`, which is read-only and non-destructive.

Under M0, do not implement or enable hard-delete endpoints, destructive migrations, deletion UI, automated deletion, contact masking, export purge or backup-expiry/rotation jobs. General organizational authority does not override this technical prohibition.

Cheque-related permissions and cheque workflows are excluded. Supported payment methods are cash and UPI only.

## 6. Permission assignment invariants

- Deny by default. Each grant identifies individual account, exact permission key, resource scope, grantor, reason, appointment/delegation evidence, effective dates, review date and revocation path.
- No self-elevation, self-grant or shared credentials.
- Payment reversal requester and approver are different people.
- Expense approval must enforce the ratified tier and monthly aggregate cap server-side.
- Committee-reserved actions require separate recorded Committee decision evidence.
- Revoke/suspend access promptly on expiry, resignation, removal, conflict, compromise or loss of need.
- Keep names, appointment instruments, conflict declarations and exact grants in the private restricted register.

## 7. Mandatory server-side request checks

For every protected request:
1. authenticate an active eligible account and validate session;
2. resolve current server-side individual grants;
3. check exact permission and resource scope;
4. validate target ownership/scope and workflow state;
5. validate organizational delegation/Committee evidence where required;
6. enforce maker-checker and conflict controls;
7. validate amount, input and idempotency;
8. commit atomically and append immutable audit event;
9. return only fields allowed for that caller.

Never trust client-supplied role, permission, family ID, actor ID, approver ID or Committee approval flag. Apply identical controls to list, search, detail, exports, media, reports and background jobs. UI hiding is not authorization.

## 8. Audit and field-level visibility

Record grant creation/change/revocation, authentication/session events, sensitive reads/exports, HOF changes, financial mutations, approvals/rejections, receipt issue/correction/void, Committee decision references, media publication/removal and retention reviews. Never log passwords, OTPs, tokens, UPI PINs or unnecessary PII.

Public visitors see approved organizational content only. HOF identity/contact, family count, obligations, payment status, amounts, receipts, references, grievance details and audit data are not public. Use explicit allowlisted public projections.

## 9. Private appointment and grant evidence

Before any account is activated, verify identity, appointment instrument, appointment route, term/effective date, succession status, organizational delegation, exact permission keys, resource scope, conflicts, MFA, recovery, grantor, review date and revocation process. The full record is offline-only. Publish only redacted evidence ID and status.

## 10. M0 status

No individual grant is certified as active by this specification. M0-E03 remains open pending inspection of actual private appointment/delegation evidence and exact per-person scopes. M0 remains OPEN; M1 remains GATED.
