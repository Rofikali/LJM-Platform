# API conventions

Status: Endpoint contracts implemented during M3–M7.

## General
JSON over HTTPS. Use /api/v1. Validate body, params and query with Zod. Consistent error envelope and correct status. Never return password hashes, token hashes, secrets or unrestricted audit snapshots. Every protected endpoint authenticates, authorizes role and family scope.

## Proposed endpoint groups
POST /api/v1/auth/login; POST /auth/logout; GET /auth/session.
GET/POST /families; GET/PATCH /families/:familyId; POST /families/:familyId/archive.
GET/POST /families/:familyId/persons; PATCH /persons/:personId.
GET /families/:familyId/obligations; POST /obligations/generate.
POST /obligations/:obligationId/payments; POST /payments/:paymentId/reversals.
GET /payments/:paymentId/receipt; GET /reports/collections; GET /audit-events (restricted).

## Mutation rules
Use explicit POST domain commands for payment, reversal, obligation generation and archive. Require idempotency keys for payment creation and obligation generation. Require reason for reversal, receipt void, permission changes and sensitive corrections. Actor identity comes from session, never body. Family scope is server-derived, never trusted from client.

## Errors
{ "error": { "code": "FORBIDDEN", "message": "You are not permitted to perform this action.", "requestId": "opaque-id" } }
Do not reveal stack traces, storage paths, account existence or private record details.

## Pagination/export
Bound page size and stable sort; filter server-side. Exports require permission and audit event. Add OpenAPI and contract tests when endpoint surface stabilizes.
