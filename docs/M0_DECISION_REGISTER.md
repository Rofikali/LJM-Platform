# M0 decision register

Status: In review — core contribution, arrears, privileged-login and several governance authorities are owner-approved. Operational detail, named appointments, legal notice and retention schedules remain open.

This register separates owner-approved decisions from recommendations requiring confirmation. A proposal is not organizational policy until explicitly approved.

## Product surfaces

| Surface | Decision | Status |
|---|---|---|
| Public website | Home, About, Activities, Gallery, Contact, Privacy, Terms; restricted staff Sign in | Accepted |
| Restricted staff console | Login for superuser, admin, treasurer and permissioned operator only | Accepted |
| Member portal | No member/family login or authenticated member portal | Rejected / excluded |
| Administration dashboard | Privileged operational experience for authorized staff | Accepted |

Public pages are anonymously browseable but contain approved public content only. No private family rosters, exact addresses, phone numbers, payment status, receipts or administrative metrics are public by default.

## Decision ledger

| ID | Topic | Decision / recommended control | Status |
|---|---|---|---|
| M0-01 | Accountable data owner | Owner is initial primary system administrator and accountable data owner; may appoint admins, treasurers and permissioned operators. System and financial authority are separate. | Accepted — 2026-12-25 |
| M0-02 | Joining during year | Obligation begins in joining calendar month; no earlier-month back-billing. | Accepted — 2026-12-25 |
| M0-03 | Arrears | Unpaid contributions carry forward indefinitely until paid or formally waived; no interest, late fee, compounding or penalty. Optional penalty mode disabled pending separate approval. | Default accepted — 2026-12-25 |
| M0-04 | Waiver / write-off | Superuser approves contribution waivers/write-offs. Record obligation references, amount/period, reason, actor, timestamp and immutable audit event. Never erase original obligation/payment history. | Authority accepted — 2026-12-25; workflow details open |
| M0-05 | Family/person verification | Secretary or President verifies information before staff creates or materially changes an authoritative record. Record verifier, date, verification method/source category and outcome. Do not collect ID-document copies by default. | Authority accepted — 2026-12-25; procedure/minimum fields open |
| M0-06 | Treasurer/operator appointments | Accounting-related work only for now. Treasurer handles assigned accounting operations. Permissioned operators receive only explicit accounting-related permissions and scopes. Individual appointments, scopes and dates are recorded privately before account activation. | Scope accepted — 2026-12-25; named appointments open |
| M0-07 | Payment confirmation/reversal/reconciliation | Treasurer(s), with Secretary or President as principal oversight authorities. Treasurer records/confirms payments against evidence and reconciles. Reversals preserve original transaction, reason, evidence and audit. Recommend distinct-account approval for reversals. | Role authority accepted — 2026-12-25; exact workflow open |
| M0-08 | Receipts | Secretary or President may issue, correct and void receipts. Use unique, non-reusable numbers; preserve original receipt and reason. | Authority accepted — 2026-12-25; independent/dual approval detail open |
| M0-09 | Rate changes | Whole Committee approval required before rate change. Record decision evidence/minutes, approved amount, effective calendar month and reason. Prospective only. | Authority accepted — 2026-12-25; quorum/voting/notice open |
| M0-10 | Retention/deletion | Conduct annual review. Support controlled deletion of eligible records; do not automatically delete all records annually. Retain financial, receipt, decision and audit evidence where required for accounting, legal, dispute or security purposes. Restore is deferred and excluded from current release. Exact category periods require legal/accounting review. | Annual review and restore deferral accepted — 2026-12-25; periods/deletion authority open |
| M0-11 | Privacy/grievance contact | Recommend official LJM-controlled contact channel, Secretary as first-line contact and President as escalation. Publish only verified organization-controlled details; do not invent or publish a private personal number. | Recommendation; owner/committee confirmation |
| M0-12 | Public content/gallery | Recommend approved organization history, public activities/events, general public contact/location information, official notices and non-identifying premises/activity images. No family rosters, personal contact/address data, payment status, receipts or donor lists. Identifiable adult images require documented permission; minors require parent/guardian authorization and heightened review. Committee approves identifiable media; Secretary maintains approval/removal record. | Recommendation; owner/committee confirmation |
| M0-13 | Login eligibility | Only superuser, admin, treasurer and permissioned operator accounts may log in. No member, family, viewer, auditor or public-user login and no public self-registration. | Accepted — 2026-12-25 |

## Accepted financial invariants

- Family is the contribution unit; initial rate ₹100 per family per applicable month.
- Calendar year January–December; constant-rate full-year baseline ₹1,200.
- Money is integer paise; one obligation per family/year/month.
- Joining-month commencement; no earlier-month back-billing.
- Multiple/partial payments supported; status derived from transactions.
- Excess payment remains unallocated credit until explicitly allocated.
- Unpaid contributions carry forward indefinitely until paid or formally waived; no penalty by default.
- Confirmed payments are immutable; corrections use reversal/adjustment records with audit.
- A receipt documents a recorded transaction; it is not independent proof of bank settlement.

## Privacy and publication baseline

- Public site is anonymous-read-only and displays approved organizational content only.
- No public personal directory or individual payment-status disclosure.
- Family/person and financial records are restricted to eligible staff with exact permissions and scope.
- Public image publication requires recorded approval/permission basis, purpose, publication scope and removal route. Avoid identifiable children; obtain parent/guardian authorization if publication is genuinely necessary.
- Privacy contact must be an official organizational channel, not an invented or personal contact detail.

## M0 exit gate

M0 is complete only when:
1. Accountable data owner and privileged login boundary are documented.
2. Waiver, family verification, payment, receipt and rate-change authorities and detailed workflows are unambiguous.
3. Named staff appointments and exact accounting permission scopes are recorded privately.
4. Retention periods, deletion authority, legal holds and privacy/grievance contact are approved.
5. Minimum data fields, public content allowlist, media approval/consent and removal process are approved.
6. Decisions are reflected in ADRs, product, RBAC, payment and privacy documents.

Until then, use documentation and synthetic prototypes only. Do not import live member data, collect real photographs or deploy production financial workflows.

## Approval record

Record approver role, date, exact decision, effective date where relevant, and evidence/reference. Do not put private member details, personal contact information or confidential committee minutes in this public repository.
