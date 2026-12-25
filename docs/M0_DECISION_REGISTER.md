# M0 decision register

Status: In review — core contribution, privileged-login and governance authorities are owner-approved. Operating procedures and suggested controls are documented provisionally; retention periods and numeric committee rules remain open.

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
| M0-06 | Appointments and operators | Provisional baseline: appointment by election, hiring or Committee/Board appointment as permitted by the organization's governing rules; record appointment authority, role, term, effective date, evidence and delegated scope in a private register. Owner may revise this baseline later. Accounting operators remain accounting-only. | Provisional recommendation; actual appointment instrument/term and exact grants remain to be verified privately |
| M0-07 | Daily accounting and bill payment | System supports granular prepare, record, submit, review, approve, execute, reconcile, view and export permissions. Secretary/President oversee within documented authority. Payment methods are cash and UPI only; cheque workflows are excluded. Actions requiring Committee authority remain blocked until a recorded Committee decision exists. | Cash/UPI-only accepted; granular permission model accepted in principle; expense limits, role assignments and Committee approval thresholds remain open |
| M0-08 | Payment confirmation/reversal/reconciliation | Treasurer(s) lead payment confirmation and reconciliation. Secretary or President provide oversight. A payment reversal requires separate approval by the Secretary or President; preserve original transaction, reason, evidence and immutable audit. No self-approval. | Separate approval requirement accepted; exact partial/full and emergency workflow open |
| M0-09 | Receipts | Secretary or President may issue, correct and void receipts. Either may independently perform correction or void, with explicit permission and a reason/audit trail. Use unique, non-reusable numbers; preserve original receipt. | Independent authority accepted; detailed exception handling open |
| M0-10 | Rate changes and reserved decisions | Whole Committee approval required before a contribution-rate change. Decisions reserved to the Committee must arise from a Committee meeting or a documented Committee group discussion; no unilateral or undocumented override. Record participants, date, agenda, decision, dissent/abstention where applicable and minutes/evidence reference. Apply rate changes prospectively. | Committee decision channel accepted; numeric quorum, voting threshold, notice and evidence rules remain unspecified and must be formally established before enforcement |
| M0-11 | Retention/deletion | Conduct annual category-based retention review; no automatic annual deletion. Permanent deletion authority may be Whole Committee or Secretary/President under a formally approved delegation and category policy. Record request, review, authorization, reason, affected records and audit evidence. End-user restore remains deferred. | Annual review and authority options accepted; exact category periods, delegation boundary and legal holds open |
| M0-12 | Privacy/grievance contact | Secretary or President may serve as the official privacy/grievance contact, or a specific person may be designated. Publish only verified official organization-controlled contact details. | Authority options accepted; named contact and official channel to be confirmed |
| M0-13 | Public content/gallery | Publish approved organizational content only. Final approval for public photographs rests with the Secretary or President. Obtain and retain documented consent/permission appropriate to the subject and purpose before publication; record asset, consent basis, approver, channels, date and removal route. Avoid identifiable children by default; where genuinely necessary, require parent/guardian authorization and heightened review. | Secretary/President approval authority accepted; detailed consent form, scope, withdrawal and removal procedure open |
| M0-14 | Login eligibility | Only superuser, admin, treasurer and permissioned operator accounts may log in. No member, family, viewer, auditor or public-user login and no public self-registration. | Accepted — 2026-12-25 |

## Provisional operating baseline — owner may revise

The following are recommended defaults, not claims about existing bylaws or past resolutions:
- Appointment records should capture appointing authority, method, office, person, start/end dates, term, evidence reference, delegated responsibilities, system permissions and revocation/suspension conditions.
- Keep the authoritative appointment register and supporting personal details in restricted storage, not this public repository.
- Use role-based permission bundles only as starting templates. Assign each permission individually, scoped to the minimum data/actions needed; separate preparation, recording, approval, execution and reconciliation where practical.
- For Committee-reserved matters, require a recorded Committee resolution before the system accepts execution. A user's technical permission is necessary but never substitutes for organizational approval.
- Until expense limits are approved, do not invent numeric thresholds. Route uncertain, exceptional, unbudgeted or policy-changing expenses to Committee review.
- Accept cash and UPI only. Do not build cheque issuance, cheque signing, cheque clearing or cheque reconciliation workflows.

## Named appointment information — private register only

The owner has identified the current Secretary and President for the private appointment register. Their personal names and name-to-office mapping are intentionally excluded from this public repository and must remain in access-restricted organizational records. The appointment route (election, hiring or Board/Whole Committee appointment), supporting instrument, term/effective dates, and exact accounting/system permissions still need to be recorded privately. Do not infer cheque-signing or application permissions from the office title alone. Before account activation or financial authority is relied on, verify the formal appointment and the current bank mandate.

## Accepted financial invariants

- Family is the contribution unit; initial rate ₹100 per family per applicable month.
- Calendar year January–December; constant-rate full-year baseline ₹1,200.
- Money is integer paise; one obligation per family/year/month.
- Joining-month commencement; no earlier-month back-billing.
- Multiple/partial payments supported; status derived from transactions.
- Excess payment remains unallocated credit until explicitly allocated.
- Unpaid contributions carry forward indefinitely until paid or formally waived; no penalty by default.
- Confirmed payments are immutable; corrections use reversal/adjustment records with audit.
- Accepted payment methods are cash and UPI only; cheques are excluded.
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
3. Cash/UPI expense and bill-payment procedures, preparer/reviewer/approver/executor permissions, approval limits and Committee-reserved actions are documented; cheque workflows are excluded.
4. Whole Committee quorum, numeric voting threshold, notice and evidence/minute rules are formally recorded; Committee-reserved decisions are evidenced by meetings or documented Committee group discussions.
5. Retention periods by category, permanent-deletion delegation, legal holds and backup expiry are approved after legal/accounting review. Exact periods remain unspecified until then.
6. Privacy/grievance contact and official channel are confirmed.
7. Minimum data fields, public content allowlist, photo consent, approval and removal procedures are approved.
8. Decisions are reflected in ADRs, product, RBAC, payment and privacy documents.

Until then, use documentation and synthetic prototypes only. Do not import live member data, collect real photographs or deploy production financial workflows.

## Approval record

Record approver role, date, exact decision, effective date where relevant, and evidence/reference. Do not put private member details, personal contact information, confidential committee minutes, or named appointment records in this public repository.
