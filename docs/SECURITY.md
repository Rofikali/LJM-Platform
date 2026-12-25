# Security requirements and threat model

Status: Mandatory baseline; verification is a release gate.

## Assets and threats
Assets: member/family PII, photographs, credentials, sessions, obligations, payments, receipts, audit events and backups. Threats: unauthenticated enumeration, cross-family access, malicious admin, stolen sessions, brute force, CSRF, XSS, IDOR/BOLA, replay, malicious uploads, concurrent write corruption, public storage exposure, dependency compromise and secret leakage.

## Authentication
Use maintained Argon2id password hashing where supported and appropriately configured. Never store plaintext passwords or raw session tokens. Use high-entropy opaque sessions; persist token hashes only. Secure HttpOnly SameSite cookies; rotate after login/privilege change; expire/revoke; invalidate on password reset/suspension. Rate-limit login/recovery and avoid account enumeration. Bootstrap first Super Admin through one-time controlled process; no hardcoded default. Require MFA for privileged roles before production; bootstrap and recovery must be controlled and audited.

## Web/API
Server-side permission and family scope on every request. Zod at trust boundaries. CSRF protection for cookie-authenticated mutations; contextual escaping/CSP; HTTPS and security headers; bounded requests and rate limits; idempotent payment writes. Never expose stack traces, storage paths, secrets, tokens or unnecessary PII in logs/errors/client bundles.

## Uploads
Allowlist raster formats; inspect signature not extension; enforce byte/pixel limits; decode/re-encode and strip EXIF where practical. Store outside public root under generated opaque names. Serve through authorization-checked handler. SVG and arbitrary files out of initial scope.

## JSON risks
Serialized writes, atomic temp write/fsync/rename where supported, schema validation, journal/recovery for payment+audit consistency, least-privilege filesystem permissions. One instance only. Process-local lock does not coordinate multiple processes. Corrupt storage must fail closed, never silently reset.

## Audit/operations
Application cannot mutate audit events. Record actor, action, target, timestamp, request ID and reason with minimized before/after fields. JSON logs are not tamper-proof against host compromise. Protect encrypted backups; least-privilege CI; lock dependencies; secret scanning; incident response and session revocation. Privileged system-administrator grants and financial-role grants are distinct audited operations; system administration alone must not imply payment recording, reversal, or receipt-void authority. No production release until M9.

## Verification
Test cross-family IDOR, privilege escalation, CSRF/XSS, throttling, session revocation, upload validation, payment replay, concurrent writes, audit completeness, backup restore and log/error leakage.
