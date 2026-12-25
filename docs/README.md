# Documentation index

Read in order:
1. PRODUCT_SPEC.md
2. M0_DECISION_REGISTER.md
3. M0_PERMISSION_MATRIX.md
4. APPOINTMENT_REGISTER_TEMPLATE.md
5. EXPENSE_WORKFLOW.md
6. COMMITTEE_DECISION_PROTOCOL.md
7. RETENTION_SCHEDULE.md
8. PUBLIC_MEDIA_STANDARD.md
9. M0_DATA_FIELDS_SPEC.md
10. REVERSAL_WORKFLOW.md
11. REPOSITORY_STRUCTURE.md
12. ARCHITECTURE.md
13. DATA_MODEL.md
14. PAYMENT_RULES.md
15. RBAC.md
16. SECURITY.md
17. PRIVACY.md
18. API_SPEC.md
19. JSON_STORAGE.md
20. BACKUP_RECOVERY.md
21. TEST_STRATEGY.md
22. ROADMAP.md
23. RELEASE_GATES.md
24. adr/

Status terms: Proposed, Accepted, Implemented, Blocked, Not started. Documentation never implies implementation; implemented claims require code, tests, CI or operational evidence.


## Documentation validation

Run the dependency-free validator locally before submitting documentation changes:

```bash
python3 scripts/validate_docs.py
```

The `.github/workflows/docs-validation.yml` workflow runs the same validator for relevant pull requests and pushes to `main`. It checks indexed documentation paths, Markdown hygiene and selected high-impact M0 policy invariants. A passing documentation check does not replace organizational approval, security review, application tests or release gates.
