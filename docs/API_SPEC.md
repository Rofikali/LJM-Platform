# API conventions

Status: Endpoint contracts are planned for later implementation. This document does not authorize production APIs.

## General

JSON over HTTPS. Use /api/v1. Validate body, params and query with runtime schemas. Use a consistent error envelope and correct status. Never return password hashes, token hashes, secrets or unrestricted audit snapshots. Every protected endpoint authenticates, authorizes exact permission and resource scope.

## Proposed endpoint groups

POST /api/v1/auth/login; POST /auth/logout; GET /auth/session.  
GET/POST /families; GET/PATCH /families/:familyId; POST /families/:familyId/archive.  
GET/PATCH /families/:familyId/hof — only explicitly approved HOF fields.  
GET/PATCH /families/:familyId/member-count — aggregate count only; audit every change.  
GET /families/:familyId/obligations; POST /obligations/generate.  
POST /obligations/:obligationId/payments; POST /payments/:paymentId/reversals.  
GET /payments/:paymentId/receipt; GET /reports/collections; GET /audit-events (restricted).  
GET/POST /governance/decisions; GET/POST /governance/delegations (restricted, permissioned).

There are no member/person profile endpoints, member-login endpoints or /portal APIs in the initial product. No record-disposition or deletion-instruction endpoint is permitted under M0.

## Mutation rules

Use explicit POST domain commands for payment, reversal, obligation generation, archive, HOF correction, count correction and receipt correction/void. Require idempotency keys for payment creation and obligation generation. Require reason and authority evidence for HOF/count corrections, receipt void, permission changes and sensitive actions. Actor identity comes from the authenticated session, never the request body. Family scope is server-derived, never trusted from client.

Every mutation must enforce the applicable organizational approval tier, explicit technical permission, resource scope, workflow state, conflict check, evidence reference and audit requirements on the server. Client-supplied role names, approval flags, family IDs or authority claims are not trusted.

## Errors

Return a stable error object with code, safe message and opaque request ID. Do not reveal stack traces, storage paths, account existence or private record details.

## Pagination/export

Bound page size and stable sort; filter server-side. Exports require separately scoped permission and audit event. Add OpenAPI and contract tests when endpoint surface stabilizes.

## Implementation boundary

These are proposed contracts only. M0 remains OPEN and M1 GATED. No API implementation, account activation, production data, payment execution, deletion, masking or backup expiry is authorized by this specification.
