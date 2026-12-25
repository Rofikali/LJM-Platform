# M0 decision register

Status: **In review — owner-approved financial and access decisions are recorded below; remaining proposals are not approved organizational policy.**

This register consolidates the decisions required before implementation. The owner/operator must explicitly approve, reject, or amend each proposal. No policy is considered accepted merely because a recommended default is documented here.

## Product surfaces

| Surface | Decision | Status |
|---|---|---|
| Public website | First-class public surface: Home, About, Activities, Gallery, Contact, Privacy, Terms; optional restricted staff Sign in entry | Accepted as product scope |
| Restricted staff console | Authenticated experience for superuser, admin, treasurer and permissioned operator accounts only | Accepted access boundary |
| Member portal | No member/family login or authenticated member portal | Rejected / excluded |
| Administration dashboard | Privileged operational experience for authorized staff accounts | Accepted as product scope |
| Visual direction | Two supplied screenshots describe member portal and admin dashboard; public-website reference image is sufficient for initial direction | Accepted as initial reference direction |

Public content must never expose private family rosters, exact residential addresses, phone numbers, payment status, receipts, or administrative-only metrics by default. The public gallery may contain only approved media with a documented consent and removal process. All mutations require explicit server-enforced permissions and scope.

## Decision ledger

| ID | Topic | Recommended starting policy | Status / approval needed |
|---|---|---|---|
| M0-01 | Accountable data owner and initial system administrator | The owner has designated themselves as the initial primary system administrator and accountable data owner for LJM. They may appoint additional administrators, treasurers and permissioned operators. System administration and financial permissions remain separate capabilities. | **Accepted by owner — 2026-12-25** |
| M0-02 | New family joining during year | Begin obligation in the joining calendar month; do not backdate earlier months. A family joining in July owes from July onward, with no January–June arrears for that year. | **Accepted by owner — 2026-12-25** |
| M0-03 | Arrears policy | Carry unpaid contributions forward indefinitely until paid or formally waived, with no interest, late fee, compounding or penalty. An optional penalty-enabled mode may exist only after separate explicit owner approval of a complete lawful policy. | **Default accepted by owner — 2026-12-25; optional penalty policy requires separate approval** |
| M0-04 | Waiver / write-off | Only a designated governing authority may approve, with reason, amount, period, actor, timestamp and audit record. | **Proposed — authority and process approval** |
| M0-05 | Family records and identity workflow | Families/persons are managed internally by eligible staff. There is no family/member self-registration or family login. Define how staff verify information before creating/updating a record. | **No member login accepted; verification workflow open** |
| M0-06 | Payment recording | Authorized treasurer/permissioned operator records a payment only after receiving/confirming cash or matching UPI/bank evidence. Record method, received date, recorder and reference where available. | **Proposed — operator roster and process approval** |
| M0-07 | Payment reversal | Never delete or edit a confirmed payment. Record a reversal with reason and preserve original receipt/history. Require a second authorized approver for all reversals in the initial policy. | **Proposed — authority and dual-control approval** |
| M0-08 | Receipt numbering / void | Use unique, non-reusable receipt numbers. Voids retain the original receipt and reason; no hard delete or number reuse. Restrict void authority and audit it. | **Proposed — numbering format and authority approval** |
| M0-09 | Contribution-rate changes | Changes are prospective only, approved by the governing authority, with effective calendar month, recorded reason and immutable historical obligation snapshots. | **Proposed — authority and notice period approval** |
| M0-10 | Retention | Define separate approved schedules for profile, financial, audit, session, media and backup data. Do not delete financial/audit history merely to satisfy profile closure; minimize/anonymize personal fields only under approved policy and applicable law. | **Open — schedule and legal review required** |
| M0-11 | Privacy and grievance contact | Publish a named organizational contact/channel, grievance intake and escalation path before collecting real personal data. | **Open — owner must name and approve notice** |
| M0-12 | Minimum family/person data and public visibility | Collect the minimum fields needed. Only superuser, admin, treasurer or permissioned operator accounts may log in; each mutation requires exact permission and scope. Public visitors can browse approved public content only. No member, family, viewer or auditor login. Exact public field allowlist and consent process must be approved before any personal information is published. | **Login restriction accepted by owner — 2026-12-25; public field allowlist remains open** |

## Financial invariants already accepted

- Contribution unit: family, not individual.
- Initial contribution: ₹100 per family per applicable month (10,000 paise).
- Contribution year: January–December.
- Full-year baseline at a constant rate: ₹1,200 per family.
- Store money as integer paise.
- One obligation per family per applicable year/month.
- Multiple/partial payments are supported; payment status is derived from transactions.
- Excess payment remains unallocated credit until explicitly allocated.
- Default arrears policy: unpaid obligations carry forward indefinitely until paid or formally waived; no interest or penalty. A penalty-enabled policy is an optional, explicitly configured alternative and is off by default.
- Confirmed payments are immutable; corrections are reversals/adjustments with audit history.
- A receipt documents the recorded transaction; it is not proof of bank settlement by itself.

## Public website acceptance criteria

- Public pages are accessible without login and contain approved public information only.
- The restricted sign-in endpoint accepts only active superuser, admin, treasurer and permissioned-operator accounts. No member/family/viewer/auditor account, public registration or invitation-based member account can authenticate.
- Admin/staff routes and APIs enforce eligible account category, exact permission and resource scope on every request.
- No private member directory, family roster, exact address, phone number, dues status, payment history, receipt or admin metric is public by default. Any public personal-data disclosure requires a separately approved field allowlist and publication/consent process.
- Gallery images require documented approval/consent and a removal process.
- Contact form submissions are validated, abuse-controlled and covered by the privacy notice.
- Responsive, keyboard-accessible navigation and forms; meaningful page titles and metadata.
- Use synthetic data in demos and tests.

## M0 exit gate

M0 is complete only when:
1. The initial accountable data owner and primary system administrator are designated by the owner (M0-01 accepted); any additional operators and their scoped permissions are recorded before access is granted.
2. The restricted login eligibility rule is enforced in the architecture and later tested: only superuser, admin, treasurer and permissioned operator accounts can authenticate.
3. All remaining open/proposed policy decisions above are explicitly approved or replaced with an approved alternative. M0-02 is already approved.
4. Privacy notice, grievance contact, retention schedule and minimum data fields are approved before real data collection.
5. Payment, reversal, receipt and access-control authority are unambiguous.

Until then: documentation and synthetic prototypes only. Do not implement live financial workflows, import member data, collect photographs, or deploy a production service.

## Approval record

Record each decision with approver role/name, date, exact decision, effective date (where relevant), and evidence/reference. Do not store sensitive personal information in this public repository. If formal approval records are private, store only a non-sensitive reference and decision summary here.
