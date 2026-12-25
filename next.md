# Durable checkpoint — LJM Platform

Updated: 2026-12-25

## Repository
https://github.com/Rofikali/LJM-Platform
Default branch: main
Documentation branch: docs/architecture-and-roadmap

## Verified bootstrap
- Repository was empty when inspected.
- Initial README commit on main: ceb4c2529aecfd36adc926a41ffe8284dd8cc8d1.
- Documentation branch created from that commit.
- Documentation baseline is being prepared; verify PR/CI before considering it merged.
- No application code or production data exists.

## Locked product decisions
- One monthly contribution obligation per family.
- Initial rate ₹100/month (10,000 paise); constant-rate annual baseline ₹1,200.
- January–December calendar cycle.
- Persons belong to families; login users are separate identities.
- Access: administrators and authenticated members.
- Prototype persistence: server-side JSON via repository abstraction.
- SQLite required before production multi-admin financial writes.
- Nuxt 4, Vue 3, TypeScript, Tailwind, Nitro; Vitest + Playwright.

## Next actions
1. Review and merge documentation PR only after content and CI checks.
2. Complete M0 governance decisions: joining-month rule, arrears/waivers, payment reversal/receipt void authority, family invitations, contribution changes, retention, data owner and privacy notice.
3. Record approved decisions in ADRs.
4. Start M1 foundation only after M0 gate.
5. Use synthetic fixtures until access control, backup/restore and security gates pass.

## Open policy questions
- New family owes from joining month, next month, or full year?
- Arrears carry forward, waive, or adjust under what authority?
- Who may invite additional family accounts?
- Who records, confirms, reverses payments and voids receipts?
- Is dual approval required for reversal/role elevation?
- How are contribution rate changes approved and dated?
- What retention schedule and privacy contact are approved?

## Safety
Never commit PII, photos, payments, secrets, or backups. Never deploy multi-instance JSON storage. Never claim milestone completion without evidence.
