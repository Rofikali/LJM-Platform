# Documentation index

Read in order:
1. PRODUCT_SPEC.md
2. M0_DECISION_REGISTER.md
3. M0_OWNER_DECISIONS_FOLLOWUP.md
4. M0_GOVERNANCE_OPERATIONS_POLICY_DRAFT.md
5. M0_PERMISSION_MATRIX.md
6. APPOINTMENT_REGISTER_TEMPLATE.md
7. EXPENSE_WORKFLOW.md
8. COMMITTEE_DECISION_PROTOCOL.md
9. RETENTION_SCHEDULE.md
10. PUBLIC_MEDIA_STANDARD.md
11. PUBLIC_WEBSITE_SPEC.md
12. M0_DATA_FIELDS_SPEC.md
13. REVERSAL_WORKFLOW.md
14. REPOSITORY_STRUCTURE.md
15. ARCHITECTURE.md
16. DATA_MODEL.md
17. PAYMENT_RULES.md
18. RBAC.md
19. SECURITY.md
20. PRIVACY.md
21. API_SPEC.md
22. JSON_STORAGE.md
23. BACKUP_RECOVERY.md
24. TEST_STRATEGY.md
25. M1_FOUNDATION_PLAN.md
26. ROADMAP.md
27. RELEASE_GATES.md
28. adr/

Status terms: Proposed, Accepted, Implemented, Blocked, Not started. Documentation never implies implementation; implemented claims require code, tests, CI or operational evidence.


## Documentation validation

Run the dependency-free validator locally before submitting documentation changes:

```bash
python3 scripts/validate_docs.py
```

The `.github/workflows/docs-validation.yml` workflow runs the same validator for relevant pull requests and pushes to `main`. It checks indexed documentation paths, Markdown hygiene and selected high-impact M0 policy invariants. A passing documentation check does not replace organizational approval, security review, application tests or release gates.
