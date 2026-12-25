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
- Least-privilege / privacy visibility PR #8 merged.
- This branch records the owner's additional privileged-only authentication decision; PR review/merge remains pending.
- No application implementation, production member data, or deployment exists.

## Owner-approved decisions
- Family is the contribution unit; ₹100 per family per applicable month; calendar-year cycle January–December.
- A family joining in a month begins owing from that month; no earlier-month back-billing.
- Unpaid contributions carry forward indefinitely until paid or formally waived; no interest, late fee, compounding or penalty by default.
- Owner is initial primary system administrator and accountable data owner; may appoint admins, treasurers and permissioned operators.
- System administration and financial authority are separate permission domains.
- **Only superuser, admin, treasurer and permissioned operator accounts may log in.**
- No member, family, family-admin, viewer, auditor or public-user login; no public self-registration or member portal.
- Public website pages remain anonymously browseable for approved public content only.
- Every authenticated action requires exact server-enforced permission and resource scope.

## Architecture baseline
- Nuxt 4, Vue 3, TypeScript, Tailwind, Nitro; Vitest + Playwright.
- Modular monolith with domain/application/adapter/infrastructure boundaries.
- Server-side JSON is prototype-only; SQLite is required before production multi-admin financial writes.
- Synthetic fixtures only until privacy, access, backup/restore and security gates pass.

## Remaining M0 decisions
- Waiver/write-off authority and workflow.
- Internal family/person record verification and minimum required fields.
- Treasurer/permissioned operator appointments and exact scopes.
- Payment confirmation and evidence requirements.
- Reversal authority, reason codes and dual approval.
- Receipt numbering, issue/correction/void authority.
- Contribution-rate change approval and effective-date policy.
- Retention/deletion schedule for profile, financial, audit, session, media and backup data.
- Privacy/grievance contact, notice and incident escalation.
- Exact public content/media approval and personal-data publication allowlist/consent process.
- Optional penalty mode remains disabled unless separately approved with a complete lawful policy.

## Next actions
1. Review and merge the privileged-only authentication documentation PR only after diff and checks review.
2. Continue M0 decisions; do not treat proposed defaults as approved policy.
3. Do not begin live financial workflows, import real member data, collect photographs or deploy until M0 and later release gates pass.
4. M1 may establish the application skeleton and CI only after M0 exit criteria are satisfied, using synthetic data.

## Safety
Never commit PII, photos, payments, secrets or backups. Never deploy multi-instance JSON storage. Never claim milestone completion without evidence.
