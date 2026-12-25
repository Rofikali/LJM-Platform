# ADR-0002: JSON prototype with SQLite production gate

- Status: Accepted with constraints
- Date: 2026-12-25

## Context
Owner prefers starting without a database. LJM requires multi-user access and financial transactions where concurrent writes and atomic payment/audit persistence matter.

## Decision
Use server-side JSON behind repository interfaces for development and controlled prototype only. Require validation, serialized atomic writes, recovery, backups and one application instance. Require SQLite before production multi-admin financial operations. PostgreSQL only if later justified.

## Consequences
No DB server for prototype; JSON is not safe for multi-instance/high-concurrency production. Contract tests reduce migration cost. Production release is blocked while JSON concurrency limitation remains.
