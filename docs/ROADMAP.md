# Engineering roadmap — M0 to M9

Status: M0 formally closed by owner-reported E01–E08 evidence and E08 Committee decision effective 2026-12-27. M1 non-production engineering foundation is AUTHORIZED / IN PROGRESS. No production deployment or real family/financial data before the separate production release gate.

## M0 — Product specification and governance
Goal: Resolve organization and business policy before code.
Work: confirm accountable data owner/operators and current Committee continuity; approve purpose and family-centric minimum data (HOF name, necessary HOF details and member count); record privacy notice, retention/deletion authority and contact; joining-month and arrears/carry-forward/waiver/write-off rules; cash/UPI-only payment model; payment confirmation/reversal/receipt rules; family/HOF verification; granular permissions and explicit delegation; expense limits and Committee-reserved categories; Committee decision evidence, quorum/voting/notice; contribution changes and effective dates; incident escalation.
Acceptance: decisions and evidence recorded; no unresolved blocker affecting financial correctness, authority or lawful data collection.

## M1 — Engineering foundation
Goal: Reproducible secure development baseline.
Work: Nuxt 4, Vue 3, strict TypeScript, Tailwind, pnpm and pinned lockfile; lint/format/typecheck/build; Vitest/Playwright; GitHub Actions least privilege; secret scanning; .gitignore and .env.example; optional Docker development environment; non-sensitive health endpoint.
Acceptance: clean checkout installs deterministically; CI passes; no runtime data/secrets tracked.

## M2 — Domain, schemas and persistence
Goal: Safe prototype storage and domain contracts.
Work: family/HOF aggregate and family-member count schemas; types and Zod validation; ID/clock ports; repository interfaces; JSON adapter with schema versioning, serialized atomic writes and recovery; synthetic fixtures; backup manifest/checksum and restore verification.
Acceptance: repository contract tests, interruption tests and restore tests pass; storage excluded from Git.

## M3 — Identity, sessions and authorization
Goal: Secure privileged-staff access.
Work: one-time Superuser bootstrap; password hashing; secure sessions/cookies; permission registry and family-resource scope; explicit delegation checks; suspension/revocation; login throttling; CSRF; security audit events.
Acceptance: authentication tests, cross-family IDOR and privilege-escalation tests pass. No member/family authentication.

## M4 — Family and HOF registry
Goal: Reliable family records without a full individual roster.
Work: create/search/view/update/archive family records; store HOF name, only approved necessary HOF details and family-member count; Secretary/President verification evidence; controlled HOF/count corrections; audit all mutations. No Person-per-member records or member portal by default.
Acceptance: family lifecycle E2E; authorization and audit coverage; no public HOF/family PII leakage.

## M5 — Contribution and payment engine
Goal: Correct financial state transitions.
Work: versioned contribution policy; idempotent calendar obligation generation; cash/UPI full/partial/multiple/advance payments; reversals/adjustments; unique receipts; cash/UPI reconciliation; atomic payment+audit.
Acceptance: invariants, replay, concurrency and reconciliation tests pass; Treasurer workflow approved.

## M6 — Reporting and exports
Goal: Accurate permission-scoped reports.
Work: family statements; monthly/annual collections; outstanding/partial/paid/overpaid/credit; PDF receipts; CSV/XLSX exports; audit exports.
Acceptance: reports reconcile to transaction ledger; unauthorized exports denied.

## M7 — Governance and operations
Goal: Administrative controls and recoverability.
Work: user/role management; granular permission grants; Committee/team/person delegation and reserved-action gates; cash/UPI expense workflow; separation of duties; audit search; backup/restore operations; retain-by-default deletion instruction workflow; incident and operator runbooks.
Acceptance: restore drill, access review, audit completeness and owner sign-off.

## M8 — Public website and staff console
Goal: Accessible public information and privileged administration.
Work: Home, About, Activities, Gallery, Contact, Privacy, Terms; responsive public website and restricted staff console; accessible navigation/forms/states; localization-ready content and currency/date display. No member portal or member self-service.
Acceptance: accessibility review and E2E journeys; no private data in public routes.

## M9 — Security, production qualification and release
Goal: Evidence-based go/no-go.
Work: migrate JSON to SQLite before production multi-admin financial use; verify transactional payment+audit; migration and rollback rehearsal; threat model; security tests; dependency/license review; backup restore; performance/concurrency; privacy and organizational approval; monitoring, incident contact and operator training.
Acceptance: all gates pass; no unresolved critical/high issue; tested restore and rollback; explicit human owner go/no-go. No automatic deployment/release from docs PR.

## Dependency order
M0 (CLOSED) → M1 (IN PROGRESS; non-production only) → M2 → M3 → M4 → M5 → M6/M7 → M8 → M9. Security and privacy are continuous gates, not final-phase-only tasks.
