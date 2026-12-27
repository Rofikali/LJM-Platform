## Committee ratification cross-reference — GOV-08

The Committee ratified the strict HOF whitelist under GOV-08: `hof_full_name`, `family_id`, `ward_or_para`, `primary_phone`, integer `family_member_count`, and `contribution_category`. No individual dependent roster, person-level dependent PII, member portal or public family roster is permitted. Field necessity, sensitivity, access and retention still require review before production collection; Secretary or President remains final verifier.

# M0 minimum data fields specification

**Status:** Ratified family-centric field baseline; M0-E06 field-necessity/privacy acceptance is owner-reported COMPLETE (2026-12-27). Production collection remains separately gated. The initial registry is not a person-by-person roster.

## 1. Data design principles

- Family is the contribution unit.
- The initial registry stores one family record and only the ratified HOF whitelist.
- Do not create individual Person records or a full family-member roster by default.
- No member/family login, self-registration or portal.
- Collect only fields necessary for a documented operational purpose. Do not infer individual identities from a member count.
- Do not collect Aadhaar/PAN copies, date of birth, biometrics, detailed family relationships, individual photographs or identity documents in the initial registry.
- Use internal opaque IDs; avoid exposing sequential database IDs.

## 2. Ratified HOF whitelist

| Field | Classification | Purpose / rule | Production gate |
|---|---|---|---|
| `hof_full_name` | Restricted personal data | Identify HOF for authorized family administration | Necessity, notice, correction and access review |
| `family_id` | Restricted linkable identifier | System-generated, unique, non-semantic family reference | Must not encode ward, phone or personal details; test non-enumerability |
| `ward_or_para` | Restricted location-related data | Jurisdiction and uniqueness verification | Use least granular value sufficient; no street address |
| `primary_phone` | Highly restricted contact data | HOF operational contact only if necessary | One number; access minimization, notice and correction process |
| `family_member_count` | Restricted household aggregate | Non-negative integer count only | No individual names, dependent rows or roster |
| `contribution_category` | Restricted; potentially sensitive inference | Purpose/category has not been sufficiently defined | BLOCKED until precise meaning and necessity are accepted; must not encode hardship or sensitive traits |

A field's inclusion in the ratified whitelist does not prove necessity, proportionality or lawful basis. If `contribution_category` would reveal poverty, hardship, health, disability, caste, religion or another sensitive circumstance, remove or redesign it as a neutral operational code that does not encode that circumstance. Do not collect explanatory free text.

## 3. Family record lifecycle

The family record may include internal system metadata required for integrity: opaque family ID, status, joining date, verified-by role reference, verification timestamp, created/updated timestamps and audit-event references. These are not additional HOF attributes or public fields. No person-level dependent rows are created.

Secretary or President verifies HOF/family information before authoritative creation or material change. Two designated Mahalla/Ward representatives support onboarding jurisdiction/uniqueness checks and annual pre-Ramadan aggregate-count review. Representatives receive only the minimum information required. Record verification outcome, date, role IDs and restricted evidence reference; do not retain unnecessary identity-document copies.

## 4. Staff account and permission grant metadata

Staff account fields: account ID, login identifier, password hash, eligible category (SUPERUSER, ADMIN, TREASURER, PERMISSIONED_OPERATOR), active/suspended status, MFA state, created/updated timestamps and minimal security metadata. Never store plaintext passwords, raw session tokens, OTPs or recovery secrets in logs.

Permission grant fields: grant ID, account ID, permission key, resource scope, grantor, reason, appointment/delegation evidence reference, effective dates, review date, active/revoked state and revocation actor/reason. The full identity-to-office mapping and appointment evidence are private and excluded from GitHub.

## 5. Contribution and payment records

Obligation: obligation ID, family ID, calendar year, month 1–12, expected amount in integer paise, policy snapshot, creation actor/time. Unique family/year/month.

Payment: payment ID, family ID, amount paise, method CASH or UPI, received date/time, recorder, confirmation state, minimal UPI reference if applicable, private evidence reference and idempotency key. Never collect UPI PIN, OTP, password or bank credentials.

Payment reversal: original payment ID, amount paise, full/partial indicator, reason, evidence, requester, separate approver, timestamps and audit references.

Receipt: unique non-reusable receipt number, linked payment, issue/correction/void state, actor, timestamp and reason. Preserve every version.

## 6. Governance, expense and audit records

Expense fields and workflow actors are specified in `EXPENSE_WORKFLOW.md`. Expense approval follows the ratified GOV-01/GOV-02 tiered matrix; organizational authority and explicit scoped technical permission are both required. Cash and UPI only.

Governance decision records identify the Committee, designated team or explicitly authorized person; authority/delegation reference; decision scope; date; participants where relevant; outcome; conditions; effective period; evidence reference; recorder and audit references. Confidential minutes and private appointment evidence remain outside this public repository.

## 7. Classification and output projection

- Public: approved organization description, public events, verified general contact/location and approved media.
- Internal: non-sensitive operational codes and aggregate non-identifying summaries.
- Restricted: HOF name, family ID, ward/para, family-member count, family status, obligations, receipts and governance references.
- Highly restricted: HOF phone, financial references, consent evidence, incident/grievance details and authentication/security metadata.

Public endpoints use explicit allowlisted projections. Never serialize internal family, HOF, financial or governance objects directly to public responses. Search, exports, metadata, errors, caches and media URLs follow the same access policy.

## 8. Preservation and correction — M0 boundary

Retain records by default. Corrections preserve prior values and append an audit event; financial corrections use linked reversal/adjustment entries.

M0 closure does not grant disposition authority. M1 prohibits delete permission, hard-delete endpoint, destructive migration, deletion UI, automated deletion/expiry, contact-masking job, export purge or backup-expiry/rotation job. No office-holder title or general organizational authority creates technical disposition permission. `data.retention.review` is read-only and non-destructive.

Any future disposition proposal requires accepted qualified CA/legal review, a category-specific Committee-approved schedule, legal-hold and dependency controls, independent security review, recovery testing and separate later-phase authorization. See `RETENTION_SCHEDULE.md`.

## 9. Remaining HOF/data governance work

- Complete necessity, privacy notice, classification and access-scope review for each ratified whitelist field.
- Resolve `contribution_category` meaning and sensitivity before any production use.
- Verify appointment and permission scopes for Secretary/President and two Mahalla/Ward representatives.
- Complete category-specific legal/accounting retention review and backup release gate under GOV-09.
- Verify official grievance channel and secure physical desk operations.

The Committee has ratified the whitelist and count-verification process. Ratification does not authorize production data collection before privacy and release gates are met.
