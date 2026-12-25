# M0 decision register

Status: **In review — joining-month policy explicitly approved by the owner; remaining proposals are not approved organizational policy.**

This register consolidates the decisions required before implementation. The owner/operator must explicitly approve, reject, or amend each proposal. No policy is considered accepted merely because a recommended default is documented here.

## Product surfaces

| Surface | Decision | Status |
|---|---|---|
| Public website | First-class public surface: Home, About, Activities, Gallery, Contact, Privacy, Terms, Sign in | Accepted as product scope |
| Member portal | Authenticated, family-scoped member experience; dues, payment history, receipts, family information and profile | Accepted as product scope |
| Administration dashboard | Privileged operational experience for member/family administration, collections, reporting and audit | Accepted as product scope |
| Visual direction | Two supplied screenshots describe member portal and admin dashboard; public-website reference image is sufficient for initial direction | Accepted as initial reference direction |

Public content must never expose private family rosters, exact residential addresses, phone numbers, payment status, receipts, or administrative-only metrics by default. The public gallery may contain only approved media with a documented consent and removal process. All mutations require explicit server-enforced permissions and scope; viewers are read-only.

## Decision ledger

| ID | Topic | Recommended starting policy | Status / approval needed |
|---|---|---|---|
| M0-01 | Accountable data owner and initial system administrator | The owner has designated themselves as the initial primary system administrator and accountable data owner for LJM. They may appoint additional administrators and treasurers. System administration and financial permissions remain separate capabilities, even if initially held by the same person. | **Accepted by owner — 2026-12-25** |
| M0-02 | New family joining during year | Begin obligation in the joining calendar month; do not backdate earlier months. A family joining in July owes from July onward, with no January–June arrears for that year. | **Accepted by owner — 2026-12-25** |
| M0-03 | Arrears policy | Provide an explicit policy setting with two options: (A) carry unpaid contributions forward indefinitely until paid or formally waived, with no interest or penalty; (B) penalty-enabled arrears, available only after the owner explicitly configures and approves its lawful calculation, effective date, limits, notice and waiver rules. Default is option A. Penalties must never be silently or automatically enabled. | **Default accepted by owner — 2026-12-25; optional penalty policy requires separate approval** |
| M0-04 | Waiver / write-off | Only a designated governing authority may approve, with reason, amount, period, actor, timestamp and audit record. | **Proposed — authority and process approval** |
| M0-05 | Family account invitations | Admin creates/invites; verify identity and relationship through an organization-approved process; grant only the specific family scope. No self-registration into a family. | **Proposed — owner approval** |
| M0-06 | Payment recording | Authorized treasurer/collector records a payment only after receiving/confirming cash or matching UPI/bank evidence. Record method, received date, recorder and reference where available. | **Proposed — operator list and process approval** |
| M0-07 | Payment reversal | Never delete or edit a confirmed payment. Record a reversal with reason and preserve original receipt/history. Require a second authorized approver for all reversals in the initial policy. | **Proposed — authority and dual-control approval** |
| M0-08 | Receipt numbering / void | Use unique, non-reusable receipt numbers. Voids retain the original receipt and reason; no hard delete or number reuse. Restrict void authority and audit it. | **Proposed — numbering format and authority approval** |
| M0-09 | Contribution-rate changes | Changes are prospective only, approved by the governing authority, with effective calendar month, recorded reason and immutable historical obligation snapshots. | **Proposed — authority and notice period approval** |
| M0-10 | Retention | Define separate approved schedules for profile, financial, audit, session, media and backup data. Do not delete financial/audit history merely to satisfy profile closure; minimize/anonymize personal fields only under approved policy and applicable law. | **Open — schedule and legal review required** |
| M0-11 | Privacy and grievance contact | Publish a named organizational contact/channel, grievance intake and escalation path before collecting real personal data. | **Open — owner must name and approve notice** |
| M0-12 | Minimum family/person data and public/viewer visibility | Collect the minimum fields needed. Admin/superuser or explicitly permissioned accounts alone may perform create/update/modify/delete actions. Members and viewers are read-only within assigned scope. Anonymous public visitors see approved public content only. Optional directory fields may include display name, approved image and broad locality; exact home address, phone, family roster, receipts and payment status are private by default. Any public disclosure requires a documented purpose and appropriate notice/consent or organizational approval. | **Access-control principle accepted by owner — 2026-12-25; exact public field allowlist and consent process remain to be approved** |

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
- Member and admin routes require authentication; server APIs enforce permission and family scope on every request.
- No private member directory, family roster, exact address, phone number, dues status, payment history, receipt or admin metric is public by default. Any optional public directory must use a separately approved field allowlist and publication/consent process.
- Gallery images require documented approval/consent and a removal process.
- Contact form submissions are validated, abuse-controlled and covered by the privacy notice.
- Responsive, keyboard-accessible navigation and forms; meaningful page titles and metadata.
- Use synthetic data in demos and tests.

## M0 exit gate

M0 is complete only when:
1. The initial accountable data owner and primary system administrator are designated by the owner (M0-01 accepted); any additional operators and their scoped permissions are recorded before access is granted.
2. All remaining open/proposed policy decisions above are explicitly approved or replaced with an approved alternative. M0-02 is already approved.
3. Privacy notice, grievance contact, retention schedule and minimum data fields are approved before real data collection.
4. Payment, reversal, receipt and access-control authority are unambiguous.
5. The approved decisions are reflected in the relevant ADRs and product/payment/security documentation.

Until then: documentation and synthetic prototypes only. Do not implement live financial workflows, import member data, collect photographs, or deploy a production service.

## Approval record

Record each decision with approver role/name, date, exact decision, effective date (where relevant), and evidence/reference. Do not store sensitive personal information in this public repository. If formal approval records are private, store only a non-sensitive reference and decision summary here.
