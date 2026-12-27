# ADR-0012: In-memory transaction adapter for repository contract tests

- Status: Accepted for tests only
- Date: 2026-12-27

## Context

M3 requires executable repository and transaction contracts before selecting or provisioning durable storage. The persistence decision remains open: JSON is prototype-only and SQLite is a candidate that must be separately qualified. Introducing a durable database or production storage before that evaluation and approval would exceed the current milestone.

## Decision

1. Implement a process-local in-memory reference adapter only under infrastructure/testing.
2. Clone the current state at transaction start and publish the clone only when the callback completes successfully.
3. Serialize callbacks within the adapter instance so tests can exercise deterministic uniqueness, idempotency and allocation-race behavior.
4. Enforce runtime schema validation, resource-scope checks, stable IDs, family-period uniqueness, payment idempotency, allocation limits and non-reusable receipt numbers in the reference adapter.
5. Keep the adapter out of server routes and production runtime wiring.
6. Treat its contract tests as a baseline that every future durable adapter must also pass.

## Consequences and limitations

The adapter is non-durable, process-local, single-instance and unsuitable for production or multiple application instances. Its serialization is not evidence of SQLite locking, crash consistency, encryption, backup, restore, filesystem durability or cross-process concurrency. No production database is selected or provisioned by this ADR.

A later SQLite implementation requires its own decision record, dependency/license review, adapter contract tests, concurrency and fault-injection evidence, restore rehearsal, independent security review and explicit owner/Committee authorization before production use.
