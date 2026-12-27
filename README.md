# LJM Platform

**Lokampur Jame Masjid — Family Contribution & Administration Platform**

## Current milestone

- **M0 formal closure:** COMPLETE — E01–E08 are owner-reported complete from restricted offline evidence under resolution LJM-RES-2026-12-26, effective 2026-12-27. Source evidence remains offline and is not independently verified by this repository.
- **M1 engineering foundation:** COMPLETE — merged through PR #17 (merge commit ec4f30ed249097c1fd34217e0f8a65615b024b96); exact-head CI and documentation validation passed.
- **M2 identity architecture:** IN PROGRESS — provider-neutral trust model, lifecycle policy, provisioning readiness checks, threat model and ADR. No authentication provider, credentials or sessions are implemented.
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
- Five production/disposition safety flags remain hard-locked false.

No member/family login, public self-registration, shared credentials, DELETE routes, hard-delete handlers, production secrets or deployment workflow are authorized. Passing tests and merging a pull request do not constitute independent security review or production approval.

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
