## Committee ratification cross-reference — GOV-03 / GOV-01 / GOV-02 / GOV-05

The nine-decision ratification package is tracked in `M0_DECISION_REGISTER.md` and `M0_COMMITTEE_RATIFICATION_DECISION_WORKSHEET.md`. PR #15 remains Draft. Proposed organizational roles President, Secretary, Treasurer, Data_Tech_Steward and two-member Audit_SubCommittee are not new authentication categories and do not grant permissions. Keep individual appointments in the private register using role IDs in public documentation.

All proposed permission expansions remain `[COMMITTEE_DECISION_PENDING]`. In particular, do not grant Treasurer expense approval, do not expand Operator beyond its accepted scope, do not create an Auditor login, and do not grant unmasked HOF export. Existing owner-approved expense and reversal authority remains operative until ratification and required owner confirmation.

# M0 granular permission matrix

Status: Proposed implementation baseline aligned with owner decisions. Individual grants, resource scopes and operational limits require private appointment/delegation records and formal organizational approval. This document does not grant anyone permissions.

## 1. Non-negotiable access rules

- Only Superuser, Admin, Treasurer and explicitly permissioned Operator accounts can authenticate.
- No public self-registration, member login, family login, viewer login or auditor login.
- Public visitors can read approved public content without an account.
- An office title does not automatically grant a system permission.
- System administration and financial authority are separate.
- Permissioned Operators are accounting-only for the current phase.
- Initial family registry is HOF name, only necessary HOF details and family-member count; no Person-per-member roster by default.
- Every server mutation must enforce authentication, permission, resource scope, workflow state and audit.
- Committee approval is an additional governance condition for reserved matters; it is never replaced by an application permission.

## 2. Permission catalogue

Permission keys are stable identifiers. Implementation may refine naming only through an ADR and migration plan.

| Domain | Permission keys | Notes |
|---|---|---|
| Platform | system.read, system.manage | System-wide configuration; highly restricted |
| Accounts | users.read, users.create, users.update, users.suspend, roles.read, roles.assign | Never self-elevate |
| Families | families.read, families.create, families.update, families.archive, families.verify, families.hof.update | HOF/family fields only; record scope applies |
| Obligations | obligations.read, obligations.generate, obligations.adjust.request, obligations.adjust.approve, waivers.approve, writeoffs.approve | Preserve historical snapshots |
| Payments | payments.read, payments.record, payments.confirm, payments.reconcile, payments.reversal.request, payments.reversal.approve | Cash/UPI only; no self-approval |
| Expenses | expenses.read, expenses.prepare, expenses.record, expenses.submit, expenses.review, expenses.approve, expenses.execute, expenses.reconcile, expenses.evidence.attach | Cash/UPI only |
| Bills | bills.read, bills.record, bills.submit, bills.review, bills.approve, bills.pay, bills.evidence.attach | Evidence and approval gates |
| Receipts | receipts.read, receipts.issue, receipts.correct, receipts.void | Unique, immutable numbering |
| Reports | reports.read, reports.financial.read, reports.export | Export is separately granted |
| Audit | audit.read, audit.export | Audit export restricted |
| Governance decisions | governance.decisions.read, governance.decisions.record, governance.decisions.attachEvidence, governance.decisions.verify | Recorder/verifier assignments remain to be designated |
| Settings | settings.read, settings.manage, backups.manage | Admin boundary |
| Retention | data.retention.review, data.delete.request, data.delete.execute | Requires Committee/Secretary/President instruction and legal-hold checks |
| Media | media.read, media.submit, media.approve, media.publish, media.remove | Consent and publication scope |

Cheque-related permissions do not exist. No cheque prepare/sign/deposit/clearing/reconciliation feature is to be built.

## 3. Proposed role templates (not automatic grants)

| Account category | Possible default scope | Explicitly not implied |
|---|---|---|
| Superuser | System governance, user/role administration, approved waiver/write-off authority | Automatic unrestricted financial execution or Committee override |
| Admin | Only system operations individually delegated | Waiver approval, payment reversal approval, expense approval, Committee authority |
| Treasurer | Contribution recording/confirmation/reconciliation; assigned cash/UPI expense tasks; financial reports | System/role administration, expense approval, own reversal approval, unrestricted deletion |
| Permissioned Operator | Narrow accounting tasks explicitly assigned | Non-accounting work, role assignment, system settings, expense approval, reversal approval, receipt void, deletion approval or unrestricted export |

Secretary and President are organizational offices, not additional login categories. If an office-holder receives an eligible account, permissions must still be individually granted and scoped. A title alone is not sufficient.

## 4. Separation-of-duty constraints

