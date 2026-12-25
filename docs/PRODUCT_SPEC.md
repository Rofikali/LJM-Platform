# Product specification

Status: Product direction and governance boundaries are owner-directed. Remaining operating procedures and legal/accounting checks are tracked as M0 gates.

## Purpose

LJM (Lokampur Jame Masjid) manages family-level records, privileged staff access, family contributions, receipts, collection and expense reports, public organizational information and auditable administration.

## Confirmed owner direction

- Family is the contribution unit; ₹100 per family per applicable month; January–December calendar year.
- Obligation history begins in the family's joining month; no earlier-month back-billing.
- Unpaid contributions carry forward indefinitely until paid or formally waived; no interest or penalty by default.
- Initial family registry stores HOF name, only necessary HOF details, and family-member count. No default individual member roster.
- Only Superuser, Admin, Treasurer and explicitly permissioned Operator accounts may log in. No member/family login, public registration or member portal.
- Current Committee authority continues until a successor Committee formally takes over; preserve historical decisions and authority periods.
- Committee, specifically designated teams and explicitly authorized persons may decide within documented delegation. Whole-Committee-reserved matters cannot be delegated away.
- Retain records by default. No automatic deletion or expiry. Deletion requires explicit Committee, Secretary or President instruction, documented authority/scope/reason and audit evidence, subject to legal holds and mandatory retention.
- Superuser approves contribution waivers/write-offs.
- Secretary or President verifies family/HOF information before authoritative creation or material change.
- Treasurer leads contribution payment confirmation and reconciliation.
- Payment reversals require separate approval by Secretary or President; no self-approval.
- Secretary or President may issue, correct and void receipts with explicit permission and audit.
- Cash and UPI only; cheque workflows excluded.
- Only Secretary and President may authorize organizational expenses; explicit technical permission is also required.
- Public visitors can browse approved public content without an account.

## Roles and authentication

Only Superuser, Admin, Treasurer and explicitly permissioned Operator accounts authenticate. System administration and financial authority are separate. Office titles do not automatically grant technical permissions. The current Committee and office-holders continue until formally succeeded. Record appointments, delegations, effective dates and exact grants in private restricted registers; do not publish personal names or appointment evidence in this public repository.

## Scope

Public pages: Home, About, Activities, Gallery, Contact, Privacy, Terms and restricted staff Sign in.
Private staff console: dashboard, families/HOF, family contributions, obligations, payments, expenses, bills, receipts, reports, users, roles, governance decisions, audit and settings.
No member portal, member directory or authenticated family experience.

## Core workflows

Privileged staff access → authorized staff creates/verifies a family/HOF record → family obligations generated → Treasurer records/confirms and reconciles contributions → authorized Secretary/President receipt action → approved reversal when required → cash/UPI expense workflow under documented authority → permission-scoped reports → annual retention review and explicitly authorized deletion where lawful.

## Retention and publication

Retain records by default; no automatic deletion or expiry. Any deletion requires explicit Committee, Secretary or President instruction, recorded authority, scope, reason and audit evidence, and must pass legal-hold/mandatory-retention checks. Prefer archive/restrict access where appropriate. Public media requires documented permission, purpose/channel limitation, child-safety defaults and Secretary/President approval.

## Out of scope initially

Payment gateway and automatic UPI settlement; public family/HOF directory; public payment data; member/family login; public registration; end-user restore/undelete; individual family-member roster; native apps; microservices, Kubernetes, Redis, AI features, C/C++/Rust/native modules; multi-instance JSON persistence.

## M0 and later gates

Formal expense categories/limits and independent-vs-joint approvals, delegation register and reserved matters, Committee quorum/voting/notice/evidence rules, reversal/emergency procedures, official privacy channel, final media consent/takedown details, HOF field/verification details, category retention obligations and backup expiry remain open as recorded in the M0 addendum. Qualified legal/accounting review is deferred, not completed.
