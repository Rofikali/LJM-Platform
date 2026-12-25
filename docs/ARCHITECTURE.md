# System architecture

Status: Modular-monolith direction accepted. Initial product has an anonymous public website and a restricted staff console; there is no member portal.

## Stack
Nuxt 4, Vue 3, TypeScript strict, Tailwind CSS, Nitro, Zod, pnpm, Vitest and Playwright. Pin supported compatible versions and lockfile during M1 after security/license review.

## Layers
1. Presentation: public website and restricted staff console only.
2. HTTP adapters: validation, session resolution, CSRF and response mapping.
3. Application: commands, queries, authorization orchestration and use cases.
4. Domain: family/HOF aggregate, family-member count, obligations, payments, receipts, policies, governance decisions and audit invariants.
5. Ports: repositories, clock, ID generator, transaction boundary, media store and password hasher.
6. Infrastructure: prototype JSON/SQLite adapters, sessions, media, backups and exports.

No individual Person-per-family-member model is present in the initial domain. Any future individual record requires a separate approved purpose and data-minimization decision.

## Payment transaction boundary
Validate actor and family scope; validate obligation; enforce idempotency; persist payment and audit event consistently; issue receipt; return result. Never leave a confirmed payment without its corresponding audit record. JSON needs a journal/aggregate transaction or recovery mechanism; sequential unrelated file writes are inadequate.

## Data flow
Browser → HTTPS → Nitro route → session → permission + resource scope → use case → domain rules → repository port → storage.

## Deployment
Node server, not static export: authentication, protected APIs and persistent writes require server runtime. Keep media and data outside public root and Git. JSON requires one application instance and durable storage. Migrate to SQLite before production concurrent multi-admin writes; evaluate PostgreSQL only for measured needs.

## Reliability
UTC timestamps; explicit year/month; idempotent writes; atomic persistence/recovery; redacted structured logs; health/readiness endpoints without secrets; graceful shutdown; tested backup restoration.
