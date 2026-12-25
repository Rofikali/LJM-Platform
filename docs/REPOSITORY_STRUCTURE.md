# Target repository structure

This is the target layout. Directories will appear as milestones are implemented; documentation does not imply code exists.

    LJM-Platform/
    ├── app/
    │   ├── assets/
    │   ├── components/{ui,layout,families,hof,payments,dashboard}/
    │   ├── composables/
    │   ├── layouts/
    │   ├── middleware/
    │   └── pages/{index,about,activities,gallery,contact,staff-login,staff-dashboard}/
    ├── server/{api,middleware,plugins,utils}/
    ├── src/
    │   ├── domain/{identity,families,contributions,payments,receipts,governance,access-control,audit}/
    │   ├── application/{commands,queries,services}/
    │   ├── infrastructure/{persistence/json,repositories,authentication,files,backup,reporting}/
    │   └── shared/{types,schemas,errors,utilities}/
    ├── tests/{unit,integration,security,e2e}/
    ├── storage/                 # runtime only; never commit live data
    ├── docs/{adr}/
    ├── .github/workflows/
    ├── .env.example
    ├── .gitignore
    ├── AGENTS.md
    ├── README.md
    ├── next.md
    ├── nuxt.config.ts
    ├── package.json
    ├── pnpm-lock.yaml
    └── tsconfig.json

## Boundaries
- app/: public and privileged-staff presentation only; no financial rules and no member portal.
- server/: HTTP adapters, session resolution, CSRF and authorization enforcement.
- src/domain/: family/HOF aggregate, financial and governance invariants; no framework, HTTP or filesystem imports.
- src/application/: use cases and orchestration.
- src/infrastructure/: repository, authentication, media, backup and export adapters.
- tests/: mirror domain and integration boundaries.
- storage/: private runtime data, excluded from Git and public root.
- docs/adr/: material decisions and supersession.

Dependencies point inward: presentation/server → application → domain. Infrastructure implements ports defined inward.
