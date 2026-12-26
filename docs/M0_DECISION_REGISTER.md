# M0 decision register

Status: M0 owner decisions and governance proposals tracked separately. The nine governance decisions below are **PENDING** formal Committee resolution. No proposed threshold, delegation, data field, service level or retention duration is operative merely because it appears here.

## Product surfaces

| Surface | Decision | Status |
|---|---|---|
| Public website | Home, About, Activities, Gallery, Contact, Privacy, Terms; restricted staff Sign in | Accepted |
| Restricted staff console | Login for superuser, admin, treasurer and permissioned operator only | Accepted |
| Member portal | No member/family login, no public self-registration, and no authenticated member portal | Rejected / excluded |
| Administration dashboard | Privileged operational experience for authorized staff | Accepted |

Public pages are anonymously browseable but contain approved public content only. No private family rosters, exact addresses, phone numbers, payment status, receipts or administrative metrics are public by default.

## Accepted owner decision ledger

| ID | Topic | Accepted decision / control | Status |
|---|---|---|---|
| M0-01 | Accountable data owner | Owner is initial primary system administrator and accountable data owner; system and financial authority are separate. | Accepted — 2026-12-25 |
| M0-02 | Joining during year | Contribution history begins in family's joining calendar month; no earlier-month back-billing; full monthly baseline applies in joining month. | Accepted — 2026-12-25 |
| M0-03 | Arrears | Unpaid contributions carry forward indefinitely until paid or formally waived; no interest, late fee, compounding or penalty by default. | Accepted — 2026-12-25 |
| M0-04 | Waiver / write-off | Superuser approves contribution waivers/write-offs; preserve original obligation/payment history and audit decision. | Accepted authority; workflow detail open |
| M0-05 | Family/HOF verification | Secretary or President verifies authoritative family/HOF creation or material changes. Initial registry stores HOF name, necessary details and aggregate family-member count; no full individual roster by default. | Accepted baseline |
| M0-06 | Appointments and operators | Appointments follow governing rules; keep evidence, term, scope and revocation in private register. Accounting operators remain within explicit scope. | Drafting direction accepted; exact appointment evidence pending |
| M0-07 | Expense authorization boundary | Only Secretary and President may authorize organizational expenses. Cash and UPI only; cheque workflow excluded. | Accepted — 2026-12-25 |
| M0-08 | Payment reversal | Separate approval by Secretary OR President; requester/maker cannot self-approve; preserve immutable original and audit trail. | Accepted — 2026-12-25 |
| M0-09 | Receipts | Secretary or President may issue/correct/void receipts with explicit permission, reason and audit trail; unique non-reusable numbers. | Accepted — 2026-12-25 |
| M0-10 | Committee-reserved matters | Committee-reserved decisions require actual Committee meeting or documented Committee group discussion and durable evidence. Whole Committee approves contribution-rate changes prospectively. | Decision channel accepted; procedure details pending |
| M0-11 | Retention/deletion | Retain by default; no automatic deletion or expiry. Destructive action requires explicit authorized instruction, scope, reason, audit evidence and legal-hold checks. | Accepted — 2026-12-25 |
| M0-12 | Privacy/grievance | Secretary-first-line / President escalation is a proposed route; publish only verified organization-controlled channel. | Drafting direction; formal designation/channel pending |
| M0-13 | Public content/media | Public allowlist, documented consent, channel scope, child-safety defaults, Secretary/President final approval and removal route. | Drafting baseline; final operational details pending |
| M0-14 | Login eligibility | Only Superuser, Admin, Treasurer and explicitly permissioned Operator accounts may log in. No member/family/viewer/auditor login or public self-registration. | Accepted — 2026-12-25 |
| M0-15 | Expense roles | Treasurer, Admin, Superuser and Permissioned Operator do not gain expense-approval authority by title/account category. | Accepted — 2026-12-25 |
| M0-16 | Joining-month history | Later first payment does not shift obligation start date; arrears accrue from joining month under no-penalty rule. | Accepted — 2026-12-25 |
| M0-17 | Committee protocol drafting | Prepare meeting/documented-group-decision record and software gate; formal quorum/voting/notice rules remain pending. | Drafting direction accepted |
| M0-18 | Retention framework drafting | Prepare category schedule, annual review, legal-hold checks and deletion evidence; do not invent durations or enable automatic deletion. | Drafting direction accepted |
| M0-19 | Privacy contact drafting | Secretary-first-line and President-escalation recommendation; formal designation and verified channel pending. | Drafting direction accepted |
| M0-20 | Public media safeguards | Documented consent/permission, purpose/channel limits, child-safety defaults, approval and withdrawal/removal controls. | Drafting direction accepted |

## Nine Committee decisions — all pending

The following are the exact proposal subjects for the Committee. Each item requires an explicit outcome and signed resolution reference. All values and permission changes below remain proposed only.

