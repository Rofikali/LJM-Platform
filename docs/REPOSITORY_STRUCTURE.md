# Repository structure

This document describes the implemented repository layout. Future directories appear only when a milestone creates them.

    LJM-Platform/
    ├── app/
    │   ├── assets/
    │   └── pages/
    ├── application/
    │   └── ports/
    ├── domain/
    │   ├── audit/
    │   ├── contributions/
    │   ├── family/
    │   ├── hof/
    │   ├── identity/
    │   ├── ledger/
    │   ├── payments/
    │   └── receipts/
    ├── infrastructure/
    │   └── testing/             # test-only in-memory and Node SQLite reference adapters
    ├── server/
    │   ├── api/
    │   ├── config/
    │   ├── middleware/
    │   ├── plugins/
    │   └── utils/
    ├── tests/
    │   ├── e2e/
    │   ├── fixtures/
    │   └── unit/
    ├── docs/
    │   ├── adr/
    │   └── design/
    ├── .github/workflows/
    ├── AGENTS.md
    ├── README.md
    ├── next.md
    ├── package.json
    ├── pnpm-lock.yaml
    └── tsconfig.json

## Boundaries

- app/: public and privileged-staff presentation only; no financial rules and no member portal.
- server/: HTTP adapters, session resolution, CSRF and authorization enforcement. No M3 repository write API is currently connected.
- domain/: framework-independent family, contribution, payment, receipt, audit and authorization invariants.
- application/ports/: inward-facing repository and transaction contracts; no infrastructure implementation.
- infrastructure/testing/: process-local in-memory and file-backed Node SQLite reference adapters used only by contract tests. They are not production storage and must not be wired into production runtime.
- tests/: synthetic fixtures and domain/repository contract tests.
- docs/adr/: material decisions and supersession.

Dependencies point inward: presentation/server → application → domain. Infrastructure implements ports defined inward.
