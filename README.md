# LJM Platform

**Lokampur Jame Masjid — Family Contribution & Administration Platform**

## Current milestone

- **M0 formal closure:** COMPLETE — E01–E08 are owner-reported complete from restricted offline evidence under resolution LJM-RES-2026-12-26, effective 2026-12-27. Source evidence remains offline and is not independently verified by this repository.
- **M1 engineering foundation:** COMPLETE — merged through PR #17; exact-head CI and documentation validation passed.
- **M2 identity architecture:** BASELINE MERGED through PR #18 — provider-neutral architecture and pure policy scaffold; no provider, credentials or sessions.
- **M3 domain/persistence:** runtime contracts and test-only Node SQLite qualification slices merged through PRs #21–#26. PR #30 merged a test-only v1-to-v2 migration and database-level resource-scope guards; PR #29 merged separate-process write-contention/allocation serialization tests. PR #34 merged concurrent process-safe fresh-schema bootstrap and v1-to-v2 migration rechecks; exact-head CI #158/docs #202 and post-merge main CI #159/docs #203 passed (91 unit tests across 12 files; 8 Playwright smoke tests). PR #40 merged committed-WAL recovery after abrupt process termination; exact-head CI #173/docs #217 and post-merge main CI #174/docs #218 passed (92 unit tests across 12 files; 8 Playwright smoke tests). Production persistence qualification and independent review remain outstanding; `docs/M3_PRODUCTION_QUALIFICATION_PLAN.md` defines the design-only evidence matrix without approving production storage.
- **Production:** NOT AUTHORIZED — no real family data, staff login, live payments, deployment, contact masking, backup expiry or deletion automation.

See docs/README.md for the documentation index and next.md for the current checkpoint.

## Technology

- Nuxt 4, Vue 3, TypeScript strict mode, Tailwind CSS 4
- Node.js 24.23.0 and pnpm 9.12.0
- Vitest and Playwright
- Frozen pnpm lockfile; no production database or persistence adapter

## Engineering baseline

- Strict six-field HOF allowlist and synthetic fixtures only.
- Separate account categories, office roles and exact resource-scoped permission grants.
- Server-side fail-closed authorization policy; no production principal/session issuer.
- Expense approval, reversal and emergency override policy simulations.
- Append-only in-memory ledger primitive; no persistence or payment execution.
- M2 pure provisioning-readiness and account lifecycle policy; no credential or session handling.
- M3 typed runtime schemas and repository contract tests are merged; both in-memory and Node SQLite adapters are test-only and no production database is connected.

## Safety invariants

- Synthetic fixtures only; never commit production HOF, staff or financial data.
- No dependent-person roster, member portal, member login or public self-registration.
- No DELETE routes, hard-delete handlers, destructive SQL or record-disposition functions.
- ENABLE_PRODUCTION_DATA, ENABLE_LIVE_PAYMENTS, ENABLE_AUTO_DELETION, ENABLE_BACKUP_EXPIRY and ENABLE_CONTACT_MASKING remain hard-locked false; startup fails closed if an override attempts to enable them.
- No payment gateway, bank integration, UPI execution, receipt issuance, production database or persistent ledger.
- Office roles are not login categories. Account category does not imply financial authority; every protected operation requires verified identity, current delegation, exact grants and resource scope.
- No deployment workflow or production credentials are configured. A merge does not authorize production use.

## Commands

    corepack enable
    npm install --global pnpm@9.12.0
    pnpm install --frozen-lockfile
    pnpm lint
    pnpm typecheck
    pnpm test:unit
    pnpm build
    pnpm exec playwright install chromium
    pnpm test:e2e
