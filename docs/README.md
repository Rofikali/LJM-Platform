# Documentation index

Read in order:
1. PRODUCT_SPEC.md
2. M0_DECISION_REGISTER.md
3. M0_OWNER_DECISIONS_FOLLOWUP.md
4. M0_GOVERNANCE_OPERATIONS_POLICY_DRAFT.md
5. COMMITTEE_RATIFICATION_SHEET.md
6. M0_COMMITTEE_RATIFICATION_DECISION_WORKSHEET.md
7. M0_PERMISSION_MATRIX.md
8. APPOINTMENT_REGISTER_TEMPLATE.md
9. EXPENSE_WORKFLOW.md
10. COMMITTEE_DECISION_PROTOCOL.md
11. RETENTION_SCHEDULE.md
12. PUBLIC_MEDIA_STANDARD.md
13. PUBLIC_WEBSITE_SPEC.md
14. M0_DATA_FIELDS_SPEC.md
15. REVERSAL_WORKFLOW.md
16. REPOSITORY_STRUCTURE.md
17. ARCHITECTURE.md
18. DATA_MODEL.md
19. PAYMENT_RULES.md
20. RBAC.md
21. SECURITY.md
22. PRIVACY.md
23. API_SPEC.md
24. JSON_STORAGE.md
25. BACKUP_RECOVERY.md
26. TEST_STRATEGY.md
27. M1_FOUNDATION_PLAN.md
28. ROADMAP.md
29. RELEASE_GATES.md
30. adr/

Status terms: Proposed, Accepted, Implemented, Blocked, Not started. Documentation never implies implementation; implemented claims require code, tests, CI or operational evidence.

The Committee ratification record and decision register document GOV-01–GOV-09 adopted under LJM-RES-2026-12-26 and the explicit owner confirmations. M0 remains open pending the GOV-09 CA/legal gate and other closure evidence; ratification does not activate permissions or production workflows.

## Documentation validation

Run the dependency-free validator locally before submitting documentation changes:

```bash
python3 scripts/validate_docs.py
```

The .github/workflows/docs-validation.yml workflow runs the same validator for relevant pull requests and pushes to main. It checks indexed documentation paths, Markdown hygiene and selected high-impact M0 policy invariants. A passing documentation check does not replace organizational approval, security review, application tests or release gates.
