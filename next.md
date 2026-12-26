# Durable checkpoint — LJM Platform

Updated: 2026-12-25 — owner-directed M0 decisions and M1 foundation alignment

## Repository and pull requests

Repository: https://github.com/Rofikali/LJM-Platform
Default branch: main
M0 branch: docs/m0-owner-decisions-followup
M1 branch: m1/engineering-foundation

- PR #12 — M0 owner-decision follow-up; merged into main as 477b5caaf1547fbe83e4008f669157c521a4bfc1.
- PR #13 — M1 engineering foundation; merged into docs/m0-owner-decisions-followup (not main) as f774275058c1ee97f629fd4c5fc4f5ace87509b7. It remains a specification-only branch baseline and has not been merged to main.
- PR #14 — current owner-submitted Governance & Operations Policy draft; open as a draft PR to main. It is NOT adopted and does not alter operative rules.
- Branch-protection/required-check configuration remains unverified. A read attempt was denied by GitHub integration permissions; do not claim protection is enabled.

## Owner-directed governance baseline (2026-12-25)

- Current President and Secretary have been identified by the owner. Their personal names, appointment evidence and contact details remain in a private restricted register and must not be committed to this public repository.
- Current Committee and office-holder authority continues until a successor Committee formally takes over. On succession, close the old authority period and record the new Committee/effective date; preserve historical approvals and audit links.
- Retain records by default. No automatic deletion or expiry. Deletion requires an explicit instruction by the Committee, Secretary or President, with authority, scope, reason and audit evidence recorded. Legal holds and mandatory retention duties block deletion. Prefer archive/restrict-access over deletion.
- Initial family registry is family-centric: HOF name, only necessary HOF details, and family-member count. Do not create a full member roster or Person-per-member records by default.
- No member/family login, public registration, member portal or public family directory.
- Only Superuser, Admin, Treasurer and explicitly permissioned Operator accounts may log in.
- Only Secretary and President may authorize organizational expenses; explicit scoped technical permission is also required. Whether either may approve alone or joint approval applies to some categories remains open.
- Decisions may be made by the Committee, a specifically designated team or an explicitly authorized person within documented delegation. Whole-Committee-reserved matters cannot be delegated away.
- Cash and UPI only; cheque workflows excluded.
- Qualified legal/accounting review is deferred to a later stage; it is not represented as completed.

## Existing financial and operational invariants

- Family is the contribution unit; baseline ₹100 per family per applicable month; calendar year January–December.
- Obligation history begins in the family's joining month; no earlier-month back-billing.
- Unpaid contributions carry forward indefinitely until paid or formally waived; no interest, late fee, compounding or penalty by default.
- Superuser approves contribution waivers/write-offs.
- Treasurer leads payment confirmation/reconciliation; payment reversals require separate Secretary/President approval and no self-approval.
- Secretary or President may issue, correct or void receipts with explicit permission and audit.
- Money is integer paise; payment and audit history are immutable through linked correction/reversal records.
- No real personal or financial data, private photographs, credentials, tokens, backups or production exports in Git.

## M1 scope and current evidence

M1 is a non-production engineering foundation. It may establish a reproducible toolchain, lint/typecheck/test/build CI, secret hygiene, synthetic fixtures and optional Docker development support. It does not authorize M2 domain persistence, M3 production identity, M4 real family data, M5 real payments, M7 destructive retention operations or M9 deployment.

Nuxt 4 / Vue 3 / strict TypeScript / Tailwind / Nitro / pnpm / Vitest / Playwright remain the selected direction. No C, C++, Rust or native modules.

The M0/M1 branches now align:
- AGENTS.md — privileged staff-only login; no authenticated members or member portal.
- docs/M0_DATA_FIELDS_SPEC.md — HOF name, only necessary HOF details and family-member count; no default individual roster.
- docs/M0_DECISION_REGISTER.md and docs/M0_OWNER_DECISIONS_FOLLOWUP.md — current Committee continuity, retain-by-default and deletion instruction authority.
- docs/M0_PERMISSION_MATRIX.md and docs/RBAC.md — HOF/family permissions, explicit team/person delegation and deletion authorization.
- docs/PUBLIC_WEBSITE_SPEC.md — public website and restricted staff console only; no member portal.
- docs/DATA_MODEL.md — no Person-per-member entity; adds Committee term and explicit delegation concepts.
- docs/ARCHITECTURE.md and docs/PRODUCT_SPEC.md — align product scope, governance and retention with owner direction.
- docs/RETENTION_SCHEDULE.md — no automatic deletion/expiry; explicit Committee/Secretary/President instruction and legal-hold checks.
- docs/PRIVACY.md — aligns data minimization and deletion authority with the same retain-by-default instruction rule.
- docs/ROADMAP.md, docs/API_SPEC.md, docs/JSON_STORAGE.md and docs/REPOSITORY_STRUCTURE.md — remove person-roster/member-portal assumptions.
- docs/M1_FOUNDATION_PLAN.md — records M1 constraints and acceptance criteria.
- README.md and next.md — corrected product description and durable checkpoint.

