# M0 granular permission matrix

Status: Proposed implementation baseline. Individual grants, named assignments, resource scopes and limits require private appointment records and formal organizational approval. This document does not grant anyone permissions.

## 1. Non-negotiable access rules

- Only superuser, admin, treasurer and permissioned operator accounts can authenticate.
- No public self-registration, member login, family login, viewer login or auditor login.
- Public visitors can read approved public content without an account.
- An office title does not automatically grant a system permission.
- Superuser/system administration and financial authority are separate.
- Permissioned operators are accounting-only for the current phase.
- Every server mutation must enforce authentication, permission, resource scope, workflow state and audit.
- Committee approval is an additional governance condition for reserved matters; it is never replaced by an application permission.

## 2. Permission catalogue

Permission keys are stable identifiers. Implementation may refine naming only through an ADR and migration plan.

| Domain | Permission keys | Notes |
|---|---|---|
| Platform | `system.read`, `system.manage` | System-wide configuration; highly restricted |
| Accounts | `users.read`, `users.create`, `users.update`, `users.suspend`, `roles.read`, `roles.assign` | Never self-elevate |
| Families | `families.read`, `families.create`, `families.update`, `families.archive`, `families.verify` | Record scope applies |
| Persons | `persons.read`, `persons.create`, `persons.update`, `persons.deactivate`, `persons.verify` | Secretary/President verification evidence required |
| Obligations | `obligations.read`, `obligations.generate`, `obligations.adjust.request`, `obligations.adjust.approve`, `waivers.approve`, `writeoffs.approve` | Superuser approves waivers/write-offs; preserve historical snapshots |
| Payments | `payments.read`, `payments.record`, `payments.confirm`, `payments.reconcile`, `payments.reversal.request`, `payments.reversal.approve` | Cash/UPI only; no self-approval |
| Expenses | `expenses.read`, `expenses.prepare`, `expenses.record`, `expenses.submit`, `expenses.review`, `expenses.approve`, `expenses.execute`, `expenses.reconcile`, `expenses.evidence.attach` | Cash/UPI only |
| Bills | `bills.read`, `bills.record`, `bills.submit`, `bills.review`, `bills.approve`, `bills.pay`, `bills.evidence.attach` | Evidence and approval gates |
| Receipts | `receipts.read`, `receipts.issue`, `receipts.correct`, `receipts.void` | Unique, immutable numbering |
| Reports | `reports.read`, `reports.financial.read`, `reports.export` | Export is separately granted |
| Audit | `audit.read`, `audit.export` | Audit export restricted |
| Committee decisions | `committee.decisions.read`, `committee.decisions.record`, `committee.decisions.attachEvidence`, `committee.decisions.verify` | Exact recorder/verifier roles and assignment rules remain to be formally designated; preserve confidential minutes privately |
| Settings | `settings.read`, `settings.manage`, `backups.manage` | Admin boundary |
| Retention | `data.retention.review`, `data.delete.request`, `data.delete.approve` | Legal-hold and schedule checks |
| Media | `media.read`, `media.submit`, `media.approve`, `media.publish`, `media.remove` | Consent and publication scope |

Cheque-related permissions do not exist. No cheque prepare/sign/deposit/clearing/reconciliation feature is to be built.

## 3. Proposed role templates (not automatic grants)

| Account category | Possible default scope | Explicitly not implied |
|---|---|---|
| Superuser | System governance, user/role administration, approved waiver/write-off authority | Automatic unrestricted financial execution or Committee override |
| Admin | Only system operations individually delegated | Waiver approval, payment reversal approval, Committee authority |
| Treasurer | Contribution recording/confirmation/reconciliation; assigned cash/UPI expense tasks; financial reports | System/role administration, own reversal approval, unrestricted deletion |
| Permissioned operator | Narrow accounting tasks explicitly assigned | Non-accounting work, role assignment, system settings, reversal approval, receipt void, unrestricted export |

Secretary and President are organizational offices, not additional login categories. If an office-holder receives an eligible account, permissions must still be individually granted and scoped. A title alone is not sufficient.

## 4. Separation-of-duty constraints

- Payment reversal requester and approver must be different people.
- A person must not approve their own expense where the policy requires independent review.
- Expense preparation, approval and execution should be separated when staffing allows; where not possible, record compensating review by an authorized independent person.
- Role assignment cannot be used to grant oneself permissions.
- Receipt correction/void is permitted to Secretary or President independently when explicitly granted, with reason and audit; preserve the original.
- Superuser waiver/write-off approval remains distinct from data-entry execution.
- Committee approval is an independent governance gate. Committee-decision recording and verification permissions must be assigned to distinct authorized people where feasible; the organization must designate those roles and cannot assume that a recorder's entry proves quorum or validity.

## 5. Committee-reserved action gate

Before executing an action marked Committee-reserved, the server must require:
1. an existing Committee decision record;
2. decision type and scope matching the requested action;
3. meeting or documented Committee group-discussion channel;
4. date, participants/attendance evidence and minutes/decision reference;
5. decision status and effective date;
6. recorded outcome and any conditions;
7. the acting user's own technical permission and resource scope.

Do not infer quorum or vote threshold. Until the organization formally defines them, the application must not claim that a decision satisfies a numeric quorum/voting rule. A Committee evidence reference is not a substitute for legal validity; the organization must confirm its governing rules.

## 6. Grant record schema

Each permission grant should store: grant ID; subject account ID; permission key; resource scope; granted by; reason; appointment/evidence reference; effective-from; expiry/review date; status; created timestamp; revoked by/date/reason; and audit event ID. Do not put personal appointment records into the public repository.

## 7. Server-side authorization algorithm

For every protected request:
1. authenticate an active eligible account;
2. validate session and session freshness for sensitive operations;
3. resolve permissions from server-side grant records;
4. check exact action permission;
5. check tenant/organization and resource-level scope;
6. validate record ownership/relationship and current workflow state;
7. enforce maker-checker and Committee decision gates;
8. validate input and amount precision;
9. perform transaction atomically;
10. append immutable audit event;
11. return only fields permitted for that caller.

Deny by default. Never trust client-supplied role, permission, actor ID, family ID, approver ID or Committee approval flag. UI hiding is not authorization. Apply the same checks to list, search, detail, exports, media, reports and background jobs.

## 8. Audit events

Record grant creation/change/revocation, authentication and session security events, sensitive reads/exports, family/person changes, contribution/payment/expense mutations, approvals/rejections, receipt issue/correction/void, Committee decision references, media publication/removal, retention review and deletion. Do not log passwords, OTPs, UPI PINs, secrets or unnecessary personal data.

## 9. M0 completion evidence

- Private appointment register with appointment instrument and term.
- Private per-person permission-grant register with scope and review dates.
- Approved separation-of-duty and Committee-reserved action list.
- Approved numeric thresholds only where the organization has formally decided them.
- Security tests proving server-side enforcement and denial by default.
