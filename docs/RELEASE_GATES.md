# Release gates

## Current status (2026-12-27)

- M0 formal closure: COMPLETE by owner-reported E01–E08 offline evidence and Committee decision LJM-RES-2026-12-26, effective 2026-12-27.
- M1: COMPLETE — PR #17 merged as `ec4f30ed249097c1fd34217e0f8a65615b024b96`; non-production foundation only.
- Production release: NOT AUTHORIZED.
- No real family/HOF data, real staff accounts, live payment execution, production deployment, deletion, contact masking or backup expiry.

## M1 foundation acceptance

M1 implementation merge evidence (exact merged head):
- [x] Node 24.23.0 and pnpm 9.12.0 pinned (source verification Runs #82/#83).
- [x] pnpm install --frozen-lockfile succeeds from clean checkout (historical source verification Run #74).
- [x] Strict TypeScript typecheck succeeds (Run #74).
- [x] ESLint succeeds (Run #74).
- [x] Vitest policy/unit tests succeed (Run #74).
- [x] Playwright Chromium smoke tests succeed (Run #74).
- [x] Nuxt/Nitro production build succeeds (Run #74; build artifact is not deployed).
- [x] No-delete route/source invariant passes (Vitest, Run #74).
- [x] All five safety flags are false and startup fails closed if overridden (Vitest + Playwright exact-value check, Run #74).
- [x] Exact-head M1 CI passed on merged head `9c97a34f6cf4b966cec52ca8b2422c6a6e39b5c0` (Run #93).
- [x] Documentation validation passed on merged head (Run #137).
- [x] Owner-authorized merge completed via PR #17; merge commit `ec4f30ed249097c1fd34217e0f8a65615b024b96`.
- [ ] Independent external application-security review complete — remains a mandatory gate before production identity, persistence, real data or live financial capabilities.
- [ ] Independent secret/privacy review complete — no real personal data is present in M1; review remains a future pre-production gate.

**Review exception:** No independent external reviewer submitted a PR review. The repository owner explicitly authorized merging after the exact-head CI and documentation checks passed. Assistant code review identified and fixed the emergency-override principal/grant enforcement issue before merge. This is not an independent security audit.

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

No deployment workflow or production credentials are configured in M1. M1 merge does not authorize deployment.

## Recorded M1 CI evidence

- Run #82: https://github.com/Rofikali/LJM-Platform/actions/runs/52080113447 — SUCCESS on previous source branch commit `73e7f9616d509bd02c7efd054ac355ff2d3f0eb9`.
- Run #83: https://github.com/Rofikali/LJM-Platform/actions/runs/52080326143 — SUCCESS on previous source branch commit `b84c50aa7e2656b20afd50645a4cf247beb7071e`. All steps passed: frozen install, lint, strict typecheck, Vitest, Nuxt/Nitro build, Playwright Chromium installation and non-production browser smoke tests.
- PR #17: https://github.com/Rofikali/LJM-Platform/pull/17 — MERGED; merge commit `ec4f30ed249097c1fd34217e0f8a65615b024b96`; exact-head M1 CI Run #93 and documentation validation Run #137 both passed.
- Merged head: `9c97a34f6cf4b966cec52ca8b2422c6a6e39b5c0`.
- PR #16: https://github.com/Rofikali/LJM-Platform/pull/16 — CLOSED without merge; superseded by PR #17. Old source branch retained for traceability.
