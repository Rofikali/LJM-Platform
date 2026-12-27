# ADR 0011 — Defer identity-provider selection until security and operational evaluation

- **Status:** Accepted as an engineering decision for M2 design scope
- **Date:** 2026-12-27
- **Decision owners:** Project owner; organizational provider/operating approval remains a later gate

## Context

LJM permits authentication only for individually appointed privileged staff. M1 deliberately has no authentication provider, credential storage or session issuer. Provider choice affects MFA, account recovery, session revocation, privacy, data location, cost and operational continuity.

## Decision

Do not select or integrate a provider during M2 architecture-only scope. Do not build a custom password/session system as a temporary shortcut. Prepare a vendor-neutral integration boundary and evaluate candidates against the criteria in M2_IDENTITY_ARCHITECTURE.md.

Any later provider decision must include a documented provider comparison, MFA/passkey and recovery design, server-side session/revocation architecture, privacy/data-location and incident-response review, export/provider-exit plan, independent security review and owner/Committee approval as applicable.

## Consequences

- M2 can validate policy contracts without handling credentials or real identities.
- No staff account can log in until a later milestone implements and qualifies provider integration.
- Provider choice is not inferred from existing Cloudflare, GitHub or other accounts.
- This ADR does not authorize production data, deployment or financial execution.
