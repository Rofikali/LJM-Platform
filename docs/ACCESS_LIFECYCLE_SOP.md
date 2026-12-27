# Access lifecycle operating procedure

**Status:** Proposed operational control; not activated.  
**Gate:** M0 remains OPEN. This procedure does not appoint people, create accounts, grant permissions or authorize production access.

## 1. Purpose and scope

Define the controlled lifecycle for privileged accounts and individual permission grants. Applies to Superuser, Admin, Treasurer and explicitly permissioned Operator accounts. It does not create member, family, public, Viewer or Auditor login categories.

Organizational appointment, delegation and technical permission are separate records. A job title, Committee role, successful login or system-administrator status is not sufficient authority for a financial action.

## 2. Required authorities

Before an account or grant is activated, the restricted evidence package must establish:
- verified identity of one natural person and a unique individual account;
- current appointment/engagement or explicit delegation, including its source, scope and effective period;
- the exact permission key and resource scope;
- grantor authority and the approval required by the permission matrix;
- conflict-of-interest declaration where relevant;
- MFA enrollment, recovery custody and tested offboarding path;
- a review/expiry date and a named accountable owner.

Keep identity documents, names, signatures, appointment instruments and private evidence references in restricted offline storage. The repository records role IDs, evidence IDs and redacted status only.

## 3. Lifecycle

### Request
The requester states the business purpose, requested permission keys, resource scope, duration, operational need and proposed account category. No wildcard scope is accepted by default.

### Verify
The designated organizational verifier checks the appointment/delegation instrument, term, restrictions, conflict declaration and evidence authenticity. The technical steward independently checks whether the proposed permission exists and is least-privilege. Any mismatch is BLOCKED.

### Approve
The authorized grantor approves the exact person, permission key, resource scope, reason and effective period. Committee-reserved matters require the documented Committee decision as an additional gate. The application grant is a separate recorded action.

### Provision
A designated administrator creates a unique account, enrolls MFA, records recovery custody, grants only the approved permission and runs a positive and negative access test. The person receiving the grant must not approve their own grant.

### Review
Review grants at each role/Committee succession, delegation change, material scope change, security incident and scheduled review date. Confirm continued necessity and authority; do not silently renew expired authority.

### Suspend and revoke
Suspend immediately when compromise is suspected, appointment authority ends, a person leaves the assigned function, or a credible conflict/abuse concern requires containment. Revoke sessions and tokens, rotate affected secrets, remove grants, recover organizational devices/materials and record the action. Preserve audit evidence.

### Offboard
Verify all account access, recovery methods, API credentials, devices, exports and physical records are returned or disabled. A second authorized person verifies completion. Retain the offboarding evidence under the approved records schedule; do not destroy source records under M0.

## 4. Mandatory separation-of-duty rules

- No self-provisioning, self-elevation or self-approval.
- System administration does not imply financial permissions.
- Treasurer authority is limited to the ratified expense and payment rules; Category A approval remains subject to the monthly aggregate cap and approved annual budget.
- President/Secretary/Committee authority must match the ratified approval tier; software roles do not override it.
- A reversal requester cannot approve their own reversal.
- A receipt correction/void requires the authorized office-holder and explicit permission.
- Waiver/write-off approval remains a distinct Superuser organizational authority and must be supported by the required decision evidence.
- No delete, masking, expiry or backup-disposition permission is available under M0.

## 5. Minimum grant audit record

Record grant ID, subject account ID, account category, permission key, resource scope, grantor account, organizational authority/evidence ID, reason, effective-from, expiry/review date, approval evidence ID, MFA status (not secrets), positive/negative test references, status, revocation actor/time/reason and audit event ID.

Never record passwords, MFA seeds, recovery codes, session tokens, personal identity-document numbers or private contact details in GitHub or ordinary application logs.

## 6. Access review checklist

- [ ] Individual identity and unique account verified.
- [ ] Current appointment/delegation and term verified.
- [ ] Exact permission key and resource scope documented.
- [ ] Grantor authority and separate approval evidenced.
- [ ] Conflict-of-interest check completed.
- [ ] MFA and recovery controls tested.
- [ ] Positive and negative authorization tests passed.
- [ ] Review date and accountable owner assigned.
- [ ] Offboarding and emergency suspension tested.
- [ ] Restricted evidence stored outside GitHub.

## 7. Acceptance and activation boundary

This SOP is a design aid, not evidence that any current account is correctly provisioned. M0-E03 remains pending until actual private instruments and proposed grants are inspected and accepted. No account or permission may be activated solely because this document exists. Production access requires the separate milestone and Committee release decisions.
