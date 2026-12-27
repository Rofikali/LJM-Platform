# Data model

Status: Domain contract proposal aligned with the owner-directed family-centric registry. Schemas and migrations belong to M2. All examples and fixtures must be synthetic until production gates pass.

## 1. Identity boundaries

- **Family** is the contribution unit and is not a login identity.
- **Head of Family (HOF)** is represented by the HOF name and only separately approved necessary details on the family record. It is not a full member roster.
- **Family-member count** is a numeric aggregate on Family. It does not create individual Person records.
- **StaffAccount/User** is a privileged login identity, separately appointed, activated and permissioned.
- **PermissionGrant** links an eligible staff account to exact capabilities and scope.
- No Person-per-member table, FamilyAccess/member-account model, member portal, member login, family login, viewer login or public self-registration in the initial product.

## 2. Core entities

### Family
id, familyCode, headOfFamilyName, approved minimal headOfFamilyDetails, familyMemberCount, joinedOn, status, verification metadata, created/updated timestamps and actors. Store only fields with a documented purpose. The count is an aggregate; do not generate child Person rows.

### StaffAccount
id, unique username/login identifier, password hash, eligible account category (SUPERUSER, ADMIN, TREASURER, PERMISSIONED_OPERATOR), status, MFA state, created/updated timestamps and minimal security metadata. No public registration.

### Appointment / CommitteeTerm
Private person reference, office/engagement or Committee identity, appointment/succession authority, evidence reference, effective start/end, status and audit references. The current Committee and office-holders continue until a successor Committee formally takes over. On succession, close the previous authority period and create a new period; never rewrite historical decisions or approvals. Actual names and evidence stay in restricted organizational storage, not the public repository.

### Delegation
id, delegating body/person, delegate (team or person), authority reference, permitted decision categories, scope, reserved-matter exclusions, effective dates/review date, revocation metadata and audit reference. A team or individual acts only within explicit delegation. Whole-Committee-reserved matters cannot be delegated away.

### PermissionGrant
id, staff account ID, permission key, resource scope, grantor, reason, appointment/delegation evidence reference, effective dates, review date, status, revocation metadata and audit reference. No implicit role-to-all-permissions mapping.

### ContributionPolicy
id, amount in integer paise, currency INR, effective-from month, effective-to month if superseded, Committee decision reference, approved-by/at and reason. Rate changes are prospective; preserve old snapshots.

### Obligation
id, family ID, year, month 1–12, expected amount paise, policy ID/snapshot, created-at/by, status derived from ledger. Unique constraint: family ID + year + month.

### Payment
id, family ID, obligation allocations, amount paise > 0, method enum CASH or UPI, optional minimal UPI reference, received-at, recorded-at/by, confirmation state, idempotency key and audit references. Do not store UPI PIN, OTP, credentials or full payment secrets. Cheque and other payment methods are excluded.

### PaymentReversal / Adjustment
id, original payment ID, amount paise, reason, evidence reference, requester, separate approver, occurred-at, status and audit references. Preserve the original payment; detailed operational workflow remains governed by its approved procedure.

### Receipt
id, unique non-reusable receipt number, payment ID, issued-at/by, state, correction/void reason, actor and timestamp. Never hard-delete or reuse a number.

### Expense
id, date, category, payee, purpose, amount paise, method CASH/UPI, evidence reference, workflow state, preparer, recorder, reviewer, approver, executor, reconciler, Committee/team/delegation decision reference if reserved and audit references. Organizational approval follows the ratified tiered matrix: Treasurer may independently approve Category A only within the aggregate monthly cap and approved annual budget; the President OR Secretary approves the middle tier with Treasurer countersign; President AND Secretary jointly approve the upper tier with Treasurer verification; above the upper threshold requires formal Committee resolution. Explicit technical permission and all conflict/budget controls remain mandatory.

### GovernanceDecision
id, decision-making body/person, decision category, authority/delegation reference, meeting or documented group-discussion channel where applicable, date, scope, participants/attendance evidence where relevant, outcome, conditions, effective period, supporting evidence reference, recorder, verification state and supersession link. Committee-reserved matters require Whole Committee authority.

### MediaAsset / MediaPermission
Asset metadata, secure private storage key, checksum, purpose, permission evidence reference, permitted channels, final approver, publication/withdrawal/removal state. Public publication is separate from upload.

### Session
id, staff account ID, token hash, created/expiry/revocation timestamps, last-seen metadata and security audit reference. Never store raw session tokens.

### AuditEvent
id, actor account ID, action, entity type/ID, occurred-at, request ID, reason, authority/delegation reference and minimized allowlisted before/after data. Append-only at the application layer. M0 does not define or authorize a record-deletion instruction or execution workflow; disposition is prohibited pending separate professional review, Committee approval and later-phase authorization.

## 3. Money and time

Use integer paise. ₹100 = 10,000 paise. Persist timestamps in UTC ISO-8601; store obligation year/month explicitly. Display timezone and locale must be deliberate; never infer an obligation month from server timezone.

## 4. Derived balances

received = confirmed payments − valid reversals.

outstanding = expected amount − allocated received amount.

Status is derived: UNPAID, PARTIAL, PAID or OVERPAID. Excess remains unallocated credit until explicitly allocated; never silently apply it to another month.

## 5. Lifecycle and governance invariants

- Archive family records with financial history; do not cascade-delete referenced records.
- Confirmed payments are immutable; corrections are linked reversal/adjustment records.
- Rate changes do not rewrite historical obligation snapshots.
- Receipt numbers are unique and non-reusable.
- Governance decision and authority references are immutable historical links.
- Retain records by default. Under M0, no delete permission, hard-delete endpoint, destructive migration, deletion UI, automated deletion, contact masking, export purge or backup-expiry/rotation job may be implemented or enabled. Retention review is non-destructive only.
- Public routes never query or serialize private family/HOF/financial/governance records.

## 6. Persistence and consistency

Use repository ports and transactional application services. JSON storage is prototype-only and single-instance; production multi-admin financial writes require SQLite transaction guarantees before release. Payment mutation and audit event must commit atomically. A failure must not produce a payment without its audit trail or vice versa.
