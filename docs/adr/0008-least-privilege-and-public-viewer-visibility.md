# ADR-0008: Least-privilege mutations and restricted public/viewer visibility

- Status: Accepted access-control principle; exact public field allowlist remains open
- Date: 2026-12-25
- Decision authority: Explicit owner direction in project conversation

## Context

LJM needs a clear distinction between users who operate the system and people who only view information. Broad edit access for all registered members would create unnecessary integrity and privacy risks.

## Decision

1. All create, update, modify, delete/archive, approval, payment, receipt, export and settings operations require an authenticated account with the exact permission and resource scope.
2. The primary superuser/system administrator manages system security and appointments. Financial permissions are separate and are not inherited automatically.
3. Admin accounts and other operators may perform only explicitly granted actions and scopes.
4. Members and viewers are read-only by default. Any self-service update is a separately granted, field-limited capability.
5. Anonymous visitors see approved public website content only.
6. Deny by default. Authorization and field-level filtering are enforced server-side for every endpoint, including lists, search, detail, media, reports and exports.

## Data visibility defaults

- Public: approved organization content and approved public gallery media.
- Optional public directory (off by default): display name, approved image and broad locality only if separately approved and appropriately disclosed/consented.
- Exact residential address, phone number, family roster, payment amount, receipt, bank/UPI reference, private notes and individual paid/unpaid/partial status are private by default.
- Payment status may be shown only to explicitly authorized authenticated viewers within the assigned family/resource scope. It must not be exposed on the anonymous public website by default.
- Public summaries should use aggregate, non-identifying statistics where transparency is required.

## Consequences

- UI controls are generated from effective permissions, but UI hiding is never the security boundary.
- API responses use role- and field-specific projections; do not send private fields to clients and rely on CSS/UI hiding.
- Permission grants, revocations, privileged mutations and changes to publication visibility are audited.
- Automated tests must cover anonymous access, read-only viewers, scoped members, unauthorized mutation attempts, cross-family access, search/list leaks and export/media leaks.
- Exact public directory fields and consent workflow remain an M0 approval item.
