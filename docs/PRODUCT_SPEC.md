# Product specification

Status: Product direction accepted; operational policies require M0 approval.

## Purpose
LJM (Lokampur Jame Masjid) manages families and people, family-scoped access, monthly family contributions, receipts, collection reports and auditable administrative changes.

## Confirmed decisions
- Family is the financial unit.
- One obligation per applicable family per calendar month.
- Initial amount ₹100/month/family (10,000 paise); full-year constant-rate baseline ₹1,200.
- Calendar year January 1–December 31.
- Multiple people belong to one family; person, family and login account are separate records.
- Administrators and authenticated members use the platform. Only superuser/admin or accounts with explicit permissions may create, update, modify, delete/archive, approve, record payments, issue/void receipts, export, or change settings. Members/viewers are read-only by default and scoped to authorized records. Anonymous visitors see approved public content only.
- Initial server-side JSON storage behind repository interfaces.
- Modular monolith: Nuxt 4, Vue 3, TypeScript, Tailwind, Nitro.
- Vitest and Playwright.

## Roles/stakeholders
Super Admin, Admin, Treasurer/Collector, Family Admin, Member, Viewer/Auditor. Final authority and separation of duties require M0 approval.

## Scope
Public pages: Home, About, Activities, Gallery, Contact, Privacy, Terms, Login. Optional public directory is off by default and requires a separately approved field allowlist and publication/consent process.
Private admin: dashboard, families, persons, obligations, payments, receipts, reports, users, roles, audit, settings.
Member portal: family overview, permitted people, obligations, payments, receipts, profile and security.
Core features: authentication, family-level authorization, partial/multiple/full/advance payments, reversals, receipts, monthly/annual reporting, audit, backups.

## Out of scope initially
Payment gateway and automatic UPI settlement; public member/payment directory (unless a separately approved, privacy-reviewed minimal directory is introduced); general ledger/tax filing; native apps; microservices, Kubernetes, Redis, AI features, C/C++/Rust/native modules; multi-instance JSON persistence.

## Key journeys
Create family → add people → grant approved account access → generate monthly obligations → record payments → issue receipts → member views own family data → reverse erroneous payment with reason → generate authorized reports.

## Success criteria
No cross-family data leakage; integer paise; unique monthly obligations; idempotent payment writes; reversal traceability; audit coverage; verified restore; no PII/secrets in Git; all release gates passed.

## M0 blockers
Joining-month policy; arrears/waiver rules; family invitations; payment confirmation/reversal/receipt void authority; dual approval; rate change approval; retention; privacy contact and lawful organizational authority.
