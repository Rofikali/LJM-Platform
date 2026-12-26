# M0 decision register

Status: M0 decision register updated after owner direction on 2026-12-25. Accepted owner decisions are distinguished from proposed operating baselines awaiting formal Committee/legal/accounting confirmation. No unresolved numeric value or legal retention period is inferred.

This register separates owner-approved decisions from details that still require a formal organizational record. Do not treat an unspecified value as approved.

## Product surfaces

| Surface | Decision | Status |
|---|---|---|
| Public website | Home, About, Activities, Gallery, Contact, Privacy, Terms; restricted staff Sign in | Accepted |
| Restricted staff console | Login for superuser, admin, treasurer and permissioned operator only | Accepted |
| Member portal | No member/family login or authenticated member portal | Rejected / excluded |
| Administration dashboard | Privileged operational experience for authorized staff | Accepted |

Public pages are anonymously browseable but contain approved public content only. No private family rosters, exact addresses, phone numbers, payment status, receipts or administrative metrics are public by default.

## Decision ledger

| ID | Topic | Decision / control | Status |
|---|---|---|---|
| M0-01 | Accountable data owner | Owner is initial primary system administrator and accountable data owner; may appoint admins, treasurers and permissioned operators. System and financial authority are separate. | Accepted — 2026-12-25 |
| M0-02 | Joining during year | A family's contribution obligation and contribution history begin in its joining calendar month, not the organization's original start date and not its first payment date. No earlier-month back-billing; the full monthly baseline applies in the joining month. | Accepted — 2026-12-25; reaffirmed — 2026-12-25 |
| M0-03 | Arrears | Unpaid contributions carry forward indefinitely until paid or formally waived; no interest, late fee, compounding or penalty. Optional penalty mode disabled pending separate approval. | Default accepted — 2026-12-25 |
| M0-04 | Waiver / write-off | Superuser approves contribution waivers/write-offs. Preserve original obligation/payment history and audit the decision. | Authority accepted; workflow details open |
| M0-05 | Family/HOF verification | Secretary or President verifies the family record and HOF information before authoritative creation or material change. Initial registry stores HOF name, only necessary HOF details and family-member count; no full individual roster by default. | Authority accepted; exact HOF details/count verification procedure open |
| M0-06 | Appointments and operators | Provisional recommendation: appointments may be through election, hiring or Board/Whole Committee appointment where permitted by governing rules. Record authority, method, office, term, effective dates, evidence and delegated scope in a private register. Accounting operators remain accounting-only. | Proposed baseline only; verify governing documents and actual appointment instruments before treating as policy |
| M0-07 | Daily accounting and bill payment | Cash and UPI only; cheque workflows excluded. Only the Secretary and President are eligible organizational expense authorizers. Technical permission and any required Committee decision remain separate gates. | Expense-authority boundary accepted — 2026-12-25; category limits, one-person vs joint approval rules and execution grants remain open |
| M0-08 | Payment confirmation/reversal/reconciliation | Treasurer(s) lead payment confirmation and reconciliation. Secretary or President provide oversight. A payment reversal requires separate approval by the Secretary or President; preserve original transaction, reason, evidence and immutable audit. No self-approval. | Separate approval requirement accepted; exact partial/full and emergency workflow open |
| M0-09 | Receipts | Secretary or President may issue, correct and void receipts. Either may independently perform correction or void, with explicit permission and a reason/audit trail. Use unique, non-reusable numbers; preserve original receipt. | Independent authority accepted; detailed exception handling open |
| M0-10 | Rate changes and reserved matters | Whole Committee approval required for contribution-rate changes. Committee-reserved matters must be decided in a Committee meeting or documented Committee group discussion; retain minutes/decision evidence. No undocumented individual override. Use the proposed decision-record protocol as the M0 drafting baseline. | Decision channel accepted; protocol proposed for formal adoption; numeric quorum, voting threshold, notice, group-discussion validity and record rules remain open |
| M0-11 | Retention/deletion | Retain records by default; no automatic deletion or expiry. Deletion requires explicit instruction by the Committee, Secretary or President, recorded authority, scope, reason and audit evidence; legal holds and mandatory retention duties block deletion. End-user restore remains deferred. | Owner direction accepted; exact legal/accounting periods and backup expiry deferred for later review |
| M0-12 | Privacy/grievance contact | Proposed routing: Secretary is first-line privacy/grievance contact; President is escalation contact. A formally designated alternative may supersede this. Use only a verified organization-controlled channel; never publish personal contact details by default. | Proposed operating baseline accepted for drafting; formal designation and official channel remain to be confirmed |
| M0-13 | Public content/gallery | Use the proposed public-content allowlist, documented subject/guardian permission, channel-specific approval, Secretary/President final approval, restricted consent register and withdrawal/removal workflow. Avoid identifiable children by default. | Secretary/President approval authority accepted; proposed publication safeguards accepted as drafting baseline; final wording, channels and operational details remain subject to formal confirmation |
| M0-14 | Login eligibility | Only superuser, admin, treasurer and permissioned operator accounts may log in. No member, family, viewer, auditor or public-user login and no public self-registration. | Accepted — 2026-12-25 |
| M0-15 | Expense authorization roles | Only the Secretary and President may authorize organizational expenses. No Treasurer, Admin, Superuser or Permissioned Operator receives expense-approval authority merely from account category or title. | Accepted — 2026-12-25 |
| M0-16 | Joining-month history | Contribution history and obligations start at the family's joining calendar month. A first payment later than the joining month does not shift the start date; unpaid months from the joining month onward remain arrears under the accepted no-penalty carry-forward rule. | Accepted / reaffirmed — 2026-12-25 |
| M0-17 | Committee protocol drafting | Proceed with the proposed meeting/documented-group-discussion decision record and software gate as the M0 baseline. This is not a substitute for formal Committee adoption of quorum, voting, notice or electronic-decision rules. | Drafting direction accepted — 2026-12-25; formal procedure pending |
| M0-18 | Retention framework drafting | Proceed with category-based retention schedule, annual review, legal-hold checks and deletion evidence. Do not invent retention durations or enable automatic deletion. | Drafting direction accepted — 2026-12-25; periods/delegation pending |
| M0-19 | Privacy contact drafting | Proceed with Secretary-first-line and President-escalation routing, subject to formal designation and establishment of an official organization-controlled channel. | Drafting direction accepted — 2026-12-25; formal designation/channel pending |
| M0-20 | Public media safeguards | Proceed with documented consent/permission, purpose/channel limitation, child-safety defaults, Secretary/President final approval and withdrawal/removal controls. | Drafting direction accepted — 2026-12-25; final wording/operational adoption pending |


