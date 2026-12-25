# M0 minimum data fields specification

Status: Owner-directed family-centric baseline. The initial registry is not a person-by-person roster. HOF details beyond the name must be justified and approved before collection.

## 1. Data design principles

- Family is the contribution unit.
- The initial registry stores one family record, the Head of Family (HOF) name, only necessary HOF details, and a numeric family-member count.
- Do not create individual Person records or a full family-member roster by default.
- No member/family login, self-registration or portal.
- Collect only fields necessary for a documented operational purpose. Do not infer individual identities from a member count.
- Do not collect Aadhaar/PAN copies, date of birth, biometrics, religion, detailed family relationships, individual photographs or identity documents in the initial registry.
- Use internal opaque IDs; avoid exposing sequential database IDs.

## 2. Initial Family record

| Field | Required? | Classification | Purpose / rule |
|---|---|---|---|
| familyId | System | Restricted | Opaque immutable identifier |
| familyCode | Yes | Internal | Unique human-readable reference; do not embed personal data |
| headOfFamilyName | Yes | Restricted | HOF name used for internal family identification |
| headOfFamilyDetails | Only individually approved fields | Highly restricted | Add only details with a documented necessity; do not assume phone/address is mandatory |
| familyMemberCount | Yes | Restricted | Non-negative integer count supplied/verified by authorized staff; no individual roster implied |
| status | Yes | Restricted | Active, inactive or archived; controlled transitions |
| joinedOn | Yes | Restricted | Determines first contribution month |
| verifiedBy / verifiedAt | Yes before authoritative use | Restricted | Secretary/President verification evidence |
| createdBy / createdAt / updatedBy / updatedAt | System | Restricted | Auditability |

The application must not require names, contact details, dates of birth or identity documents for every family member. The family-member count is an aggregate attribute, not a shortcut for creating Person rows.

## 3. Future individual records — excluded by default

There is no initial Person table, member roster, individual profile, individual login or member portal. If a future documented purpose requires details about a particular person (for example, an authorized HOF change), that collection requires a separate owner/Committee decision specifying necessity, fields, authority, verification, access, notice and retention. It must not be inferred from the family-member count.

## 4. Staff account and permission grant

Staff account fields: account ID, username/login identifier, password hash, eligible category (SUPERUSER, ADMIN, TREASURER, PERMISSIONED_OPERATOR), active/suspended status, MFA state, created/updated timestamps and minimal security metadata. Never store plaintext passwords, raw session tokens, OTPs or recovery secrets in logs.

Permission grant fields: grant ID, account ID, permission key, resource scope, grantor, reason, appointment/delegation evidence reference, effective dates, review date, active/revoked state and revocation actor/reason.

## 5. Contribution and payment records

Obligation: obligation ID, family ID, calendar year, month 1–12, expected amount in integer paise, policy snapshot, creation actor/time. Unique family/year/month.

Payment: payment ID, family ID, amount paise, method CASH or UPI, received date/time, recorder, confirmation state, minimal UPI reference if applicable, private evidence reference and idempotency key. Never collect UPI PIN, OTP, password or bank credentials.

Payment reversal: original payment ID, amount paise, full/partial indicator, reason, evidence, requester, separate approver, timestamps and audit references.

Receipt: unique non-reusable receipt number, linked payment, issue/correction/void state, actor, timestamp and reason. Preserve every version.

## 6. Governance, expense and audit records

Expense fields and workflow actors are specified in EXPENSE_WORKFLOW.md. Only Secretary and President may authorize expenses, and the actor also needs an explicit scoped technical permission. Cash and UPI only.

Governance decision records identify the Committee, designated team or explicitly authorized person; the delegation/authority reference; decision scope; date; participants where relevant; outcome; conditions; effective period; evidence reference; recorder and audit references. Confidential minutes and private appointment evidence remain outside this public repository.

## 7. Classification and output projection

- Public: approved organization description, public events, verified general contact/location and approved media.
- Internal: non-sensitive operational codes and aggregate non-identifying summaries.
- Restricted: HOF name, family-member count, family status, obligations, receipts and governance references.
- Highly restricted: approved HOF contact details, financial references, consent evidence, incident/grievance details and authentication/security metadata.

Public endpoints use explicit allowlisted projections. Never serialize internal family, HOF, financial or governance objects directly to public responses. Search, exports, metadata, errors, caches and media URLs follow the same access policy.

## 8. Verification, correction and preservation

Secretary or President verifies the HOF/family information before authoritative creation or material change. Record verifier identity, timestamp, verification method/source category and outcome without retaining unnecessary copies of identity documents. Corrections preserve audit history.

Retain records by default. No automatic deletion or expiry. Deletion requires explicit instruction by the Committee, Secretary or President, recorded authority, scope, reason and audit evidence. Block deletion where a legal hold or mandatory retention duty may apply. Archive or restrict access rather than deleting where appropriate.

## 9. Deferred decisions

- Exact optional HOF details (for example, whether a phone number or address is needed).
- Family-member count verification/change procedure.
- HOF succession/change procedure and evidence.
- Formal delegation register and Committee-reserved matters.
- Category-specific legal/accounting retention obligations and backup expiry.
- Verification evidence standard and official privacy/grievance channel.

Do not make deferred fields mandatory. No real personal data may be collected until the applicable M0 and release gates are satisfied.
