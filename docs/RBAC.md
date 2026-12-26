# Roles and access control

Status: Privileged-only authentication and the expense-authority boundary are owner-approved. This document defines a proposed granular permission catalogue; individual grants, scope and approval limits remain subject to private appointment/delegation records and formal decisions.

## Authentication eligibility

Only four account categories may authenticate: Superuser, Admin, Treasurer and Permissioned Operator. No member, family, viewer, auditor or public-user login; no public self-registration. Public visitors browse approved public pages without an account. Family records and HOF details do not create login accounts or access rights.

## Authority matrix

| Operation | Authorized role / boundary |
|---|---|
| System configuration and privileged account appointment/revocation | Superuser; Admin only if separately granted |
| Contribution waiver/write-off approval | Superuser only |
| Verify family/HOF information | Secretary or President |
| Create/update family/HOF records | Eligible staff with explicit permission; record prior verification by Secretary or President |
| Daily expense and bill-payment authorization | Secretary or President only, plus explicit action permission and audit; Committee decision additionally required for reserved matters |
| Accounting operations by delegated operators | Treasurer or Permissioned Operator with explicit accounting-only permission and scope |
| Record/confirm received contribution payment | Treasurer with payments.record/confirm and scope |
| Reconcile cash/UPI records | Treasurer with payments.reconcile; Secretary/President oversight |
| Initiate payment reversal | Treasurer or explicitly scoped accounting operator with payments.reversal.request |
| Approve payment reversal | Secretary or President, separately from initiator; no self-approval |
| Issue/correct/void receipts | Secretary or President; either may independently correct or void with explicit permission, reason and audit |
| Change contribution rate | Whole Committee approval; staff configures only after approval evidence is recorded |
| Delete an eligible record | Only after explicit instruction by the Committee, Secretary or President; validate authority, scope, reason, legal holds and mandatory retention, and record audit evidence |
| Privacy/grievance contact | Secretary, President or specifically designated person, once formally confirmed |
| Approve public photographs | Secretary or President; documented permission and publication scope required |
| Export financial/family data | Explicit export permission, minimum scope and audit |

An office title alone does not grant a technical permission. Each account needs an explicit permission, appropriate scope and active appointment. Appointment route, instrument, term and delegated powers are kept in a private register. If an office-holder does not have an eligible account, an eligible operator may execute only a documented decision within granted technical permissions; never use shared credentials.

## Current appointments and succession

The owner has identified the current President and Secretary. Their names and appointment evidence remain in the private register and must not appear in this public repository. The current Committee and office-holders continue until a successor Committee formally takes over. On succession, preserve prior authority periods and decisions and record the successor's effective date and evidence.

## Treasurer and Permissioned Operator boundary

Permissioned Operators are limited to explicitly assigned accounting-related tasks. Example grants, individually assigned:
- payments.read
- payments.record
- payments.confirm
- payments.reconcile
- receipts.read
- reports.financial.read

Do not implicitly grant reversal approval, receipt void, role assignment, system management, settings management, unrestricted export or deletion approval.

## Granular permission catalogue

Assign grants individually. These keys are an implementation vocabulary, not automatic role grants.

| Domain | Permission keys |
|---|---|
| Platform | system.read, system.manage |
| Accounts | users.read, users.create, users.update, users.suspend, roles.read, roles.assign |
| Families | families.read, families.create, families.update, families.archive, families.verify, families.hof.update |
| Obligations | obligations.read, obligations.generate, obligations.adjust.request, obligations.adjust.approve |
| Contributions | payments.read, payments.record, payments.confirm, payments.reconcile, payments.reversal.request, payments.reversal.approve, waivers.approve, writeoffs.approve |
| Expenses | expenses.read, expenses.prepare, expenses.record, expenses.submit, expenses.review, expenses.approve, expenses.execute, expenses.reconcile |
| Bills | bills.read, bills.record, bills.submit, bills.review, bills.approve, bills.pay |
| Receipts | receipts.read, receipts.issue, receipts.correct, receipts.void |
| Reports | reports.read, reports.financial.read, reports.export |
| Audit | audit.read, audit.export |
| Governance | governance.decisions.read, governance.decisions.record, governance.decisions.attachEvidence, governance.decisions.verify |
| Configuration | settings.read, settings.manage, backups.manage |
| Retention | data.retention.review, data.delete.request, data.delete.execute |
| Media | media.read, media.submit, media.approve, media.publish, media.remove |

