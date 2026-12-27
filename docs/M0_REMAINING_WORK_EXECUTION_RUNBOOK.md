# M0 remaining-work execution runbook

**Historical status:** The owner reports M0-E01–E08 complete offline and formal M0 closure effective 2026-12-27. This runbook is retained as the evidence-collection method record; its former pending/blocked statements are superseded by the redacted closure attestation in `M0_CLOSURE_EVIDENCE_REGISTER.md`. No private evidence is stored here. Verified GOV-06 channels: `ljmcommitte@gmail.com`; Lokampur Jame Masjid Office, Lakhimpur, Assam 787031, Fridays post-Jumu'ah. M1 non-production foundation is authorized.

**Status:** Execution guide only. No outstanding real-world evidence is represented as completed.
**Resolution:** `LJM-RES-2026-12-26`
**M0 status:** OPEN
**M1 status:** GATED
**Evidence privacy:** Full source evidence stays in the restricted offline organizational register. GitHub receives only redacted status, role IDs, dates and evidence IDs.

## 1. Purpose and order

This runbook turns the M0 evidence register into a practical sequence. Complete work in this order because later acceptance depends on earlier governance and privacy decisions.

| Sequence | Evidence | Workstream | Required output | Gate |
|---:|---|---|---|---|
| 1 | E03 | Appointments, delegations and scoped grants | Verified private register; no automatic permissions | Required before any account grant |
| 2 | E01/E02 | CA and legal retention review | Two signed professional memoranda and reconciled category schedule | Required for M0 closure |
| 3 | E06 | HOF necessity/privacy | Accepted field-by-field assessment and notice | Required before production HOF collection |
| 4 | E04/E05 | Grievance channels | Email and physical desk inspection evidence | Required before channel activation/publication |
| 5 | E07 | Technical assurance | Build-specific security evidence and independent report | Required before M0 closure / M1 authorization |
| 6 | E08 | Formal M0 closure | Committee decision and redacted closure status | Required before M1 |

The sequence may be adjusted by the Committee, but no dependency may be waived by a software maintainer. Parallel professional review is acceptable if each reviewer receives the same controlled record inventory and assumptions.

## 2. E03 — private appointment, delegation and individual grants

**Owner:** Secretary. **Acceptance:** President and authorized Committee authority, with independent review.

1. Inventory each office-holder and proposed delegated team/person using private identity verification.
2. Inspect the actual appointment instrument, appointment route, effective date, term/end event, succession status and any limitations.
3. Distinguish three separate things: office appointment, organizational delegation, and application permission grant.
4. Record the delegating authority, delegate, purpose, allowed action, resource scope, excluded/reserved matters, effective period, review date, conflict declaration and revocation route.
5. For every account, verify unique person identity, individual account, MFA, recovery, session controls and offboarding.
6. Map each proposed grant to an exact permission key and resource scope in `M0_PERMISSION_MATRIX.md`; reject wildcard or role-title-derived grants.
7. Confirm maker-checker separation and Treasurer's Category A cap enforcement as policy requirements, not merely UI rules.
8. Do not grant any permission until the appointment/delegation and technical control are accepted. Do not grant delete, masking, backup-expiry or Auditor-login capabilities.

**Acceptance evidence:** Restricted completed register, instrument inspection log, individual grant list, conflict record, reviewer decision and redacted evidence ID.

## 3. E01/E02 — separate qualified CA and legal reviews

**Owners:** Treasurer/records custodian for CA package; Secretary for legal package. **Acceptance:** Each qualified professional for their opinion; Committee for resulting policy changes.

Prepare one controlled inventory of records and copies: ledger, obligations, payments, receipts, vouchers, invoices, bank/UPI reconciliation, Committee decisions, appointment/delegation records, HOF/contact fields, grievances, consent/media, security/access logs, exports and backups.

For the CA:
- Provide organizational/accounting context, financial-year convention, transaction examples using synthetic or properly redacted data, audit needs and proposed GOV-09 durations.
- Ask for category-specific periods, commencement triggers, source evidence, audit/tax requirements, holds, corrections and treatment of archived HOF identifiers.
- Require a signed memorandum identifying scope, assumptions, qualifications, limitations and unresolved questions.

For the legal professional:
- Provide the legal entity/organizational status and governance instruments privately, proposed data flows, field inventory, privacy notice draft, grievance design, consent/media process and retention proposal.
- Ask for applicable law at the time of launch, recordkeeping and limitation duties, privacy/notice/rights, grievance, consent, legal holds, HOF field necessity and backup/copy handling.
- Require a signed opinion with scope, assumptions, limitations and explicit recommendations.

Reconcile each disagreement in a private issue log. The Committee must decide policy amendments; a reviewer cannot silently amend the ratified resolution. Until professional advice and Committee acceptance are complete, all retention/destruction automation remains prohibited.

**Acceptance evidence:** Two separately signed memoranda, professional qualification/engagement verification held privately, category matrix, issue log, Committee disposition and redacted evidence IDs.

## 4. E06 — HOF field necessity and privacy acceptance

**Owner:** Secretary / Data_Tech_Steward. **Acceptance:** President or Committee-designated independent privacy reviewer.

