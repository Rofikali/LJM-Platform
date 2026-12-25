# Agent operating contract

## Mission
Build LJM (Lokampur Jame Masjid) as a family membership and contribution platform. Documentation is authoritative until superseded by a reviewed ADR.

## Locked requirements
- Contribution unit: family, not individual person.
- Initial rate: ₹100/month/family = 10,000 paise; constant-rate annual baseline ₹1,200.
- Calendar cycle: January–December.
- Administrators and authenticated members access the system.
- Nuxt 4, Vue 3, TypeScript, Tailwind, Nitro; pnpm; Vitest + Playwright.
- JSON server-side prototype behind repository interfaces; SQLite required before production multi-admin financial writes.

## Non-negotiable rules
1. Documentation-first; no feature code until M0 business decisions are approved.
2. Never commit real names, phone numbers, family data, payment records, photographs, credentials, tokens, backups, or production exports.
3. No public member directory or public payment data.
4. Enforce permissions and family scope on every server operation.
5. Store money as integer paise, never floating point.
6. Posted payments are immutable; reverse/adjust with reason and audit trail.
7. Preserve financial history; archive families rather than deleting referenced records.
8. JSON writes require validation, serialized writes, atomic persistence, recovery, and tested backups. Process-local locks do not protect multi-instance deployments.
9. Do not represent JSON as production-safe for concurrent administrators. Require SQLite before production multi-admin financial operations.
10. Avoid microservices, Kubernetes, Redis, C/C++/Rust/native code, and paid dependencies unless a documented decision proves necessity.
11. Never bypass CI, security checks, review gates, or branch protection. No force push or premature merge.
12. Minimize dependencies; pin versions; review security and licenses.

## Architecture rules
- Strict TypeScript and runtime validation at trust boundaries.
- Modular monolith; presentation → application → domain; infrastructure implements inward-facing ports.
- Domain logic must not import Nuxt/Vue, HTTP, or filesystem APIs.
- Persist UTC ISO-8601 timestamps; model obligation year/month explicitly.
- Private media only; validate actual file content, size and dimensions; strip EXIF where feasible.
- Do not log credentials, session tokens, or unnecessary PII.

## Required workflow
Read README, docs index, ROADMAP, next.md and relevant ADRs. Identify milestone and acceptance criteria. Implement focused changes with tests. Run lint, typecheck, unit, integration, security, E2E and build checks as applicable. Record exact evidence and limitations. Update docs and next.md. Open a reviewable PR with risk, rollback and test evidence. Do not merge until all required gates pass.

## Definition of done
Code, tests, docs, security implications, operational behavior and CI evidence agree. A green build alone is insufficient.
