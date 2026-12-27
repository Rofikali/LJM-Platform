# M1 security model — non-production baseline

**Status:** M1 implementation merged 2026-12-27 via PR #17; exact merged head passed CI Run #93 and documentation validation Run #137.
**Data class:** Synthetic only. No authentication provider, database, production data or payment integration is included.

## 1. Identity and authority separation

M1 distinguishes:
- account category: SUPERUSER, ADMIN, TREASURER, PERMISSIONED_OPERATOR;
- organizational office assignment: President, Secretary, Treasurer, Data_Tech_Steward, Audit_SubCommittee;
- explicit permission grant: permission key plus exact resource scope.

Office titles do not create login accounts or implicit application permissions. Superuser/Admin account category does not imply financial authority. The two-member Audit_SubCommittee is read-only and does not receive an Auditor login category. Data_Tech_Steward is denied financial permission namespaces.

No session issuer or production authentication provider is implemented. /api/private/** fails closed until a later approved identity milestone supplies a verified server principal. The development demo APIs are isolated by Nuxt's compile-time development guard and accept synthetic validation inputs only.

## 2. HOF schema

The validator accepts exactly:
- hof_full_name
- family_id
- ward_or_para
- primary_phone
- family_member_count — integer ≥ 1
- contribution_category

Any extra field, including dependent names or phone numbers, is rejected. Family-member count is a numeric aggregate, not a generated person roster. The fixtures are explicitly synthetic and use non-callable phone placeholders.

## 3. Financial policy simulation

All monetary values are integer paise. Expense tier evaluation uses related commitment totals to prevent splitting and applies:
- Category A: routine/utilities up to ₹5,000 monthly aggregate within approved annual budget — Treasurer approval;
- ₹5,001–₹10,000 — President OR Secretary approval plus Treasurer countersign;
- ₹10,001–₹25,000 — President AND Secretary approval plus Treasurer verification;
- above ₹25,000 — Committee resolution reference and decision record.

Standard reversal simulation creates a new linked REVERSAL entry; original ledger entries are immutable. President OR Secretary must separately approve; approver cannot be requester or recorder. Emergency override is capped at ₹25,000, requires distinct President and Secretary principals with exact `ledger.expense.emergency.approve` grants for the same resource scope, and a Treasurer recorder with an exact `ledger.entry.record` grant. Neither approver may be the requester or recorder. The override must be audit-logged within 24 hours. Raw role labels or caller-supplied actor IDs are not accepted as emergency approvals.

These modules evaluate policy only. They do not post or execute actual payments, issue receipts, persist entries or authorize real-world expenses.

## 4. Retention and runtime safety

All five runtime flags are hard-coded false in the server safety module and mirrored in Nuxt runtime config. Nitro startup fails if any runtime override is true. Nitro startup fails if any runtime override is true:
- ENABLE_PRODUCTION_DATA
- ENABLE_LIVE_PAYMENTS
- ENABLE_AUTO_DELETION
- ENABLE_BACKUP_EXPIRY
- ENABLE_CONTACT_MASKING

There is no delete permission, DELETE route, hard-delete handler, destructive migration, deletion UI, backup expiry or contact masking implementation.

## 5. Test evidence

Vitest covers RBAC, exact resource scope, HOF extra-field rejection, monetary boundaries, self-approval, reversal linkage, emergency override and no-delete route checks. Playwright covers the non-production landing page, HOF validation, expense approval preview, rejection of extra HOF fields, absent DELETE route and false safety flags.

Exact merged-head evidence: M1 CI Run #93 passed frozen install, lint, strict typecheck, Vitest, Nuxt/Nitro build, Playwright Chromium installation and all 8 browser smoke tests. Documentation validation Run #137 passed. No independent external security reviewer submitted a review; external review remains required before production identity, persistence, real data or live financial capabilities. This document is not a legal certification or independent security audit.
