# Durable checkpoint — LJM Platform

Updated: 2026-12-26 — governance draft merged; ratification worksheet PR open

## Repository and pull requests

Repository: https://github.com/Rofikali/LJM-Platform  
Default branch: main  
M0 governance branch: docs/m0-governance-policy-ratification-draft  
M1 foundation branch: m1/engineering-foundation

- PR #12 — M0 owner-decision follow-up; merged into main as 477b5caaf1547fbe83e4008f669157c521a4bfc1.
- PR #13 — M1 engineering foundation; merged into the old M0 working branch, not main. Specification-only; not evidence of implemented application.
- PR #14 — governance and operations policy draft; merged into main as 68b4a8fd652e2b3cf00a7654fc13686f58c742c6. The document itself remains explicitly NOT ADOPTED; merge is not Committee ratification.
- PR #15 — Committee ratification decision worksheet; open draft PR to main. Documentation only, NOT ADOPTED. https://github.com/Rofikali/LJM-Platform/pull/15
- Branch protection/required-check configuration remains unverified. Do not claim it is enabled.

## Operative owner-approved baseline

- Only Secretary and President may authorize organizational expenses. Treasurer may prepare/execute when assigned, record and reconcile, but has no expense-authority by default.
- Payment reversal requires separate approval by Secretary OR President; requester/maker cannot self-approve.
- Secretary or President may issue/correct/void receipts with explicit permission and audit trail.
- Cash and UPI only; cheque workflow excluded.
- Family is the contribution unit; baseline ₹100 per family per applicable month; calendar year Jan–Dec; obligation starts in joining month with no earlier-month back-billing.
- Unpaid contributions carry forward indefinitely until paid or formally waived; no interest, late fee, compounding or penalty by default.
- Superuser approves contribution waivers/write-offs.
- Retain records by default; no automatic live-record deletion, contact masking or backup expiry. Explicit authority, scope, reason, audit evidence and legal-hold checks are required before destructive action.
- HOF baseline is name, necessary details and aggregate family-member count; no individual dependent roster by default.
- No member/family login, public registration, member portal or public family directory.
- Login categories remain Superuser, Admin, Treasurer and explicitly permissioned Operator. No new Auditor category is implied.
- Actual office-holder identities, appointment instruments, private minutes and contact details remain in a restricted private register, not the public repository.

## Governance documents

- docs/M0_GOVERNANCE_OPERATIONS_POLICY_DRAFT.md preserves the owner-submitted policy proposal and explicitly records conflicts. Its merge in PR #14 did not adopt the proposed rules.
- docs/M0_COMMITTEE_RATIFICATION_DECISION_WORKSHEET.md provides recommended defaults and an explicit resolution checklist. PR #15 adds it to the documentation index and checkpoint. It remains a proposal.
- docs/README.md indexes both documents and reminds readers that accepted owner decisions remain operative.

### PR #15 recommendations for Committee consideration

- Expense matrix: either Secretary or President independently up to ₹10,000; both jointly above ₹10,000 through ₹25,000; Whole Committee resolution above ₹25,000 or for reserved classes. Proposed ₹5,000 Category A limit is a separate aggregate monthly budget ceiling, pending Committee definition.
- Reversal remains separately approved by Secretary OR President, not Treasurer+Secretary by default.
- Emergency spend is narrowly scoped, jointly authorized by Secretary and President, proposed cap ₹25,000 cumulative per incident, and subject to later Committee ratification; not an active bypass.
- Committee procedure proposal: 7-day regular notice, 24-hour emergency notice, strict-majority quorum, majority of eligible votes cast, recorded abstentions/recusals, no automatic President casting vote, verifiable remote/group evidence, and minute confirmation.
- Appointments follow the governing instrument: election where required, otherwise properly authorized Committee resolution/appointment; use private appointment instruments and terms aligned to governing rules, not invented fixed terms.
- Data & Tech Steward and Audit Sub-Committee receive only narrowly scoped individual Permissioned Operator accounts if explicitly approved; no shared account or new Auditor login category.
- HOF remains minimal; optional address/contact and sensitive contribution-category fields are not collected by default. Secretary/President remains final verifier, with local representative attestations only if formally appointed.
- No placeholder privacy email publication; no guarantee of third-party media takedown; no retention duration or backup expiry without qualified review and explicit approval.

## M0/M1 boundaries

M1 is non-production engineering foundation only. It may establish reproducible toolchain, lint/typecheck/test/build CI, secret hygiene, synthetic fixtures and optional Docker development support. It does not authorize real family data, live payments, destructive retention operations or deployment.

Nuxt 4 / Vue 3 / strict TypeScript / Tailwind / Nitro / pnpm / Vitest / Playwright remain selected direction. No C, C++, Rust or native modules. No lockfile/build/CI success may be claimed until reproducible install and checks are actually run in a compatible network-enabled environment.

## Remaining M0 gates

1. Valid Committee resolution on expense authority, budgets, thresholds, reserved classes and payment execution.
2. Reversal/refund/maker-checker and emergency procedure.
3. Committee roster denominator, quorum, voting, tie, recusal, notice, remote/group evidence and minute rules.
4. Appointment route, private instruments, terms, delegation and exact permission scopes.
5. HOF field necessity, optionality, verification and change workflow.
6. Privacy/grievance designation and verified organization-controlled contact.
7. Photo/guardian consent, publication channels and withdrawal/removal process.
8. Category-specific retention, legal holds, deletion delegation and backup expiry after qualified Indian legal/accounting review.
9. Branch protection and required-check configuration verification.
10. Reproducible M1 toolchain, lockfile, lint, format, typecheck, tests, build and CI evidence.

## Safety and release gates

- Keep actual names, signatures, attendance lists, private minutes, consent evidence and contact details out of the public repository.
- Use synthetic data only until M0 is formally closed and later release gates are approved.
- Do not grant proposed roles/permissions or configure proposed numeric thresholds from draft text.
- Do not enable automatic deletion, masking or backup expiry.
- Do not merge PR #15 as policy adoption without ratification evidence and explicit owner confirmation for changes to owner-approved authority.
- No milestone is complete without reproducible evidence and an updated durable checkpoint.
