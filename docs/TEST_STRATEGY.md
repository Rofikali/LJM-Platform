# Test strategy

Status: Required across all milestones.

## Layers
Unit: domain calculations, transitions, permissions.
Integration: repositories, atomicity, API, sessions.
Security: cross-family isolation, privilege escalation, CSRF, replay, upload abuse, leakage.
E2E: administrator and family-member journeys.
Operational: restart, interrupted write, backup/restore, migration, graceful shutdown.

## Domain cases
₹40+₹60 settles ₹100; zero is UNPAID; ₹40 is PARTIAL with ₹60 outstanding; ₹150 is OVERPAID with ₹50 unallocated; reversal reduces net received without deleting original; duplicate family/year/month rejected; obligation generation idempotent; policy change affects only effective period; joining rule follows approved policy; integer paise has no floating drift.

## Security cases
Family A cannot read/mutate Family B; member cannot assign roles or alter scope; suspended account's old session fails; session rotates; CSRF rejected; payment replay rejected; invalid/oversized upload rejected; private media requires authorization; logs/errors contain no credentials or unnecessary PII; sensitive mutations create audit events.

## Reliability cases
Concurrent writes do not overwrite each other in supported single-process mode; interrupted write recovers; payment/audit cannot diverge silently; backup restores cleanly; corrupt JSON fails closed; startup validates schema and storage permissions.

## Tooling/evidence
Vitest and Playwright. CI includes lint, typecheck, unit, integration, E2E where appropriate, build, dependency audit and secret scan. Synthetic fixtures only. PR records exact commands, results, skips, risks and redacted evidence.
