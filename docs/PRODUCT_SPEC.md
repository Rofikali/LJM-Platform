# Product specification

Status: Product direction, privileged-only login boundary and core governance authorities accepted. Detailed operating limits, committee rules, retention periods and legal/privacy decisions remain M0 gates.

## Purpose

LJM (Lokampur Jame Masjid) manages internal family/person records, privileged staff access, family contributions, receipts, collection and expense reports, public organizational information and auditable administration.

## Confirmed decisions

- Family is the financial unit; ₹100 per family per applicable month; January–December calendar year.
- Joining month starts the obligation; no earlier-month back-billing.
- Unpaid contributions carry forward indefinitely until paid or formally waived; no interest or penalty by default.
- Only superuser, admin, treasurer and permissioned operator accounts may log in. No member/family/viewer/auditor/public-user login, public self-registration or member portal.
- Family/person information is verified by Secretary or President before authoritative creation/change.
- Superuser approves contribution waivers/write-offs.
- Treasurer leads contribution payment confirmation and reconciliation; Secretary or President provide oversight.
- Payment reversals require separate approval by Secretary or President; no self-approval.
- Secretary or President may independently issue, correct and void receipts.
- Cash and UPI are the only supported payment methods; cheque workflows are excluded. Secretary or President provide expense/bill-payment oversight within documented authority. Granular permissions separate preparation, recording, review, approval, execution and reconciliation; Committee-reserved matters require recorded Committee approval.
- Whole Committee approval is required for contribution-rate changes; numeric quorum and voting threshold must be recorded in committee rules.
- Permissioned operators are limited to accounting-related tasks for the current phase and receive only explicit permissions/scope.
- Annual retention review is required; no automatic annual deletion. Permanent deletion may be approved by Whole Committee or Secretary/President within a documented delegation. End-user restore is deferred.
- Secretary or President, or a specifically designated person, may serve as official privacy/grievance contact.
- Secretary or President has final approval authority for public photographs, with documented consent/permission and removal controls.
- Public visitors browse approved public content without an account.
- Every action requires server-side authorization, exact permission and resource scope.

## Roles and authentication

Superuser manages system governance and approves waivers/write-offs; Admin has explicitly granted administrative capabilities; Treasurer has explicitly granted financial capabilities; Permissioned operator has narrow accounting-related permissions for the current phase. Office titles do not automatically grant technical permissions. Appointments may be through election, hiring or Board/Whole Committee appointment as appropriate to the governing rules. Record the instrument, role, term, effective date and exact scope privately. Do not place personal appointment details in the public repository.

## Scope

Public pages: Home, About, Activities, Gallery, Contact, Privacy, Terms and restricted staff Sign in.
Private staff console: dashboard, families, persons, obligations, payments, expenses, bills, receipts, reports, users, roles, audit, settings. No cheque module or cheque-related permission.
No member portal or authenticated family experience.

Core features: privileged authentication, staff-managed family records, family obligations, partial/multiple contribution payments, cash/UPI expense recording and bill payment with review/approval/execution/reconciliation, Committee approval gate, reversal workflow, receipts, annual retention review and audited deletion for eligible records.

## Retention and media

Annual retention review; no blanket annual deletion. Category-specific periods require legal/accounting review. Permanent deletion is authorized by Whole Committee or Secretary/President within a formally approved delegation and subject to legal holds. User-facing restore/undelete is deferred and excluded from current scope. Public photographs require Secretary or President final approval, documented consent/permission and a removal process.

## Out of scope initially

Payment gateway and automatic UPI settlement; public member/payment directory; member/family login; public registration; end-user restore/undelete; native apps; microservices, Kubernetes, Redis, AI features, C/C++/Rust/native modules; multi-instance JSON persistence.

## Key journeys

Eligible staff appointment → permissions/scope assigned → Secretary or President verifies family/person information → staff creates/maintains records → obligations generated → Treasurer records/confirms and reconciles contribution payment → Secretary or President issues/corrects/voids receipt → Secretary/President-approved reversal is recorded when required → authorized expense/bill workflow is completed under the bank mandate → reports generated → retention and deletion decisions audited.

## Success criteria

No unauthorized account can authenticate; no cross-scope leakage; integer paise; unique monthly obligations; idempotent payment writes; reversal traceability; cash/UPI expense/bill authorization evidence; audit coverage; annual retention review; no PII/secrets in Git; all release gates passed.

## M0 blockers

Private appointment register and role mapping; verification minimum fields/procedure; expense categories, individual permission grants, approval limits and Committee-reserved categories; partial/full reversal and emergency cash/UPI workflow; Committee numeric quorum/voting/notice/evidence rules; retention periods/deletion delegation/legal holds; official privacy contact/channel; photo consent form and withdrawal/removal process; legal/accounting review.
