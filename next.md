# Durable checkpoint — LJM Platform

Updated: 2026-12-25

## Repository

https://github.com/Rofikali/LJM-Platform  
Default branch: main  
Current documentation branch: docs/privileged-only-login

## Verified repository state before this checkpoint update

- Documentation baseline PR #1 merged.
- Public website/design reference PR #3 merged.
- M0 decision register PR #4 merged.
- Joining-month decision PR #5 merged.
- Owner authority and role separation PR #6 merged.
- Default no-penalty arrears decision PR #7 merged.
- Least-privilege/privacy visibility PR #8 merged.
- PR #9 merged; it contains privileged-only authentication and the initial governance/privacy documentation baseline.
- A follow-up PR is being prepared for the owner-confirmed Secretary/President office-holder mapping; personal names remain excluded from the public repository.
- No application implementation, production member data or deployment exists.

## Owner-approved decisions

- Family is the contribution unit; ₹100 per family per applicable month; January–December calendar year.
- A family joining in a month begins owing from that month; no earlier-month back-billing.
- Unpaid contributions carry forward indefinitely until paid or formally waived; no interest, late fee, compounding or penalty by default.
- Owner is initial primary system administrator and accountable data owner.
- Only superuser, admin, treasurer and permissioned operator accounts may log in; no member/family/viewer/auditor/public-user login or public registration.
- Superuser approves contribution waivers/write-offs.
- Secretary or President verifies family/person information before authoritative creation/change.
- Treasurer leads contribution payment confirmation and reconciliation; Secretary or President are principal oversight authorities.
- Payment reversals require separate approval by Secretary or President; no self-approval.
- Secretary or President may independently issue, correct and void receipts.
- Secretary or President are designated authorities for daily-expense oversight, cheque signing and bill-payment authorization, subject to formal committee resolutions and the actual bank mandate.
- Whole Committee approval is required for contribution-rate changes; quorum and voting threshold apply, but numeric values and procedure are not yet recorded.
- Appointments may be by election, hiring or Board/Whole Committee appointment, as appropriate to governing rules.
- Annual retention review is required; no automatic annual deletion. Permanent deletion may be approved by Whole Committee or Secretary/President within formal delegation; exact periods remain open.
- Secretary, President or a specifically designated person may serve as privacy/grievance contact.
- Secretary or President has final approval authority for public photographs, with documented consent/permission and removal controls.
- Permissioned operators are limited to accounting-related work for the current phase.
- Public site is anonymously browseable for approved public content only.

## Private appointment information

The owner has identified the current office-holders for the private appointment register: Secretary and President. Their personal names are intentionally excluded from this public repository. Appointment route, supporting instrument, term/effective dates and exact permissions still need private documentation. Do not infer cheque-signing or application permissions from office title alone.

## Remaining M0 details

1. Confirm role/office mapping, term and exact permissions for each appointed person in the private register.
2. Document expense preparer/recorder/reviewer, approval limits, bill-payment execution, current bank signatory mandate and cheque-signature combinations.
3. Define partial/full reversal and emergency procedures.
4. Record numeric Whole Committee quorum, voting threshold, notice and minute/evidence rules.
5. Approve retention periods by category, legal holds, backup expiry and exact deletion delegation after legal/accounting review.
6. Designate the privacy/grievance contact and establish the official organization-controlled channel.
7. Finalize photo consent wording, subject/guardian verification, permitted channels, withdrawal and removal procedure.
8. Confirm minimum family/person fields and verification procedure.
9. Obtain qualified Indian legal/accounting review before live data collection.

## Architecture baseline

- Nuxt 4, Vue 3, TypeScript, Tailwind, Nitro; Vitest + Playwright.
- Modular monolith with domain/application/adapter/infrastructure boundaries.
- Server-side JSON is prototype-only; SQLite is required before production multi-admin financial writes.
- Synthetic fixtures only until privacy, access, backup/restore and security gates pass.

## Next actions

1. Review the follow-up office-holder mapping documentation PR and its checks; do not force merge or bypass safeguards.
2. Keep appointment names, private contact details, consent evidence and confidential committee minutes outside the public repository.
3. Complete the remaining M0 details above and obtain qualified Indian legal/accounting review.
4. Do not import member data, collect identifiable photographs or deploy production financial workflows until M0 and later release gates pass.

## Safety

Never commit PII, photos, payments, secrets or backups. Never deploy multi-instance JSON storage. Never claim milestone completion without evidence.
