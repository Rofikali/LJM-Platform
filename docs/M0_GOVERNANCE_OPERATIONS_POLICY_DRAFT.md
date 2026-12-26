# Governance & Operations Policy — M0/M1 Baseline

**Organization:** Lokampur Jame Masjid (LJM)  
**System:** Family Contribution & Administration Platform  
**Status:** Draft for Committee Ratification — NOT ADOPTED  
**Version:** Draft 1  
**Authority:** Owner-submitted proposal; no Committee resolution or ratification evidence has yet been supplied.

## 0. Status, precedence and implementation boundary

This document records the owner's proposed operational policy for Committee consideration. It is not evidence that the Committee has adopted the rules. Until a signed/recorded resolution is attached to the private governance register:

- Existing accepted owner decisions remain the operative platform baseline.
- New numeric thresholds, approval combinations, quorum, voting, notice, service-level targets, retention durations and backup rotations are proposals only.
- No application permission, financial authority, deletion authority or production workflow is granted by this draft.
- No production financial execution, destructive deletion, live personal-data collection or public release is authorized by this draft.
- On ratification, record the resolution ID, date, attendees, quorum evidence, vote, effective date, policy version, approver and any amendments. Update the accepted decision register and implementation specs in a separate reviewed change.

The draft intentionally preserves unresolved internal conflicts in Section 10 instead of silently choosing one interpretation.

## 1. Expense categories, limits and budget authority — proposed

The proposed categories are:

| Category | Proposed scope | Proposed limit | Proposed authority |
|---|---|---:|---|
| A — Routine operations/utilities | Electricity, water, cleaning and consumables | Up to ₹5,000 per month | Treasurer/Cashier within a pre-approved annual budget |
| B — Minor maintenance/repairs | Plumbing, electrical and audio/PA repairs | ₹5,001–₹25,000 per incident | Secretary + Treasurer joint approval |
| C — Major capital works, events and welfare aid | Construction, Ramadan/Eid arrangements, medical/emergency community aid | Above ₹25,000 | Formal Executive Committee resolution by majority vote |

The source draft describes limits as per single transaction/event, while Category A is expressed as a monthly limit. The Committee must clarify whether Category A is a monthly aggregate cap, a per-transaction cap, or both, and how splitting purchases is prevented.

All expenditure must be within a recorded budget or have the required exception decision. Cash and UPI remain the only currently accepted software payment methods; this draft does not add cheque, card or bank-transfer execution workflows.

## 2. Secretary and President approval matrix — proposed

- **Up to ₹10,000:** Either President or Secretary may independently authorize an urgent routine expense, countersigned by the Treasurer.
- **Above ₹10,000:** President and Secretary must jointly approve a single expense, vendor contract or welfare disbursement.
- **Conflict of interest:** An office-bearer must not approve a payment to themselves, an immediate family member or a business they own.

This matrix must be read together with Section 1 and Section 10. It is not yet an executable authorization rule. The Committee must define the interaction between category authority, the ₹10,000 threshold, Committee-reserved spending and emergency authority. A conflict-free alternate approver and recusal evidence must be defined before a conflicted approval can proceed.

## 3. Formal delegation register — proposed

The owner proposes the following organizational responsibilities:

| Role/team | Proposed responsibility | Proposed system scope |
|---|---|---|
| President | Oversight, high-value approval and proposed tie-break vote | Read-only audit plus explicit approval sign-off |
| Secretary | Day-to-day administration, notices/minutes and HOF registry oversight | HOF registry and governance administration |
| Treasurer | Contribution reconciliation, expense disbursement, bank/cash ledger | Finance and ledger administration |
| Data & Tech Steward | System maintenance, synthetic-to-production gate checks and backup verification | Technical operations; no unmasked personal-data export |
| Audit Sub-Committee (two members) | Quarterly receipt-to-ledger verification | Read-only ledger and audit access |

These are proposed scopes, not automatic grants. Each individual requires an eligible account category, named appointment/delegation evidence, exact permission keys, resource scope, effective dates, review and revocation. Do not create shared accounts.

The existing authentication boundary permits Superuser, Admin, Treasurer and explicitly permissioned Operator accounts only. The Data & Tech Steward and Audit Sub-Committee are organizational assignments, not new login categories. Before implementation, the Committee/owner must decide whether the Steward receives narrowly scoped Admin or Permissioned Operator access, and whether audit members receive separate, read-only Permissioned Operator accounts. Do not silently broaden the current accounting-only Operator boundary or create an Auditor login category.

"Finance & Ledger Admin" means finance-domain administration only; it must not imply system administration, user/role administration or expense approval beyond the ratified matrix.

## 4. Committee quorum, voting, notice and minutes — proposed

- **Regular meetings:** At least seven days' written or WhatsApp notice with agenda.
- **Emergency meetings:** At least 24 hours' notice identifying the urgent matter.
- **Quorum:** At least 50% + 1 of total Executive Committee membership, in person or by verified video call. For implementation, interpret this provision as a strict majority of the current eligible total membership, subject to confirmation of the official membership denominator.
- **Voting:** Simple majority greater than 50% of members present.
- **Tie:** President casts a deciding vote.
- **Minutes:** Secretary records attendance, motions, vote counts and financial approvals within 48 hours. Minutes are confirmed and signed at the start of the next meeting.