| Decision ID | Topic | Proposed values / rule to decide | Current conflict / safeguard | Status |
|---|---|---|---|---|
| GOV-01 | Expense categories, limits and budget authority | A: up to ₹5,000/month routine/utilities, proposed Treasurer authority within approved budget. B: ₹5,001–₹25,000 repairs, proposed Secretary+Treasurer joint approval. C: above ₹25,000 major works/events/welfare, formal Executive Committee majority resolution. | A/B Treasurer authority conflicts with accepted Secretary/President-only expense authorization. Define monthly aggregate vs per-category, anti-splitting, budget variance and reserved classes. Any change to accepted authority also needs explicit owner confirmation. | [COMMITTEE_DECISION_PENDING] |
| GOV-02 | President/Secretary matrix and conflicts | Up to ₹10,000: President OR Secretary independent approval plus Treasurer countersign. Above ₹10,000: President AND Secretary joint approval. Vendor contracts/welfare: joint approval. Prohibit self/family/owned-business conflicts. | Reconcile with GOV-01 category matrix; define countersign meaning, immediate family/material interest, recusal and alternate route. Owner confirmation required for any authority change. | [COMMITTEE_DECISION_PENDING] |
| GOV-03 | Formal delegation register | Role IDs: President, Secretary, Treasurer, Data_Tech_Steward, Audit_SubCommittee (two members, read-only). Private/offline personal appointment register; public Git uses role IDs only. | Organizational roles do not create login categories. No shared accounts or Auditor login. Exact permission keys, scope, term, grantor and revocation require approval. | [COMMITTEE_DECISION_PENDING] |
| GOV-04 | Committee procedure | 7-day regular notice; 24-hour emergency notice; quorum proposed as 50%+1; simple majority (>50% present); President casting vote; Secretary drafts minutes within 48 hours; confirmation next meeting. | Define authoritative membership denominator, rounding, abstentions/recusals, conflicts, remote attendance, group decisions and President absence/conflict. | [COMMITTEE_DECISION_PENDING] |
| GOV-05 | Reversal, refunds and emergency | Append-only REVERSAL/ADJUSTMENT linked to original ID; proposed Treasurer+Secretary dual sign-off; refund to original source within 7 working days; emergency up to ₹25,000 jointly President+Secretary, logged within 24h as EMERGENCY_OVERRIDE and ratified next meeting. | Dual sign-off conflicts with accepted separate Secretary OR President approval. Define maker/checker, cash/UPI exceptions, working days, emergency scope and non-ratification. Owner confirmation required for changing reversal authority. | [COMMITTEE_DECISION_PENDING] |
| GOV-06 | Privacy/grievance channel | Secretary as Grievance Officer; email placeholder and secure Masjid Office drop-box (proposed Fridays post-Jumu’ah); acknowledge 3 working days, resolve target 15 working days. | Do not publish email until domain/mailbox/access/monitoring verified. Confirm secure physical custody, alternate, escalation, working-day calendar and SLA exceptions. | [COMMITTEE_DECISION_PENDING] |
| GOV-07 | Photograph consent/removal | No photos for HOF/contribution registry by default; explicit written/recorded consent for event/directory photos; removal target 48h after verified request. | Define channel/purpose/guardian consent and restricted evidence. Limit SLA to LJM-controlled channels; no guarantee for third-party caches/copies. | [COMMITTEE_DECISION_PENDING] |
| GOV-08 | HOF whitelist and count verification | Proposed fields: hof_full_name, family_id, ward_or_para, primary_phone, family_member_count (integer), contribution_category. Two local representatives check jurisdiction/uniqueness at onboarding and annual pre-Ramadan count. | Accepted baseline only HOF name, necessary details, aggregate count. No individual roster. Phone/location/category need necessity and access review; category may be sensitive. Secretary/President remains final verifier unless validly changed. | [COMMITTEE_DECISION_PENDING] |
| GOV-09 | Retention and backup | Proposed ledgers minimum 8 financial years, read-only after year-end; inactive HOF archived and contact masked after 2 years; encrypted daily backups 30 days, monthly 12 months, annual audited snapshots 8 years. | Qualified Indian CA/legal review required; 8 years not asserted as universal law. Masking and all backup expiry remain disabled until explicit approval, legal holds, inventory, encryption/key custody, restore tests and deletion evidence. | [COMMITTEE_DECISION_PENDING] |

## Private appointment/delegation register

Keep actual names, phone numbers, signatures, appointment instruments, Committee attendance and private minutes offline/in an access-restricted register. Public repository references must use role IDs only. Private register should record role ID, private person reference, appointment route/evidence, effective/end/review dates, permission keys, resource scope, authority limits, conflicts, grantor, revocation and review evidence.

## Accepted financial invariants

- Family is the contribution unit; initial rate ₹100 per family per applicable month.
- Calendar year January–December; constant-rate full-year baseline ₹1,200.
- Money is integer paise; one obligation per family/year/month.
- Joining-month commencement; no earlier-month back-billing.
- Multiple/partial payments supported; status derived from transactions.
- Excess payment remains unallocated credit until explicitly allocated.
- Unpaid contributions carry forward indefinitely until paid or formally waived; no penalty by default.
- Confirmed payments are immutable; corrections use linked reversal/adjustment records with audit.
- Cash and UPI only; cheque workflows excluded.
- A receipt documents a recorded transaction; it is not independent proof of bank settlement.

## M0 exit gate

M0 is complete only after:
1. All nine GOV-01…GOV-09 decisions are resolved by valid Committee resolution and the restricted evidence is verified.
2. Any changes to previously accepted owner authority are explicitly confirmed by the owner.
3. Appointments, office mapping, terms and exact permission scopes are recorded in the private register.
4. Expense, reversal, receipt and Committee procedures are reconciled across product, RBAC, workflow and security specifications.
5. Qualified legal/accounting review resolves retention categories, periods, masking, legal holds and backup policy. Until then, destructive expiry remains disabled.
6. HOF fields, verification, privacy/grievance channel and photo-consent/removal procedures are approved.
7. Required technical controls and evidence are reviewed before M1 production-facing work.

Until then: M0 remains open; use synthetic fixtures only; no live member data, payment execution, elevated RBAC, automated deletion, contact masking or backup expiry.

## Approval record

Resolution ID: [COMMITTEE_DECISION_PENDING]
Meeting/effective date: [COMMITTEE_DECISION_PENDING]
Quorum and vote evidence reference (private): [COMMITTEE_DECISION_PENDING]
Signed resolution location (private): [COMMITTEE_DECISION_PENDING]
Owner confirmation reference for changed owner decisions: [COMMITTEE_DECISION_PENDING]
