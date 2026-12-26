# Durable checkpoint — LJM Platform

Updated: 2026-12-26 — Phase A ratification package prepared; awaiting signed Committee resolution

## Repository and pull requests

Repository: https://github.com/Rofikali/LJM-Platform  
Default branch: main  
M0 governance branch: docs/m0-governance-policy-ratification-draft  
M1 foundation branch: m1/engineering-foundation

- PR #12 — M0 owner-decision follow-up; merged into main as 477b5caaf1547fbe83e4008f669157c521a4bfc1.
- PR #13 — M1 engineering foundation; merged into the old M0 working branch, not main. Specification-only; not evidence of implemented application.
- PR #14 — governance and operations policy draft; merged into main as 68b4a8fd652e2b3cf00a7654fc13686f58c742c6. Merge is documentation-only and is not Committee ratification.
- PR #15 — Committee ratification package; open, unmerged, DRAFT. Keep draft until official Committee resolution values are populated. https://github.com/Rofikali/LJM-Platform/pull/15
- PR #15 current head before Phase A edits: dca5719efa49c1b5f4dea1fa73d7ea8c8de1f704. Refresh GitHub head/CI evidence after this package update.
- Branch protection/required-check configuration remains unverified.

## Phase A deliverables

- docs/M0_COMMITTEE_RATIFICATION_DECISION_WORKSHEET.md — expanded into nine structured decisions with exact proposed values, conflicts, approval fields and [COMMITTEE_DECISION_PENDING] placeholders.
- docs/COMMITTEE_RATIFICATION_SHEET.md — printable Committee decision/sign-off sheet. Signed copy and confidential evidence must remain offline/restricted, not in public Git.
- docs/M0_DECISION_REGISTER.md — nine GOV-01…GOV-09 entries, all pending, cross-referenced to owner-approved baseline and M0 exit gate.
- docs/README.md — indexes the printable sheet and ratification worksheet.
- next.md — this durable checkpoint.

The proposed values are presented as proposals only. No new authority, permission, data collection, financial execution or retention behavior is active.

## Nine pending Committee decisions

1. GOV-01 Expense categories: A up to ₹5,000/month (proposed Treasurer authority); B ₹5,001–₹25,000 (proposed Secretary+Treasurer joint); C above ₹25,000 (Executive Committee majority resolution). Define Category A aggregate/per-category and anti-splitting.
2. GOV-02 President/Secretary matrix: up to ₹10,000 President OR Secretary plus Treasurer countersign; above ₹10,000 joint; vendor contracts/welfare joint; conflict-of-interest prohibition and recusal.
3. GOV-03 Delegation: President, Secretary, Treasurer, Data_Tech_Steward, Audit_SubCommittee (two read-only members); private/offline identities; exact permission keys/scopes/terms/revocation.
4. GOV-04 Committee procedure: 7-day regular notice, 24-hour emergency notice, proposed 50%+1 quorum, simple majority, President casting vote, minutes drafted within 48 hours and confirmed next meeting. Denominator, rounding, abstentions/recusals and remote evidence must be explicit.
5. GOV-05 Reversals/refunds/emergency: append-only linked REVERSAL/ADJUSTMENT; proposed Treasurer+Secretary dual sign-off; original-source refund within 7 working days; emergency up to ₹25,000 jointly authorized by President+Secretary, logged within 24 hours as EMERGENCY_OVERRIDE and ratified next meeting.
6. GOV-06 Privacy/grievance: Secretary as Grievance Officer; email placeholder not to be published until verified; secure Masjid Office drop-box proposed Fridays post-Jumu’ah; 3-working-day acknowledgement and 15-working-day target resolution.
7. GOV-07 Photos: no registry/contribution photos by default; explicit written/recorded consent; removal target within 48 hours for LJM-controlled channels; no third-party removal guarantee.
8. GOV-08 HOF: proposed whitelist hof_full_name, family_id, ward_or_para, primary_phone, family_member_count integer, contribution_category; two local representatives for jurisdiction/uniqueness and annual pre-Ramadan count review; Secretary/President final verification under current baseline.
9. GOV-09 Retention: proposed 8 financial years ledger, inactive HOF archive/contact masking after 2 years, daily backup 30 days, monthly 12 months, annual audited snapshot 8 years. Qualified Indian CA/legal review required; all automated expiry/masking disabled.

## Critical conflicts and operative baseline

- Expense authority currently accepted: only Secretary and President may authorize organizational expenses. Proposed Treasurer approval in GOV-01 changes this and requires explicit owner confirmation in addition to Committee ratification.
- Reversal authority currently accepted: separate approval by Secretary OR President, no self-approval. Proposed Treasurer+Secretary dual sign-off changes this and requires explicit owner confirmation.
- HOF accepted baseline: HOF name, necessary details, aggregate family-member count only; no individual dependent roster. Optional phone/location/category fields require explicit necessity and privacy review.
- Retention accepted baseline: retain by default; no automatic deletion/expiry. Backup expiry and 2-year masking remain disabled pending qualified review and explicit approval.
- Existing login categories remain Superuser, Admin, Treasurer and explicitly permissioned Operator. No new Auditor category; no shared accounts.
- No member login, member portal, individual dependent registry or public family roster.

## M0 owner-approved contribution and finance baseline

- Family is contribution unit; ₹100 per family per applicable month; Jan–Dec calendar year.
- Obligation starts in joining month; no earlier-month back-billing; unpaid contributions carry forward indefinitely until paid or formally waived.
- No interest, late fee, compounding or penalty by default; Superuser approves waivers/write-offs.
- Cash and UPI only; cheque workflow excluded.
- Confirmed payments immutable; corrections via linked reversal/adjustment with audit.
- No live payment execution or production financial workflow is authorized.

## Gate status

- M0 formal closure: BLOCKED — all nine Committee decisions and evidence pending.
- M1 implementation: NOT STARTED / NOT VERIFIED. Do not scaffold production-facing RBAC/ledger features before M0 closure.
- Production HOF data/payments: NOT AUTHORIZED.
- Elevated RBAC roles: NOT GRANTED.
- Automatic deletion: DISABLED.
- Contact masking: DISABLED.
- Automated backup expiry/rotation: DISABLED.
- Live deployment flags/payment gateway: DISABLED.

## Phase A stop condition

Stop after the Phase A ratification package is prepared. Wait for the owner to provide the signed Committee resolution or an appropriately redacted extract containing exact adopted values, resolution ID, effective date, quorum/vote evidence reference and owner confirmations for changes to previously accepted decisions. Do not infer or fill in decisions.

## Phase B — only after signed resolution is supplied

Update the decision register, governance policy, permission matrix, expense/reversal workflows, privacy/media and retention specs with exact ratified wording. Resolve every placeholder, verify the signed evidence privately, obtain explicit owner confirmation where required, then update PR #15 and mark ready for review. M0 is complete only after every exit gate is evidenced.

## Phase C — only after M0 formal closure

Prepare non-production M1 scaffold using Nuxt 4, Vue 3, strict TypeScript, Tailwind, Nitro, exact pnpm version and frozen lockfile; modular monolith; server-side authorization; HOF strict whitelist; append-only ledger; Vitest and Playwright synthetic tests. No production flags, payment gateways, automated backup expiry or hard-delete endpoints. Deployment/security/legal gates remain false until later approvals.
