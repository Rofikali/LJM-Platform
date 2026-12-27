# Data classification and handling standard

**Status:** Proposed handling standard; requires privacy and legal acceptance before production use.  
**Gate:** M0-E06 and M0-E02 remain open. No production data collection is authorized.

## 1. Purpose

Set minimum handling rules for information created, received, stored, processed, exported, backed up or published by LJM. Apply least privilege and data minimization throughout the lifecycle. Where this standard conflicts with a ratified decision or qualified legal advice accepted by the Committee, stop and reconcile through controlled change.

## 2. Classification levels

| Level | Examples | Minimum handling |
|---|---|---|
| PUBLIC-APPROVED | Approved organization history, public notices, non-identifying premises/activity media | Publish only after content approval and allowlist check |
| INTERNAL | Non-sensitive operating procedures, synthetic test results, redacted aggregate reports | Organization-controlled access; no public disclosure without review |
| CONFIDENTIAL | HOF name, family ID, ward/para, primary phone, contribution records, receipts, grievance details, private decisions | Restricted role/resource access; encrypted storage/transfer; audited access; no public repository |
| HIGHLY-RESTRICTED | Credentials, MFA recovery material, identity proofs, signed minutes, attendance, appointment instruments, security incident evidence, backup encryption keys | Named custodians; separate protected storage; strong encryption; dual control where feasible; never GitHub |

Classification applies to copies, screenshots, exports, logs, backups and derived datasets. A redacted document remains confidential if it can reasonably identify a person or expose private organizational decisions.

## 3. Field-level minimization

Collect only the ratified HOF whitelist fields, and only after E06 acceptance and an approved notice. The contribution_category field remains unresolved and must not encode poverty, hardship, health, disability, caste, religion or another sensitive circumstance. Do not add free-text explanations. Family member count is an integer aggregate and must not generate individual member rows.

Do not collect or infer unnecessary age, date of birth, government ID, bank account, UPI PIN/OTP, personal financial hardship narrative, religion/caste attributes, health information or member-by-member details. Any proposed additional field requires documented purpose, necessity, alternative analysis, access map, notice and professional/privacy approval before collection.

## 4. Access and transfer

- Deny by default; enforce server-side permission and resource scope on every read, mutation, search, export and background task.
- Public endpoints use an explicit allowlist and never serialize family, HOF, contribution, receipt, grievance or private governance records.
- Encrypt confidential data in transit and at rest; keep encryption keys separate from the data and backups.
- Use individual accounts and MFA for privileged access; no shared credentials.
- Transfer confidential files only through an approved organization-controlled channel with recipient verification and access expiry where supported.
- Do not send sensitive records to personal email, public file links, chat, issue trackers, analytics or third-party AI services.
- Restrict exports; record purpose, actor, scope, recipient, time and approval. Review exported copies as separate data assets.

## 5. Development and test data

Use synthetic data only in source control, CI, screenshots, demos, issue reports and development environments. Synthetic names, phone numbers, IDs and transaction references must be clearly fictitious and must not accidentally route to real people or payment systems. Never clone production data into development. A production-to-test export is prohibited under this baseline.

## 6. Logs, audit and observability

Log security-relevant actor/action/target/time/request ID and a minimized reason. Do not log passwords, raw session tokens, MFA secrets, recovery codes, UPI credentials, full phone numbers, grievance narratives or full record payloads. Audit events are append-only at application level and access to them is itself audited. Logs are not assumed tamper-proof against host compromise.

## 7. Media and consent

HOF registry and contribution records must not use photographs. Identifiable event/directory photographs require explicit written or recorded consent and approval before publication. Avoid identifiable children by default; documented guardian consent is required if an exception is approved. Verified removal requests target removal from LJM-controlled active/public channels within 48 hours; do not promise third-party cache or recipient-copy removal. Follow PUBLIC_MEDIA_STANDARD.md.

## 8. Retention, correction and disposition

Retain records by default. GOV-09 durations are conditional inputs pending qualified CA/legal review and Committee acceptance. No deletion, masking, backup expiry, rotation or purge job is permitted under M0. Corrections must preserve history and use linked, auditable changes. Legal holds and disputes override routine disposition proposals. The data.retention.review permission is inventory/review only and cannot mutate records or backups.

## 9. Suspected disclosure or misuse

Report through a verified private organizational route and follow INCIDENT_RESPONSE_SOP.md. Preserve evidence, contain access, assess scope and obtain qualified advice on notification duties. Do not post personal data or incident evidence to GitHub.

## 10. Pre-collection acceptance checklist

- [ ] E06 field-by-field necessity/privacy accepted.
- [ ] E02 legal review completed and Committee disposition recorded.
- [ ] contribution_category defined neutrally or removed through valid change.
- [ ] Approved notice and correction route available in understandable languages.
- [ ] Exact role/resource access matrix and audit coverage verified.
- [ ] Encryption, key custody, export and backup controls tested.
- [ ] Incident reporting route verified and response owners appointed.
- [ ] Production environment and independent security gate accepted.

Until these conditions are met, use synthetic fixtures only. This standard is not proof of compliance or authorization to collect production information.
