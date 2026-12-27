# M0 private appointment and delegation register — template

**Status:** Blank template and control specification only. No person is appointed and no application permission is granted by this file.
**Decision reference:** `LJM-RES-2026-12-26`
**Custody:** RESTRICTED OFFLINE ORGANIZATIONAL REGISTER — DO NOT STORE COMPLETED ENTRIES IN THIS PUBLIC REPOSITORY.

## 1. Handling and separation

This file is a schema guide only. The completed register must be maintained in the organization's restricted records, with access limited to the authorized custodian and designated independent reviewer. Do not commit names, signatures, phone numbers, identity documents, appointment instruments, account identifiers, credential details or completed permission grants to GitHub.

Maintain three separate records:
1. **Office appointment:** evidence that a person validly holds an organizational office/designation.
2. **Delegation:** evidence that an office-holder or Committee has delegated a defined organizational task within its authority.
3. **Application grant:** technical permission assigned to one individually authenticated account for exact actions and resource scope.

An office appointment does not create an application grant. A software administrator cannot create organizational authority by changing a role field.

## 2. Appointment record — required fields

| Field | Entry to complete privately |
|---|---|
| Appointment record ID | [random non-semantic ID] |
| Public role ID | [President / Secretary / Treasurer / Data_Tech_Steward / Audit_SubCommittee] |
| Appointee identity | [restricted legal name and identity-verification method] |
| Appointee acknowledgement | [signed acceptance / date / restricted reference] |
| Appointing authority | [Committee / other valid authority; cite instrument] |
| Appointment instrument | [resolution/document ID, date, restricted storage reference] |
| Term | [effective-from, expiry/end event] |
| Scope and duties | [specific duties; no implied powers] |
| Reserved matters | [explicit exclusions] |
| Conflicts declared | [restricted declaration and mitigation] |
| Verification | [independent verifier, date, outcome] |
| Status | [proposed / active / expired / suspended / revoked] |
| Review date | [date and reviewer] |
| Succession/handover | [handover reference and outstanding matters] |

Do not infer cheque-signing authority, banking authority, expense approval, privacy authority or technical access from a title unless the instrument explicitly grants it and the grant is otherwise lawful.

## 3. Delegation record — required fields

| Field | Entry to complete privately |
|---|---|
| Delegation ID | [random non-semantic ID] |
| Delegating authority | [body/person and authority reference] |
| Delegate | [person/team identity, restricted] |
| Permitted activity | [specific task, not broad role wording] |
| Resource scope | [specific records, categories, location or period] |
| Monetary limit | [exact limit and aggregation period, if applicable] |
| Reserved/excluded actions | [list] |
| Maker/checker rule | [who may enter, verify and approve] |
| Effective period | [start, end, review date] |
| Sub-delegation | [prohibited unless explicitly authorized] |
| Conflict rule | [recusal and alternate approver] |
| Revocation | [authority, trigger, procedure and evidence] |

A delegation cannot exceed the authority of the delegating body/person or override Committee-reserved matters.

## 4. Individual application grant record — required fields

| Field | Entry to complete privately |
|---|---|
| Grant ID | [random ID] |
| Account subject | [individual account ID; never password or secret] |
| Verified identity | [method and verifier] |
| Authentication assurance | [MFA method/status; no secret values] |
| Permission key | [exact permission from approved catalogue] |
| Resource scope | [exact family/record/category/period scope; no wildcard by default] |
| Grantor | [authorized grantor and authority reference] |
| Business reason | [specific task] |
| Appointment/delegation link | [record IDs] |
| Separation-of-duty check | [maker/checker/conflict validation] |
| Effective-from / expiry | [timestamps] |
| Review date | [date and reviewer] |
| Status | [pending / active / suspended / revoked / expired] |
| Revocation evidence | [actor, date, reason, session/token invalidation check] |
| Audit event | [immutable event reference] |

Grant only the minimum action and resource scope needed. Use individual accounts; shared accounts are prohibited. Do not grant access until appointment, delegation, identity, MFA, conflict and technical-control checks are accepted.

## 5. Proposed scope catalogue for Committee/reviewer decision

The following are candidate permission names for design review, not adopted grants. Confirm every permission key, route, data projection and scope before implementation.

