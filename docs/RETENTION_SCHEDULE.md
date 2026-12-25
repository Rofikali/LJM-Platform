# Data retention schedule — pending formal approval

Status: Proposed category-based retention framework. On 2026-12-25 the owner directed us to proceed with this approach. Exact retention periods have not been specified by the owner or Committee. This document intentionally assigns no arbitrary number of months or years and does not authorize automatic deletion.

## 1. Governing principles

- Annual review is mandatory; annual review is not annual deletion.
- Retain only for a documented purpose and applicable legal/accounting requirement.
- Preserve records subject to disputes, investigations, claims, audit needs or legal holds.
- Minimise or anonymise information when identifiable data is no longer needed and the record can lawfully be retained in reduced form.
- Deletion requires authority, preview, dependency check, reason, audit and evidence.
- Backups are a separate recovery control; deletion from primary storage does not imply immediate erasure from immutable backups. Backup expiry must be separately defined.
- User-facing restore/undelete remains out of current release scope.

## 2. Schedule template

| Category | Purpose | Proposed review action | Exact period |
|---|---|---|---|
| Family/person profile | Active administration and verification | Review necessity; correct, minimise or archive when no longer active | Not specified |
| Contribution obligations | Accounting history and dispute resolution | Preserve financial history subject to applicable requirements | Not specified |
| Payments and reversals | Evidence of collection, refunds and reconciliation | Preserve immutable transaction chain | Not specified |
| Receipts | Proof of recorded transaction and audit trail | Preserve original and correction/void history | Not specified |
| Expenses and bills | Accounting, budget and audit evidence | Preserve evidence and approvals | Not specified |
| Committee decisions/minutes | Governance authority and approval evidence | Restricted retention; preserve linked decision records | Not specified |
| Appointment and permission grants | Authority, accountability and access review | Retain while active and as required for historical accountability | Not specified |
| Authentication/session logs | Security, fraud investigation and incident response | Minimise; define a risk-based expiry after legal review | Not specified |
| Audit/security events | Accountability and incident investigation | Protect against alteration; define period after review | Not specified |
| Media and consent records | Publication authority and withdrawal | Remove public asset when authorization withdrawn; retain minimal evidence as justified | Not specified |
| Grievance/incident records | Respond, resolve and demonstrate handling | Restricted access; apply legal hold where relevant | Not specified |
| Backups | Disaster recovery | Define rotation, expiry, encryption and deletion propagation | Not specified |

## 3. Annual review procedure

1. Identify data categories, systems, copies, exports and processors.
2. Identify each category's purpose and legal/accounting basis.
3. Check current legal requirements and open disputes/holds.
4. Decide retain, minimise/anonymise, archive or delete.
5. Identify approver under formal delegation.
6. Record decision date, rationale, category, scope, evidence and next review.
7. Verify deletion execution and relevant backup expiry where approved.
8. Report unresolved categories to the Whole Committee.

## 4. Deletion control

A deletion request must include requester, category, scope, reason, dependency analysis, legal-hold check and proposed action. An authorized approver must approve before execution. Deletion must be idempotent, auditable and resistant to partial failure. Financial records must not be hard-deleted merely to correct a mistake; use adjustment records.

The owner has identified the Whole Committee or Secretary/President under a formally approved delegation as possible authorities. The exact delegation, category boundaries and thresholds remain unapproved.

## 5. Legal and accounting review required

Before setting durations, obtain qualified Indian legal/accounting review for applicable organizational, tax, accounting, privacy, limitation, employment/contract and dispute obligations. Do not assume one universal retention duration applies to every category. Confirm applicable commencement and rules at the time the platform launches.

## 6. Adoption boundary

The owner has approved using this category-based framework as the M0 drafting baseline. This does not approve any duration, legal basis, deletion delegation or backup-expiry period. Obtain qualified Indian legal/accounting review and formal organizational approval before configuring automated retention or deletion.

## 7. Release gate

No production personal-data collection until the organization approves:
- category-specific durations;
- legal-hold procedure;
- deletion delegation and evidence;
- backup expiry and restoration policy;
- processor/copy handling;
- privacy notice and grievance process.
