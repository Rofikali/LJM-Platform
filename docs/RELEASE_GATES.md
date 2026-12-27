# Release gates

## Current status (2026-12-27)

- M0 formal closure: COMPLETE by owner-reported E01–E08 offline evidence and Committee decision LJM-RES-2026-12-26, effective 2026-12-27.
- M1: AUTHORIZED / IN PROGRESS for non-production engineering foundation only.
- Production release: NOT AUTHORIZED.
- No real family/HOF data, real staff accounts, live payment execution, production deployment, deletion, contact masking or backup expiry.

## M1 foundation acceptance

All must pass on the exact proposed M1 PR head. Historical runs validate their recorded commits only; the clean PR #17 head must receive a fresh exact-head run:
- [x] Node 24.23.0 and pnpm 9.12.0 pinned (source verification Runs #82/#83).
- [x] pnpm install --frozen-lockfile succeeds from clean checkout (historical source verification Run #74).
- [x] Strict TypeScript typecheck succeeds (Run #74).
- [x] ESLint succeeds (Run #74).
- [x] Vitest policy/unit tests succeed (Run #74).
- [x] Playwright Chromium smoke tests succeed (Run #74).
- [x] Nuxt/Nitro production build succeeds (Run #74; build artifact is not deployed).
- [x] No-delete route/source invariant passes (Vitest, Run #74).
- [x] All five safety flags are false and startup fails closed if overridden (Vitest + Playwright exact-value check, Run #74).
- [x] Exact-head CI for clean PR #17 complete (Run #87 on `ef8e75200ff5b8d7a4a46bca350d923220e5b6fd`).
- [ ] Independent code review complete (review remains outstanding).
- [ ] Independent secret/privacy review complete; repository changes use synthetic fixtures only.

## Production release — separate future authorization

M1 passing does not authorize production. A later release milestone must separately establish:
- Committee-approved production scope and release resolution.
- Verified individual appointment, login, MFA, scoped grants and offboarding.
- Qualified privacy/legal review and accepted HOF field/value-set notices.
- Independent application security review and remediation of critical/high findings.
- Approved transactional persistence design, backups, restore test and financial reconciliation.
- Tested audit integrity, access controls, incident response and grievance operations.
- Separate Committee authorization for any retention disposition, masking, backup expiry or deletion; none is implied by GOV-09 review.
- Explicit deployment approval and rollback plan.

No deployment workflow or production credentials are configured in M1.

## Recorded M1 CI evidence

- Run #82: https://github.com/Rofikali/LJM-Platform/actions/runs/52080113447 — SUCCESS on previous source branch commit `73e7f9616d509bd02c7efd054ac355ff2d3f0eb9`.
- Run #83: https://github.com/Rofikali/LJM-Platform/actions/runs/52080326143 — SUCCESS on previous source branch commit `b84c50aa7e2656b20afd50645a4cf247beb7071e`. All steps passed: frozen install, lint, strict typecheck, Vitest, Nuxt/Nitro build, Playwright Chromium installation and non-production browser smoke tests.
- Clean replacement branch: `feat/m1-foundation-clean`; Run #87 passed on exact PR #17 head `ef8e75200ff5b8d7a4a46bca350d923220e5b6fd`. Documentation validation Run #131 also passed on that head. The latest checkpoint-only documentation correction requires a fresh CI run on the new documentation-only head.
- PR #17: https://github.com/Rofikali/LJM-Platform/pull/17 — DRAFT, unmerged; branch rebuilt directly on main, 0 commits behind main. Prior exact-head CI and documentation validation passed before this checkpoint-only correction. Independent review remains outstanding.
- PR #16: https://github.com/Rofikali/LJM-Platform/pull/16 — historical draft only; not the merge target.
