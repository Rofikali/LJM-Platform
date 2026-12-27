# Release gates

## Current status (2026-12-27)

- M0 formal closure: COMPLETE by owner-reported E01–E08 offline evidence and Committee decision LJM-RES-2026-12-26, effective 2026-12-27.
- M1: COMPLETE — PR #17 merged; exact-head CI and documentation validation passed.
- M2 identity architecture: IN PROGRESS — design and pure-policy scaffold only.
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

- [x] Account categories, office roles and explicit grants remain separate.
- [x] Individual identity, appointment, delegation, MFA, recovery and independent grant review are required provisioning evidence.
- [x] Account lifecycle states and terminal revocation policy documented.
- [x] Pure readiness evaluator and lifecycle transition policy have unit tests.
- [ ] Independent security review of identity design and M1 authorization boundary.
- [ ] Provider comparison and privacy/operational assessment accepted.
- [ ] Owner/Committee approval of provider, recovery ownership and account operations.
- [ ] No provider integration or real account activation in M2.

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

No deployment workflow or production credentials are configured. M1/M2 merges do not authorize deployment.
