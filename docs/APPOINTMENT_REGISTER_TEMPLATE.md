# Private appointment and access register — template

This is a blank template specification. Do not place actual personal names, contact details, appointment instruments or confidential minutes in the public repository. The live register must be held in access-restricted organizational storage.

## Appointment record

| Field | Required content |
|---|---|
| Appointment ID | Non-identifying unique reference |
| Person reference | Link to private person record; no public name |
| Office/engagement | Secretary, President, Treasurer, Admin, Permissioned Operator or other formally defined role |
| Appointment route | Election, hiring, Board/Whole Committee appointment, or other route allowed by governing rules |
| Appointing authority | Authority and decision reference |
| Evidence | Resolution, election result, contract or appointment letter reference |
| Effective from | Start date |
| Effective until | End date or term; explicitly mark if not specified |
| Responsibilities | Organizational duties |
| Delegation | Limits and reserved matters |
| System account | Eligible account ID, if any |
| Permission grants | Exact keys, scope, grantor, reason and expiry/review date |
| Financial authority | Categories, amount limits and approval/execution boundary, if formally approved |
| Conflicts/recusal | Applicable restrictions |
| Status | Proposed, active, suspended, expired, revoked |
| Revocation | Actor, date, reason and evidence |
| Review | Next review date and reviewer |

## Appointment rules

- The appointment route must be valid under the organization's governing rules.
- A job title or office does not automatically grant a login or permission.
- Only superuser, admin, treasurer and permissioned operator account categories may log in.
- Secretary/President office-holders need an eligible account and explicit technical grants to perform software actions.
- Permissioned operators remain accounting-only for the current phase.
- Keep system administration separate from financial authority.
- Review grants when the appointment changes, ends or is revoked.
- Revoke access promptly when authority expires or risk requires suspension.
- Never share accounts or credentials.

## Provisional recommended fields

The owner requested a baseline that can be revised later. The field list above is a recommendation, not an approved bylaws amendment or a statement that any appointment instrument currently exists.
