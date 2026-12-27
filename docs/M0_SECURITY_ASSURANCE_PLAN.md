# M0 technical security assurance plan

**Status:** Plan and acceptance criteria only — no security audit or implementation is claimed.
**Target:** Demonstrate that the non-production M1 foundation can enforce the ratified governance rules before any production use.
**Current status:** M0 closure is owner-reported COMPLETE (2026-12-27); M1 non-production foundation is authorized/in progress. E07 offline assurance is owner-reported complete; M1 CI and implementation checks must be repeated on the actual repository build.

## 1. Security objectives

1. Deny by default: every protected server operation requires authentication, an explicit permission and resource scope.
2. Separate organizational office/authority from technical application grants.
3. Preserve financial and governance history through append-only events and controlled corrections.
4. Prevent public disclosure of HOF, contact, grievance and individual contribution data.
5. Protect accounts, sessions, secrets, logs, backups and operational evidence.
6. Demonstrate controls with repeatable tests and independent review, not documentation assertions alone.

## 2. Threat model scope

Assets:
- Staff identities, credentials, sessions and role grants.
- HOF whitelist and private contact fields.
- Family contribution obligations, payments, receipts, expenses and reversals.
- Committee decisions, appointment/delegation evidence and grievance cases.
- Audit logs, backups, encryption keys and deployment configuration.

Threat actors and failure modes:
- Unauthenticated internet user enumerating endpoints or IDs.
- Authenticated low-privilege user attempting privilege escalation or cross-family access.
- Compromised staff account, shared credentials or stale access after an appointment ends.
- Malicious or mistaken insider changing payment/expense records or approving own action.
- XSS/CSRF/injection, insecure upload, session theft, IDOR/BOLA and rate-limit bypass.
- Accidental publication through logs, errors, analytics, exports, backups or public APIs.
- Concurrent writes, process crash, storage corruption, backup failure or restore of stale data.
- Supply-chain compromise, vulnerable dependency or misconfigured deployment.

Out of scope until separately assessed: live payment processing, production integrations, multi-tenant deployment, public member access and real-data migration. They are not authorized by this plan.

## 3. Required control design

### Identity and access
- Individual accounts only; no shared accounts.
- MFA for privileged accounts; secure recovery and offboarding.
- Server-side authorization on every read/write/export/background operation, not just hidden UI controls.
- Deny-by-default permission map with exact resource scope and explicit expiry/review where appropriate.
- Reject client-supplied role, family ID, approval state or amount as authority.
- Verify maker/checker separation for expense approval, reversal, receipt correction/void and waiver.
- Audit grant, change, review, revocation and denied privileged actions.
- Audit_SubCommittee is read-only and only within explicitly approved scope.
- Data_Tech_Steward receives no routine HOF content access merely by technical role.

### Data and ledger integrity
- Money represented as integer paise.
- Posted financial events immutable; corrections are linked reversal/adjustment events.
- Enforce one obligation per family/year/month and preserve historical rate snapshots.
- Enforce cash/UPI only; no cheque path.
- Enforce tiered expense matrix and anti-splitting/conflict-of-interest checks in server-side domain/application logic.
- Enforce separate reversal approver (President OR Secretary), no self-approval.
- Emergency workflow remains disabled until implementation and explicit release authorization.
- JSON storage is not production-safe for concurrent multi-admin financial operations; SQLite is required before production multi-admin use as recorded in AGENTS.md.

### Privacy and public boundary
- Public API response allowlist; never serialize internal records and attempt to redact later.
- No public HOF roster, phone, ward/para, family payment status, receipt, donor list or contribution history.
- Field-level access to phone and other HOF fields.
- No dependent roster or HOF/contribution photos.
- Logs and telemetry must not contain passwords, tokens, complaint content or unnecessary PII.
- Error messages must not expose internal records, secrets or stack traces to public clients.

### Application and infrastructure
- Validate all input at trust boundaries; parameterize database access and encode output.
- CSRF protection for cookie-authenticated state changes; secure, HttpOnly, SameSite cookies and appropriate session rotation/expiry.
- Content Security Policy and security headers; prevent unsafe HTML rendering.
- Rate-limit authentication, recovery, sensitive exports and high-risk mutations.
- Validate actual file content, type, size and dimensions if uploads are introduced; uploads are not required for M0.
- Pin dependencies; scan for known vulnerabilities; review lockfile and supply-chain changes.
- Keep secrets outside source control and build artifacts; document rotation and incident response.
- TLS for all production traffic; secure backup encryption and key custody.
- No destructive retention automation until professional review, legal-hold design, restore evidence and separate approval.

