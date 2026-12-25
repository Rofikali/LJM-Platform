# Durable checkpoint — LJM Platform

Updated: 2026-12-25 — owner-directed M0 decisions follow-up

## Repository

https://github.com/Rofikali/LJM-Platform
Default branch: main
Current documentation branch: docs/m0-owner-decisions-followup (owner-directed M0 follow-up + initial documentation CI)

## Verified repository state before this checkpoint update

- Documentation baseline PR #1 merged.
- Public website/design reference PR #3 merged.
- M0 decision register PR #4 merged.
- Joining-month decision PR #5 merged.
- Owner authority and role separation PR #6 merged.
- Default no-penalty arrears decision PR #7 merged.
- Least-privilege/privacy visibility PR #8 merged.
- PR #9 is merged (merge commit 3eb014dc7048f9446c3d0f5b114c9529218ac293).
- PR #10 was closed as superseded because its source branch diverged from main.
- PR #11 was merged at `dd74d40fe73ded4cb649db1aec80987ce916f181` on 2026-12-25. Its 18-file documentation-only change is now on main. The earlier checkpoint incorrectly described it as open; this has been corrected.
- No application implementation, production member data or deployment exists.

## Owner-approved decisions

- Family is the contribution unit; ₹100 per family per applicable month; January–December calendar year.
- A family's obligation and contribution history begin in its joining calendar month, not the organization's original start date and not its first payment date; no earlier-month back-billing.
- Unpaid contributions carry forward indefinitely until paid or formally waived; no interest, late fee, compounding or penalty by default.
- Owner is initial primary system administrator and accountable data owner.
- Only superuser, admin, treasurer and permissioned operator accounts may log in; no member/family/viewer/auditor/public-user login or public registration.
- Superuser approves contribution waivers/write-offs.
- Secretary or President verifies family/person information before authoritative creation/change.
- Treasurer leads contribution payment confirmation and reconciliation; Secretary or President are principal oversight authorities.
- Payment reversals require separate approval by Secretary or President; no self-approval.
- Secretary or President may independently issue, correct and void receipts.
- Cash and UPI are the only supported payment methods; cheque workflows are excluded.
- Expense operations use separate prepare/record/submit/review/approve/execute/reconcile permissions. Only the Secretary and President may authorize expenses; other account categories do not gain approval authority by default.
- Committee-reserved actions require a recorded Committee decision; individual technical permission cannot bypass it.
- Whole Committee approval is required for contribution-rate changes; quorum and voting threshold apply, but numeric values and procedure are not yet recorded.
- Annual retention review is required; no automatic annual deletion. Permanent deletion may be approved by Whole Committee or Secretary/President within formal delegation; exact periods remain open.
- Proposed privacy routing is Secretary first-line and President escalation; formal designation and an organization-controlled channel remain pending.
- Secretary or President has final approval authority for public photographs. Owner directed proceeding with documented consent/permission, purpose/channel limitation, child-safety defaults and withdrawal/removal controls as the M0 drafting baseline.
- Permissioned operators are limited to accounting-related work for the current phase.
- Public site is anonymously browseable for approved public content only.

## Private appointment information

The owner identified the current Secretary and President. Personal names, contact details, appointment instruments and confidential committee records remain in restricted organizational storage and must not be committed to this public repository. Use the public appointment template only.

## Owner-approved and provisional controls

- Cash and UPI only; cheque workflows excluded.
- Granular permissions cover each action from preparation to reconciliation.
- Committee-reserved matters require decisions in meetings or documented Committee group discussions and a durable evidence reference.
- Appointment route (election/hiring/Board or Whole Committee appointment) and record template are provisional recommendations; verify governing rules and actual instruments.
- Privacy routing is provisional: Secretary first-line, President escalation, pending formal designation and an official organization-controlled channel.
- Retention periods remain unspecified; no fixed period or automatic deletion is assumed.

## Owner direction recorded on 2026-12-25