Current M1 work is still documentation/specification only. The available executor has Node.js 22.16.0, no pnpm installation and no outbound DNS/network access to github.com; cloning the repository failed at DNS resolution. Nuxt 4.7.1 requires Node.js ^22.22.3 or ^24.15.0 or >=26.0.0, so this runtime is below the supported range. No application package, frozen lockfile, full application CI or passing build has yet been verified. Continue in a network-enabled Node 24.22.2 (candidate) environment with an exact pnpm pin; do not fabricate a lockfile or mark M1 complete until install, lockfile, lint, format, typecheck, tests, build and CI evidence are present.

## Remaining formal M0 confirmations

1. Expense categories, monetary limits, budget authority, Committee-reserved thresholds and cash/UPI execution assignments.
2. Independent vs joint Secretary/President expense approval by category.
3. Delegation register and exact matters reserved to the Whole Committee.
4. Committee quorum, voting/tie/recusal, notice, minutes approval and electronic group-discussion evidence rules.
5. Full/partial reversal and emergency procedures; cash count and UPI reconciliation standards.
6. Official privacy/grievance designation and organization-controlled contact channel.
7. Final photo/guardian consent wording, approved publication channels and withdrawal/takedown operations.
8. Category-specific retention obligations, legal holds and backup expiry after qualified review.
9. Exact necessary HOF details, family-member count verification/change procedure and HOF succession/change evidence.
10. Qualified Indian legal/accounting review before live data, production financial operations or identifiable public media.
11. Branch protection and required-check configuration; current integration cannot verify it.

## Safety and release gates

- Keep actual office-holder identities, appointment instruments, private Committee minutes, consent evidence and contact details out of the public repository.
- Do not create individual family-member profiles by default.
- Do not enable automatic deletion or expiry.
- Do not collect real data or process live payments during M1.
- Do not deploy or merge stacked PR #13 before PR #12 and required checks.
- No milestone is complete without reproducible test evidence and updated checkpoint.


## 2026-12-26 — Owner-submitted Governance & Operations Policy draft

New source document: `docs/M0_GOVERNANCE_OPERATIONS_POLICY_DRAFT.md`.

Status: **Draft for Committee Ratification — NOT ADOPTED.** The owner's draft has been preserved and indexed. It contains concrete proposals for expense categories/limits, approval thresholds, role/delegation scopes, Committee notice/quorum/voting/minutes, reversal/refund/emergency procedures, grievance contact/SLA, photo consent/removal, HOF fields/verification and retention/backup schedules.

The following conflicts are explicitly recorded and remain unresolved:
- Existing expense-authority rule is Secretary/President only; draft proposes Treasurer/Cashier and Secretary+Treasurer authority for some expense classes.
- Existing reversal rule requires separate Secretary OR President approval; draft proposes dual Treasurer+Secretary approval.
- Category A monthly limit, Category B incident limits, ₹10,000 office-holder threshold and Category C Committee approval overlap and need one coherent approval matrix.
- Committee numeric rules, President tie-break edge cases and recusal/voting denominator require formal confirmation.
- Data & Tech Steward and Audit Sub-Committee need eligible account categories and exact least-privilege grants; no new Auditor login category is assumed.
- HOF Ward/Para/House, phone and contribution category fields remain proposed, not mandatory. Two Ward/Mahalla attestations must be reconciled with Secretary/President final verification.
- Grievance email is a placeholder and must not be published until verified. Three/15 working-day and 48-hour media removal targets are proposed.
- Eight-year ledger minimum, two-year contact masking and daily/monthly backup rotation require qualified review and Committee approval. No backup expiry is enabled.

Files updated on the M0 branch:
- `docs/M0_GOVERNANCE_OPERATIONS_POLICY_DRAFT.md`
- `docs/M0_DECISION_REGISTER.md`
- `docs/EXPENSE_WORKFLOW.md`
- `docs/COMMITTEE_DECISION_PROTOCOL.md`
- `docs/REVERSAL_WORKFLOW.md`
- `docs/RETENTION_SCHEDULE.md`
- `docs/M0_DATA_FIELDS_SPEC.md`
- `docs/M0_PERMISSION_MATRIX.md`
- `docs/RBAC.md`
- `docs/PRIVACY.md`
- `docs/PUBLIC_MEDIA_STANDARD.md`
- `docs/README.md`

No application code, role grants, numeric policy configuration, live data, backup expiry, production transactions or deployment were changed. Existing accepted owner decisions remain operative pending a valid Committee resolution and explicit owner confirmation where authority changes.


## Current GitHub state — 2026-12-26

- main: 477b5caaf1547fbe83e4008f669157c521a4bfc1 (PR #12 merge).
- PR #14: docs/m0-governance-policy-ratification-draft → main; draft for Committee ratification, documentation only.
- PR #13 is merged only into the old M0 working branch, not main. Do not assume M1 implementation or release completion from that merge.
