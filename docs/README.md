# Documentation index

Read in order:
1. PRODUCT_SPEC.md
2. M0_DECISION_REGISTER.md
3. M0_OWNER_DECISIONS_FOLLOWUP.md
4. M0_PERMISSION_MATRIX.md
5. APPOINTMENT_REGISTER_TEMPLATE.md
6. EXPENSE_WORKFLOW.md
7. COMMITTEE_DECISION_PROTOCOL.md
8. RETENTION_SCHEDULE.md
9. PUBLIC_MEDIA_STANDARD.md
10. PUBLIC_WEBSITE_SPEC.md
11. M0_DATA_FIELDS_SPEC.md
12. REVERSAL_WORKFLOW.md
13. REPOSITORY_STRUCTURE.md
14. ARCHITECTURE.md
15. DATA_MODEL.md
16. PAYMENT_RULES.md
17. RBAC.md
18. SECURITY.md
19. PRIVACY.md
20. API_SPEC.md
21. JSON_STORAGE.md
22. BACKUP_RECOVERY.md
23. TEST_STRATEGY.md
24. M1_FOUNDATION_PLAN.md
25. ROADMAP.md
26. RELEASE_GATES.md
27. adr/

Status terms: Proposed, Accepted, Implemented, Blocked, Not started. Documentation never implies implementation; implemented claims require code, tests, CI or operational evidence.


## Documentation validation

Run the dependency-free validator locally before submitting documentation changes:

```bash
python3 scripts/validate_docs.py
```

The `.github/workflows/docs-validation.yml` workflow runs the same validator for relevant pull requests and pushes to `main`. It checks indexed documentation paths, Markdown hygiene and selected high-impact M0 policy invariants. A passing documentation check does not replace organizational approval, security review, application tests or release gates.
