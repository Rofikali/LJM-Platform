# Release gates

## Current status (2026-12-27)

- M0 formal closure: COMPLETE by owner-reported E01–E08 offline evidence and Committee decision LJM-RES-2026-12-26, effective 2026-12-27.
- M1: AUTHORIZED / IN PROGRESS for non-production engineering foundation only.
- Production release: NOT AUTHORIZED.
- No real family/HOF data, real staff accounts, live payment execution, production deployment, deletion, contact masking or backup expiry.

## M1 foundation acceptance

All must pass on the exact proposed M1 PR head:
- [x] Node 24.23.0 and pnpm 9.12.0 pinned and reported (Run #76).
- [x] pnpm install --frozen-lockfile succeeds from clean checkout (Run #74).
- [x] Strict TypeScript typecheck succeeds (Run #74).
- [x] ESLint succeeds (Run #74).
- [x] Vitest policy/unit tests succeed (Run #74).
- [x] Playwright Chromium smoke tests succeed (Run #74).
- [x] Nuxt/Nitro production build succeeds (Run #74; build artifact is not deployed).
- [x] No-delete route/source invariant passes (Vitest, Run #74).
- [x] All five safety flags are false and startup fails closed if overridden (Vitest + Playwright exact-value check, Run #74).
- [ ] Independent code review complete (CI passed; review remains outstanding).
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

- Run #69: [GitHub Actions](https://github.com/Rofikali/LJM-Platform/actions/runs/52078685910) — SUCCESS on source commit `64cb627a7b112babd461d3ad532a61b6d12c0001`.
- Frozen install, lint, strict typecheck, Vitest unit/policy tests, Nuxt/Nitro production build, Playwright Chromium installation and non-production browser smoke tests all completed successfully.
- This run verifies the application source at that commit. PR #16 currently points to a later documentation-only head; rerun CI on the exact current PR head before removing Draft status or treating M1 acceptance as complete.
- PR #16: https://github.com/Rofikali/LJM-Platform/pull/16 — remains DRAFT and unmerged pending exact-head CI and independent review.

### Exact-head CI result

- **PASS:** Run #76 — https://github.com/Rofikali/LJM-Platform/actions/runs/52079403136
- **Verified commit:** `d87551049594f58a1cb37fdc6b6d9915e9317527` (PR #16 head at verification).
- All CI steps passed: frozen dependency install, lint, strict typecheck, Vitest, build, Chromium installation and Playwright smoke tests.
- PR #16 remains DRAFT and unmerged pending independent review and resolution of branch divergence from `main`. Subsequent checkpoint documentation updates do not alter application source; final CI is re-run on the updated PR head.
