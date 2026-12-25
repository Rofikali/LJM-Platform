# Product specification

Status: Product direction and privileged-only login boundary accepted; core governance authorities recorded; detailed procedures and legal/privacy decisions remain M0 gates.

## Purpose
LJM (Lokampur Jame Masjid) manages internal family/person records, privileged staff access, family contributions, receipts, collection reports and auditable organizational administration.

## Confirmed decisions
- Family is the financial unit; ₹100 per family per applicable month; January–December calendar year.
- Joining month starts the obligation; no earlier-month back-billing.
- Unpaid contributions carry forward indefinitely until paid or formally waived; no interest or penalty by default.
- Only superuser, admin, treasurer and permissioned operator accounts may log in. No member/family/viewer/auditor/public-user login, public self-registration or member portal.
- Family/person information is verified by Secretary or President before authoritative creation/change.
- Superuser approves contribution waivers/write-offs.
- Treasurer-led payment confirmation and reconciliation with Secretary or President as principal oversight authorities.
- Secretary or President issue, correct and void receipts.
- Whole Committee approval is required for contribution-rate changes.
- Permissioned operators are limited to accounting-related tasks for the current phase and receive only explicit permissions/scope.
- Public visitors browse approved public content without an account.
- Every action requires server-side authorization, exact permission and resource scope.

## Roles and authentication
Superuser manages system governance and approves waivers/write-offs; Admin has explicitly granted administrative capabilities; Treasurer has explicitly granted financial capabilities; Permissioned operator has narrow accounting-related permissions for the current phase. Office titles do not automatically grant technical permissions. Individual appointments and scopes are recorded privately.

## Scope
Public pages: Home, About, Activities, Gallery, Contact, Privacy, Terms and restricted staff Sign in.
Private staff console: dashboard, families, persons, obligations, payments, receipts, reports, users, roles, audit, settings.
No member portal or authenticated family experience.
Core features: privileged authentication, staff-managed family records, family obligations, partial/multiple payments, reconciliation, reversals, receipts, annual retention review and audited deletion for eligible records.

## Retention and media
Annual retention review; no blanket annual deletion. Category-specific periods require legal/accounting review. Controlled deletion may be implemented after authority and legal holds are specified. User-facing restore/undelete is deferred and excluded from current scope. Public media requires documented approval/permission and removal process.

## Out of scope initially
Payment gateway and automatic UPI settlement; public member/payment directory; member/family login; public registration; end-user restore/undelete; native apps; microservices, Kubernetes, Redis, AI features, C/C++/Rust/native modules; multi-instance JSON persistence.

## Key journeys
Eligible staff account appointed → permissions/scope assigned → Secretary or President verifies family/person information → staff creates/maintains records → obligations generated → Treasurer records/confirms and reconciles payment → Secretary or President issues/corrects/voids receipt → authorized reports generated → errors corrected through audited reversal/adjustment.

## Success criteria
No unauthorized account can authenticate; no cross-scope leakage; integer paise; unique monthly obligations; idempotent payment writes; reversal traceability; audit coverage; annual retention review; no PII/secrets in Git; all release gates passed.

## M0 blockers
Named staff appointments and exact permission scopes; verification minimum fields/procedure; payment reversal/dual-control details; receipt authority details; committee quorum/voting/evidence; retention periods/deletion approvals; official privacy contact; final public content/media allowlist and approval process; legal review.