Cheque-related permissions and cheque workflows are excluded. Supported payment methods are cash and UPI only.

## Permission assignment invariants

- Deny by default; role labels are convenience groupings, not authority.
- Each grant has actor, grantor, reason, scope, start/end dates and review date.
- Separate maker/checker steps where practical. No self-approval for payment reversals.
- Committee-reserved matters require a separate recorded Committee decision even when the actor has technical permission.
- A technical permission never creates organizational authority or substitutes for a Committee resolution.
- Revoke or suspend access promptly when appointment ends, duties change or risk is identified.
- Keep individual name-to-office mapping and exact grants in a private, access-restricted register.

## Mandatory request checks

Authenticate an active eligible account; validate session; check exact permission; verify resource scope; verify target belongs to scope; validate state transition; audit mutation. Never trust client-supplied role, permission, family ID or approver identity. Deny by default; prevent IDOR/BOLA and privilege escalation.

## Financial and governance controls

- Superuser approves waivers/write-offs; preserve original obligation and payment history.
- Treasurer leads contribution payment recording and reconciliation; Secretary or President provide oversight.
- A payment reversal requires separate Secretary or President approval; the initiator cannot approve their own reversal.
- Secretary or President may independently issue/correct/void receipts, subject to explicit permission; preserve original receipt, reason, actor and timestamp.
- Expense authorization is restricted to Secretary and President, with explicit technical permission; cash/UPI-only workflow. No cheque workflow.
- A Committee-reserved action requires a recorded decision from the Committee. A designated team/person may decide only within explicit delegation. Software permission alone is insufficient.
- Rate changes require Whole Committee approval evidence and prospective effective date.
- Deletion requires explicit instruction by the Committee, Secretary or President, authority/scope/reason validation, legal-hold and mandatory-retention checks, and immutable audit evidence. No automatic deletion/expiry.
- Public photographs require Secretary or President final approval and documented permission.
- System administration does not imply financial authority; Treasurer does not imply system/role administration.

## Field-level visibility

Public visitors see approved organizational content only. HOF name, approved HOF details, family-member count, obligations, payment status, amounts, receipts, references and audit data are restricted to eligible staff with exact permissions and scope. No public family directory or payment-status badge.

## Enforcement

Enforce authentication eligibility, permissions, scope and field projection in server APIs. Apply identical scope checks to list, detail, search, export, media and reports. UI hiding is not authorization. Public endpoints, caches, metadata and errors must not leak private records.


## Proposed Governance & Operations role map — pending Committee ratification

The owner-supplied 2026-12-26 draft describes President, Secretary, Treasurer, Data & Tech Steward and a two-member Audit Sub-Committee. These are organizational duties, not new authentication categories and not automatic grants.

- President: proposed read-only audit plus approval sign-off.
- Secretary: proposed HOF registry and governance administration.
- Treasurer: proposed finance/ledger administration and disbursement operations, without implied expense approval under the current operative baseline.
- Data & Tech Steward: proposed technical operations without unmasked PII export; eligible account category and exact scope unresolved.
- Audit Sub-Committee: proposed read-only ledger/audit verification; use separate individually permissioned accounts only after approval, with no Auditor login category.

The draft's Treasurer/Cashier expense approval, Secretary+Treasurer Category B approval and Treasurer+Secretary reversal approval conflict with the current authority matrix. They are not effective until ratified and the owner-approved permission baseline is formally amended. The current expense approvers remain Secretary/President; current reversal approver remains Secretary OR President, separate from requester.

## Conflict-of-interest control — proposed

The draft prohibits an office-bearer from approving a payment to themselves, an immediate family member or a business they own. Before implementation, define "immediate family", ownership/control and beneficial interest, disclosure, recusal, alternate independent approver, evidence and Committee-level conflicts. Never allow a conflicted approver to bypass the rule through another account or a self-assigned permission.
