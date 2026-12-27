# Privacy and data governance

**Status:** Privacy baseline and public-media safeguards are documented. Production collection is not authorized. The Committee's GOV-06 and GOV-08 decisions are ratified. The owner reports M0-E04/E05 channel verification and M0-E06 HOF privacy acceptance complete on 2026-12-27; source evidence remains restricted offline. This document is not legal advice. This document is not legal advice.

## 1. Data minimization and purpose

Collect only personal data reasonably necessary for internal family administration, contribution accounting, receipts, organizational communication and security. Avoid identity-document copies, dates of birth, detailed relationships or photographs unless a specific need is documented. Record the purpose and access category for each field.

## 2. Data categories

Family/HOF identity (HOF name and internal family ID); only separately approved necessary HOF contact details; family-member count; privileged account/session metadata; financial obligations/payments/receipts; optional photographs/media; audit/security events. The ratified HOF whitelist and field review are specified in `M0_DATA_FIELDS_SPEC.md` and `M0_HOF_PRIVACY_ASSESSMENT.md`.

## 3. Access and publication

Only Superuser, Admin, Treasurer and explicitly permissioned Operator accounts may authenticate. No member, family, viewer, auditor or public-user accounts and no public self-registration. Public pages are anonymous-read-only and expose approved organizational content only.

Family/HOF records are internal administrative records. The initial registry uses only the ratified whitelist: `hof_full_name`, `family_id`, `ward_or_para`, `primary_phone`, integer `family_member_count`, and `contribution_category`. It does not create a full individual roster. No additional fields, dependent records or free-text sensitive notes are allowed under this baseline.

Exact addresses, phone numbers, family records, payment status, payment amounts, receipts, bank/UPI references and private notes must never be public by default. Do not publish a public family directory, individual payment status, donor list or contribution history.

The approved grievance contact is `ljmcommitte@gmail.com`; physical grievance desk: Lokampur Jame Masjid Office, Lakhimpur, Assam 787031, Fridays post-Jumu'ah. Access is restricted to the Secretary/Grievance Officer and verified custody process. Public content may include approved organization description/history, public event/activity announcements, general public contact/location information and official notices. Non-identifying premises/activity images are preferred. Do not expose private individuals, contact details, financial data or security-sensitive information.

## 4. Photographs and media

- Secretary or President has final approval authority for public photographs, subject to an active appointment and explicit system permission where an account action is required.
- Obtain and retain documented consent/permission appropriate to the person, purpose and intended publication before publishing an identifiable person's image. Upload or possession is not consent to publish.
- Avoid identifiable images of children by default. If publication is genuinely necessary, obtain documented parent/guardian authorization for the specific purpose and channels, and apply heightened review.
- Record asset ID, purpose, identifiable subjects/category, permission basis and evidence reference, approver, approval date, permitted channels, review/expiry if applicable, withdrawal/contact route and removal status.
- Verify that the person giving consent has authority; use a clear statement specifying where the image will appear and how permission can be withdrawn.
- Restrict disputed content promptly while the request and authority are checked. Remove content from LJM-controlled active/public channels within 48 hours after a verified request, as adopted under GOV-07. Do not promise removal of third-party copies or caches.
- Keep consent evidence and private subject details access-restricted; do not commit them or identifiable photographs to the public source repository.

## 5. Grievance and privacy contact — GOV-06 ratified, channels owner-reported verified

Resolution `LJM-RES-2026-12-26` designates the Committee Secretary as Grievance Officer. Acknowledge grievances within 3 working days and target resolution within 15 working days. These are adopted operational targets, not statutory deadline claims. If the Secretary is implicated or conflicted, route to the President or an independent Committee-designated person under the conflict procedure.

Owner-reported E04/E05 verification is COMPLETE (2026-12-27): the official email and locked physical drop-box listed above are verified grievance channels. Access is restricted to the Secretary/Grievance Officer under the approved custody procedure. Do not publish mailbox recovery details, complaint content, private custodian information or case records. Re-verify account access and physical custody after every custodian succession, compromise, relocation or material process change. See `M0_GRIEVANCE_OPERATIONS_SOP.md`.

## 6. Notice and legal review

Before real collection, approve a clear, standalone privacy notice explaining the responsible organization, data categories, specific purposes, processing/sharing, access, retention, safeguards, verified contact channel and how people may exercise applicable rights or raise grievances. Use understandable language and appropriate local-language versions. Record specific, informed, affirmative consent where consent is the applicable basis.

Obtain qualified Indian legal advice on the responsible entity, applicable law and commencement provisions at the time of launch, notice, rights handling, grievance obligations, media consent, retention and security. Do not treat this project document as a legal opinion or assume a particular legal designation applies without review.

## 7. Retention and disposition — M0 prohibition

- GOV-09's conditional durations require qualified Indian CA and legal review. They are not a universal statutory statement and are not executable retention instructions.
- Retain records by default; preserve financial and governance history and all applicable legal holds.
- Annual retention review is non-destructive inventory and recommendation only.
- Under M0, no delete permission, hard-delete endpoint, destructive migration, deletion UI, automated deletion, contact masking, export purge or backup-expiry/rotation job may be implemented or enabled.
- No office-holder title or general organizational authority creates technical disposition permission.
- `data.retention.review` is read-only. It may review and recommend; it cannot mutate records or backup lifecycle.
- Any future disposition capability requires accepted professional review, category-specific Committee-approved policy, legal-hold and dependency controls, independent security review, recovery testing and a separately authorized later phase.
- Do not promise deletion where accounting, governance, audit, legal-hold or dispute requirements may require preservation.

See `RETENTION_SCHEDULE.md` for the conditional baseline and mandatory technical boundary.

## 8. Sharing, security and incidents

No third-party analytics/AI sharing of member data by default. Exports are sensitive, permission-checked and audited. Use least privilege, strong authentication, session revocation, secure backups and incident response. Maintain containment, evidence preservation, impact assessment, required notifications, remediation and post-incident review.

## 9. Pre-production checklist

- [ ] Responsible legal/organizational entity and authority confirmed.
- [ ] Field necessity and contribution-category sensitivity review accepted.
- [ ] Privacy notice and local-language versions approved.
- [ ] Official grievance channel verified and approved before publication.
- [ ] Category-specific retention and legal-hold review accepted by qualified CA/legal professionals.
- [ ] Field-level access and server-side authorization tests passed.
- [ ] Media consent, approval and 48-hour controlled-channel removal process verified.
- [ ] Appointment/delegation and offboarding process verified.
- [ ] Security, backup/restore and incident controls independently reviewed.
- [ ] Separate Committee pilot and production release approval recorded.

## 10. Ratified HOF verification controls — GOV-08

Two designated Mahalla/Ward representatives support onboarding jurisdiction/uniqueness checks and the annual pre-Ramadan aggregate-count review. Secretary or President remains the final authoritative verifier. Representatives receive only the minimum data required for their assigned check. No dependent roster or dependent PII is authorized.

The field whitelist does not itself prove necessity or proportionality. In particular, `contribution_category` remains BLOCKED until its precise meaning, necessity, sensitivity implications, access and notice are assessed. If it would reveal hardship or another sensitive personal circumstance, redesign or omit it rather than collecting explanatory details.

No production HOF collection until M0-E06 is accepted and all release gates are satisfied.
