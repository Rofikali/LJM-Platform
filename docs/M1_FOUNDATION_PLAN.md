# M1 — Engineering foundation

Status: In progress — foundation design only. This branch is stacked on the M0 owner-decision follow-up branch and must not be merged ahead of its base.

## Scope

M1 establishes a reproducible, secure development toolchain. It does not implement production business workflows or authorize real data.

- Nuxt 4, Vue 3 and strict TypeScript application baseline.
- pnpm workspace/package manager with pinned version and committed lockfile after dependency/license review.
- Tailwind CSS and accessible baseline layout.
- ESLint and formatting, type-check, unit-test and production-build commands.
- Vitest unit-test harness and Playwright browser-test harness with synthetic fixtures.
- GitHub Actions least-privilege CI; no deployment workflow.
- .gitignore, .env.example, secret hygiene and safe runtime-storage boundaries.
- Optional Docker development environment only if it improves reproducibility without adding paid services.
- Non-sensitive health/readiness endpoint only after server scaffold exists.

## Explicit exclusions

- No real family/person data, member roster, photographs, payment data, credentials or production exports.
- No public self-registration, member login or member portal.
- No payment, contribution, receipt, expense, reversal, deletion or production authentication implementation in M1.
- No database or live persistence. M2 owns domain contracts and synthetic prototype storage.
- No production deployment, public media upload or external paid services.
- Do not add C, Rust or native modules.

## Architecture constraints

- Modular monolith; presentation and HTTP adapters depend inward on application/domain.
- Keep domain rules framework-independent.
- Public routes must not expose private data.
- Server-side secrets and runtime storage remain outside the public root and Git.
- CI permissions are read-only unless a specific job demonstrably requires more.
- Pin action versions and dependencies; record versions and rationale.
- Security checks are evidence, not a claim of complete security.

## M1 acceptance criteria

1. Clean checkout installs deterministically with the documented Node/pnpm versions.
2. Lockfile is committed and frozen-lockfile install passes.
3. Lint, format-check, strict type-check, unit tests and production build pass locally and in CI.
4. Playwright smoke test runs against a synthetic, non-sensitive page in CI.
5. Secret scanning and dependency/license review are enabled or documented with an explicit limitation.
6. .env.example contains placeholders only; no real secrets or data are tracked.
7. Runtime storage, uploads, logs and build artifacts are ignored where appropriate.
8. CI uses least privilege and no deploy/publish permissions.
9. Durable checkpoint records exact commit, commands, CI run IDs, skipped checks and remaining risks.

## Gate relationship

M1 may proceed independently as non-production engineering infrastructure while M0 formal governance items remain open. M1 completion does not close M0 and does not authorize M2–M9. M2 domain/persistence, M3 production identity, M4 real family records, M5 financial transactions, M7 destructive retention operations and M9 production release remain gated by their own acceptance criteria and required M0 approvals.
