# Engineering roadmap — M0 to M9

Status: M0 formally closed by owner-reported E01–E08 evidence and E08 Committee decision effective 2026-12-27. M1 foundation is merged. M2 identity architecture is in progress. No production identity, real family/financial data or deployment before separate approval and independent review.

## M0 — Product specification and governance
Goal: Resolve organizational and financial policy before code.
Status: COMPLETE by owner-reported offline evidence; public repository retains redacted status only.

## M1 — Engineering foundation
Goal: Reproducible secure development baseline.
Status: COMPLETE — Nuxt/Vue/strict TypeScript, pinned pnpm, lint/typecheck/build, Vitest/Playwright and non-deploy CI. Merged PR #17. No production authentication or data.

## M2 — Identity, authentication and permission architecture
Goal: Define the trust model for individually authenticated privileged staff without activating credentials.
Work: eligible account categories; separation of office authority and application grants; appointment/delegation evidence; account lifecycle; MFA and recovery requirements; provider evaluation criteria; session security; grant issuance/revocation; audit requirements; threat model; pure provisioning-readiness policy.
Acceptance: documented architecture and threat model; pure policy tests pass; provider choice and production integration remain gated by independent security review and owner/Committee approval.
Current status: architecture and policy scaffold in progress. No provider, credentials, sessions or real accounts.

## M3 — Domain schemas and transactional persistence design
Goal: Define safe domain contracts and persistence boundary.
Work: HOF six-field schema; family aggregate and contribution obligation snapshots; typed repository ports; ID/clock ports; schema versioning; transactional storage selection; backup manifest and restore plan. JSON may be used only for synthetic local prototype tests; evaluate SQLite/transactional database before multi-admin financial use.
Acceptance: schema and repository contract tests; migration/recovery/restore design; no production data until independent review and separate authorization.

## M4 — Authentication and staff access implementation
Goal: Integrate the approved identity provider and enforce privileged staff access.
Work: server-side OIDC/provider integration; callback and issuer/audience validation; MFA/passkeys; secure sessions/cookies; CSRF; throttling; account provisioning and lifecycle sync; exact permission grants; suspension/revocation; session invalidation; audit events.
Acceptance: independent security review, auth/session tests, cross-resource IDOR and privilege-escalation tests. No member/family authentication.

## M5 — Family and HOF registry
Goal: Reliable family records without a full individual roster.
Work: create/search/view/update/archive family records; store only approved six HOF fields; Secretary/President verification; controlled corrections; audit all mutations.
Acceptance: family lifecycle E2E; authorization and audit coverage; no public HOF/family PII leakage.

## M6 — Contribution and payment engine
Goal: Correct financial state transitions.
Work: versioned contribution policy; idempotent calendar obligation generation; cash/UPI full/partial/multiple/advance payments; reversals/adjustments; unique receipts; cash/UPI reconciliation; atomic payment+audit.
Acceptance: invariants, replay, concurrency and reconciliation tests pass; Treasurer workflow approved. No live payment gateway without separate approval.

## M7 — Reporting and governance operations
Goal: Accurate permission-scoped reporting and operational controls.
Work: family statements; monthly/annual collections; outstanding/partial/paid/overpaid/credit; PDF receipts; scoped exports; account/role administration; Committee decision evidence; expense workflow; separation of duties; audit search; backup/restore; incident and operator runbooks.
Acceptance: restore drill, access review, audit completeness and owner sign-off.

## M8 — Public website and staff console
Goal: Accessible public information and privileged administration.
Work: Home, About, Activities, Gallery, Contact, Privacy, Terms; responsive public website and restricted staff console; accessible navigation/forms/states; localization-ready content and currency/date display. No member portal or member self-service.
Acceptance: accessibility review and E2E journeys; no private data in public routes.

## M9 — Security, production qualification and release
Goal: Evidence-based go/no-go.
Work: transactional storage qualification; threat model; independent security tests; dependency/license review; backup restore; performance/concurrency; privacy/legal and organizational approval; monitoring, incident contact and operator training; deployment and rollback rehearsal.
Acceptance: all gates pass; no unresolved critical/high issue; tested restore and rollback; explicit human owner go/no-go. No automatic deployment/release from docs PR.

## Dependency order
M0 (CLOSED) → M1 (COMPLETE) → M2 (identity architecture) → M3 (domain/persistence design) → M4 (approved authentication implementation) → M5–M8 (application capabilities) → M9 (production qualification). Security and privacy are continuous gates, not final-phase-only.
