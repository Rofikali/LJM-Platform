# LJM Platform

**Lokampur Jame Masjid — Family Contribution & Administration Platform**

LJM is a family-centric contribution and organizational administration platform. The initial family registry records the Head of Family (HOF) name, only necessary HOF details, and a family-member count. It does not create a full member roster or member portal.

## Documentation-first delivery

The project is delivered through explicit milestones and review gates. M1 is a non-production engineering foundation. Real family data, payment operations and production deployment remain gated by later milestones and formal approvals.

## Current status

- M0 governance ratification: GOV-01–GOV-09 adopted under `LJM-RES-2026-12-26`.
- M0 formal closure: COMPLETE — E01 CA, E02 legal, E03 appointments/scopes, E04 mailbox, E05 physical desk, E06 HOF privacy, E07 security assurance and E08 Committee closure are owner-reported verified offline; closure effective 2026-12-27.
- PR #15: pending final CI/repository merge gates.
- M1 implementation: AUTHORIZED — non-production engineering foundation only.
- Production data, live payments, real-user permissions, deletion/masking/backup expiry and deployment: NOT authorized.
- Production use: NOT authorized; no live data, payments or elevated permissions

See [docs/README.md](docs/README.md) for the documentation index, [docs/COMMITTEE_RATIFICATION_SHEET.md](docs/COMMITTEE_RATIFICATION_SHEET.md) for the printable decision sheet, and [next.md](next.md) for the durable handoff checkpoint.

## Initial technical direction

- Nuxt 4, Vue 3, strict TypeScript, Tailwind CSS and Nitro
- pnpm with exact version and frozen lockfile
- Modular monolith; server-side authorization and private data boundaries
- Vitest and Playwright
- Synthetic fixtures only until later milestones pass

## Safety

Never commit real family/HOF data, member details, payment records, credentials, private photographs, backups or production exports. No automatic record deletion. See [docs/SECURITY.md](docs/SECURITY.md).