- Appointment method, instrument, term/effective dates and individual grants: use the proposed private-register model as a provisional recommendation; owner will revise it later.
- Expense authorization: only Secretary and President. Whether either can approve alone or joint approval is required for particular categories remains unspecified.
- Committee procedure: proceed with the documented meeting/group-discussion protocol as a proposed baseline; formal quorum/voting/notice/electronic-validity rules still need organizational confirmation.
- Retention: proceed with category-based review framework; exact periods and deletion/backup rules remain subject to legal/accounting review and formal approval.
- Privacy contact: proposed Secretary-first-line, President-escalation routing; formal designation and official organization-controlled channel remain pending.
- Public media: proceed with documented consent, purpose/channel controls, child-safety defaults and withdrawal/removal framework; final wording and operational details remain pending.
- Contribution history: starts from the family's joining calendar month, regardless of when its first payment is received.

## Remaining M0 details

1. Verify appointment method, instrument, term/effective dates and individual grants privately.
2. Approve expense categories, role-specific grants, limits and Committee-reserved categories.
3. Approve minimum family/person fields, verification evidence and which optional contact fields are necessary.
4. Formally approve full/partial reversal and emergency cash/UPI procedures.
5. Establish numeric Committee quorum, voting threshold, notice and minutes/evidence rules.
6. Approve category-specific retention periods, legal holds, backup expiry and deletion delegation after legal/accounting review.
7. Formally designate privacy/grievance contact and establish official channel.
8. Finalize consent wording, guardian verification, publication channels, withdrawal and removal procedure.
9. Obtain qualified Indian legal/accounting review before live data.

## New M0 specification documents

- `docs/M0_PERMISSION_MATRIX.md` — granular permission catalogue, role templates, server-side authorization and separation-of-duty rules.
- `docs/APPOINTMENT_REGISTER_TEMPLATE.md` — blank private appointment and access-register template.
- `docs/EXPENSE_WORKFLOW.md` — cash/UPI expense lifecycle, evidence and approval gates.
- `docs/COMMITTEE_DECISION_PROTOCOL.md` — Committee meeting/group-discussion evidence model and software gate.
- `docs/RETENTION_SCHEDULE.md` — category framework with periods explicitly left unspecified.
- `docs/PUBLIC_MEDIA_STANDARD.md` — public content allowlist, consent, child-safety and removal workflow.
- `docs/M0_DATA_FIELDS_SPEC.md` — minimum-data field proposal and privacy classification.
- `docs/REVERSAL_WORKFLOW.md` — proposed full/partial reversal lifecycle and invariants.
- `docs/DATA_MODEL.md` — aligned entities with no member login/portal and cash/UPI-only payments.
- `docs/ROADMAP.md` and `docs/PRODUCT_SPEC.md` — aligned with public website + privileged staff console scope.

## Architecture baseline

- Nuxt 4, Vue 3, TypeScript, Tailwind, Nitro; Vitest + Playwright.
- Modular monolith with domain/application/adapter/infrastructure boundaries.
- Server-side JSON is prototype-only; SQLite is required before production multi-admin financial writes.
- Synthetic fixtures only until privacy, access, backup/restore and security gates pass.

## Next actions

1. This branch adds a dependency-free documentation validator and a GitHub Actions workflow. Its first PR run must pass before considering the documentation gate operational. Branch-protection settings remain unverified; configure required status checks only after verifying the workflow's exact check name.
2. Keep appointment names, private contact details, consent evidence and confidential committee minutes outside the public repository.
3. Complete the remaining M0 details above and obtain qualified Indian legal/accounting review.
4. Do not import member data, collect identifiable photographs or deploy production financial workflows until M0 and later release gates pass.

## Documentation CI baseline

- `scripts/validate_docs.py` checks the docs index, indexed paths, Markdown UTF-8/final-newline/trailing-whitespace hygiene and key M0 invariants.
- `.github/workflows/docs-validation.yml` runs on relevant documentation pull requests and pushes to `main`, with read-only contents permission and a pinned checkout action.
- This is a narrow documentation gate, not application CI, security scanning, legal validation or production-release approval.
- Workflow run #1 failed only on two pre-existing trailing-space lines in `next.md`; those lines were removed. Workflow run #2 completed successfully on the updated PR head (run ID `51804372293`). Keep the successful run tied to the exact latest head before merge.
- Branch protection is not yet verified or configured.

## Safety

Never commit PII, photos, payments, secrets or backups. Never deploy multi-instance JSON storage. Never claim milestone completion without evidence.