## 4. Minimum verification matrix

| ID | Test | Expected result / evidence |
|---|---|---|
| SEC-01 | Unauthenticated request to every protected route | Denied server-side; no private data returned |
| SEC-02 | Public API/schema inspection | Only approved public allowlist fields appear |
| SEC-03 | Operator attempts ungranted action | Denied; no state mutation |
| SEC-04 | User accesses another family/resource by changing ID | Denied; no existence/data leak |
| SEC-05 | Role or permission spoofed in request body/header | Ignored/rejected; server-side grant controls |
| SEC-06 | Expired/revoked account or session | Access denied immediately or within documented revocation SLA |
| SEC-07 | Maker attempts own approval/reversal | Denied and audit event recorded |
| SEC-08 | Treasurer attempts expense above Category A authority | Denied unless complete required approvals exist |
| SEC-09 | Expense splitting across invoices/transactions | Detected/blocked for approval purposes |
| SEC-10 | Reversal without linked original and separate approval | Rejected |
| SEC-11 | Posted payment update/delete attempt | Rejected; correction requires linked reversal/adjustment |
| SEC-12 | XSS payload in names/notes/public fields | Rendered inert; no script execution |
| SEC-13 | CSRF attempt on state-changing request | Rejected |
| SEC-14 | SQL/NoSQL/command injection payloads | No query/command execution; safe validation |
| SEC-15 | Authentication brute force/recovery abuse | Rate-limited and safely logged |
| SEC-16 | Error/log/telemetry inspection | No credentials, tokens, complaint content or unnecessary PII |
| SEC-17 | Public export/download enumeration | Denied or allowlisted; no private fields |
| SEC-18 | Backup restore exercise | Restored data integrity verified; RPO/RTO recorded |
| SEC-19 | Concurrent writes and crash recovery | No lost/duplicated ledger events; transaction integrity preserved |
| SEC-20 | Dependency and configuration review | Findings recorded; critical/high issues remediated or formally dispositioned |
| SEC-21 | HOF field access by each role | Exact approved field/resource scope enforced |
| SEC-22 | Public self-registration/member portal routes | Absent or explicitly denied |
| SEC-23 | Automated deletion/masking/backup expiry scan | No enabled destructive jobs or endpoints |
| SEC-24 | Secret and repository scan | No live credentials, private records or production exports |

Each test record must identify build/commit, environment, test data (synthetic only), procedure, expected result, actual result, pass/fail, tester role, date and evidence reference. Failed tests require an issue, severity, owner and retest.

## 5. Independent review and severity

| Severity | Example | Required disposition before M0/M1 gate |
|---|---|---|
| Critical | Unauthenticated private data access, privilege escalation, ledger tampering | Must be fixed and independently retested; no exception by routine project approval |
| High | Cross-family access, self-approval, sensitive data leak, broken recovery | Must be fixed and retested before gate; any residual risk requires formal Committee decision and compensating controls |
| Medium | Limited control weakness with bounded impact | Remediation plan, owner, due date and documented acceptance by authorized reviewer |
| Low / observation | Hardening or usability improvement | Track with owner and review date |

The independent reviewer must be competent and sufficiently separate from the implementation author. Record identity/qualification privately; publish role and redacted outcome only.

## 6. Evidence deliverables

- Architecture and data-flow diagram with trust boundaries.
- Threat model and risk register.
- Permission catalogue mapped to exact routes/actions/resource scopes.
- Test plan and machine-readable test results.
- Dependency/security scan reports, redacted.
- Manual penetration/security test findings, if performed.
- Backup encryption/key custody and successful restore evidence.
- Incident response, account recovery, access review and revocation procedures.
- Independent reviewer report and remediation verification.
- Committee acceptance of residual risks and M0 closure decision.

## 7. Release gates

### Before M1 foundation work
- M0 governance evidence accepted, including appointment/delegation and professional GOV-09 review.
- Committee records formal M0 closure and authorizes M1.
- M1 scope remains synthetic-data, non-production foundation.
- No production account grants or real data.

### Before any production pilot
- Complete implementation and tests for all applicable controls.
- Independent security review and remediation.
- HOF privacy assessment accepted and notice/channel verified.
- Database/concurrency, backup/restore, incident response and monitoring controls demonstrated.
- Formal Committee approval of exact pilot scope, operators, data, environment and rollback.
- Separate release approval; this document does not provide it.

## 8. Current assurance statement

No application security test, penetration test, restore test, independent review or production control is certified by this plan. Record results only after execution against a specific build and environment. A passing documentation validator does not satisfy this assurance plan.
