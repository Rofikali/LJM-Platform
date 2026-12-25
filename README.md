# LJM Platform

**Lokampur Jame Masjid — Family Contribution & Administration Platform**

LJM is a family-centric contribution and organizational administration platform. The initial family registry records the Head of Family (HOF) name, only necessary HOF details, and a family-member count. It does not create a full member roster or member portal.

## Documentation-first delivery

The project is delivered through explicit milestones and review gates. M1 is a non-production engineering foundation. Real family data, payment operations and production deployment remain gated by later milestones and formal approvals.

## Current status

- M0 owner-decision follow-up: open PR #12
- M1 engineering foundation plan: open stacked PR #13
- Application scaffold and frozen dependency lockfile: not yet verified
- Production use: not authorized

See [docs/README.md](docs/README.md) for the documentation index and [next.md](next.md) for the durable handoff checkpoint.

## Initial technical direction

- Nuxt 4, Vue 3, strict TypeScript, Tailwind CSS and Nitro
- pnpm with exact version and frozen lockfile
- Modular monolith; server-side authorization and private data boundaries
- Vitest and Playwright
- Synthetic fixtures only until later milestones pass

## Safety

Never commit real family/HOF data, member details, payment records, credentials, private photographs, backups or production exports. No automatic record deletion. See [docs/SECURITY.md](docs/SECURITY.md).
