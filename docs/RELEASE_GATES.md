# Release gates and definition of done

A milestone is not complete because files exist or a build is green.

## PR gate
- Scope matches milestone.
- No unrelated changes or production data.
- Tests and documentation updated.
- Lint, typecheck, unit, integration, applicable E2E and build pass.
- Security/privacy impacts reviewed.
- Dependencies/license and lockfile reviewed.
- Failure and rollback behavior documented.
- next.md updated with evidence and remaining work.

## Financial/data gate
- Integer paise.
- Status derived from confirmed transactions and reversals.
- Duplicate obligations and payment replay prevented.
- Payment and audit persistence consistent.
- Historical records preserved.
- Reconciliation totals independently verified.

## Security gate
- Authentication and session controls tested.
- Server-side permission and family scope enforced.
- No IDOR/BOLA or privilege escalation.
- CSRF/XSS/upload defenses tested.
- No secrets/PII in repo, logs or client bundle.
- Private media and exports authorization-tested.

## Operational gate
- Storage and instance assumptions documented.
- Backup manifest/checksums verified.
- Restore drill completed.
- RPO/RTO approved.
- Monitoring and incident response ready.
- Rollback tested.

## Release decision
M9 requires explicit human owner go/no-go. No deployment or production release solely because automation passes. Critical/high security findings block release.
