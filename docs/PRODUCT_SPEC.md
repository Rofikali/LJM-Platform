# Product specification

Status: Product direction and privileged-only login boundary accepted; operational policies require M0 approval.

## Purpose
LJM (Lokampur Jame Masjid) manages families and people, internal staff access, monthly family contributions, receipts, collection reports and auditable administrative changes.

## Confirmed decisions
- Family is the financial unit.
- One obligation per applicable family per calendar month.
- Initial amount ₹100/month/family (10,000 paise); full-year constant-rate baseline ₹1,200.
- Calendar year January 1–December 31.
- Persons belong to families; person, family and login account are separate records.
- **Only superuser, admin, treasurer and permissioned operator accounts may log in.**
- No member, family-admin, family, viewer, auditor or public-user login; no public self-registration and no member portal.
- Public visitors can browse approved public website content without an account.
- Only eligible authenticated staff accounts with exact permission and resource scope may perform create, update, modify, delete/archive, approve, record payments, issue/void receipts, export, or change settings.
- Initial server-side JSON storage behind repository interfaces.
- Modular monolith: Nuxt 4, Vue 3, TypeScript, Tailwind, Nitro.
- Vitest and Playwright.

## Roles and authentication
- **Superuser:** initial owner-designated primary system administrator; appoints/revokes privileged operators and manages system governance. Financial permissions remain separate.
- **Admin:** explicitly granted administrative capabilities.
- **Treasurer:** explicitly granted financial capabilities; no automatic system administration.
- **Permissioned operator:** narrowly scoped permissions assigned by an authorized grantor.
- Authentication is allowlist-based. The server must reject every account that is not active and assigned to one of these four eligible categories. Role labels supplied by the client are never trusted.
- The sign-in route is for authorized staff only. It must not expose public registration or member/family account creation.
- Family/person records are managed by staff; the people represented in those records do not thereby receive accounts.

## Scope
Public pages: Home, About, Activities, Gallery, Contact, Privacy, Terms, and a restricted staff Sign in entry.
Private staff console: dashboard, families, persons, obligations, payments, receipts, reports, users, roles, audit, settings.
No member portal or authenticated family experience.
Core features: privileged authentication, staff-managed family records, family-level authorization, partial/multiple/full/advance payments, reversals, receipts, monthly/annual reporting, audit, backups.

## Out of scope initially
Payment gateway and automatic UPI settlement; public member/payment directory; general ledger/tax filing; member/family login; public registration; native apps; microservices, Kubernetes, Redis, AI features, C/C++/Rust/native modules; multi-instance JSON persistence.

## Key journeys
Authorized staff account is appointed → account receives scoped permissions → staff creates/maintains family and person records → monthly obligations are generated → authorized treasurer/operator records payment → authorized staff issues receipt → authorized staff runs scoped reports → erroneous payment is reversed with reason and required approval.

## Success criteria
No unauthorized account can authenticate; no cross-family data leakage; integer paise; unique monthly obligations; idempotent payment writes; reversal traceability; audit coverage; verified restore; no PII/secrets in Git; all release gates passed.

## M0 blockers
Waiver authority/workflow; family-record verification; payment confirmation/reversal/receipt void authority; dual approval; rate change approval; retention; privacy contact and lawful organizational authority; minimum data fields and public disclosure policy.
