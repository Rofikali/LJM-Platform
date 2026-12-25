# ADR-0001: Modular monolith

- Status: Accepted direction
- Date: 2026-12-25

## Context
LJM requires public pages, authenticated portal, family registry, payment workflows, audit and reporting. Initial scale does not justify distributed services.

## Decision
Use one Nuxt/Nitro application with explicit domain, application, HTTP adapter and infrastructure modules. Maintain ports and dependency direction.

## Consequences
Lower operational complexity and easier transaction coordination. Boundaries must be enforced in code/tests. Revisit service extraction only when measured scale or independent operational needs justify it.
