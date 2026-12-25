# M0 decision register

Status: In review — owner-approved financial and access decisions are recorded. Provisional operating controls are documented separately. Exact appointment instruments, individual grants, expense limits, numeric committee rules and retention periods remain open.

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
| M0-02 | Joining during year | Obligation begins in joining calendar month; no earlier-month back-billing. | Accepted — 2026-12-25 |
| M0-03 | Arrears | Unpaid contributions carry forward indefinitely until paid or formally waived; no interest, late fee, compounding or penalty. Optional penalty mode disabled pending separate approval. | Default accepted — 2026-12-25 |
| M0-04 | Waiver / write-off | Superuser approves contribution waivers/write-offs. Preserve original obligation/payment history and audit the decision. | Authority accepted; workflow details open |
| M0-05 | Family/person verification | Secretary or President verifies information before staff creates or materially changes an authoritative record. Record verifier, date, method/source category and outcome. | Authority accepted; procedure/minimum fields open |
| M0-06 | Appointments and operators | Provisional recommendation: appointments may be through election, hiring or Board/Whole Committee appointment where permitted by governing rules. Record authority, method, office, term, effective dates, evidence and delegated scope in a private register. Accounting operators remain accounting-only. | Proposed baseline only; verify governing documents and actual appointment instruments before treating as policy |
| M0-07 | Daily accounting and bill payment | Cash and UPI only; cheque workflows excluded. Granular prepare/record/submit/review/approve/execute/reconcile permissions. Secretary/President oversight within documented authority. Committee-reserved actions additionally require recorded Committee approval. | Cash/UPI restriction accepted; exact grants, categories and expense limits remain open |
| M0-08 | Payment confirmation/reversal/reconciliation | Treasurer(s) lead payment confirmation and reconciliation. Secretary or President provide oversight. A payment reversal requires separate approval by the Secretary or President; preserve original transaction, reason, evidence and immutable audit. No self-approval. | Separate approval requirement accepted; exact partial/full and emergency workflow open |
| M0-09 | Receipts | Secretary or President may issue, correct and void receipts. Either may independently perform correction or void, with explicit permission and a reason/audit trail. Use unique, non-reusable numbers; preserve original receipt. | Independent authority accepted; detailed exception handling open |
| M0-10 | Rate changes and reserved matters | Whole Committee approval required for contribution-rate changes. Committee-reserved matters must be decided in a Committee meeting or documented Committee group discussion; retain minutes/decision evidence. No undocumented individual override. | Authority and decision channel accepted; numeric quorum, voting threshold, notice and record format remain unspecified |
| M0-11 | Retention/deletion | Conduct annual category-based retention review; no automatic annual deletion. Permanent deletion authority may be Whole Committee or Secretary/President under a formally approved delegation and category policy. Record request, review, authorization, reason, affected records and audit evidence. End-user restore remains deferred. | Annual review and authority options accepted; exact category periods, delegation boundary and legal holds open |
| M0-12 | Privacy/grievance contact | Secretary or President may serve as the official privacy/grievance contact, or a specific person may be designated. Publish only verified official organization-controlled contact details. | Authority options accepted; named contact and official channel to be confirmed |
| M0-13 | Public content/gallery | Publish approved organizational content only. Final approval for public photographs rests with the Secretary or President. Obtain and retain documented consent/permission appropriate to the subject and purpose before publication; record asset, consent basis, approver, channels, date and removal route. Avoid identifiable children by default; where genuinely necessary, require parent/guardian authorization and heightened review. | Secretary/President approval authority accepted; detailed consent form, scope, withdrawal and removal procedure open |
| M0-14 | Login eligibility | Only superuser, admin, treasurer and permissioned operator accounts may log in. No member, family, viewer, auditor or public-user login and no public self-registration. | Accepted — 2026-12-25 |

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
3. Cash/UPI expense workflow, individual permission grants, approval limits, Committee-reserved categories, payment reversal and receipt procedures are documented. Cheque workflows are excluded.
4. Whole Committee quorum, numeric voting threshold, notice and evidence/minute rules are formally recorded; reserved decisions are evidenced by Committee meetings or documented Committee group discussions.
5. Retention periods by category, permanent-deletion delegation, legal holds and backup expiry are approved after legal/accounting review. Until then, no fixed period or automatic deletion is assumed.
6. Privacy/grievance contact and official channel are confirmed.
7. Minimum data fields, public content allowlist, photo consent, approval and removal procedures are approved.
8. Decisions are reflected in ADRs, product, RBAC, payment and privacy documents.

Until then, use documentation and synthetic prototypes only. Do not import live member data, collect real photographs or deploy production financial workflows.

## Approval record

Record approver role, date, exact decision, effective date where relevant, and evidence/reference. Do not put private member details, personal contact information, confidential committee minutes, or named appointment records in this public repository.
