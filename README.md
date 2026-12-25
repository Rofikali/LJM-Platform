# LJM Platform

**Lokampur Jame Masjid — Family Membership & Contribution Management Platform**

LJM is a family-based membership and annual contribution management application. Its initial business policy is one ₹100 monthly contribution obligation per registered family, tracked from January through December.

## Documentation-first delivery

The project begins with product, architecture, data, security, governance, and delivery documentation. Application implementation must not begin until the M0 specification gate is reviewed.

## Current status

- Repository bootstrap: in progress
- Documentation baseline: planned
- Application implementation: not started
- Production use: not authorized

See [docs/README.md](docs/README.md) for the documentation index and [next.md](next.md) for the durable handoff checkpoint.

## Initial technical direction

- Nuxt 4, Vue 3, TypeScript, Tailwind CSS
- Nitro server APIs; modular monolith
- Server-side authentication and family-scoped authorization
- JSON storage adapter for controlled prototype use
- SQLite migration gate before production multi-user financial operations
- Vitest and Playwright

## Safety

Never commit real member data, credentials, session secrets, private photographs, backups, or production exports to this repository. See [SECURITY.md](docs/SECURITY.md).