| Candidate permission | Candidate scope | Explicit exclusions / review points |
|---|---|---|
| `families.read_minimal` | Assigned family records only | No bulk export; field-level projection required |
| `families.create` | Authorized onboarding workflow | Requires Secretary/President verification and duplicate check |
| `families.update_verified_fields` | Assigned records and approved fields | No silent overwrite; audit before/after values safely |
| `contributions.read` | Assigned accounting scope | No public individual status |
| `contributions.record` | Assigned accounting period | Cash/UPI evidence; no payment gateway |
| `expenses.record` | Assigned expense records | Recording does not imply approval |
| `expenses.approve.category_a` | Category A only; monthly aggregate cap ₹5,000 and approved budget | Treasurer candidate only after private grant; server-enforced anti-splitting and conflict checks |
| `expenses.approve.tier_2` | ₹5,001–₹10,000 eligible transactions | President OR Secretary approval plus Treasurer countersign |
| `expenses.approve.tier_3` | ₹10,001–₹25,000 eligible transactions | Joint President AND Secretary approval plus Treasurer verification |
| `expenses.submit_committee` | Above ₹25,000 | Committee decision evidence required; no single-person substitute |
| `reversals.record` | Linked adjustment/reversal | Treasurer may record after separate approval; immutable original |
| `reversals.approve` | Exact linked transaction | Non-conflicted President OR Secretary; maker cannot approve |
| `receipts.correct_or_void` | Specific receipt | President OR Secretary; reason and immutable audit |
| `waivers.approve` | Specific contribution obligation | Superuser approval under adopted policy; verify exact authority and maker-checker |
| `audit.ledger_read` | Assigned period/category | Audit Sub-Committee candidate; read-only, no PII projection by default |
| `audit.events_read` | Assigned event categories/period | Read-only; sensitive fields minimized |
| `system.configuration` | Non-production configuration only | No automatic access to HOF content, finance approval or production secrets |
| `backup.verify` | Backup status and synthetic restore evidence | No key export, no personal-data browsing or destructive expiry |

The final permission catalogue must be reconciled with the actual routes, server actions, exports, background jobs and data projections. Do not copy this candidate table directly into production authorization configuration.

## 6. Role-specific questions requiring private confirmation

- **President / Secretary:** verify appointment and exact authority; distinguish approval authority from technical grant. President/Secretary approval rules must follow the ratified expense and reversal matrix.
- **Treasurer:** Category A approval only within the monthly aggregate ₹5,000 cap and Committee-approved annual budget; no unilateral higher-tier approval, emergency override or self-reversal.
- **Data_Tech_Steward:** technical maintenance and assurance duties only; no routine unmasked HOF access or financial approval by virtue of designation.
- **Audit_SubCommittee:** two separate individuals; candidate read-only ledger/audit scope only; no Auditor login category, mutation, bulk PII export or shared account.
- **Superuser / Admin / Permissioned Operator:** these are application login categories, not organizational offices. Each account still needs an individually approved grant and exact scope. Superuser waiver approval must be separately verified against policy and authority.

## 7. Review, recertification and revocation

- Verify each active grant against current appointment and delegation evidence at least quarterly and on every office/term change.
- Revoke promptly on expiry, resignation, removal, conflict, compromise or loss of need.
- Invalidate active sessions/tokens and recovery access as part of offboarding.
- Review privileged access independently; the grantor must not approve their own grant.
- Record review date, reviewer, exceptions, remediation owner and due date.
- Preserve grant/revocation history; never silently overwrite or delete prior authority evidence.

## 8. Acceptance checklist

- [ ] Appointment instruments inspected and valid for the relevant date.
- [ ] Term, succession and current office-holder verified.
- [ ] Delegation is within authority and excludes reserved matters.
- [ ] Individual identity and account ownership verified.
- [ ] MFA and secure recovery verified.
- [ ] Exact permission keys mapped to server routes/actions and resource scopes.
- [ ] Maker-checker, conflicts and monetary limits enforced server-side.
- [ ] No shared accounts or wildcard scopes.
- [ ] Independent grant review and revocation test completed.
- [ ] Restricted register stored securely and custody documented.
- [ ] Redacted evidence ID submitted to M0 register and accepted.

**No entry in this template is evidence of an appointment or active grant.**
