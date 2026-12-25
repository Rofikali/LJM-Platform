# Data model

Status: Domain contract proposal. Schemas and migrations are implemented in later engineering milestones. All examples and fixtures must be synthetic until production gates pass.

## 1. Identity boundaries

- **Family** is the contribution unit and is not a login identity.
- **Person** is a human record associated with a family; it does not create login access.
- **StaffAccount/User** is a privileged login identity and must be separately appointed, activated and permissioned.
- **PermissionGrant** links an eligible staff account to exact capabilities and scope.
- No member/family portal, member login, family login, viewer login or public self-registration.
- Do not create a FamilyAccess/member-account model in the initial product.

## 2. Core entities

### Family
`id`, `familyCode`, `displayName`, `primaryContactPersonId`, optional phone/address fields, status, created/updated timestamps and actors. Collect only fields approved in the minimum-data register. Do not expose family records publicly.

### Person
`id`, `familyId`, `fullName`, optional relationship label, optional contact fields, status, verification state/reference, created/updated timestamps and actors. Date of birth, identity documents, detailed relationship data and photograph are excluded unless a documented need and approval exist.

### StaffAccount
`id`, unique username/login identifier, password hash, eligible account category (SUPERUSER, ADMIN, TREASURER, PERMISSIONED_OPERATOR), status, MFA state, created/updated timestamps and security metadata. No public registration. A staff person reference may be stored separately; do not reuse a family member record as an implicit account.

### Appointment
`id`, private person reference, office/engagement, appointment route, appointing authority, instrument/evidence reference, effective start/end, term, responsibilities, status and audit references. Actual names and evidence stay in restricted storage, not the public repository.

### PermissionGrant
`id`, staff account ID, permission key, resource scope, grantor, reason, appointment/evidence reference, effective dates, expiry/review date, status, revocation metadata and audit reference. No implicit role-to-all-permissions mapping.

### ContributionPolicy
`id`, amount in integer paise, currency INR, effective-from month, effective-to month if superseded, Committee decision reference, approved-by/at and reason. Rate changes are prospective; preserve old snapshots.

### Obligation
`id`, family ID, year, month 1–12, expected amount paise, policy ID/snapshot, created-at/by, status derived from ledger. Unique constraint: family ID + year + month.

### Payment
`id`, family ID, obligation allocations, amount paise > 0, method enum CASH or UPI, optional minimal UPI reference, received-at, recorded-at/by, confirmation state, idempotency key and audit references. Do not store UPI PIN, OTP, credentials or full payment secrets. Cheque and other payment methods are excluded.

### PaymentReversal / Adjustment
`id`, original payment ID, amount paise, reason, evidence reference, requester, separate approver, occurred-at, status and audit references. Preserve the original payment; partial reversals are supported only after workflow approval.

### Receipt
`id`, unique non-reusable receipt number, payment ID, issued-at/by, state, correction/void reason, actor and timestamp. Never hard-delete or reuse a number.

### Expense
`id`, date, category, payee, purpose, amount paise, method CASH/UPI, evidence reference, workflow state, preparer, recorder, reviewer, approver, executor, reconciler, Committee decision reference if reserved and audit references.

### Bill
`id`, issuer/payee, bill date, amount paise, category, purpose, evidence reference, linked expense, verification state and audit references. Missing evidence requires a reason and review state.

### CommitteeDecision
`id`, decision category, meeting/group-discussion type, date, agenda, participant/attendance evidence reference, outcome, conditions, effective date, minutes reference, recorder, verification state and supersession link. Confidential minutes remain in restricted storage.

### MediaAsset / MediaPermission
Asset metadata, secure private storage key, checksum, purpose, permission evidence reference, permitted channels, final approver, publication/withdrawal/removal state. Public publication is a separate workflow from upload.

### Session
`id`, staff account ID, token hash, created/expiry/revocation timestamps, last-seen metadata and security audit reference. Never store raw session tokens.

### AuditEvent
`id`, actor account ID, action, entity type/ID, occurred-at, request ID, reason, decision/grant reference and minimized allowlisted before/after data. Append-only at the application layer.

## 3. Money and time

Use integer paise. ₹100 = 10,000 paise. Persist timestamps in UTC ISO-8601; store obligation year/month explicitly. Display timezone and locale must be deliberate; never infer an obligation month from server timezone.

## 4. Derived balances

`received = confirmed payments − valid reversals`.

`outstanding = expected amount − allocated received amount`.

Status is derived: UNPAID, PARTIAL, PAID or OVERPAID. Excess remains unallocated credit until explicitly allocated; never silently apply it to another month.

## 5. Lifecycle invariants

- Archive family records with financial history; do not cascade-delete ledger history.
- Confirmed payments are immutable; corrections are reversal/adjustment records.
- Rate changes do not rewrite historical obligation snapshots.
- Receipt numbers are unique and non-reusable.
- Committee approval references are immutable links to decision records.
- Deletion and anonymisation follow the approved retention schedule and legal-hold checks.
- Public routes never query or serialize private family/person/financial records.

## 6. Persistence and consistency

Use repository ports and transactional application services. JSON storage is prototype-only and single-instance; production multi-admin financial writes require SQLite transaction guarantees before release. Payment mutation and audit event must commit atomically. A failure must not produce a payment without its audit trail or vice versa.
