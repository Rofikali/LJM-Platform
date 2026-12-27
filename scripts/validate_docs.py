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


# Validate the documentation index and all indexed paths.
index = ROOT / "docs" / "README.md"
if not index.is_file():
    fail("Missing docs/README.md")
else:
    for number, line in enumerate(index.read_text(encoding="utf-8").splitlines(), 1):
        match = re.match(r"^\s*\d+\.\s+(.+?)\s*$", line)
        if not match:
            continue
        target = match.group(1).strip().strip("`")
        candidate = ROOT / "docs" / target
        if not candidate.exists():
            fail(f"docs/README.md:{number}: indexed path does not exist: {target}")

# Validate UTF-8, final newline, and whitespace hygiene in tracked Markdown docs.
for path in sorted((ROOT / "docs").rglob("*.md")) + [ROOT / "README.md", ROOT / "next.md"]:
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
    "GOV-09 automation remains disabled": "disabled" in retention.lower() and "ca/legal review" in retention.lower(),
    "M0 Retention permission row contains no delete grants": retention_permission_row.startswith("| Retention | data.retention.review |") and "data.delete.request" not in retention_permission_row and "data.delete.execute" not in retention_permission_row,
    "M0 explicitly prohibits hard-delete endpoints and destructive automation": "no hard-delete endpoint" in permissions.lower() and "automated deletion" in permissions.lower() and "contact-masking job" in permissions.lower() and "backup-expiry/rotation job" in permissions.lower(),
    "retention review permission is non-destructive": "data.retention.review" in retention_permission_row and "review-only" in retention_permission_row.lower(),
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
print("Validated documentation index, Markdown hygiene, and core M0 policy invariants.")
