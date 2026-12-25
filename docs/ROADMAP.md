# Engineering roadmap — M0 to M9

Status: Planned. No milestone is complete until acceptance evidence is recorded and reviewed. Documentation-first; no production deployment or real member data before M9 approval.

## M0 — Product specification and governance
Goal: Resolve organization and business policy before code. M0 remains in review until the listed governance values and evidence are formally approved; provisional templates do not close a decision.
Work: confirm accountable data owner/operators; approve purpose and minimum data; record privacy notice, category retention schedule and contact; joining-month and arrears/carry-forward/waiver/write-off rules; cash/UPI-only payment model; payment confirmation/reversal/receipt rules; family/person verification; granular permission grants; expense limits and Committee-reserved categories; Committee meeting/group-discussion evidence, quorum/voting/notice; contribution changes and effective dates; incident escalation and support contact.
Acceptance: decisions recorded in ADRs/policies; no unresolved blocker affecting financial correctness, access authority or lawful data collection.

## M1 — Engineering foundation
Goal: Reproducible secure development baseline.
Work: Nuxt 4, Vue 3, strict TypeScript, Tailwind, pnpm and pinned lockfile; lint/format/typecheck/build; Vitest/Playwright; GitHub Actions least privilege; secret scanning; .gitignore and .env.example; optional Docker dev environment; non-sensitive health endpoint.
Acceptance: clean checkout installs deterministically; CI passes; no runtime data/secrets tracked.

## M2 — Domain, schemas and persistence
Goal: Safe prototype storage and domain contracts.
Work: types and Zod schemas; ID/clock ports; repository interfaces; JSON adapter with schema versioning, serialized atomic writes and recovery; synthetic fixtures; backup manifest/checksum and restore verification.
Acceptance: repository contract tests, interruption tests and restore tests pass; storage excluded from Git.

## M3 — Identity, sessions and authorization
Goal: Secure multi-role access.
Work: one-time Super Admin bootstrap; password hashing; secure sessions/cookies; permission registry and family scope; suspension/revocation; login throttling; CSRF; security audit events.
Acceptance: authentication tests, cross-family IDOR and privilege escalation tests pass.

## M4 — Family and person registry
Goal: Reliable family/person records.
Work: create/search/view/update/archive families; add/update/deactivate people; primary contact; Secretary/President verification evidence; private validated image upload/retrieval only if separately approved; audit all mutations. No family/member account or portal.
Acceptance: family lifecycle E2E; media authorization; no public PII leakage.

## M5 — Contribution and payment engine
Goal: Correct financial state transitions.
Work: versioned contribution policy; idempotent calendar obligation generation; cash/UPI full/partial/multiple/advance payments; reversals/adjustments; unique receipts; cash/UPI reconciliation; atomic payment+audit.
Acceptance: invariants, replay, concurrency and reconciliation tests pass; treasurer workflow approved.

## M6 — Reporting and exports
Goal: Accurate permission-scoped reports.
Work: family statements; monthly/annual collections; outstanding/partial/paid/overpaid/credit; PDF receipts; CSV/XLSX exports; audit exports.
Acceptance: reports reconcile to transaction ledger; unauthorized exports denied.

## M7 — Governance and operations
Goal: Administrative controls and recoverability.
Work: user/role management; granular permission grants; Committee decision records and reserved-action gates; cash/UPI expense workflow; separation of duties; audit search; backup/restore operations; retention/deletion workflow; incident and operator runbooks.
Acceptance: restore drill, access review, audit completeness and owner sign-off.

## M8 — Public website and member experience
Goal: Accessible user-facing experience.
Work: Home, About, Activities, Gallery, Contact, Privacy, Terms; responsive public website and restricted staff console; accessible navigation/forms/states; localization-ready content and currency/date display.
Acceptance: accessibility review and E2E journeys; no private data in public routes.

## M9 — Security, production qualification and release
Goal: Evidence-based go/no-go.
Work: migrate JSON to SQLite before production multi-admin financial use; verify transactional payment+audit; migration and rollback rehearsal; threat model; security tests; dependency/license review; backup restore; performance/concurrency; privacy and organizational approval; monitoring, incident contact and operator training.
Acceptance: all gates pass; no unresolved critical/high issue; tested restore and rollback; explicit human owner go/no-go. No automatic deployment/release from docs PR.

## Dependency order
M0 → M1 → M2 → M3 → M4 → M5 → M6/M7 → M8 → M9. Security and privacy are continuous gates, not final-phase-only tasks.