Before software enforcement, confirm the official Committee membership list and denominator, rounding formula, voting denominator, treatment of abstentions/recusals, tie-break when the President is absent or conflicted, electronic attendance evidence, notice delivery evidence, and minute correction/approval procedure. A Committee decision must not be treated as valid solely because an application user marks a quorum checkbox.

## 5. Payment reversals, corrections and emergency disbursements — proposed

### 5.1 Immutable financial records

No financial or contribution record may be silently deleted or overwritten. Corrections must be new linked Reversal/Adjustment entries referencing the original transaction ID, with a written reason, evidence, actor and audit history.

### 5.2 Reversal approval

The draft proposes dual approval by the Treasurer and Secretary. This conflicts with the currently accepted rule that a reversal requires separate approval by the Secretary or President. The Committee must explicitly choose the approver set and preserve maker/checker separation. The requester must not approve their own request.

### 5.3 Refund timing and destination

The draft proposes refunding to the original payment source/account within seven working days. Define how this applies to cash receipts, failed/pending UPI transactions, disputed settlement, unreachable payers and cases where the original source cannot accept a refund. Record request, approval, execution and reconciliation separately; never mark a refund paid merely because it was approved. The seven-working-day target remains proposed.

### 5.4 Emergency disbursement

The draft proposes that President and Secretary may jointly authorize up to ₹25,000 for urgent medical aid or critical facility damage by written message/email; the transaction would be recorded within 24 hours with `EMERGENCY_OVERRIDE` and ratified at the next Committee meeting.

This is a proposed exception, not an approved software bypass. Define what qualifies as an emergency, permitted evidence/channel, spending categories, availability of both approvers, maximum cumulative amount, record-entry responsibility, what happens if the next meeting rejects ratification, and whether the general Committee/category limits also apply. The system must preserve the original authorization evidence and must not retroactively fabricate approval.

## 6. Privacy and grievance contact — proposed

- Proposed Grievance Officer: Secretary, or a formally appointed Data Steward.
- Proposed email placeholder: `privacy@lokampurjamemasjid.org` — **unverified; do not publish or send personal data until the organization confirms domain ownership, mailbox activation, access controls and monitoring**.
- Proposed physical route: Masjid Office Notice Board / Secretary Desk, Fridays after Jumu'ah. Confirm actual availability and secure handling before publication.
- Proposed service levels: acknowledge within three working days and target resolution within 15 working days.

The Committee must formally designate the contact person, alternate/escalation, organization-controlled channel, access restrictions, evidence logging, working-day calendar, pause/extension rules and urgent security/privacy incident path. A service-level target does not override statutory response periods.

## 7. Photograph consent and removal — proposed

- Photographs are not required for HOF registration or contribution tracking.
- Identifiable public or internal display requires explicit written or documented verbal consent for the specified purpose and channels; parent/guardian authorization is required for minors.
- Any individual or HOF may request removal without giving a reason.
- Proposed operational target: remove the image from active platform views and organization-controlled public channels within 48 hours and confirm completion.

Before adoption, define whether internal display requires the same consent, how verbal consent is recorded and verified, how guardianship is checked proportionately, how derivative images/caches/social platforms are handled, and what minimal evidence is retained. The 48-hour target can apply to systems under LJM's control; third-party copies/caches cannot be guaranteed to disappear within that period. Disputed media should be restricted promptly while the request is verified.

## 8. HOF fields and family-member count verification — proposed

The draft proposes this whitelist:

1. HOF full name.
2. System-generated unique Family ID.
3. Residential Ward / Para / House Identifier.
4. Primary contact number (mobile/WhatsApp).
5. Total family-member count as an integer; no individual dependent names, ages or ID numbers.
6. Contribution status/category, e.g. Standard or Exempt/Zakat-eligible.

The field list is a proposal, not permission to collect every field automatically. Ward/Para/House and contact number require documented necessity, access classification and retention. A contribution category such as Zakat-eligible may reveal sensitive personal circumstances; store only a minimal approved category when operationally necessary, restrict it tightly, and do not store explanatory details without a separate decision. Keep public views free of these fields.

### Proposed verification

- Initial onboarding: two local Mahalla/Ward representatives confirm residence within Lokampur jurisdiction and check for duplicate household registration.
- Annual census: before Ramadan, Secretary/Ward representatives check the aggregate count with the HOF and update the integer for household changes.

This is to be reconciled with the existing requirement that Secretary or President verifies authoritative HOF/family creation or material changes. The proposed representatives may provide verification evidence; define who performs the final authoritative approval, how representatives are appointed, how disagreement/absence is handled and how duplicates are resolved without collecting a full individual roster.

## 9. Retention and backup profile — proposed, subject to legal/accounting review

The draft proposes:

