# M0 minimum data fields specification

Status: Proposed minimum-data baseline for review. These are suggested fields, not a claim that the Committee has approved every field. Collect only what is necessary; do not collect sensitive documents or extra attributes by default.

## 1. Data design principles

- Family is the contribution unit; Person and StaffAccount are separate entities.
- No family/member login or self-registration.
- Public website data is separate from private operational data.
- Every field has a purpose, classification, source, validation rule and retention category.
- Optional means genuinely optional; do not block service because an unnecessary field is absent.
- Do not collect Aadhaar/PAN copies, date of birth, biometrics, religion, detailed family relationships, personal photographs or identity documents unless a documented lawful necessity is approved.
- Use internal opaque IDs; avoid exposing sequential database IDs.

## 2. Family record — proposed

| Field | Required? | Classification | Purpose / rule |
|---|---|---|---|
| familyId | System | Restricted | Opaque immutable identifier |
| familyCode | Yes | Internal | Unique human-readable reference; avoid embedding personal data |
| familyDisplayName | Yes | Restricted | Minimum label for staff workflows |
| primaryContactPersonId | Yes, after verification | Restricted | Link to a verified person |
| contactPhone | Optional pending approval | Highly restricted | Only if necessary for contact; validate and mask in lists |
| generalAddress | Optional pending approval | Highly restricted | Collect only if operationally necessary; never public |
| status | Yes | Restricted | Active, inactive, archived; controlled transitions |
| joinedOn | Yes | Restricted | Determines first contribution month |
| verifiedBy/At | Yes before authoritative use | Restricted | Secretary/President verification evidence |
| createdBy/At, updatedBy/At | System | Restricted | Auditability |

Do not add a public member directory or public family detail route.

## 3. Person record — proposed

| Field | Required? | Classification | Purpose / rule |
|---|---|---|---|
| personId | System | Restricted | Opaque immutable identifier |
| familyId | Yes | Restricted | Parent family link |
| fullName | Yes | Restricted | Internal identification |
| relationshipLabel | Optional | Restricted | Use simple minimal label only if needed |
| contactPhone | Optional pending approval | Highly restricted | Collect only if purpose requires |
| isPrimaryContact | Yes/No | Restricted | Exactly one primary contact per active family if governance chooses |
| status | Yes | Restricted | Active/inactive; no destructive delete |
| verificationEvidenceRef | Yes before authoritative use | Restricted | Private evidence reference; avoid retaining excess documents |
| createdBy/At, updatedBy/At | System | Restricted | Auditability |

Date of birth, gender, government ID, religion, biometric data and photograph are excluded from the baseline.

## 4. Staff account and grant record

Staff account fields: account ID, username/login identifier, password hash, eligible category, active/suspended status, MFA state, created/updated timestamps, last authentication metadata. Never store plaintext password, raw session token, OTP or recovery secret in logs.

Permission grant fields: grant ID, account ID, permission key, scope, grantor, reason, appointment evidence reference, start/end dates, review date, active/revoked state and revocation actor/reason.

## 5. Contribution and payment records

Obligation: family ID, calendar year, month, expected paise snapshot, policy ID, creation actor/time, due state derived from ledger. Unique family/year/month.

Payment: payment ID, family ID, amount paise, method CASH or UPI, received date/time, recorder, confirmation state, minimal UPI reference if applicable, evidence reference, idempotency key. Never collect UPI PIN, OTP, password or bank credentials.

Payment reversal: original payment ID, amount paise, full/partial flag, reason, evidence, requester, separate approver, timestamps and audit references.

Receipt: unique number, payment ID, issue/correction/void state, actor, timestamp and reason. Preserve every version.

## 6. Expense and bill records

Expense fields and workflow actors are specified in EXPENSE_WORKFLOW.md. Payment method is CASH or UPI only. Bill evidence may be a private storage reference, not a public URL. Missing evidence must be reason-coded and reviewed.

## 7. Classification and field projection

- Public: approved organization description, public events, verified general contact/location, approved media.
- Internal: non-sensitive operational codes and aggregate non-identifying summaries.
- Restricted: family/person names, membership state, obligations, receipts, Committee records.
- Highly restricted: personal contact/address, financial references, consent evidence, incident/grievance details, authentication/security metadata.

Public endpoints must use explicit allowlisted projections. Never serialize ORM/domain entities directly to public responses. Search, exports, metadata, errors, caches and media URLs must follow the same access policy.

## 8. Verification and correction

Secretary or President verifies family/person information before authoritative creation or material change. Store verifier identity, timestamp, verification method/source category and outcome. Corrections preserve audit history; do not overwrite verification evidence silently.

## 9. Open owner/Committee decisions

- Whether phone is required or optional.
- Whether any address field is necessary and at what granularity.
- Exact family/person verification evidence and whether documents are viewed without retaining copies.
- Whether relationship labels are necessary.
- Primary contact reassignment rules.
- Approved public aggregate metrics, if any.
- Category retention periods and legal basis.

Do not implement unresolved optional fields as mandatory. M0 cannot be marked complete until minimum fields and verification procedure are formally approved.
