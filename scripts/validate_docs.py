#!/usr/bin/env python3
"""Dependency-free validation for the LJM Platform documentation baseline."""

from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
errors: list[str] = []


def fail(message: str) -> None:
    errors.append(message)


# Validate documentation index paths, numbering and uniqueness.
index = ROOT / "docs" / "README.md"
if not index.is_file():
    fail("Missing docs/README.md")
else:
    numbered: list[tuple[int, str, int]] = []
    for line_no, line in enumerate(index.read_text(encoding="utf-8").splitlines(), 1):
        match = re.match(r"^\s*(\d+)\.\s+(.+?)\s*$", line)
        if not match:
            continue
        number = int(match.group(1))
        target = match.group(2).strip().strip("`")
        numbered.append((number, target, line_no))
        candidate = ROOT / "docs" / target
        if not candidate.exists():
            fail(f"docs/README.md:{line_no}: indexed path does not exist: {target}")
    actual_numbers = [item[0] for item in numbered]
    expected_numbers = list(range(1, len(numbered) + 1))
    if actual_numbers != expected_numbers:
        fail("docs/README.md: numbered entries must be consecutive and start at 1")
    targets = [item[1] for item in numbered]
    if len(targets) != len(set(targets)):
        fail("docs/README.md: duplicate indexed target")

# Validate UTF-8, final newline, and whitespace hygiene in documentation.
for path in sorted((ROOT / "docs").rglob("*.md")) + [ROOT / "README.md", ROOT / "next.md", ROOT / "AGENTS.md"]:
    if not path.is_file():
        continue
    try:
        content = path.read_text(encoding="utf-8")
    except UnicodeDecodeError:
        fail(f"{path.relative_to(ROOT)}: not valid UTF-8")
        continue
    rel = path.relative_to(ROOT)
    if content and not content.endswith("\n"):
        fail(f"{rel}: missing final newline")
    for line_no, line in enumerate(content.splitlines(), 1):
        if line.rstrip(" \t") != line:
            fail(f"{rel}:{line_no}: trailing whitespace")

