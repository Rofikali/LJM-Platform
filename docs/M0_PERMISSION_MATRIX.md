## Ratified authority cross-reference — GOV-01 / GOV-02 / GOV-03 / GOV-05

Resolution `LJM-RES-2026-12-26` (effective 2026-12-26) ratifies the authority policy. Ratification defines organizational authority; it does **not** create an account, grant a permission or activate a workflow.

- Treasurer may independently approve Category A routine/utilities only: aggregate ≤₹5,000/month within Committee-approved annual budget.
- ₹5,001–₹10,000: President OR Secretary approval, with Treasurer countersign.
- ₹10,001–₹25,000: President AND Secretary jointly approve, plus Treasurer verification.
- Above ₹25,000: formal Committee resolution.
- Standard reversals/adjustments: separate approval by President OR Secretary; no self-approval. Treasurer records the adjustment.
- Treasurer may execute approved refunds to the original source within 7 working days; cannot unilaterally approve >₹5,000, emergency overrides or own reversals.
- Audit_SubCommittee (two members) is read-only; no Auditor login category, shared account or automatic grant.
- GOV-09 remains subject to CA/legal review. Automated deletion, masking and backup expiry remain disabled.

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
| Retention | data.retention.review | Review-only; no record deletion, contact masking or backup-expiry permission |
| Media | media.read, media.submit, media.approve, media.publish, media.remove | Consent and publication scope |

Cheque-related permissions do not exist. No cheque prepare/sign/deposit/clearing/reconciliation feature is to be built.

**M0 destructive-operation prohibition:** No `data.delete.request` or `data.delete.execute` permission exists in this baseline. Do not add or grant either key. No hard-delete endpoint, destructive migration, record-deletion UI, automated deletion, contact-masking job or backup-expiry/rotation job may be implemented or activated under M0. `data.retention.review` is non-destructive review only. Any future disposition capability requires completed CA/legal review, a category-specific approved retention matrix, legal-hold controls, independent security review, a separate Committee decision and a separately authorized implementation phase.

## 3. Proposed role templates (not automatic grants)

| Account category | Possible default scope | Explicitly not implied |
|---|---|---|
| Superuser | System governance, user/role administration, approved waiver/write-off authority | Automatic unrestricted financial execution or Committee override |
| Admin | Only system operations individually delegated | Waiver approval, payment reversal approval, expense approval, Committee authority |
| Treasurer | Contribution/expense recording, reconciliation, Category A approval only within ₹5,000 monthly aggregate and approved annual budget, execution of approved original-source refunds | System/role administration, unilateral approval above ₹5,000, emergency override approval, own reversal approval, independent standard reversal approval, unrestricted deletion |
| Permissioned Operator | Narrow accounting tasks explicitly assigned | Non-accounting work, role assignment, system settings, expense approval, reversal approval, receipt void, deletion approval or unrestricted export |

Secretary and President are organizational offices, not additional login categories. If an office-holder receives an eligible account, permissions must still be individually granted and scoped. A title alone is not sufficient.

## 4. Separation-of-duty constraints

- Payment reversal requester and approver must be different people.
- Expense approval follows the ratified tiered matrix above and requires explicit technical permission; role authority alone never grants a system permission.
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

Record grant creation/change/revocation, authentication and session security events, sensitive reads/exports, family/HOF changes, contribution/payment/expense mutations, approvals/rejections, receipt issue/correction/void, Committee/team/person decision references, media publication/removal, retention review and any future separately authorized disposition event. Do not log passwords, OTPs, UPI PINs, secrets or unnecessary personal data.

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

## 11. Ratified expense and reversal authority — policy only, no active grants

The Committee ratified the hybrid expense matrix and owner confirmed the change. This changes the policy boundary but does not activate `expenses.approve` for any account.

Before a technical grant is considered, create and verify a private appointment/delegation record, account identity, resource scope, term, grantor, review date and revocation path. Treasurer's eventual approval scope must be restricted to Category A and enforce the aggregate ₹5,000 monthly cap and approved annual budget server-side. Treasurer must be denied approval above ₹5,000, emergency overrides and self-reversals.

Standard reversal approval is assigned separately to a non-conflicted President OR Secretary; the requester/maker cannot approve. Treasurer may record the approved adjustment and execute the approved original-source refund, but does not independently approve the reversal.

The two-member Audit_SubCommittee remains read-only with no Auditor login category. Use separate individual eligible accounts only after private appointment and exact scoped-grant evidence; never use a shared account. No new grant is made by this ratification.
