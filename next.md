# Durable checkpoint — LJM Platform

Updated: 2026-12-26 — Phase B governance reconciliation committed to PR #15 branch; M0 formal closure remains open.

## Repository and PR

Repository: https://github.com/Rofikali/LJM-Platform  
Default branch: main  
M0 governance branch: docs/m0-governance-policy-ratification-draft  
PR #15: https://github.com/Rofikali/LJM-Platform/pull/15

PR #15 contains the M0 governance/rule documentation. Phase B updates record Committee resolution `LJM-RES-2026-12-26`, effective 2026-12-26, and explicit owner confirmations. Do not merge until required CI, review and governance gates pass. No permission grant or production feature is activated by this documentation update.

## Ratification evidence (redacted)

- Owner reports signed original resolution, attendance and private minutes are stored in the restricted offline Masjid register and excluded from GitHub.
- Resolution/effective date: 2026-12-26.
- Quorum: owner reports satisfied; 150 present. Exact Executive Committee denominator and vote tally remain private; public summary states adoption by majority.
- All nine GOV decisions are adopted. The detailed hybrid expense matrix and standard reversal Option 1 owner confirmation control over less-specific proposal wording.

## Adopted governance decisions

1. **GOV-01/GOV-02 — Expense authority:** Category A routine/utilities ≤₹5,000 aggregate/month within Committee-approved annual budget: Treasurer may independently approve. ₹5,001–₹10,000: President OR Secretary approval plus Treasurer countersign. ₹10,001–₹25,000: joint President AND Secretary approval plus Treasurer verification. Above ₹25,000: formal Committee resolution. No invoice/commitment splitting. Conflict-of-interest prohibition applies to all roles.
2. **GOV-03 — Delegation:** Role IDs only: President, Secretary, Treasurer, Data_Tech_Steward, Audit_SubCommittee (two read-only members). Treasurer records contributions/expenses, approves Category A only, executes separately approved original-source refunds within 7 working days; no unilateral approval above ₹5,000, emergency override or own reversal. No Auditor login category/shared account/automatic grant.
3. **GOV-04 — Committee procedure:** 7-day regular notice; 24-hour emergency notice; quorum ≥50%+1 of total Executive Committee membership; simple majority of members present and entitled to vote; President casting vote on tie; minutes drafted within 48 hours and confirmed next meeting.
4. **GOV-05 — Reversals/refunds/emergency:** append-only linked REVERSAL/ADJUSTMENT; separate approval by President OR Secretary, no self-approval; Treasurer records adjustment and may execute approved refund to original source within 7 working days. Emergency expense ≤₹25,000 per incident jointly authorized by President+Secretary, logged within 24 hours as EMERGENCY_OVERRIDE and submitted to next Committee meeting for ratification.
5. **GOV-06 — Grievance:** Secretary is Grievance Officer; 3-working-day acknowledgement and 15-working-day resolution target; official email not published/used until mailbox ownership, access, monitoring and recovery verified; physical desk custody/privacy verification required.
6. **GOV-07 — Photos:** no photos for HOF/contributions; explicit written/recorded consent for identifiable event/directory photos; remove from LJM-controlled channels within 48 hours after verified request; no third-party cache/copy guarantee.
7. **GOV-08 — HOF:** strict whitelist `hof_full_name`, `family_id`, `ward_or_para`, `primary_phone`, integer `family_member_count`, `contribution_category`; two Mahalla/Ward reps verify onboarding jurisdiction/uniqueness and annual pre-Ramadan count; Secretary/President final verifier; no dependent roster.
8. **GOV-09 — Retention:** 8 financial years ledger baseline; inactive/archived HOF contact masking after 2 years; encrypted daily backups 30 days, monthly 12 months, annual audited snapshot 8 years. All subject to qualified Indian CA/legal review; eight years is not a universal legal claim. Automated record deletion, contact masking and backup expiry remain DISABLED.

## Phase B files updated

- `docs/M0_DECISION_REGISTER.md` — adopted GOV-01…GOV-09, owner confirmations and open closure gates.
- `docs/M0_COMMITTEE_RATIFICATION_DECISION_WORKSHEET.md` — converted to redacted adopted decision record.
- `docs/COMMITTEE_RATIFICATION_SHEET.md` — redacted adoption record; no PII.
- `docs/M0_PERMISSION_MATRIX.md` — ratified authority policy, no technical grants.
- `docs/EXPENSE_WORKFLOW.md`, `docs/REVERSAL_WORKFLOW.md` — detailed tiered expense and reversal/refund rules.
- `docs/RETENTION_SCHEDULE.md` — conditional GOV-09 schedule; destructive automation disabled.
- `docs/COMMITTEE_DECISION_PROTOCOL.md` — adopted committee procedure.
- `docs/PRIVACY.md`, `docs/PUBLIC_MEDIA_STANDARD.md`, `docs/M0_DATA_FIELDS_SPEC.md` — authoritative overlays for grievance, media and HOF.
- `AGENTS.md`, `README.md`, `docs/README.md` — policy/status cross-references.

## M0 closure — OPEN (not complete)

Committee ratification and owner confirmations are complete. Formal M0 closure is still blocked by:
1. Qualified Indian CA/legal review of GOV-09, including category-specific periods, legal holds, HOF masking and backup expiry.
2. Private appointment/delegation register verification: appointment instruments, terms, grantors, exact permission keys/resource scopes, review and revocation.
3. Verification of the designated grievance mailbox ownership/access/monitoring/recovery and physical desk custody/privacy.
4. HOF field necessity, classification, privacy notice and access review before production collection.
5. Technical-control evidence and security review before M1.

No automatic deletion, contact masking or backup expiry. No hard-delete endpoints. No live payments, gateways, production flags, real HOF data or elevated RBAC grants. Synthetic fixtures only.

## PR #15 / CI

The prior documentation validation run for the earlier head passed, but the Phase B changes require a fresh CI run against the final head before the PR can be marked ready. Keep PR open and unmerged. Do not claim M0 complete. Mark PR ready for review only after the latest branch head passes required validation and diff review.

## Phase C / M1 gate

Phase C is **not yet authorized to start**. After M0 formal closure is evidenced, begin the non-production M1 foundation: Nuxt 4, Vue 3, strict TypeScript, Tailwind, Nitro, exact pnpm version/frozen lockfile, modular monolith, server-side authorization, strict HOF whitelist, append-only ledger, Vitest and Playwright synthetic fixtures. No production flags, live payment gateways, hard-delete endpoints or automated backup expiry.
