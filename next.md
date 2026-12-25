# Durable checkpoint — LJM Platform

Updated: 2026-12-25

## Repository
https://github.com/Rofikali/LJM-Platform
Default branch: main
Current documentation branch: docs/privileged-only-login

## Verified repository state
- Documentation baseline PR #1 merged.
- Public website/design reference PR #3 merged.
- M0 decision register PR #4 merged.
- Joining-month decision PR #5 merged.
- Owner authority and role separation PR #6 merged.
- Default no-penalty arrears decision PR #7 merged.
- Least-privilege/privacy visibility PR #8 merged.
- PR #9 is open and contains privileged-only authentication plus the latest governance/privacy documentation changes; review and merge remain pending.
- No application implementation, production member data or deployment exists.

## Owner-approved decisions
- Family is the contribution unit; ₹100 per family per applicable month; January–December calendar year.
- A family joining in a month begins owing from that month; no earlier-month back-billing.
- Unpaid contributions carry forward indefinitely until paid or formally waived; no interest, late fee, compounding or penalty by default.
- Owner is initial primary system administrator and accountable data owner.
- Only superuser, admin, treasurer and permissioned operator accounts may log in; no member/family/viewer/auditor/public-user login or public registration.
- Superuser approves contribution waivers/write-offs.
- Secretary or President verifies family/person information before authoritative creation/change.
- Treasurer leads payment confirmation and reconciliation; Secretary or President are principal oversight authorities.
- Secretary or President issue, correct and void receipts.
- Whole Committee approval is required for contribution-rate changes.
- Permissioned operators are limited to accounting-related work for the current phase.
- Annual retention review is required; no automatic annual deletion. End-user restore is deferred.
- Public site is anonymously browseable for approved public content only.

## Recommended controls / still requiring confirmation
- Treasurer initiates payment reversal; a distinct Secretary or President approves. Final dual-control details remain open.
- Named Treasurer/operator appointments and exact permissions/scopes must be recorded privately.
- Receipt independent/dual approval details remain open.
- Whole Committee quorum, voting threshold and evidence format remain open.
- Secretary is recommended as first-line privacy/grievance contact; President as escalation. Official contact details must be created and approved by LJM.
- Committee approval is recommended for identifiable public media; Secretary maintains approval/consent and removal register.
- Public media consent workflow and exact content allowlist require confirmation.
- Category-specific retention periods, deletion approver, legal holds and accounting/legal recordkeeping review remain open.

## Architecture baseline
- Nuxt 4, Vue 3, TypeScript, Tailwind, Nitro; Vitest + Playwright.
- Modular monolith with domain/application/adapter/infrastructure boundaries.
- Server-side JSON is prototype-only; SQLite is required before production multi-admin financial writes.
- Synthetic fixtures only until privacy, access, backup/restore and security gates pass.

## Next actions
1. Review PR #9 diff, conflicts and checks; do not force merge or bypass safeguards.
2. Confirm named appointments, payment reversal/receipt details, committee process, privacy contact and media policy.
3. Obtain qualified Indian legal/accounting review for privacy notice, record retention and publication policy before real data collection.
4. Do not import member data, collect identifiable photographs or deploy production financial workflows until M0 and later release gates pass.

## Safety
Never commit PII, photos, payments, secrets or backups. Never deploy multi-instance JSON storage. Never claim milestone completion without evidence.
