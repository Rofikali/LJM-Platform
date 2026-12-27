# Security, privacy and operational incident response SOP

**Status:** Proposed response design; not activated or tested.  
**Gate:** M0-E07 remains pending; no production system or incident channel is certified by this document.

## 1. Purpose

Provide a controlled response to suspected account compromise, unauthorized access, disclosure of family/financial information, lost device, malicious upload, data corruption, payment fraud, backup exposure, service outage or integrity failure.

This is an internal operational procedure. It does not replace legal advice, statutory notification duties, insurance terms, law-enforcement advice or the organization's grievance process.

## 2. Severity and initial triage

| Severity | Examples | Initial handling |
|---|---|---|
| SEV-1 Critical | Confirmed broad data exposure, privileged compromise, destructive integrity failure, active financial fraud | Immediate containment; notify authorized leadership; preserve evidence; independent response lead |
| SEV-2 High | Suspected unauthorized family/financial access, stolen privileged device, exposed backup, repeated access-control bypass | Prompt containment and scoped investigation |
| SEV-3 Moderate | Single-account suspicious activity, isolated failed control, limited service disruption without confirmed exposure | Investigate, monitor and remediate |
| SEV-4 Low | Informational alert, benign misconfiguration with no access or data impact | Track and correct through change control |

Severity is provisional and must be raised when scope or impact is uncertain. Do not delay containment while debating classification.

## 3. Response phases

### Detect and report
Record incident ID, discovery time, reporter role, affected system/build, observed indicators, initial scope and immediate safety concern. Use a verified private channel. Do not put personal data, secrets, screenshots or complaint content in GitHub issues.

### Triage and assign
Designate an incident lead who is not implicated in the suspected event. Identify technical, organizational, privacy and financial decision-makers. Record conflicts and recusals. If the Secretary is implicated, route through the President or an independent Committee-designated person.

### Contain
Depending on evidence and authority: suspend affected accounts, revoke sessions/tokens, disable affected routes or integrations, isolate a host, stop writes, suspend exports or publication, and preserve the last known-good state. Do not destroy evidence or perform unapproved data deletion. Payment/financial activity may be paused to prevent further harm.

### Preserve evidence
Preserve relevant audit events, access logs, timestamps, build/deployment identifiers, configuration snapshots and forensic copies in restricted storage. Record chain of custody, collector, time, hash/checksum and every transfer. Avoid collecting unrelated personal data.

### Investigate
Establish timeline, entry path, affected records, identities/roles, data types, confidentiality/integrity/availability impact, persistence, lateral movement, payment impact and control failures. Distinguish confirmed facts from hypotheses. Never invent a root cause.

### Eradicate and recover
Remove unauthorized access, rotate affected secrets, patch the defect, restore from a verified clean backup where required, validate schema/control totals and run security tests. Restore service only with authorized owner approval and a documented rollback plan.

### Notify and remediate
Qualified legal/privacy review determines applicable notification obligations, recipients, timing and content. Do not make unsupported claims that notification is or is not legally required. Provide affected persons accurate, minimal information through an approved channel when authorized.

### Close and learn
Document root cause, impact, evidence, actions, costs, residual risks, notification decisions, control improvements, owner and due dates. An independent reviewer verifies high-severity remediation. Feed lessons into threat model, test strategy, training and change controls.

## 4. Decision and communications controls

- No single technical operator may unilaterally conceal a material incident or erase its evidence.
- Public statements require authorized organizational approval and must avoid exposing affected persons.
- Do not promise that third-party caches, recipients or copies have been erased.
- Preserve financial originals; use approved linked adjustments for corrections.
- Grievances are routed under the separate Grievance Operations SOP; incident response must not expose complaint identities.
- Record legal-hold instructions from qualified counsel and preserve relevant material.

## 5. Minimum incident record

Incident ID; severity; discovery/report/containment times; reporter and incident-lead role IDs; affected service/build; systems and data categories; confirmed facts vs hypotheses; scope; containment decisions and authority; evidence inventory and hashes; chain of custody; privacy/legal assessment reference; communications approvals; remediation tasks; recovery test results; residual risk; closure reviewer and date.

Store full records in restricted organizational storage. Repository status may contain only a redacted incident ID, severity, affected component category, state and non-sensitive remediation reference.

## 6. Readiness drill

Before production, conduct a tabletop exercise using synthetic data for:
- privileged account compromise;
- mistaken public exposure of a family record;
- lost device or exposed backup;
- suspected duplicate/fraudulent UPI entry;
- corrupted JSON/failed write and restore;
- grievance complaint involving a custodian.

Record participants by role, injects, decisions, time-to-containment, missed controls, corrective actions and retest. A tabletop is not a substitute for technical penetration testing or restore verification.

## 7. Activation gate

Before production, approve incident roles and contact tree privately, verify secure reporting routes, train custodians, test session revocation and backup recovery, and obtain independent review. No contact details or real incident examples belong in this repository. This SOP is not evidence of an operationally ready incident response capability.
