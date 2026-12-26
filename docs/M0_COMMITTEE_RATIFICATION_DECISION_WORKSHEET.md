# M0 Committee Ratification Decision Worksheet

**Organization:** Lokampur Jame Masjid (LJM)  
**System:** Family Contribution & Administration Platform  
**Status:** Proposed for Committee decision — NOT ADOPTED  
**Policy version under consideration:** M0 Governance & Operations Draft 1 + this worksheet, version 1.1  
**Resolution reference:** [COMMITTEE_DECISION_PENDING]

> This is a decision-preparation document, not a resolution or legal opinion. Every proposal below remains inactive until the Committee validly adopts it, the resolution is signed/recorded in the organization's restricted register, and any required owner confirmation is recorded. Existing accepted owner decisions remain operative until then.

## Instructions for the Committee

For each of the nine decisions, mark **Approve**, **Approve with amendment**, **Reject**, or **Defer**. Write exact amendments in the space provided. Do not leave a threshold or permission ambiguous. The signed resolution and private attendance/evidence record must remain in the organization's restricted/offline register; do not put names, signatures, phone numbers, family data or confidential minutes in this public repository.

**Resolution ID:** [COMMITTEE_DECISION_PENDING]  
**Meeting date:** [COMMITTEE_DECISION_PENDING]  
**Policy effective date:** [COMMITTEE_DECISION_PENDING]  
**Eligible Committee membership denominator:** [COMMITTEE_DECISION_PENDING]  
**Members present / verified remote participants:** [COMMITTEE_DECISION_PENDING]  
**Quorum calculation and result:** [COMMITTEE_DECISION_PENDING]  
**Notice issued on / notice method:** [COMMITTEE_DECISION_PENDING]  
**Vote totals (for / against / abstain / recused):** [COMMITTEE_DECISION_PENDING]  
**Restricted signed-minutes/evidence reference:** [COMMITTEE_DECISION_PENDING]

---

## Decision 1 — Expense categories, monetary limits and budget authority

**Proposed wording for decision**

| Category | Scope | Proposed limit | Proposed approval |
|---|---|---:|---|
| A — Routine / utilities | Electricity, water, cleaning, consumables and routine operations | Up to ₹5,000 per month | Treasurer within a Committee-approved budget |
| B — Minor repairs / maintenance | Plumbing, electrical, PA/audio and minor facility repairs | ₹5,001–₹25,000 | Secretary + Treasurer joint approval |
| C — Major works / events / welfare | Construction, major works, Eid/Ramadan events and welfare disbursements | Above ₹25,000 | Formal Executive Committee majority resolution |

**Clarifications that must be resolved:** Is Category A a monthly aggregate cap across all related spending or a per-category cap? Are related invoices aggregated to prevent splitting? Is the threshold measured per incident, contract or commitment? What happens when the approved budget is exceeded? Does a Committee-reserved class require a resolution regardless of amount?

**Existing owner-approved conflict:** only the Secretary and President may authorize organizational expenses. Category A Treasurer authority and Category B Secretary+Treasurer approval would change that rule. Such a change requires explicit owner confirmation in addition to valid Committee ratification. Until both are recorded, the existing authority remains operative and no Treasurer expense-approval permission may be granted.

Decision: [COMMITTEE_DECISION_PENDING]  
Exact adopted wording / amendments: [COMMITTEE_DECISION_PENDING]  
Resolution clause / vote reference: [COMMITTEE_DECISION_PENDING]

## Decision 2 — President / Secretary approval matrix and conflicts of interest

**Proposed wording for decision**

- Up to ₹10,000: President **or** Secretary may independently authorize, with Treasurer countersignature as a recording/reconciliation control.
- Above ₹10,000: President **and** Secretary jointly approve.
- Vendor contracts and welfare disbursements: President **and** Secretary jointly approve, subject to any mandatory Committee-reserved approval under Decision 1.
- A person must not approve a payment or contract benefiting themselves, an immediate family member, or a business they own/control or have a material interest in.
- A conflicted person discloses the conflict, does not approve or vote on that matter, and the decision is routed to an authorized non-conflicted body/person under a formally adopted procedure. No alternate authority is implied.

**Clarifications:** Define whether the Treasurer countersignature is confirmation of recording/budget evidence or a substantive approval. Define “immediate family”, material interest, disclosure register, recusal evidence, and the route if the President or Secretary is conflicted/unavailable. Reconcile this matrix with Category A/B/C authority and the existing owner-approved authority boundary.

