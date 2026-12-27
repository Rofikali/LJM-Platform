# M0 evidence collection worksheets

**Historical template status:** The owner reports E01–E08 complete and verified offline on 2026-12-27; M0 formal closure is recorded complete under `LJM-RES-2026-12-26`, effective 2026-12-27. These blank worksheets remain templates only and do not contain the private evidence. Refer to `M0_CLOSURE_EVIDENCE_REGISTER.md` for the redacted status. M1 non-production foundation is authorized.

**Status:** Fill-in worksheets only. All actual names, signatures, contact details, photographs, complaint contents, private correspondence, account identifiers and supporting documents must remain in the restricted offline evidence store.
**Purpose:** Help the responsible roles collect evidence consistently before submitting redacted evidence metadata to `M0_CLOSURE_EVIDENCE_REGISTER.md`.

## 1. Evidence cover sheet — use once per evidence package

| Field | Complete for each package |
|---|---|
| Evidence ID | [M0-E01 to M0-E08; sub-ID] |
| Package title | [title] |
| Owner role | [role ID] |
| Acceptance authority | [role / qualified reviewer] |
| Scope and period | [records, systems, locations, dates] |
| Authority to collect | [decision / appointment reference] |
| Evidence gathered | [document/test/inspection IDs; private references only] |
| Method | [inspection, interview, sample, test, observation] |
| Limitations | [missing records, exclusions, uncertainty] |
| Findings | [pass / fail / observation; severity] |
| Remediation | [owner, due date, retest evidence] |
| Reviewer decision | [accepted / conditional / blocked / rejected] |
| Decision date | [date] |
| Restricted storage reference | [offline register reference; no path or URL in GitHub] |
| Public redacted summary | [non-sensitive status only] |

## 2. Appointment and delegation inspection — M0-E03

- [ ] Current Committee/office appointment instrument inspected.
- [ ] Appointee, role, term, effective date and succession checked privately.
- [ ] Delegation instrument identifies grantor, delegate, task, resource scope and expiry.
- [ ] Reserved Committee matters are excluded.
- [ ] Conflict declarations and recusals recorded.
- [ ] Application account maps to one verified individual; no shared account.
- [ ] MFA, recovery, session expiry and offboarding process checked.
- [ ] Exact permission keys and resource scopes map to server-side routes/actions.
- [ ] Treasurer Category A cap and budget constraints are enforced server-side.
- [ ] Expense tier, reversal, receipt and waiver maker-checker rules are tested.
- [ ] Audit Sub-Committee members are separate individual read-only identities.
- [ ] Grant/revocation history and independent review evidence inspected.

**Unresolved questions:** [complete privately]

**Acceptance decision:** [not started / in progress / blocked / accepted; reviewer/date]

## 3. Grievance email readiness — M0-E04

Do not write the mailbox address in this worksheet if it will be stored publicly. Complete privately.

- [ ] Organization control/ownership evidence inspected.
- [ ] Primary and continuity custodians appointed and verified.
- [ ] MFA enabled and tested for each custodian.
- [ ] Recovery factors controlled by organization; obsolete factors removed.
- [ ] Monitoring schedule, coverage and escalation owner documented.
- [ ] Forwarding, delegated access and connected apps reviewed.
- [ ] Access review, offboarding and incident recovery tested.
- [ ] Synthetic test message received, acknowledged and stored securely.
- [ ] Secretary-conflict route tested without exposing the case to the Secretary.
- [ ] Public publication wording approved only after all checks pass.

**Evidence IDs:** [private]
**Acceptance decision:** [not started / in progress / blocked / accepted; reviewer/date]

## 4. Physical grievance desk inspection — M0-E05

- [ ] Proposed location inspected for privacy, accessibility and safe access.
- [ ] Lockable, tamper-evident container inspected.
- [ ] Two custodians appointed and conflict route defined.
- [ ] Two-person opening and transfer procedure rehearsed.
- [ ] Custody log and sealed transfer method tested with synthetic material.
- [ ] Locked restricted storage and access list inspected.
- [ ] Alternative route exists for complaints about either custodian.
- [ ] Friday post-Jumu'ah availability and safe collection arrangements confirmed.
- [ ] Public notice is withheld until the Committee authorizes activation.

**Inspection date and role IDs:** [private]
**Deficiencies and actions:** [private]
**Acceptance decision:** [not started / in progress / blocked / accepted; reviewer/date]

## 5. HOF privacy review — M0-E06

For each field in the ratified whitelist, record a separate purpose/necessity decision:

