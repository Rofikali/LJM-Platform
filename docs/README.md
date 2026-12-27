# Documentation index

Read in order:
1. PRODUCT_SPEC.md
2. M0_DECISION_REGISTER.md
3. M0_OWNER_DECISIONS_FOLLOWUP.md
4. M0_GOVERNANCE_OPERATIONS_POLICY_DRAFT.md
5. COMMITTEE_RATIFICATION_SHEET.md
6. M0_COMMITTEE_RATIFICATION_DECISION_WORKSHEET.md
7. M0_CLOSURE_EVIDENCE_REGISTER.md
8. M0_CA_LEGAL_REVIEW_TEMPLATES.md
9. M0_HOF_PRIVACY_ASSESSMENT.md
10. M0_GRIEVANCE_OPERATIONS_SOP.md
11. M0_SECURITY_ASSURANCE_PLAN.md
12. M0_PRIVATE_APPOINTMENT_DELEGATION_REGISTER_TEMPLATE.md
13. M0_EVIDENCE_COLLECTION_WORKSHEETS.md
14. M0_PERMISSION_MATRIX.md
15. M0_REMAINING_WORK_EXECUTION_RUNBOOK.md
16. APPOINTMENT_REGISTER_TEMPLATE.md
17. EXPENSE_WORKFLOW.md
18. COMMITTEE_DECISION_PROTOCOL.md
19. RETENTION_SCHEDULE.md
20. PUBLIC_MEDIA_STANDARD.md
21. PUBLIC_WEBSITE_SPEC.md
22. M0_DATA_FIELDS_SPEC.md
23. REVERSAL_WORKFLOW.md
24. REPOSITORY_STRUCTURE.md
25. ARCHITECTURE.md
26. DATA_MODEL.md
27. PAYMENT_RULES.md
28. RBAC.md
29. SECURITY.md
30. PRIVACY.md
31. API_SPEC.md
32. JSON_STORAGE.md
33. BACKUP_RECOVERY.md
34. TEST_STRATEGY.md
35. M1_FOUNDATION_PLAN.md
36. ROADMAP.md
37. RELEASE_GATES.md
38. adr/

Status terms: Proposed, Accepted, Implemented, Blocked, Not started. Documentation never implies implementation; implemented claims require code, tests, CI or operational evidence.

The Committee ratification record and decision register document GOV-01–GOV-09 adopted under `LJM-RES-2026-12-26` and the explicit owner confirmations. M0 remains open pending the GOV-09 CA/legal gate and other closure evidence; ratification does not activate permissions or production workflows.

The M0 closure package provides evidence requirements and templates. It does not represent completed professional reviews, verified grievance channels, accepted HOF privacy assessment, technical security testing, M0 closure or M1 authorization.

## Documentation validation

Run the dependency-free validator locally before submitting documentation changes:

```bash
python3 scripts/validate_docs.py
```

The `.github/workflows/docs-validation.yml` workflow runs the same validator for relevant pull requests and pushes to main. It checks indexed documentation paths, Markdown hygiene and selected high-impact M0 policy invariants. A passing documentation check does not replace organizational approval, security review, application tests or release gates.
