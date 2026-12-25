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
10. M0_DATA_FIELDS_SPEC.md
11. REVERSAL_WORKFLOW.md
12. REPOSITORY_STRUCTURE.md
13. ARCHITECTURE.md
14. DATA_MODEL.md
15. PAYMENT_RULES.md
16. RBAC.md
17. SECURITY.md
18. PRIVACY.md
19. API_SPEC.md
20. JSON_STORAGE.md
21. BACKUP_RECOVERY.md
22. TEST_STRATEGY.md
23. M1_FOUNDATION_PLAN.md
24. ROADMAP.md
25. RELEASE_GATES.md
26. adr/

Status terms: Proposed, Accepted, Implemented, Blocked, Not started. Documentation never implies implementation; implemented claims require code, tests, CI or operational evidence.


## Documentation validation

Run the dependency-free validator locally before submitting documentation changes:

```bash
python3 scripts/validate_docs.py
```

The `.github/workflows/docs-validation.yml` workflow runs the same validator for relevant pull requests and pushes to `main`. It checks indexed documentation paths, Markdown hygiene and selected high-impact M0 policy invariants. A passing documentation check does not replace organizational approval, security review, application tests or release gates.