## Appointment information — private register only

The current Secretary and President have been identified by the owner. Their personal names, contact details, appointment instruments and supporting records must remain in an access-restricted organizational register and must not be committed to this public repository. Do not infer technical permissions from an office title.

Provisional appointment-record template (owner may revise): person reference; office/engagement; appointment route (election, hiring or Committee/Board appointment as permitted by governing rules); appointing authority; resolution/contract/evidence reference; start date; end date/term; delegated responsibilities; explicit system permission grants; data scope; approval limits; conflicts/recusal; suspension/revocation conditions; review date; recorded-by and audit reference. An appointment is not a grant of every permission in the role catalogue.

## Accepted financial invariants

- Family is the contribution unit; initial rate ₹100 per family per applicable month.
- Calendar year January–December; constant-rate full-year baseline ₹1,200.
- Money is integer paise; one obligation per family/year/month.
- Joining-month commencement; no earlier-month back-billing.
- Multiple/partial payments supported; status derived from transactions.
- Excess payment remains unallocated credit until explicitly allocated.
- Unpaid contributions carry forward indefinitely until paid or formally waived; no penalty by default.
- Confirmed payments are immutable; corrections use reversal/adjustment records with audit.
- Cash and UPI are the only accepted payment methods; cheque workflows are excluded.
- A receipt documents a recorded transaction; it is not independent proof of bank settlement.

## Privacy and publication baseline

- Public site is anonymous-read-only and displays approved organizational content only.
- No public personal directory or individual payment-status disclosure.
- Family/person and financial records are restricted to eligible staff with exact permissions and scope.
- Public image publication requires prior Secretary or President approval and a documented permission/consent basis, purpose, publication scope and removal route.
- Privacy contact may be Secretary, President or a specifically designated person; publish only verified official contact details.

