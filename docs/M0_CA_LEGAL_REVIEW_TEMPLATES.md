# M0 GOV-09 — CA and legal review templates

**Status:** Template only — no professional review has been completed by this document.  
**Decision reference:** `LJM-RES-2026-12-26`  
**Control:** The adopted GOV-09 schedule remains conditional. No retention/deletion/masking automation is authorized.

## 1. Why two reviews are required

The Committee made a provisional records-retention decision. It must not be represented as a universal statement of Indian law. A qualified Indian Chartered Accountant should assess accounting, audit, tax and financial-record requirements. A qualified Indian legal professional should separately assess applicable legal obligations, privacy, grievance, consent, disputes, legal holds and data-handling requirements.

The reviewers may identify overlapping issues. Record and reconcile differences; do not let one professional's scope silently substitute for the other's.

## 2. Baseline schedule to review (not pre-approved legal advice)

| Record class | Committee baseline / proposal | Trigger needing confirmation | Review question |
|---|---|---|---|
| General ledger, journals and financial books | Minimum 8 financial years | Financial-year close or other legally relevant event | Is this period sufficient, excessive or otherwise inconsistent with applicable obligations? |
| Receipts, vouchers, invoices and supporting evidence | Not fully specified; derive category-specific period | Transaction, financial-year close, audit/tax filing, dispute | What periods and source-document links are required? |
| Bank statements, UPI settlement and reconciliation | Not fully specified; derive category-specific period | Statement period, reconciliation, audit/tax filing | What must be retained to substantiate each entry? |
| Committee resolutions and approvals | Retain governance history by default | Decision date, term, dispute or legal hold | Which records are permanent or long-term governance evidence? |
| HOF identity/contact fields | Proposed masking 2 years after archival/inactivity | Exact definition of archive/inactivity must be approved | Is masking appropriate; what must remain for financial traceability? |
| Complaint and grievance case records | Not specified; define separately | Closure, appeal, dispute, legal hold | What minimum record is needed, and who may access it? |
| Consent and media permission records | Not specified; define separately | Consent grant/withdrawal and media lifecycle | How long must evidence be retained after media removal? |
| Security/access/audit logs | Not specified; define separately | Log creation, incident, investigation | What period supports accountability without excessive personal-data retention? |
| Encrypted daily backups | 30 days proposed | Backup creation date | Is this operationally sufficient and compatible with holds/recovery? |
| Encrypted monthly backups | 12 months proposed | Backup creation date | Is this compatible with records obligations and restore design? |
| Annual audited snapshot | 8 years proposed | Audit/fiscal-year snapshot date | What must the snapshot contain and how is integrity proven? |

The table is deliberately incomplete where the Committee has not adopted a category-specific period. Reviewers must not infer a duration from adjacent rows.

## 3. CA review memorandum template

Complete privately; publish only a redacted conclusion if appropriate.

### A. Reviewer and scope
- Reviewer name, membership/qualification and firm: [restricted]
- Engagement/authority reference: [restricted]
- Date and period covered: [date]
- Records and processes examined: [list]
- Exclusions and limitations: [list]

### B. Accounting and financial-record questions
- Applicable accounting, audit, tax and other financial-record obligations identified: [cite precise provision/rule and applicability]
- Relevant entity/organizational classification and assumptions: [describe]
- Required books, vouchers, receipts, bank statements, reconciliations and supporting documents: [list]
- Retention start event and duration for each category: [matrix]
- Whether periods run from transaction date, financial-year end, filing, assessment, audit completion or another event: [explain]
- Treatment of disputed, unreconciled, refunded, reversed or waived transactions: [explain]
- Treatment of annual audited snapshots and backup copies: [explain]
- Any category for which the proposed 8-financial-year baseline is insufficient or excessive: [explain]
- Recommended controls for retrieval, integrity, readability and audit trail: [explain]

### C. CA findings
| Finding ID | Category | Finding / source | Risk | Required remediation | Owner role | Due date |
|---|---|---|---|---|---|---|
| CA-01 | [category] | [finding] | [rating] | [action] | [role] | [date] |

