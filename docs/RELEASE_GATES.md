# Release gates

## Current status (2026-12-28)

- M0 formal closure: COMPLETE by owner-reported E01–E08 offline evidence and Committee decision LJM-RES-2026-12-26, effective 2026-12-27.
- M1: COMPLETE — PR #17 merged; exact-head CI and documentation validation passed.
- M2: BASELINE MERGED — PR #18; identity design and pure-policy scaffold only.
- M3: test-only runtime contracts and SQLite qualification slices are merged through PR #46. PR #40 committed-WAL process recovery passed exact-head CI #173/docs #217 and post-merge CI #174/docs #218. PR #43–#44 reconciliation/control-total tests, PR #45 lock-timeout fail-closed test and PR #46 SQLite page-quota/query-only simulations all passed exact-head and post-merge engineering CI; PR #44 docs validation passed. Physical ENOSPC, OS read-only mount, target-filesystem durability, production backup/restore and independent review remain outstanding. No production database is connected.
- Production release: NOT AUTHORIZED.
- No real family/HOF data, staff accounts, authentication provider, live payment execution, production deployment, deletion, contact masking or backup expiry.

## M1 foundation acceptance

- [x] Strict TypeScript, pinned Node/pnpm and frozen lockfile.
- [x] Lint, typecheck, unit tests, Nuxt/Nitro build and Playwright smoke tests passed on merged M1 head.
- [x] No-delete route/source invariant and five false safety flags.
- [x] Exact-head M1 CI and documentation validation passed.
- [x] Owner-authorized merge completed via PR #17.
- [ ] Independent external application-security review — mandatory before production identity, persistence, real data or live financial capabilities.
- [ ] Independent secret/privacy review — mandatory before production data or deployment.

## M2 identity architecture gates

- [x] Account categories, office roles and exact grants remain separate.
- [x] Individual identity, appointment, delegation, MFA, recovery and independent grant review are required provisioning evidence.
- [x] Account lifecycle states and terminal revocation policy documented.
- [x] Pure readiness evaluator and lifecycle transition policy have unit tests.
- [ ] Independent security review of identity design and M1 authorization boundary.
- [ ] Provider comparison and privacy/operational assessment accepted.
- [ ] Owner/Committee approval of provider, recovery ownership and account operations.
- [ ] No provider integration or real account activation in M2.

## M3 domain and persistence gates

- [x] Bounded contexts, aggregate boundaries and family/HOF privacy boundary documented.
- [x] Integer-paise, UTC/calendar-period, obligation snapshot and derived-balance invariants documented.
- [x] Append-only payment correction, receipt uniqueness and transaction-boundary requirements documented.
- [x] Repository/transaction/clock/ID ports and idempotency requirements documented.
- [x] Persistence candidate criteria, migration, threat, backup and restore requirements documented.
- [x] Typed runtime schemas implemented for family/HOF, contribution policy, monthly obligation, payment/allocation, receipt issuance and minimized audit event.
- [x] Repository ports and contract tests implemented against a test-only in-memory reference adapter, including rollback, idempotency, scope, uniqueness and concurrent allocation checks.
- [x] Test-only file-backed Node SQLite adapter exercises reopen/persistence, rollback, uniqueness, foreign keys, idempotency, allocation limits and append-only triggers.
- [x] PR #23 test-only qualification: independent-connection worker-thread contention, resource-scope isolation, complete append-only triggers and future-schema rejection. Exact-head CI #130/docs #174 and post-merge main CI #131/docs #175 passed.
- [x] PR #24 test-only snapshot/restore rehearsal with checksum, integrity and foreign-key validation. Exact-head CI #133/docs #177 and post-merge main CI #134/docs #178 passed.
- [x] PR #25 test-only abrupt worker-thread termination rollback and database reopen/integrity check. Exact-head CI #136/docs #180 and post-merge main CI #137/docs #181 passed.
- [x] PR #26 test-only OS-process SIGKILL during an uncommitted write, followed by database reopen and integrity/foreign-key checks. Exact-head CI #138/docs #182 and post-merge main CI #140/docs #184 passed.
- [x] PR #30 test-only schema v1-to-v2 migration, migration-history append-only ledger, resource-scope preflight, SQL-level scope guards and atomic rollback on invalid legacy rows. Exact-head CI #146/docs #190 and post-merge main CI #148/docs #192 passed.
- [x] PR #29 test-only separate-process write contention and allocation serialization. Exact-head CI #152/docs #196 and post-merge main CI #154/docs #198 passed.
- [x] PR #34 test-only concurrent fresh-schema bootstrap and v1-to-v2 migration re-checks across two OS processes. Exact-head CI #158 and docs #202 passed; post-merge docs #203 passed. Post-merge main CI #159 passed.
- [x] PR #40 test-only committed-WAL recovery after abrupt OS-process termination. Exact-head CI #173/docs #217 and post-merge main CI #174/docs #218 passed. This does not qualify host/kernel crash or power-loss durability.
- [x] PR #43–#44 test-only integer-paise reconciliation: payment = allocations + unallocated credit; obligation remaining due; no over-allocation, cross-family/scope allocation, unlinked receipt or missing payment audit link. PR #43 exact-head/post-merge CI #179/#180 passed; PR #44 exact-head CI #181/docs #222 and post-merge CI #182/docs #223 passed.
- [x] PR #45 test-only independent-writer lock timeout: 25 ms busy timeout, callback not entered, no partial write. Exact-head/post-merge CI #183/#184 passed.
- [x] PR #46 test-only SQLite page-quota exhaustion and query-only read-only simulation roll back writes. Exact-head/post-merge CI #185/#186 passed. These do not qualify physical ENOSPC, OS read-only mounts or filesystem permissions.
- [ ] PR #43 test-only reconciliation control totals across payment, allocation, unallocated credit, obligation, receipt and audit relationships; exact-head CI pending.
- [ ] Execute `M3_PRODUCTION_QUALIFICATION_PLAN.md` Q1–Q5 on representative non-production infrastructure; production worker isolation, multi-host concurrency, target-filesystem durability, backup/restore, crash recovery, migration and independent review remain outstanding.
- [ ] Independent review of data model, authorization boundary and financial invariants.
- [ ] Owner/Committee approval before any production data or financial write path.

## Production release — separate future authorization

A later release milestone must separately establish:
- Committee-approved production scope and release resolution.
- Verified individual appointment, login, MFA, scoped grants and offboarding.
- Qualified privacy/legal review and accepted HOF field/value-set notices.
- Independent application security review and remediation of critical/high findings.
- Approved transactional persistence design, backups, restore test and financial reconciliation.
- Tested audit integrity, access controls, incident response and grievance operations.
- Separate Committee authorization for any retention disposition, masking, backup expiry or deletion; none is implied by GOV-09 review.
- Explicit deployment approval and rollback plan.

No deployment workflow or production credentials are configured. M1/M2/M3 documentation merges do not authorize deployment.