- Payment reversal requester and approver must be different people.
- Expense approval is limited to Secretary/President and requires explicit technical permission; whether joint approval applies to some categories remains open.
- Expense preparation, approval and execution should be separated when staffing allows; where not possible, record compensating review by an authorized independent person.
- Role assignment cannot be used to grant oneself permissions.
- Receipt correction/void is permitted to Secretary or President independently when explicitly granted, with reason and audit; preserve the original.
- Superuser waiver/write-off approval remains distinct from data-entry execution.
- Committee approval is an independent governance gate. Decision recording and verification roles must be explicitly assigned; a recorder's entry does not prove quorum or validity.

## 5. Committee, team and delegated-person decision gate

Before executing an action that requires organizational approval, the server must require:
1. a recorded decision or instruction;
2. decision-making body/person and authority/delegation reference;
3. decision scope matching the requested action;
4. date, effective period and participants/attendance evidence where relevant;
5. recorded outcome, conditions and supporting evidence reference;
6. the acting user's own technical permission and resource scope.

Whole-Committee-reserved matters require Whole Committee authority. A team/person cannot exceed its explicit delegation. Do not infer quorum or vote threshold. Until formal rules are supplied, the application must not claim numeric quorum/voting validity.

## 6. Grant and delegation records

Each permission grant stores grant ID, subject account ID, permission key, resource scope, grantor, reason, appointment/delegation evidence reference, effective-from, expiry/review date, status, revocation actor/date/reason and audit event ID.

Each delegation stores delegating body/person, delegate team/person, authority reference, permitted categories, scope, reserved-matter exclusions, effective dates/review date, revocation and audit reference. Private names and evidence do not belong in this public repository.

## 7. Server-side authorization algorithm

For every protected request:
1. authenticate an active eligible account;
2. validate session and session freshness for sensitive operations;
3. resolve permissions from server-side grant records;
4. check exact action permission;
5. check organization and resource-level scope;
6. validate target and workflow state;
7. enforce maker-checker and governance decision gates;
8. validate input and amount precision;
9. perform transaction atomically;
10. append immutable audit event;
11. return only fields permitted for that caller.

Deny by default. Never trust client-supplied role, permission, actor ID, family ID, approver ID or Committee approval flag. UI hiding is not authorization. Apply the same checks to list, search, detail, exports, media, reports and background jobs.

## 8. Audit events

Record grant creation/change/revocation, authentication and session security events, sensitive reads/exports, family/HOF changes, contribution/payment/expense mutations, approvals/rejections, receipt issue/correction/void, Committee/team/person decision references, media publication/removal, retention review and deletion. Do not log passwords, OTPs, UPI PINs, secrets or unnecessary personal data.

## 9. M0 completion evidence

- Private appointment register and current Committee succession evidence.
- Private per-person permission-grant and team/person delegation registers.
- Approved separation-of-duty and Whole-Committee-reserved action list.
- Approved numeric thresholds only where the organization has formally decided them.
- Security tests proving server-side enforcement and denial by default.


## 10. Proposed operational assignments — not yet permission grants

The 2026-12-26 Governance & Operations draft proposes a Data & Tech Steward and a two-member Audit Sub-Committee:
- Data & Tech Steward: system maintenance, synthetic-to-production gate checks and backup verification; no unmasked personal-data export.
- Audit Sub-Committee: quarterly receipt-to-ledger verification with read-only ledger and audit-log access.

These are proposed organizational assignments only. The current login categories remain Superuser, Admin, Treasurer and explicitly permissioned Operator. Do not add an Auditor login category or grant a new role automatically.

Before implementation, confirm:
1. Whether the Data & Tech Steward receives a narrowly scoped Admin account or whether the Permissioned Operator category is formally expanded beyond accounting-only work.
2. Whether each Audit Sub-Committee member may receive a separate Permissioned Operator account with only ledger.read and audit.read, restricted to the audit period and assigned scope.
3. Whether unmasked PII is technically excluded from all audit projections and exports, including indirect identifiers.
4. Who grants/revokes access, the term, quarterly review evidence and conflict/independence requirements.

"Read-only" must be enforced server-side for every API/export and must not include hidden mutation permissions. No shared accounts.

## 11. Proposed expense and reversal permission changes — not operative

The draft proposes Treasurer/Cashier authority for Category A expenses, Secretary+Treasurer joint approval for Category B, and dual Treasurer+Secretary reversal approval. These proposals conflict with the current owner-approved rules that only Secretary/President may authorize expenses and a reversal is separately approved by Secretary or President. Do not grant `expenses.approve` to Treasurer/Cashier or change `payments.reversal.approve` assignments until the Committee ratifies one consistent matrix and the owner records the corresponding authority change.

The proposed President/Secretary thresholds and Committee-majority gate must also be represented as independent governance checks, not as role labels or client-controlled flags.