## M0 exit gate

M0 is complete only when:
1. Accountable data owner and privileged login boundary are documented.
2. Named appointments, office mapping, terms and exact accounting/system permission scopes are recorded privately.
3. Cash/UPI expense workflow records that only Secretary/President may authorize expenses; individual technical grants, one-person/joint approval rule, approval limits, Committee-reserved categories, payment reversal and receipt procedures are documented. Cheque workflows are excluded.
4. Whole Committee quorum, numeric voting threshold, notice and evidence/minute rules are formally recorded; reserved decisions are evidenced by Committee meetings or documented Committee group discussions.
5. Retention periods by category, permanent-deletion delegation, legal holds and backup expiry are approved after legal/accounting review. Until then, no fixed period or automatic deletion is assumed.
6. Privacy/grievance contact and official channel are confirmed.
7. Minimum data fields, public content allowlist, photo consent, approval and removal procedures are approved.
8. Decisions are reflected in ADRs, product, RBAC, payment and privacy documents.

Until then, use documentation and synthetic prototypes only. Do not import live member data, collect real photographs or deploy production financial workflows.

## Approval record

Record approver role, date, exact decision, effective date where relevant, and evidence/reference. Do not put private member details, personal contact information, confidential committee minutes, or named appointment records in this public repository.


## Owner-submitted Governance & Operations Policy draft — 2026-12-26

**Status: Draft for Committee Ratification — NOT ADOPTED.** The owner supplied `M0_GOVERNANCE_OPERATIONS_POLICY_DRAFT.md` with proposed expense categories and limits, office-holder approval thresholds, delegation roles, Committee quorum/voting/notice/minutes, payment reversal/refund/emergency procedures, grievance contact and service levels, photograph consent/removal, HOF fields/verification and retention/backup periods.

The draft is preserved as a proposal. It does not silently supersede accepted owner decisions. The following conflicts require explicit Committee ratification and a recorded owner decision where the owner-approved authority baseline changes:

| Topic | Existing operative owner decision | New draft proposal | Status |
|---|---|---|---|
| Expense authority | Only Secretary and President may authorize expenses | Treasurer/Cashier Category A; Secretary+Treasurer Category B; President/Secretary threshold matrix; Committee Category C | Conflict — not operative |
| Reversal approval | Separate approval by Secretary OR President; no self-approval | Dual Treasurer+Secretary approval | Conflict — not operative |
| Committee procedure | Committee/group decisions and evidence required; numeric rules open | 7/24-hour notice, 50%+1 quorum, simple majority, President tie-break, 48-hour minutes | Proposed — not operative |
| Delegation | Teams/persons only within explicit documented delegation; current login categories unchanged | Data & Tech Steward and two-person Audit Sub-Committee scopes | Proposed — access categories/grants unresolved |
| HOF fields | HOF name, necessary details and aggregate member count | Ward/Para/House, phone, contribution category/status | Proposed — necessity/classification unresolved |
| HOF verification | Secretary or President verifies authoritative creation/material change | Two Ward/Mahalla representatives attest; annual pre-Ramadan count check | Proposed — final verifier and workflow unresolved |
| Grievance | Secretary first-line/President escalation was a recommendation; official channel unconfirmed | Secretary/Data Steward; placeholder email/physical desk; 3/15 working-day targets | Proposed — channel unverified |
| Photo removal | Documented consent and removal route; no numeric SLA | Removal from active/LJM-controlled channels within 48 hours | Proposed — third-party limits apply |
| Retention | Retain by default; no automatic deletion or expiry; explicit Committee/Secretary/President instruction | 8-year ledger minimum, 2-year contact masking, daily/monthly backup rotation and 8-year annual snapshot | Proposed — qualified review and ratification required |

Until a valid Committee resolution and required owner confirmation are recorded, the existing accepted owner rules remain operative. No new Treasurer expense approval, reversal approver, numeric governance setting, optional HOF field, grievance contact publication, photo SLA or backup expiry may be enabled from this draft alone.

A ratification record must include the exact policy version, resolution ID, notice, total eligible Committee membership, attendance, quorum calculation, votes/recusals, outcome, effective date and restricted evidence reference. Keep private names, signatures, attendance and minutes out of this public repository.
