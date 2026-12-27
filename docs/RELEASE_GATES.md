# Release gates

## Current status (2026-12-27)

- M0 formal closure: COMPLETE by owner-reported E01–E08 offline evidence and Committee decision LJM-RES-2026-12-26, effective 2026-12-27.
- M1: AUTHORIZED / IN PROGRESS for non-production engineering foundation only.
- Production release: NOT AUTHORIZED.
- No real family/HOF data, real staff accounts, live payment execution, production deployment, deletion, contact masking or backup expiry.

## M1 foundation acceptance

All must pass on the exact proposed M1 PR head:
- [ ] Node 24.23.0 and pnpm 9.12.0 pinned and reported.
- [ ] pnpm install --frozen-lockfile succeeds from clean checkout.
- [ ] Strict TypeScript typecheck succeeds.
- [ ] ESLint succeeds.
- [ ] Vitest policy/unit tests succeed.
- [ ] Playwright Chromium smoke tests succeed.
- [ ] Nuxt/Nitro production build succeeds.
- [ ] No-delete route/source invariant passes.
- [ ] All five safety flags are false and startup fails closed if overridden.
- [ ] Independent code review and CI checks complete.
- [ ] No secrets or real personal/financial data present.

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