# Guard high-impact M0 invariants against accidental documentation drift.
register = (ROOT / "docs" / "M0_DECISION_REGISTER.md").read_text(encoding="utf-8")
expenses = (ROOT / "docs" / "EXPENSE_WORKFLOW.md").read_text(encoding="utf-8")
payments = (ROOT / "docs" / "PAYMENT_RULES.md").read_text(encoding="utf-8")
reversals = (ROOT / "docs" / "REVERSAL_WORKFLOW.md").read_text(encoding="utf-8")
retention = (ROOT / "docs" / "RETENTION_SCHEDULE.md").read_text(encoding="utf-8")
permissions = (ROOT / "docs" / "M0_PERMISSION_MATRIX.md").read_text(encoding="utf-8")
agents = (ROOT / "AGENTS.md").read_text(encoding="utf-8")
privacy = (ROOT / "docs" / "PRIVACY.md").read_text(encoding="utf-8")
rbac = (ROOT / "docs" / "RBAC.md").read_text(encoding="utf-8")
fields = (ROOT / "docs" / "M0_DATA_FIELDS_SPEC.md").read_text(encoding="utf-8")
media = (ROOT / "docs" / "PUBLIC_MEDIA_STANDARD.md").read_text(encoding="utf-8")
product = (ROOT / "docs" / "PRODUCT_SPEC.md").read_text(encoding="utf-8")
m1_plan = (ROOT / "docs" / "M1_FOUNDATION_PLAN.md").read_text(encoding="utf-8")
owner_history = (ROOT / "docs" / "M0_OWNER_DECISIONS_FOLLOWUP.md").read_text(encoding="utf-8")
old_policy = (ROOT / "docs" / "M0_GOVERNANCE_OPERATIONS_POLICY_DRAFT.md").read_text(encoding="utf-8")
data_model = (ROOT / "docs" / "DATA_MODEL.md").read_text(encoding="utf-8")
api_spec = (ROOT / "docs" / "API_SPEC.md").read_text(encoding="utf-8")
retention_permission_row = next(
    (line for line in permissions.splitlines() if line.startswith("| Retention |")),
    "",
)
checks = {
    "family contribution starts in joining month": "joining calendar month" in register.lower(),
    "no earlier-month back-billing": "no earlier-month back-billing" in register.lower(),
    "ratified Category A Treasurer authority is capped": "category a" in expenses.lower() and "treasurer may independently approve category a" in expenses.lower() and "₹5,000" in expenses,
    "ratified middle-tier approval requires President or Secretary": "president or secretary" in expenses.lower() and "₹5,001–₹10,000" in expenses,
    "ratified upper-tier approval requires joint President and Secretary": "president and secretary jointly approve" in expenses.lower() and "₹10,001–₹25,000" in expenses,
    "ratified high-value expense requires Committee resolution": "above ₹25,000" in expenses.lower() and "formal committee resolution" in expenses.lower(),
    "cash and UPI only": "cash" in payments.lower() and "upi" in payments.lower(),
    "no penalty by default": "no interest" in payments.lower() and "penalty" in payments.lower(),
    "no member/family login": "no member" in register.lower() and "no public self-registration" in register.lower(),
    "standard reversal approver is President OR Secretary": "president or secretary" in reversals.lower() and "no self-approval" in reversals.lower(),
    "GOV-09 automation remains disabled": "no retention-driven deletion" in retention.lower() and "qualified indian chartered accountant and legal review" in retention.lower(),
    "M0 Retention permission row contains no delete grants": retention_permission_row.startswith("| Retention | data.retention.review |") and "data.delete.request" not in retention_permission_row and "data.delete.execute" not in retention_permission_row,
    "M0 explicitly prohibits hard-delete endpoints and destructive automation": "no hard-delete endpoint" in permissions.lower() and "automated deletion" in permissions.lower() and "contact-masking job" in permissions.lower() and "backup-expiry/rotation job" in permissions.lower(),
    "retention review permission is non-destructive": "data.retention.review" in retention_permission_row and "review-only" in retention_permission_row.lower(),
    "agent contract preserves the M0 no-disposition boundary after closure": "m0 closure does not grant disposition authority" in agents.lower() and "no disposition capability is in scope for m1" in agents.lower(),
    "privacy policy prohibits delete, masking and expiry capabilities in M0": "no delete permission" in privacy.lower() and "automated deletion" in privacy.lower() and "no office-holder title" in privacy.lower(),
    "GOV-06 grievance designation is ratified, not pending": "gov-06 ratified" in privacy.lower() and "remain pending" not in privacy.lower(),
    "conditional retention proposal is not executable": "not an executable schedule" in retention.lower() and "no inferred deletion authority" in retention.lower(),
    "RBAC contains no delete permission or deletion authority": "no delete permission key exists" in rbac.lower() and "delete an eligible record" not in rbac.lower() and "deletion requires explicit instruction" not in rbac.lower(),
    "RBAC reflects ratified tiered expense authority": "treasurer may independently approve" in rbac.lower() and "president and secretary jointly approve" in rbac.lower(),
    "HOF data specification preserves no-disposition and read-only review": "m0 closure does not grant disposition authority" in fields.lower() and "no office-holder title" in fields.lower() and "data.retention.review" in fields,
    "historical owner addendum is explicitly superseded": "historical / superseded" in owner_history.lower() and "not an operative policy" in owner_history.lower(),
    "pre-ratification operations draft is archived": "superseded historical draft" in old_policy.lower() and "not an operative policy" in old_policy.lower(),
    "public historical addendum contains no office-holder name mapping": "mobin-da" not in owner_history.lower() and "putul-babu" not in owner_history.lower(),
    "master M0-11 decision preserves no-disposition after closure": "must not implement delete permission" in register.lower() and "no office-holder title" in register.lower() and "deletion ui" in register.lower(),
    "master M0-12 records ratified grievance designation": "secretary is designated grievance officer" in register.lower() and "gov-06 ratified" in register.lower(),
    "public media standard reflects ratified GOV-07": "gov-07 ratified" in media.lower() and "pending formal decision" not in media.lower(),
    "product specification reflects ratified tiered expense authority": "treasurer may independently approve" in product.lower() and "only secretary and president may authorize organizational expenses" not in product.lower(),
    "product specification prohibits M0 disposition capability": "no delete permission" in product.lower() and "backup-expiry/rotation job may be implemented or enabled" in product.lower(),
    "M1 plan authorizes non-production foundation only after M0 closure": "status: authorized / in progress" in m1_plan.lower() and "non-production engineering foundation only" in m1_plan.lower() and "production release" in m1_plan.lower() and "does not authorize" in m1_plan.lower(),
    "data model matches ratified tiered expense authority": "treasurer may independently approve category a" in data_model.lower() and "president and secretary jointly approve the upper tier" in data_model.lower(),
    "data model contains no M0 deletion instruction": "no delete permission" in data_model.lower() and "instruction is required for deletion" not in data_model.lower(),
    "API spec exposes no M0 deletion endpoint or instruction": "no record-disposition or deletion-instruction endpoint is permitted under m0" in api_spec.lower() and "deletion instruction" not in api_spec.lower().replace("no record-disposition or deletion-instruction endpoint is permitted under m0", ""),
    "API spec requires server-side authority and permission checks": "every mutation must enforce" in api_spec.lower() and "client-supplied role names" in api_spec.lower(),
}
for description, passed in checks.items():
    if not passed:
        fail(f"M0 invariant missing or changed: {description}")

if errors:
    print("Documentation validation failed:")
    for error in errors:
        print(f"- {error}")
    sys.exit(1)

print("Documentation validation passed.")
print("Validated documentation index, Markdown hygiene, and core M0 governance invariants.")