### D. CA conclusion
- [ ] Accept proposed schedule as written for the categories reviewed.
- [ ] Accept subject to amendments listed below.
- [ ] Do not accept; revised schedule required.
- [ ] Unable to conclude due to missing evidence.

Reasoned conclusion and exact category-by-category amendments: [complete]

Reviewer signature and date: [restricted]

## 4. Legal review memorandum template

### A. Reviewer and scope
- Reviewer name, qualification and engagement reference: [restricted]
- Date and scope: [date/scope]
- Entity/organization facts and assumptions: [describe]
- Applicable jurisdictions and legal regimes examined: [list]
- Exclusions and limitations: [list]

### B. Legal and privacy questions
- Which laws, rules, registrations or legal classifications actually apply to this organization and its activities? Cite the precise provisions and explain applicability.
- What retention obligations apply to each record category?
- What legal hold, litigation, investigation, audit, complaint or dispute events suspend normal disposition?
- Is HOF contact masking after two years from archival appropriate? Define archival/inactivity precisely and identify fields that may or may not be masked.
- Can financial records be retained while unnecessary contact data is masked? Specify the safe linkage/pseudonymization design.
- What notice, purpose, consent, access, correction, grievance and security obligations apply to HOF and grievance records?
- What restrictions apply to children/minors' images and identifiable event/directory photography?
- What obligations apply to the grievance channel, confidentiality, escalation and response handling?
- What rules apply to third-party processors, hosting, cross-border access, breach response and incident records, if applicable?
- What should happen when legal obligations conflict with Committee policy or an individual's request?
- Are backup retention periods and expiry processes compatible with legal holds and restoration duties?

### C. Legal findings
| Finding ID | Legal topic | Exact authority / provision | Applicability reasoning | Required action | Owner role |
|---|---|---|---|---|---|
| LEG-01 | [topic] | [citation] | [reason] | [action] | [role] |

### D. Legal conclusion
- [ ] Accept proposed schedule as written for the matters reviewed.
- [ ] Accept subject to amendments.
- [ ] Do not accept; revised policy required.
- [ ] Unable to conclude due to missing facts/evidence.

Required policy amendments and operational conditions: [complete]

Reviewer signature and date: [restricted]

## 5. Consolidated retention matrix — reviewer output

The CA and legal reviewer should jointly reconcile a single matrix. Do not enable automation from the draft table above.

| Record category | Purpose | Data elements | Start event | Minimum period | Maximum/cleanup rule | Legal-hold triggers | Access roles | Disposition method | Approver |
|---|---|---|---|---|---|---|---|---|---|
| [category] | [purpose] | [fields] | [event] | [period] | [rule] | [events] | [roles] | [method] | [role] |

For every category, document:
- Whether the period is legally required, Committee policy, operational need or recommendation.
- Whether the period is a minimum, maximum or review date.
- What is retained in backups and how backup restoration interacts with a disposition request.
- Whether masking, pseudonymization or deletion is appropriate and whether financial traceability remains intact.
- Who authorizes disposition, how a legal hold is checked, and how execution is independently verified.

## 6. Acceptance and change control

1. Store signed professional reports in the restricted organizational register, not GitHub.
2. Record reviewer qualification, scope, date, outcome and a non-sensitive evidence ID in `docs/M0_CLOSURE_EVIDENCE_REGISTER.md`.
3. The Committee reviews and formally accepts any policy changes under GOV-04.
4. Update `docs/RETENTION_SCHEDULE.md`, privacy documentation, backup/recovery requirements and relevant tests in a reviewed PR.
5. Keep all automated deletion, contact masking and backup expiry disabled until the final matrix, legal-hold mechanism, inventory, encryption/key custody, restore testing, operational ownership and separate release approval are complete.
6. If professional advice conflicts, mark GOV-09 BLOCKED and obtain clarification. Do not choose the less restrictive interpretation by default.

**No professional opinion is supplied by this template.** The reviewer must independently research current law and the organization's actual legal classification and circumstances.
