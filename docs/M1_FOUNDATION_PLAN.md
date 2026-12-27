# M1 — Engineering foundation

**Status: AUTHORIZED / IN PROGRESS — non-production engineering foundation only (2026-12-27).** The owner reports E01–E08 completed offline and formal M0 closure recorded by the Committee/Project Owner under `LJM-RES-2026-12-26`, effective 2026-12-27. This authorization does not permit production data, live payments, real-user access, deployment or disposition automation.

## 1. Purpose and scope after gate release

M1 is intended to establish a reproducible, secure, non-production development toolchain. It does not implement production business workflows or authorize real data.

- Nuxt 4, Vue 3 and strict TypeScript application baseline.
- Node.js 24 LTS line, pinned to an exact supported patch; verify current package engine metadata during scaffold setup.
- pnpm workspace/package manager with exact version and committed lockfile after dependency/license review.
- Tailwind CSS and accessible baseline layout.
- ESLint and formatting, type-check, unit-test and production-build commands.
- Vitest unit-test harness and Playwright browser-test harness with synthetic fixtures.
- GitHub Actions least-privilege CI; no deployment workflow.
- .gitignore, .env.example, secret hygiene and safe runtime-storage boundaries.
- Optional Docker development environment only if it improves reproducibility without adding paid services.
- Non-sensitive health/readiness endpoint only after server scaffold exists.

## 2. Product and data constraints inherited from ratified M0

- Family is the contribution unit. The ratified HOF whitelist is `hof_full_name`, `family_id`, `ward_or_para`, `primary_phone`, integer `family_member_count` and `contribution_category`; no dependent roster. Production collection remains gated by M0-E06.
- Only Superuser, Admin, Treasurer and explicitly permissioned Operator accounts may authenticate. No member/family login, public registration or member portal.
- Current Committee remains authoritative until a successor Committee formally takes over; preserve prior authority periods and decisions.
- Committee, designated teams and explicitly authorized persons may decide only within documented delegation. Committee-reserved matters remain Whole Committee matters.
- Retain records by default. Under M0, no delete permission, hard-delete endpoint, destructive migration, deletion UI, automated deletion/expiry, contact masking, export purge or backup-expiry/rotation job may be implemented or enabled.
- Expense authority follows ratified GOV-01/GOV-02: Treasurer Category A only up to ₹5,000 monthly aggregate within approved annual budget; ₹5,001–₹10,000 President OR Secretary with Treasurer countersign; ₹10,001–₹25,000 President AND Secretary jointly plus Treasurer verification; above ₹25,000 formal Committee resolution.
- Standard reversal requires separate approval by President OR Secretary; no self-approval. Treasurer records the approved adjustment and may execute an approved original-source refund within 7 working days.
- Cash and UPI only; no cheque workflows.
- No C, C++, Rust or native modules.

## 3. Explicit exclusions

- No real family/HOF data, member roster, photographs, payment data, credentials or production exports.
- No member login, public self-registration or member portal.
- Pure, framework-independent policy/domain modules for HOF schema validation, RBAC decisions, expense approval evaluation, reversal separation-of-duty and append-only in-memory ledger simulation are in scope for M1 tests only. These modules do not persist or execute real transactions.
- No production authentication, account provisioning, live contribution/expense workflow, payment execution, receipt issuance or external payment integration in M1.
- No database or live persistence. Any future persistence milestone requires its own authorization.
- No production deployment, public media upload or external paid services.
- No C/C++/Rust/native modules.
- No deletion, masking, retention expiry or backup-rotation capability.

## 4. Architecture constraints

- Modular monolith; presentation and HTTP adapters depend inward on application/domain.
- Keep domain rules framework-independent.
- Public routes must not expose private family/HOF data.
- Server-side secrets and runtime storage remain outside the public root and Git.
- CI permissions are read-only unless a specific job demonstrably requires more.
- Pin action versions and dependencies; record versions and rationale.
- Security checks are evidence, not a claim of complete security.

## 5. M1 acceptance criteria — applicable only after authorization

1. Clean checkout installs deterministically with documented Node/pnpm versions.
2. Lockfile is committed and frozen-lockfile install passes.
3. Lint, format-check, strict type-check, unit tests and production build pass locally and in CI.
4. Playwright smoke test runs against a synthetic, non-sensitive page in CI.
5. Secret scanning and dependency/license review are enabled or documented with an explicit limitation.
6. .env.example contains placeholders only; no real secrets or data are tracked.
7. Runtime storage, uploads, logs and build artifacts are ignored where appropriate.
8. CI uses least privilege and no deploy/publish permissions.
9. Durable checkpoint records exact commit, commands, CI run IDs, skipped checks and remaining risks.

## 6. Gate relationship

M0 is recorded closed by the owner-reported E08 decision. M1 is limited to the non-production foundation and synthetic policy simulations. A passing M1 build does not authorize later domain persistence, production identity, real family records, financial transactions, destructive retention operations or production release. Each later milestone requires its own acceptance criteria and formal authorization.

## 7. M1 implementation checkpoint

M1 scaffold work is authorized and in progress. Exact package versions, frozen lockfile, CI run IDs and actual test/build results must be recorded only after they are produced. The repository previously had no application manifest or lockfile on the M0 branch; no pre-existing scaffold is claimed. Keep all five runtime safety flags hard-locked false. M1 completion requires clean frozen install, lint, strict typecheck, Vitest, Playwright smoke and production build on the exact PR head.
