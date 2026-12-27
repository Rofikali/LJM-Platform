# LJM Platform

**Lokampur Jame Masjid — Family Contribution & Administration Platform**

## Current milestone

- **M0 formal closure:** COMPLETE — E01 CA, E02 legal, E03 appointments/scopes, E04 mailbox, E05 physical desk, E06 HOF privacy, E07 security assurance and E08 Committee closure are owner-reported complete from restricted offline evidence, effective 2026-12-27.
- **M1:** COMPLETE — non-production engineering foundation merged through PR #17 (`ec4f30ed249097c1fd34217e0f8a65615b024b96`). Exact-head CI Run #93 and documentation validation Run #137 passed.
- **Production:** NOT AUTHORIZED — no real family data, production authentication, live payments, staff account activation, deployment, contact masking, backup expiry or deletion automation. Independent external security review remains required before production milestones.

See [docs/README.md](docs/README.md) for the documentation index and [next.md](next.md) for the exact implementation checkpoint.

## M1 technology

- Nuxt 4.3.0, Vue 3.5.27, TypeScript 5.9.3 strict mode
- Tailwind CSS 4.1.18 through Nuxt UI/PostCSS
- Nitro Node server preset
- Node.js 24.23.0 and pnpm 9.12.0
- Vitest 1.6.1 and Playwright 1.58.1
- Frozen pnpm lockfile; no database or persistence adapter

## M1 scope

M1 contains pure policy/domain modules for:
- strict six-field HOF schema validation;
- separate account categories, office roles and exact-scope permission grants;
- expense approval tier evaluation and anti-splitting checks;
- linked append-only reversal policy and no-self-approval checks;
- emergency override joint approval and 24-hour audit logging validation;
- in-memory append-only ledger primitives.

The demo endpoints run only in Nuxt development mode. They validate synthetic input and return previews; they do not persist data or execute financial transactions.

## Safety invariants

- Synthetic fixtures only (HOF_SYNTH_001 through HOF_SYNTH_005).
- No dependent-person roster, member portal, member login or public self-registration.
- No DELETE routes, hard-delete handlers, destructive SQL or record-disposition functions.
- ENABLE_PRODUCTION_DATA, ENABLE_LIVE_PAYMENTS, ENABLE_AUTO_DELETION, ENABLE_BACKUP_EXPIRY and ENABLE_CONTACT_MASKING are hard-locked false; server startup fails closed if a runtime override attempts to enable them.
- No payment gateway, bank integration, UPI execution, receipt issuance, database or persistent ledger.
- Office roles are not login categories. An account requires an individual identity, an eligible account category, an exact permission grant and a matching resource scope. President/Secretary/Treasurer authority remains subject to the governance approval matrix; Audit_SubCommittee is read-only; Data_Tech_Steward cannot perform financial operations.
- JSON is not used as a production multi-admin ledger. A later authorized persistence milestone must evaluate transactional storage and independent security review.

## Commands

```bash
corepack enable
npm install --global pnpm@9.12.0
pnpm install --frozen-lockfile
pnpm dev
pnpm lint
pnpm typecheck
pnpm test:unit
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
```

No deployment workflow is configured. Passing M1 checks and merging PR #17 do not authorize production use or later milestones. No independent external reviewer reviewed PR #17; the owner explicitly authorized its merge after CI passed.