Decision: [COMMITTEE_DECISION_PENDING]  
Exact adopted wording / amendments: [COMMITTEE_DECISION_PENDING]  
Owner confirmation for any change to existing authority: [COMMITTEE_DECISION_PENDING]  
Resolution clause / vote reference: [COMMITTEE_DECISION_PENDING]

## Decision 3 — Formal delegation register and role-to-permission mapping

**Proposed roles (organizational roles are not new login categories)**

| Role ID | Organizational role | Proposed scope | Proposed system permission boundary |
|---|---|---|---|
| ROLE-PRESIDENT | President | Governance oversight, approvals assigned by ratified matrix, escalation | Explicit approval actions and limited governance/audit read; no automatic user administration |
| ROLE-SECRETARY | Secretary | Records, HOF verification, Committee notices/minutes, approvals assigned by ratified matrix | Explicit HOF/governance administration and approval actions |
| ROLE-TREASURER | Treasurer | Contribution recording, receipts within approved scope, cash/UPI reconciliation, finance reports | Finance/ledger operations; expense approval only if separately ratified and owner-confirmed |
| ROLE-DATA-TECH-STEWARD | Data & Tech Steward | Technical maintenance, release checks, backup verification | Narrow technical maintenance only; no financial approvals, HOF PII export or unrestricted user/role administration |
| ROLE-AUDIT-SUBCOMMITTEE | Audit Sub-Committee (two members) | Periodic receipt-to-ledger/control verification | Two separate individual accounts, read-only, limited to necessary ledger/audit evidence; no write, payment, approval or unmasked PII export |

Current login categories remain Superuser, Admin, Treasurer and explicitly permissioned Operator. Do not create an Auditor login category or shared accounts. Any expansion of Permissioned Operator beyond its current accounting-related scope requires explicit approval. Server-side authorization must enforce every permission and resource scope.

**Private/offline register fields:** Role ID; private person reference (not name in public Git); appointment instrument/resolution reference; appointing authority; effective date; end/review date; permission keys; data/resource scope; limits; conflict declaration; grantor; revocation condition; review evidence. Keep personal identities and signed instruments offline/restricted.

Decision: [COMMITTEE_DECISION_PENDING]  
Approved permission keys and scopes: [COMMITTEE_DECISION_PENDING]  
Appointment/term/revocation rule: [COMMITTEE_DECISION_PENDING]  
Resolution clause / vote reference: [COMMITTEE_DECISION_PENDING]

## Decision 4 — Committee quorum, voting, tie-break, notice and minutes

**Proposed wording for decision**

- Regular meeting notice: at least 7 days.
- Emergency meeting notice: at least 24 hours, with reason and limited agenda.
- Quorum: 50% + 1 of the Executive Committee membership.
- Voting: simple majority, greater than 50% of members present and entitled to vote.
- Tie: President holds the casting vote.
- Minutes: Secretary drafts minutes within 48 hours; minutes are confirmed at the next meeting.

**Clarifications:** Define the authoritative membership denominator, treatment of vacancies/suspensions, rounding method, whether quorum is recalculated for conflicted items, abstentions and recusals, what counts as “present”, remote attendance verification, notice delivery evidence, and the President's absence/conflict when a tie occurs. Confirm whether documented Committee group decisions are valid under the governing instrument and how they are recorded.

Decision: [COMMITTEE_DECISION_PENDING]  
Exact denominator / quorum formula: [COMMITTEE_DECISION_PENDING]  
Voting and tie-break wording: [COMMITTEE_DECISION_PENDING]  
Remote/group decision evidence rule: [COMMITTEE_DECISION_PENDING]  
Resolution clause / vote reference: [COMMITTEE_DECISION_PENDING]

## Decision 5 — Payment reversals, refunds and emergency procedures

**Proposed wording for decision**

- No silent deletion, overwrite or mutation of a confirmed financial transaction.
- Every correction is a new append-only `REVERSAL` or `ADJUSTMENT` ledger event linked to the original transaction ID, with reason, evidence, maker, approvers, timestamps and audit history.
- Proposed dual sign-off: Treasurer + Secretary before a reversal is posted.
- Refund destination: original payment source only; proposed execution target within 7 working days, subject to source capability, settlement and verification.
- Proposed emergency override: up to ₹25,000 per incident, jointly authorized by President + Secretary, recorded within 24 hours with event type `EMERGENCY_OVERRIDE`, and placed before the next Committee meeting for ratification.