Review each ratified field separately: `hof_full_name`, `family_id`, `ward_or_para`, `primary_phone`, integer `family_member_count`, `contribution_category`.

For each field document purpose, necessity, less intrusive alternative, classification, who sees it, whether it is exported, notice wording, correction route, retention trigger and abuse scenario. Confirm that family_member_count is an integer aggregate and no dependent rows/names are created.

**M0-E06 acceptance:** `contribution_category` is accepted only as a neutral, non-sensitive operational code. Define the permitted code set and notice before any production collection. It must not reveal poverty, hardship, health, disability, caste, religion or another sensitive circumstance; do not collect explanatory free text.

Check family_id generation is random/non-semantic and that public views reveal no family-level data or payment status. Approve a privacy notice in understandable languages and a verified contact route before collection.

**Acceptance evidence:** Completed assessment, approved field dictionary, access matrix, notice, correction process, reviewer sign-off and redacted evidence ID.

## 5. E04/E05 — grievance channel verification

**Owner:** Secretary (Grievance Officer). **Acceptance:** President or independent Committee-designated authority.

Email verification must inspect organization control, custodian identity, MFA, recovery, monitoring cadence, forwarding, access revocation, continuity and a synthetic receipt/acknowledgement test. Do not place the address in this runbook, GitHub, a public site or a test fixture.

E05 is owner-reported COMPLETE (2026-12-27): the locked grievance drop-box at Lokampur Jame Masjid Office, Lakhimpur, Assam 787031, Fridays post-Jumu'ah, was inspected and confidential custody verified. Continue lock integrity, privacy, two-person opening, custody log, sealed transfer to restricted storage, alternative routing for complaints about custodians and accessible instructions; re-inspect after relocation or custodian change.

**Acceptance evidence:** Signed inspection checklist, synthetic end-to-end test, custodian appointment references, defect/remediation log, Committee activation decision and redacted evidence IDs. Publish neither channel before acceptance.

## 6. E07 — technical security assurance

**Owner:** Data_Tech_Steward. **Acceptance:** Independent competent reviewer and authorized Committee authority.

Do not mark the 24-test matrix passed until an application build and controlled test environment exist. At that time:
1. Freeze a build/commit and environment description.
2. Use synthetic accounts and synthetic family/financial records only.
3. Map each protected route/action/export/background job to permission, resource scope and workflow gates.
4. Test unauthenticated, cross-family, cross-role, self-approval, privilege-escalation, IDOR, injection, XSS, CSRF, brute-force, logging, export, concurrency and restore cases.
5. Verify no delete/masking/backup-expiry capability exists.
6. Record exact expected and actual results, tester, date, build, artifacts and failures.
7. Track findings by severity; fix and independently retest critical/high issues.
8. Have an independent reviewer inspect architecture, test evidence, backup/recovery, secrets, dependencies and operational controls.

A documentation validator pass is not an application security test. No current application test is certified by this runbook.

## 7. E08 — formal M0 closure

Only schedule the closure decision after E01–E07 have accepted outcomes or formally justified not-applicable decisions under the evidence register.

The Committee pack must include:
- Redacted evidence register and acceptance status for every E01–E07 item.
- CA/legal review outcomes and Committee disposition of each recommendation.
- Confirmed appointment/delegation status and exact grants, with private annexes retained offline.
- Grievance-channel verification and activation decision.
- HOF field/privacy acceptance and approved notice.
- Independent security report, remediation status and residual-risk decisions.
- Outstanding limitations, owners, due dates and explicit release boundaries.

The Committee must record quorum, eligible voting basis, outcome, conditions, effective date and authorized sign-off in its restricted minutes. Publish only a redacted resolution ID, date, decision and evidence references. The closure record must separately state whether M1 is authorized and its exact scope.

## 8. Stop conditions

Stop and escalate rather than proceeding if:
- appointment or delegation evidence is missing, expired, conflicted or ambiguous;
- a professional reviewer cannot establish scope or identifies unresolved legal/accounting risk;
- `contribution_category` encodes sensitive personal circumstances;
- mailbox or physical grievance custody is not private and controlled;
- any account is shared, over-scoped or lacks individual MFA/revocation;
- any critical/high security finding remains open;
- private or production data appears in GitHub, CI logs, fixtures or public pages;
- a requested action would enable deletion, masking, backup expiry, live payments or production access before separate approval.

## 9. Evidence recording format

For every evidence item record privately: evidence ID/sub-ID, owner, reviewer, date, scope, source documents inspected, test/build if applicable, findings, limitations, remediation, acceptance decision, conditions, next review date and restricted storage reference.

Public repository update format: evidence ID, status (NOT STARTED / IN PROGRESS / SUBMITTED / ACCEPTED / BLOCKED / NOT APPLICABLE), completion date if real, reviewer role, redacted outcome and next action. Never publish names, qualifications linked to identifiable individuals, signatures, addresses, mailbox details, complaint content, attendance or private evidence paths.

## 10. Current status declaration

Historical note at original runbook publication: no evidence had then been inspected. This note is superseded by the owner-reported E01–E08 completion attestation dated 2026-12-27 and recorded in M0_CLOSURE_EVIDENCE_REGISTER.md. M0 is recorded COMPLETE; M1 non-production foundation is authorized.
