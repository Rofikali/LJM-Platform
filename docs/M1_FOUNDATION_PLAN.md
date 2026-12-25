# M1 — Engineering foundation

Status: In progress — planning/specification only. PR #13 is stacked on the M0 owner-decision follow-up PR #12 and must not merge before PR #12 is merged and its M0 checks are reviewed.

## Scope

M1 establishes a reproducible, secure development toolchain. It does not implement production business workflows or authorize real data.

- Nuxt 4, Vue 3 and strict TypeScript application baseline.
- Node.js 24 LTS line, pinned to an exact supported patch; Nuxt 4.7.1 is the current candidate and requires a compatible Node 24 release. Confirm exact package engine metadata during scaffold installation.
- pnpm workspace/package manager with exact version and committed lockfile after dependency/license review.
- Tailwind CSS and accessible baseline layout.
- ESLint and formatting, type-check, unit-test and production-build commands.
- Vitest unit-test harness and Playwright browser-test harness with synthetic fixtures.
- GitHub Actions least-privilege CI; no deployment workflow.
- .gitignore, .env.example, secret hygiene and safe runtime-storage boundaries.
- Optional Docker development environment only if it improves reproducibility without adding paid services.
- Non-sensitive health/readiness endpoint only after server scaffold exists.

## Product and data constraints inherited from M0

- Family is the contribution unit. The initial family record stores HOF name, only necessary HOF details, and a family-member count. Do not create a full roster or individual Person records by default.
- Only Superuser, Admin, Treasurer and explicitly permissioned Operator accounts may authenticate. No member/family login, public registration or member portal.
- The current Committee remains authoritative until a successor Committee formally takes over; preserve prior authority periods and decisions.
- Committee, designated teams and explicitly authorized persons may decide only within documented delegation. Committee-reserved matters remain Whole Committee matters.
- Retain records by default; no automatic deletion/expiry. Any deletion requires Committee, Secretary or President instruction, documented authority, scope, reason, audit evidence and legal-hold/mandatory-retention checks.
- Only Secretary and President may authorize organizational expenses, with explicit technical permission as a separate gate.
- Cash and UPI only; no cheque workflows.
- No C, C++, Rust or native modules.

## Explicit exclusions

- No real family/HOF data, member roster, photographs, payment data, credentials or production exports.
- No member login, public self-registration or member portal.
- No payment, contribution, receipt, expense, reversal, deletion or production authentication implementation in M1.
- No database or live persistence. M2 owns domain contracts and synthetic prototype storage.
- No production deployment, public media upload or external paid services.
- No C/C++/Rust/native modules.

## Architecture constraints

- Modular monolith; presentation and HTTP adapters depend inward on application/domain.
- Keep domain rules framework-independent.
- Public routes must not expose private family/HOF data.
- Server-side secrets and runtime storage remain outside the public root and Git.
- CI permissions are read-only unless a specific job demonstrably requires more.
- Pin action versions and dependencies; record versions and rationale.
- Security checks are evidence, not a claim of complete security.

## M1 acceptance criteria

1. Clean checkout installs deterministically with documented Node/pnpm versions.
2. Lockfile is committed and frozen-lockfile install passes.
3. Lint, format-check, strict type-check, unit tests and production build pass locally and in CI.
4. Playwright smoke test runs against a synthetic, non-sensitive page in CI.
5. Secret scanning and dependency/license review are enabled or documented with an explicit limitation.
6. .env.example contains placeholders only; no real secrets or data are tracked.
7. Runtime storage, uploads, logs and build artifacts are ignored where appropriate.
8. CI uses least privilege and no deploy/publish permissions.
9. Durable checkpoint records exact commit, commands, CI run IDs, skipped checks and remaining risks.

## Gate relationship

M1 may proceed as non-production engineering infrastructure while remaining formal M0 decisions are tracked. M1 completion does not close M0 and does not authorize M2–M9. M2 domain/persistence, M3 production identity, M4 real family records, M5 financial transactions, M7 destructive retention operations and M9 production release remain gated by their own acceptance criteria and required M0 approvals.

## Current execution status

This PR currently establishes the specification baseline only. The available execution environment was checked: Node.js is 22.16.0, pnpm is not installed, and outbound DNS/network access to github.com is unavailable (git clone could not resolve github.com). Nuxt 4.7.1 requires Node.js ^22.22.3 or ^24.15.0 or >=26.0.0, so the available Node runtime is below its supported range. Use an exact supported Node patch (24.22.2 is the current candidate), install and pin pnpm, generate the lockfile in a network-enabled environment, then run the full M1 checks. No application package, frozen lockfile, full application CI or passing build has yet been verified. Do not mark M1 complete until all acceptance evidence exists.