**Existing owner-approved conflict:** reversal currently requires separate approval by Secretary **or** President, with no self-approval. Treasurer+Secretary dual sign-off changes the approver rule and requires explicit owner confirmation plus Committee ratification. Until then, the existing rule remains operative.

**Clarifications:** Define maker/checker, who executes a refund, failed/pending UPI handling, cash refund evidence, what “original source” means for cash, working-day calendar, emergency scope, cumulative cap, evidence channel, unavailability/conflict procedure, and the effect of Committee non-ratification. Approval, execution and reconciliation must be separate states. Never fabricate retroactive authorization.

Decision: [COMMITTEE_DECISION_PENDING]  
Reversal approver set and maker/checker: [COMMITTEE_DECISION_PENDING]  
Refund timing/exceptions: [COMMITTEE_DECISION_PENDING]  
Emergency scope/cap/approval/recording/ratification: [COMMITTEE_DECISION_PENDING]  
Owner confirmation for change to reversal authority: [COMMITTEE_DECISION_PENDING]  
Resolution clause / vote reference: [COMMITTEE_DECISION_PENDING]

## Decision 6 — Official privacy and grievance contact channel

**Proposed wording for decision**

- Designated Grievance Officer: Committee Secretary.
- Email: [PRIVACY_EMAIL_PLACEHOLDER — DO NOT PUBLISH UNTIL DOMAIN, MAILBOX, ACCESS AND MONITORING ARE VERIFIED].
- Physical channel: secure Masjid Office drop-box, proposed availability Fridays after Jumu’ah, only after the Committee verifies location, custody and privacy handling.
- Acknowledge within 3 working days; target resolution within 15 working days.
- President is proposed escalation contact where the Secretary is conflicted or the grievance concerns the Secretary.

**Clarifications:** Name the alternate for Secretary conflict/absence, define working-day calendar, extensions, urgent privacy/security incidents, who can access submissions, retention and secure disposal after legal review. These are proposed service targets, not representations of statutory deadlines. Do not publish an unverified email or personal contact.

Decision: [COMMITTEE_DECISION_PENDING]  
Officer/alternate role: [COMMITTEE_DECISION_PENDING]  
Verified official channel: [COMMITTEE_DECISION_PENDING]  
SLA and exception wording: [COMMITTEE_DECISION_PENDING]  
Resolution clause / vote reference: [COMMITTEE_DECISION_PENDING]

## Decision 7 — Photograph consent and removal

**Proposed wording for decision**

- No photographs are collected for HOF registry or contribution tracking by default.
- Identifiable event/directory photographs require explicit written or documented recorded consent for a specified purpose and publication channel.
- For minors, obtain parent/guardian authorization and avoid identifiable publication by default.
- A removal request may be made through the grievance channel without justification.
- Proposed takedown target: remove from active LJM-controlled platform views and LJM-controlled public channels within 48 hours after request verification; restrict disputed content promptly while verification is pending.
- Do not promise removal from third-party copies, caches, downloads or platforms outside LJM control.

Decision: [COMMITTEE_DECISION_PENDING]  
Consent form/record and channel scope: [COMMITTEE_DECISION_PENDING]  
Guardian process: [COMMITTEE_DECISION_PENDING]  
Removal target and external-copy limitation: [COMMITTEE_DECISION_PENDING]  
Resolution clause / vote reference: [COMMITTEE_DECISION_PENDING]

## Decision 8 — HOF whitelist and family-member count verification

**Proposed whitelist for Committee decision**

| Field | Proposed type | Required decision |
|---|---|---|
| `hof_full_name` | Text | Necessity, visibility and correction authority |
| `family_id` | System-generated opaque ID | Approve generation/uniqueness rules |
| `ward_or_para` | Minimal location text | Necessity; avoid detailed address |
| `primary_phone` | Optional contact text | Purpose, access and retention |
| `family_member_count` | Integer only | Range/validation and change evidence; no individual roster |
| `contribution_category` | Restricted enum/category | Necessity and sensitive-data review; no explanatory reasons |

**Hard data-minimization boundary:** no individual dependent names, dates of birth, phone numbers, identity numbers, photographs or member profiles in the HOF registry. No member login or portal. Public views expose no private HOF fields or individual payment status.

