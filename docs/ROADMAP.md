# Engineering roadmap — M0 to M9

Status: M0 formally closed by owner-reported E01–E08 evidence and E08 Committee decision effective 2026-12-27. M1 foundation and M2 identity architecture are merged. M3 runtime contracts and test-only Node SQLite qualification slices are merged through PR #52. PR #40 committed-WAL recovery, PR #43–#44 synthetic financial reconciliation, PR #45 lock-timeout fail-closed behavior and PR #46 SQLite page-quota/query-only simulations passed exact-head and post-merge CI. PR #44 documentation validation passed. PR #49 added OS directory-permission-denial CI coverage; PR #51 added a guarded manual-only ext4 loopback campaign harness; PR #52 added fsync-backed ENOSPC observation. Physical ENOSPC/read-only campaign remains NOT RUN pending independent review. These results remain test-only on the pinned Node/CI environment; physical disk-full, OS read-only mounts, host/power-loss durability, target-filesystem, production backup/restore, independent review and approval remain outstanding. No production identity, real family/financial data or deployment.

## M0 — Product specification and governance
Goal: Resolve organizational and financial policy before code.
Status: COMPLETE by owner-reported offline evidence; public repository retains redacted status only.

## M1 — Engineering foundation
Goal: Reproducible secure development baseline.
Status: COMPLETE — Nuxt/Vue/strict TypeScript, pinned pnpm, lint/typecheck/build, Vitest/Playwright and non-deploy CI. Merged PR #17. No production authentication or data.

## M2 — Identity, authentication and permission architecture
Goal: Define the trust model for individually authenticated privileged staff without activating credentials.
Status: BASELINE MERGED through PR #18; pure provisioning-readiness and lifecycle policy only. Provider selection, independent security review and production integration remain gated.
No provider, credentials, sessions or real accounts are activated.

## M3 — Domain schemas and transactional persistence design
Goal: Define safe domain contracts and persistence boundary before implementing storage.
Merged design (PR #19): bounded contexts, aggregate boundaries, six-field HOF privacy boundary, paise/time/obligation/allocation invariants, repository/transaction ports, idempotency, persistence decision criteria, threat/recovery requirements and test strategy. Initial implementation: strict runtime schemas, repository ports and an in-memory reference adapter. A test-only Node SQLite adapter merged through PR #22 and extended through PRs #23–#26, #29, #30, #34, #40 and #43–#46 covers file reopen, SQL constraints, idempotency, allocation limits, rollback, append-only triggers, worker-thread and OS-process contention, snapshot/restore, process termination, committed-WAL recovery, schema migration/concurrent bootstrap, integer-paise reconciliation, cross-record receipt/audit checks, lock timeout, SQLite page-quota exhaustion and query-only write rejection, OS directory permission denial, and a guarded manual-only disposable ext4 filesystem fault harness with fsync-backed ENOSPC detection. PR #40 exact-head CI #173/docs #217 and post-merge CI #174/docs #218 passed. PR #43 exact-head/post-merge CI #179/#180 passed; PR #44 exact-head CI #181/docs #222 and post-merge CI #182/docs #223 passed; PR #45 exact-head/post-merge CI #183/#184 passed; PR #46 exact-head/post-merge CI #185/#186 passed. All adapters and failure simulations remain test-only. Still required: independent review and dispatch of the physical ENOSPC and OS read-only mount campaign on a disposable target-like filesystem, production worker isolation, host/power-loss recovery, production backup/restore, production schema migration, independent review and owner/Committee approval. Neither adapter is production storage; no production data or live write path. The production qualification plan remains a design/evidence checklist only, not a storage selection or approval.

## M4 — Authentication and staff access implementation
Goal: Integrate the approved identity provider and enforce privileged staff access.
Work: server-side provider integration; callback and issuer/audience validation; MFA/passkeys; secure sessions/cookies; CSRF; throttling; account provisioning and lifecycle sync; exact permission grants; suspension/revocation; session invalidation; audit events.
Acceptance: independent security review, auth/session tests, cross-resource IDOR and privilege-escalation tests. No member/family authentication.

## M5 — Family and HOF registry
Goal: Reliable family records without a full individual roster.
Work: create/search/view/update/archive family records; store only approved six HOF fields; Secretary/President verification; controlled corrections; audit all mutations.
Acceptance: family lifecycle E2E; authorization and audit coverage; no public HOF/family PII leakage.

## M6 — Contribution and payment engine
Goal: Correct financial state transitions.
Work: versioned contribution policy; idempotent calendar obligation generation; cash/UPI full/partial/multiple/advance payments; reversals/adjustments; unique receipts; cash/UPI reconciliation; atomic payment+audit.
Acceptance: invariants, replay, concurrency and reconciliation tests pass; Treasurer workflow approved. No live payment gateway without separate approval.

## M7 — Reporting and governance operations
Goal: Accurate permission-scoped reporting and operational controls.
Work: family statements; monthly/annual collections; outstanding/partial/paid/overpaid/credit; PDF receipts; scoped exports; account/role administration; Committee decision evidence; expense workflow; separation of duties; audit search; backup/restore; incident and operator runbooks.
Acceptance: restore drill, access review, audit completeness and owner sign-off.

## M8 — Public website and staff console
Goal: Accessible public information and privileged administration.
Work: Home, About, Activities, Gallery, Contact, Privacy, Terms; responsive public website and restricted staff console; accessible navigation/forms/states; localization-ready content and currency/date display. No member portal or member self-service.
Acceptance: accessibility review and E2E journeys; no private data in public routes.

## M9 — Security, production qualification and release
Goal: Evidence-based go/no-go.
Work: transactional storage qualification; threat model; independent security tests; dependency/license review; backup restore; performance/concurrency; privacy/legal and organizational approval; monitoring, incident contact and operator training; deployment and rollback rehearsal.
Acceptance: all gates pass; no unresolved critical/high issue; tested restore and rollback; explicit human owner go/no-go. No automatic deployment/release from docs PR.

## Dependency order
M0 (CLOSED) → M1 (COMPLETE) → M2 (BASELINE MERGED) → M3 (RUNTIME CONTRACTS + TEST ADAPTERS MERGED; production persistence gated) → M4 (approved authentication implementation) → M5–M8 (application capabilities) → M9 (production qualification). Security and privacy are continuous gates, not final-phase-only.