| Field | Necessary? | Less intrusive alternative | Who needs it? | Notice/correction | Retention trigger | Decision |
|---|---|---|---|---|---|---|
| `hof_full_name` | [yes/no + reason] | [alternative] | [roles] | [process] | [reviewer-approved trigger] | [retain/revise/remove proposal] |
| `family_id` | [yes/no + reason] | [alternative] | [roles] | [process] | [trigger] | [decision] |
| `ward_or_para` | [yes/no + reason] | [alternative] | [roles] | [process] | [trigger] | [decision] |
| `primary_phone` | [yes/no + reason] | [alternative] | [roles] | [process] | [trigger] | [decision] |
| `family_member_count` | [yes/no + reason] | [alternative] | [roles] | [process] | [trigger] | [decision] |
| `contribution_category` | [yes/no + reason] | [alternative] | [roles] | [process] | [trigger] | [decision] |

Required review points:
- [ ] `contribution_category` is not a proxy for religion, health, poverty, disability, caste, or other sensitive circumstance.
- [ ] No free-text explanation or dependent-level data is collected.
- [ ] System-generated non-semantic family ID is used.
- [ ] Public response schema excludes all private HOF fields and individual contribution status.
- [ ] Access projections and exports are field-level, not merely UI-hidden.
- [ ] Notice, correction, verification, complaint and retention procedures are understandable and operational.
- [ ] Two Mahalla/Ward representatives' verification role is limited and documented; Secretary/President remains final verifier.

**Privacy reviewer decision:** [accepted / revise / blocked; date and restricted reference]

## 6. CA/legal review reconciliation — M0-E01 and M0-E02

- [ ] Reviewer qualifications and engagement scope verified privately.
- [ ] Actual organizational legal/accounting classification established.
- [ ] Each record category has its own start event and period.
- [ ] Financial books, receipts, vouchers, bank/UPI, governance, HOF, grievance, media, security logs and backups considered.
- [ ] Legal holds, disputes, audit/tax inquiries and investigations are addressed.
- [ ] Masking and backup lifecycle risks are assessed separately.
- [ ] CA and legal conclusions compared; conflicts resolved in writing.
- [ ] Committee approves a consolidated schedule under GOV-04.
- [ ] No automation enabled by the review alone; separate technical and Committee release gate required.

**Unresolved differences:** [private]
**Consolidated schedule version:** [ID]
**Acceptance decision:** [accepted / blocked; reviewer/date]

## 7. Technical assurance evidence — M0-E07

For every SEC-01 through SEC-24 test in `M0_SECURITY_ASSURANCE_PLAN.md`, capture:

| Field | Required value |
|---|---|
| Test ID | [SEC-xx] |
| Build/commit | [exact immutable SHA] |
| Environment | [isolated test environment; no production PII] |
| Test data | [synthetic fixture ID] |
| Preconditions | [account, grants and state] |
| Procedure | [repeatable steps or automated test reference] |
| Expected result | [specific denial/integrity/privacy outcome] |
| Actual result | [observed outcome] |
| Result | [pass / fail / blocked / not applicable with reason] |
| Tester | [role ID; identity retained privately] |
| Evidence | [restricted screenshot/log/report ID, redacted] |
| Finding/remediation | [severity, owner, due date, retest] |

- [ ] Threat model and data-flow/trust-boundary diagram reviewed.
- [ ] Permission catalogue reconciled to every protected route, export and background job.
- [ ] Authentication, authorization, privacy, ledger integrity and maker-checker tests executed.
- [ ] Backup restore tested and integrity verified; RPO/RTO measured.
- [ ] Dependency/configuration and secret scans reviewed.
- [ ] Independent competent reviewer inspected test method and evidence.
- [ ] Critical/high findings remediated and retested.
- [ ] Residual risk accepted only by the authorized Committee with controls and expiry.

## 8. Formal M0 closure meeting — M0-E08

Before the meeting:
- [ ] M0-E01 through M0-E07 have accepted outcomes or formally justified not-applicable dispositions.
- [ ] All conditional acceptance items are completed or remain explicitly blocking.
- [ ] Committee receives a redacted evidence summary and risk register.
- [ ] Conflicts/recusals and quorum are handled under GOV-04.
- [ ] Proposed decision states scope, effective date, conditions and what remains prohibited.

At the meeting:
- [ ] Committee confirms evidence was available and reviewed.
- [ ] Committee considers unresolved findings and legal/privacy/security limitations.
- [ ] Committee records the decision and vote in restricted minutes.
- [ ] No M1 authority is inferred unless the resolution explicitly authorizes its exact scope.

After the meeting:
- [ ] Restricted signed decision and minutes securely retained.
- [ ] Public repository updated with resolution ID/date and redacted outcome only.
- [ ] M0 register status changed only to reflect actual accepted evidence.
- [ ] M1 remains gated unless separately and explicitly authorized.
- [ ] Fresh CI and independent PR review completed for documentation updates.

**This worksheet is not a closure resolution and cannot close M0.**