**Proposed verification:** two appointed local Mahalla/Ward representatives check jurisdiction and uniqueness at onboarding and perform an annual pre-Ramadan aggregate-count review. Secretary or President remains the final verifier for authoritative creation/material changes under the existing owner-approved baseline. Record only minimal verification outcome and evidence reference; do not create a dependent roster.

**Existing owner-approved baseline:** HOF name, necessary details and aggregate family-member count. The proposed phone, ward/para and contribution-category fields are not automatically approved; contribution category may expose sensitive personal circumstances and requires separate necessity/access review.

Decision: [COMMITTEE_DECISION_PENDING]  
Approved fields and optional/required status: [COMMITTEE_DECISION_PENDING]  
Representative appointment and verification procedure: [COMMITTEE_DECISION_PENDING]  
Final verifier and exception handling: [COMMITTEE_DECISION_PENDING]  
Resolution clause / vote reference: [COMMITTEE_DECISION_PENDING]

## Decision 9 — Retention periods and backup profile (legal/CA review gate)

**Proposed schedule — not legally validated and not active**

| Record/copy | Proposed treatment |
|---|---|
| Financial/contribution ledgers | Minimum 8 financial years; read-only archive after year-end close |
| Relocated/inactive HOF | Mark `ARCHIVED`; proposed masking of contact PII after 2 years inactive, preserving permitted accounting totals |
| Encrypted daily backups | Proposed 30-day rotation |
| Encrypted monthly backups | Proposed 12-month rotation |
| Annual audited snapshots | Proposed 8-year encrypted cold archive |

**Mandatory gate:** qualified Indian CA/legal review must confirm the applicable record categories, legal basis, start event, minimum/maximum period, statutory obligations, limitation/dispute/audit holds and masking constraints. Eight years is a proposal, not a universal legal assertion.

**No destructive automation:** automatic backup expiry, contact masking and live-record deletion remain disabled. Backup rotation is destruction of copies and requires separate explicit ratification, inventory, encryption/key custody, restore tests, legal-hold exclusions and deletion evidence. Annual review does not mean automatic deletion.

Decision: [COMMITTEE_DECISION_PENDING]  
CA/legal reviewer role and review reference: [COMMITTEE_DECISION_PENDING]  
Approved category schedule and start events: [COMMITTEE_DECISION_PENDING]  
Legal-hold and dispute-hold exclusions: [COMMITTEE_DECISION_PENDING]  
Backup expiry approval and release gate: [COMMITTEE_DECISION_PENDING]  
Resolution clause / vote reference: [COMMITTEE_DECISION_PENDING]

---

## Consolidated ratification and sign-off

**Overall outcome:** [COMMITTEE_DECISION_PENDING]  
**Approved decisions (IDs 1–9):** [COMMITTEE_DECISION_PENDING]  
**Rejected/deferred decisions and reasons:** [COMMITTEE_DECISION_PENDING]  
**Amendments attached / referenced:** [COMMITTEE_DECISION_PENDING]  
**Effective date:** [COMMITTEE_DECISION_PENDING]  
**Owner confirmation for changes to previously accepted owner decisions:** [COMMITTEE_DECISION_PENDING]  
**Restricted signed resolution and minutes reference:** [COMMITTEE_DECISION_PENDING]

**Committee Chair / authorized presiding officer — signature:** [SIGNATURE_ON_PRIVATE_COPY]  
**Secretary — signature:** [SIGNATURE_ON_PRIVATE_COPY]  
**Treasurer (acknowledgement where applicable) — signature:** [SIGNATURE_ON_PRIVATE_COPY]  
**Resolution date:** [COMMITTEE_DECISION_PENDING]

> Sign and retain the completed copy in the organization's restricted/offline records. Do not upload the signed sheet, signatures, attendance list, private minutes or personal appointment details to the public Git repository. Provide only a redacted resolution extract or the exact adopted policy values needed for the post-resolution documentation update.

## Implementation status

Until the signed resolution, owner confirmations and required legal/CA review evidence are supplied:
- PR #15 remains Draft.
- Existing owner-approved authority remains operative.
- No proposed RBAC grants or monetary thresholds are activated.
- No production HOF data or payments are permitted.
- No member roster/member portal is created.
- No automated deletion, masking or backup expiry is enabled.
- M0 remains open; M1 production-facing implementation remains gated.