| Data class | Proposed handling | Status |
|---|---|---|
| Live financial/contribution records | No automated deletion; preserve ledger history | Consistent with retain-by-default principle |
| Contribution and expense ledgers | Minimum eight financial years after year-end close, read-only archival state | Proposed duration; legal/CA review required |
| Inactive/relocated HOF records | Archive on relocation/household merger; mask contact details after two years of inactivity; preserve anonymized contribution totals | Proposed; masking trigger, authorization, re-identification risk and legal hold need review |
| Daily encrypted backups | 30-day rolling retention | Proposed expiry/rotation |
| Monthly encrypted snapshots | 12-month rolling retention | Proposed expiry/rotation |
| Annual audited snapshot | Eight years in encrypted offline/cold storage | Proposed retention |

The proposed eight-year period is not represented here as a verified universal Indian legal requirement. A qualified Indian Chartered Accountant/legal reviewer must identify the actual record categories, applicable laws, starting event and minimum/maximum periods before adoption.

There is a deliberate distinction between (a) no automatic deletion of live organizational records and (b) proposed scheduled backup rotation. Backup expiry is still destruction of a copy and must not be enabled until the Committee expressly approves the schedule, legal-hold exceptions, backup inventory, restore tests, encryption/key custody and deletion evidence. Annual snapshots and all held records must be excluded from ordinary expiry. The existing owner instruction to retain records until the Committee, Secretary or President directs otherwise remains operative until the new schedule is ratified.

## 10. Ratification blockers and conflict register

The following must be resolved in the Committee's ratified resolution before implementation:

| ID | Conflict / ambiguity | Required decision |
|---|---|---|
| GOV-01 | Existing owner rule limits expense authorization to Secretary/President; Section 1 proposes Treasurer/Cashier authority for Category A and Secretary+Treasurer for Category B | Explicitly approve or reject each proposed role's authority and define precedence |
| GOV-02 | Category A monthly ₹5,000 limit vs document heading's per-transaction/event framing | Define monthly aggregate, per-transaction limit and anti-splitting control |
| GOV-03 | Category B ₹5,001–₹25,000 authority vs Section 2 ₹10,000 independent/joint threshold | Provide one consistent category × amount approval matrix |
| GOV-04 | Category C Committee majority vs Section 2 dual President+Secretary approval above ₹10,000 | State whether Committee resolution and office-holder co-signatures are cumulative |
| GOV-05 | Emergency joint approval up to ₹25,000 vs Category C and general >₹10,000 rule | Define exception scope, cap, ratification and failure handling |
| GOV-06 | Existing reversal approver: Secretary or President; draft: Treasurer and Secretary | Select approval rule and maker/checker roles |
| GOV-07 | Data & Tech Steward is outside current login categories; Operator is currently accounting-only | Select eligible account category and exact least-privilege grants |
| GOV-08 | Audit Sub-Committee members have no Auditor login category | Decide whether individually provisioned read-only Permissioned Operator accounts are allowed |
| GOV-09 | President tie-break vs conflicts/absence; voting denominator and abstentions | Define recusal, alternate procedure, denominator and tie process |
| GOV-10 | Two ward representatives vs Secretary/President verification authority | Define who attests and who gives final authoritative verification |
| GOV-11 | HOF contact/address and contribution category are not yet approved mandatory fields | Confirm necessity, optionality, classification, access and notice |
| GOV-12 | 48-hour photo removal and 3/15-day grievance targets | Define working calendar, third-party channel limits and escalation |
| GOV-13 | Eight-year ledger retention, two-year contact masking and backup rotation | Obtain category-specific CA/legal review and Committee approval before enabling expiry |
| GOV-14 | "Immediate family" and business conflict scope | Define relationship scope, disclosure, recusal and independent alternate approver |
| GOV-15 | "Written/WhatsApp notice" and "verified video call" | Define evidence, approved channels, identity/attendance validation and records custody |

## 11. Ratification record template

Complete privately after a valid Committee decision:

- Policy version:
- Resolution/decision ID:
- Meeting date/time and medium:
- Notice issued/date/channel:
- Total eligible Committee members:
- Members present and attendance evidence:
- Quorum calculation and result:
- Agenda/motion:
- Votes for / against / abstained / recused:
- Conflict disclosures and recusals:
- Approved amendments:
- Resolution outcome:
- Effective date:
- Secretary/minute reference:
- President/authorized signatory:
- Supporting evidence location:
- Implementation owner and review date:

Do not commit actual attendance lists, signatures, private contact details or confidential minutes to this public repository.

## 12. Implementation gate

Until ratification and resolution of the blockers above:
- retain the existing owner-approved M0 authority rules;
- keep new role/amount/quorum/retention settings non-configured or disabled;
- do not grant Treasurer/Cashier expense-approval permissions;
- do not change payment-reversal approvers;
- do not enable scheduled live-data deletion or backup expiry;
- do not collect optional HOF fields or sensitive contribution categories by default;
- do not publish the placeholder email address;
- do not promise third-party media takedown within 48 hours;
- use synthetic data only for M1 engineering.

After ratification, implement the exact approved matrix through versioned configuration, server-side RBAC, audit events and tests. M1 remains engineering foundation only; this draft does not authorize M2–M9 or production release.
