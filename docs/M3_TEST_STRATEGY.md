# M3 — Domain and persistence test strategy

**Status:** Runtime schema and in-memory repository contracts are merged through PR #21; the test-only file-backed Node SQLite adapter is merged through PR #22. Exact-head CI #121 and post-merge main CI #122 passed. SQLite API stability, production worker/process isolation, cross-process deployment, backup/restore, crash recovery and independent review remain outstanding. A test-only worker-thread contention check is being added to exercise independent database connections.

## Domain invariant tests

- HOF input accepts exactly the six approved fields; unknown keys and dependent-person fields are rejected.
- Family member count is an integer >= 1; it never creates person rows.
- Family joining month is chargeable in full; prior months are not generated.
- Obligation key is unique by family/year/month; generation is idempotent.
- Contribution rate changes are prospective; historical snapshots remain unchanged.
- Money uses integer paise only; decimal rupees, NaN, Infinity, negative and unsafe integers are rejected.
- Payment amount is positive; methods are CASH or UPI only.
- Allocation totals cannot exceed confirmed payment; excess credit is explicit and not auto-carried to other months.
- Reversal references an existing payment/allocation, does not mutate original, and requires separate eligible approval.
- Receipt number is unique and remains reserved after void/correction.
- Expense tier, monthly aggregation, annual budget, anti-splitting, conflicts and approval matrix are evaluated server-side.
- Derived status is UNPAID/PARTIAL/PAID/OVERPAID; callers cannot set it.

## Repository contract tests

Run the same suite against every adapter: create/get/update/archive behavior and stable IDs; uniqueness and conflict handling; pagination and resource scoping; transaction rollback on injected failure; atomic payment + allocations + receipt + audit; idempotent retry and request-hash mismatch rejection; concurrent payment allocation and receipt-number reservation; append-only reversal and audit event history; schema version rejection and supported migration; backup manifest validation and restore reconciliation.

## Security and privacy tests

- Missing/expired identity, appointment, grant or MFA assurance fails closed.
- Actor, account category, role, grant and scope supplied by client are ignored/rejected.
- No self-approval or self-provisioning.
- Cross-family and cross-tenant IDOR attempts are denied.
- Public routes serialize only explicit public content; no family/HOF/payment/audit/governance data leaks.
- No secret or PII appears in logs, error messages, URLs or test snapshots.
- No DELETE route, hard-delete handler, masking job or backup-expiry scheduler is introduced.

## Fault injection and concurrency

Inject failure before and after each persistence operation and prove transaction rollback. Run concurrent duplicate idempotency requests and competing allocations; exactly one valid payment outcome must be recorded. Simulate process termination during commit and verify database recovery plus audit continuity.

## Implemented initial contract suite

The initial suite validates strict family/HOF, contribution policy, monthly obligation, payment/allocation, receipt issuance and minimized audit schemas. The in-memory reference adapter exercises scoped reads, stable IDs, family-period uniqueness, idempotency, allocation race rejection and rollback. The Node SQLite reference adapter adds file reopen/persistence, database uniqueness and foreign keys, transaction rollback and append-only trigger checks. Both remain test-only; neither qualifies production storage.

## SQLite qualification extensions

- Independent `DatabaseSync` connections in separate Node worker threads contend for a write transaction; a competing payment must observe the committed allocation and fail rather than over-allocate the obligation.
- Resource-scope checks reject cross-scope family, obligation, payment and receipt operations.
- Append-only triggers are exercised for family, policy, obligation, payment, allocation, receipt and audit tables.
- A future schema version is rejected before journal-mode changes or schema creation; invalid busy-timeout values are rejected before opening the database.
- These are non-production tests. They do not prove cross-process deployment, crash recovery, backup/restore, or production worker isolation.

## Acceptance evidence

A future production persistence decision must attach exact-head CI, cross-process concurrency and worker-isolation evidence, migration dry-run, backup/restore rehearsal, reconciliation report, crash-recovery evidence and independent review findings. Passing unit tests alone is insufficient for production qualification.
