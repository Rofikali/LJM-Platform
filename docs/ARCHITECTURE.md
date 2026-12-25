# System architecture

Status: Modular-monolith direction accepted.

## Stack
Nuxt 4, Vue 3, TypeScript strict, Tailwind CSS, Nitro, Zod, pnpm, Vitest, Playwright. Pin supported compatible versions and lockfile during M1 after security/license review.

## Layers
1. Presentation: public site, admin dashboard, member portal.
2. HTTP adapters: validation, session resolution, CSRF, response mapping.
3. Application: commands, queries, authorization orchestration and use cases.
4. Domain: family, person, obligation, payment, receipt, policy and audit invariants.
5. Ports: repositories, clock, ID generator, transaction boundary, media store, password hasher.
6. Infrastructure: JSON/SQLite adapters, sessions, media, backups, exports.

## Payment transaction boundary
Validate actor and family scope; validate obligation; enforce idempotency; persist payment and audit event consistently; issue receipt; return result. Never leave a confirmed payment without its corresponding audit record. JSON needs a journal/aggregate transaction or recovery mechanism; sequential unrelated file writes are inadequate.

## Data flow
Browser → HTTPS → Nitro route → session → permission + family scope → use case → domain rules → repository port → storage.

## Deployment
Node server, not static export: authentication, protected APIs and persistent writes require server runtime. Keep media and data outside public root. JSON requires one application instance and durable storage. Migrate to SQLite before production concurrent multi-admin writes; evaluate PostgreSQL only for measured needs.

## Reliability
UTC timestamps; explicit year/month; idempotent writes; atomic persistence/recovery; redacted structured logs; health/readiness endpoints without secrets; graceful shutdown; tested backup restoration.
