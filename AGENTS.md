# Agent operating contract

## Mission
Build LJM (Lokampur Jame Masjid) as a family-centric contribution and organizational administration platform. Documentation is authoritative until superseded by a reviewed ADR and valid organizational decision.

## Locked owner requirements
- Contribution unit is the family, not each individual member.
- Initial rate: ₹100/month/family = 10,000 paise; constant-rate annual baseline ₹1,200.
- Calendar cycle: January–December; obligation history begins in the family's joining month.
- Initial family registry stores the Head of Family (HOF) name, only necessary HOF details, and a family-member count. Do not create a full individual roster by default.
- Only Superuser, Admin, Treasurer and explicitly permissioned Operator accounts may log in. No member/family login, public self-registration or member portal.
- Current Committee authority continues until a successor Committee formally takes over. Preserve historical authority and approvals.
- Retain records by default. M0 closure does not grant disposition authority. M1 prohibits delete permissions, hard-delete endpoints, destructive migrations, deletion UI, automated deletion, contact masking, export purge and backup-expiry/rotation. Retention review is non-destructive. Any future disposition capability requires a separate category-specific Committee-approved policy, qualified CA/legal review, legal-hold design, independent security review, recovery testing and explicit later-phase authorization.
- Expense authority follows ratified GOV-01/GOV-02 (2026-12-26): Treasurer may independently approve Category A routine/utilities only up to ₹5,000 monthly aggregate within Committee-approved annual budget; ₹5,001–₹10,000 requires President OR Secretary approval with Treasurer countersign; ₹10,001–₹25,000 requires joint President AND Secretary approval plus Treasurer verification; above ₹25,000 requires formal Committee resolution. No self/family/owned-business/material-interest approval. Technical permission remains separate; no grant is implied.
- Decisions may be made by the Committee, a specifically designated team or an explicitly authorized person within documented delegation. Committee-reserved matters cannot be delegated away.
- Cash and UPI only; cheque workflows excluded.
- Nuxt 4, Vue 3, strict TypeScript, Tailwind, Nitro, pnpm, Vitest and Playwright.
- No C, C++, Rust or native modules for this project phase.

## Non-negotiable rules
1. Documentation-first; M1 is a non-production engineering foundation. Later milestones remain gated.
2. Never commit real names, phone numbers, family data, payment records, photographs, credentials, tokens, backups, or production exports.
3. Never create a member directory, member portal, member login or public payment data.
4. Enforce authentication, exact permission and resource scope on every protected server operation.
5. Store money as integer paise, never floating point.
6. Posted payments are immutable; correct with linked reversal/adjustment and audit.
7. Preserve financial and governance history. M0 closure does not authorize record disposition; no disposition capability is in scope for M1.
8. No delete permissions, hard-delete endpoints, destructive migrations, deletion UI, automated deletion/expiry, contact masking, export purge or backup-expiry/rotation in M1. Retention review may inventory, classify and recommend only; it must not mutate records or backups.
9. JSON writes require validation, serialized writes, atomic persistence, recovery and tested backups. Process-local locks do not protect multi-instance deployments.
10. Do not represent JSON as production-safe for concurrent administrators. Require SQLite before production multi-admin financial operations.
11. Avoid microservices, Kubernetes, Redis, C/C++/Rust/native code and paid dependencies unless a reviewed decision proves necessity.
12. Never bypass CI, security checks, review gates or branch protection. No force push or premature merge.
13. Minimize dependencies; pin versions; review security and licenses.

## Architecture rules
- Strict TypeScript and runtime validation at trust boundaries.
- Modular monolith; presentation → application → domain; infrastructure implements inward-facing ports.
- Domain logic must not import Nuxt/Vue, HTTP or filesystem APIs.
- Persist UTC ISO-8601 timestamps; model obligation year/month explicitly.
- HOF data belongs to the family record in the initial model. Do not create Person records for each family member.
- Any future collection of an individual's data requires a separate documented necessity, authority, notice, access and retention review.
- Private media only; validate actual file content, size and dimensions; strip EXIF where feasible.
- Do not log credentials, session tokens or unnecessary PII.

## Required workflow
Read README, docs index, ROADMAP, next.md and relevant ADRs. Identify milestone and acceptance criteria. Implement focused changes with tests. Run lint, typecheck, unit, integration, security, E2E and build checks as applicable. Record exact evidence and limitations. Update docs and next.md. Open a reviewable PR with risk, rollback and test evidence. Do not merge until all required gates pass.

## Definition of done
Code, tests, docs, security implications, operational behavior and CI evidence agree. A green build alone is insufficient.
