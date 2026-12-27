# M2 identity and session threat model

**Status:** Initial design threat model. It is not an independent security assessment. Revalidate threats and mitigations against the selected provider and deployed configuration.

## Assets

- Individual staff identity and account lifecycle.
- Appointment and delegation evidence.
- Permission grants and resource scopes.
- Authentication factors, recovery mechanisms and sessions.
- HOF, contribution, expense, receipt and audit information.
- Integrity of governance and financial approval records.

## Trust boundaries

1. External identity provider to Nuxt/Nitro server.
2. Browser to server session boundary.
3. Staff account administration to organizational appointment/delegation authority.
4. Permission registry to domain operations.
5. Application audit stream to restricted audit custodians.
6. Public website to private staff console and APIs.

## Threat register

| Threat | Example failure | Required controls |
|---|---|---|
| Account takeover | Phished password or stolen session | MFA/passkeys, secure cookies, session rotation/revocation, anomaly detection |
| Recovery abuse | Attacker convinces operator to reset a privileged account | Dual-control recovery, verified offline authority, notification, cooldown for sensitive changes |
| Privilege escalation | Admin grants self Treasurer permissions | No self-grant, independent grant review, exact grant scope, append-only audit |
| Stale appointment | Former office-holder retains access | Expiry, periodic review, immediate suspension/revocation, session invalidation |
| Confused deputy | Client submits another actor ID or role | Server-derived principal; ignore caller-supplied identity/role/grant claims |
| IDOR/resource escape | Valid grant reused against another family/resource | Exact server-side scope check on every read, write, export and background job |
| Session fixation/replay | Old session survives login or privilege change | Rotate session identifiers; bounded session lifetime; server-side revocation |
| CSRF | Browser silently submits privileged mutation | SameSite cookie policy, anti-CSRF token/origin validation |
| Brute force/credential stuffing | Repeated login attempts | Provider and application rate limits, risk detection, alerting |
| Audit tampering | Privileged actor alters own grant history | Append-only audit, restricted audit access, independent review and integrity verification |
| MFA downgrade | Recovery fallback bypasses stronger MFA | Explicit assurance levels, audited fallback, step-up for sensitive actions |
| Shared credentials | Multiple office-holders use one account | Individual accounts only; prohibit shared logins and record accountable actor |

## Abuse cases requiring automated tests

- anonymous request to every private route;
- inactive, suspended, expired and revoked account attempting access;
- eligible account category without a grant;
- exact permission but wrong resource scope;
- stale appointment or expired delegation;
- grantor attempting to grant themselves or approve their own grant;
- same person represented by multiple role labels to bypass maker-checker;
- revoked grant while a session remains open;
- account suspension while a session remains open;
- CSRF attempt against a state-changing request;
- recovery flow attempting to downgrade MFA;
- public endpoint returning HOF, payment, grievance or audit fields.

## Mandatory implementation gates

No provider or session code is production-ready until provider configuration, callback/redirect validation, issuer/audience checks, session revocation, MFA enrollment/recovery, CSRF protections, rate limits, account lifecycle synchronization, audit integrity and resource authorization have been independently reviewed. Critical/high findings must be remediated before production. M1's owner-authorized merge is not an independent security review.
