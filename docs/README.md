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
16. ACCESS_LIFECYCLE_SOP.md
17. FINANCIAL_PERIOD_CLOSE_SOP.md
18. INCIDENT_RESPONSE_SOP.md
19. DATA_HANDLING_STANDARD.md
20. APPOINTMENT_REGISTER_TEMPLATE.md
21. EXPENSE_WORKFLOW.md
22. COMMITTEE_DECISION_PROTOCOL.md
23. RETENTION_SCHEDULE.md
24. PUBLIC_MEDIA_STANDARD.md
25. PUBLIC_WEBSITE_SPEC.md
26. M0_DATA_FIELDS_SPEC.md
27. REVERSAL_WORKFLOW.md
28. REPOSITORY_STRUCTURE.md
29. ARCHITECTURE.md
30. DATA_MODEL.md
31. PAYMENT_RULES.md
32. RBAC.md
33. SECURITY.md
34. PRIVACY.md
35. API_SPEC.md
36. JSON_STORAGE.md
37. BACKUP_RECOVERY.md
38. TEST_STRATEGY.md
39. M1_FOUNDATION_PLAN.md
40. ROADMAP.md
41. RELEASE_GATES.md
42. adr/

Status terms: Proposed, Accepted, Implemented, Blocked, Not started. Documentation never implies implementation; implemented claims require code, tests, CI or operational evidence.

The Committee ratification record and decision register document GOV-01–GOV-09 adopted under `LJM-RES-2026-12-26`. The owner reports all M0 exit evidence complete offline: E01 CA review, E02 legal review, E03 private appointments/scopes, E04 grievance mailbox, E05 physical grievance desk, E06 HOF privacy, E07 technical security assurance and E08 formal Committee closure. M0 formal closure is effective 2026-12-27. The public repository contains redacted status only; source evidence remains offline. M1 non-production engineering foundation is authorized; production permissions/data/payments/deployment remain gated.

The M0 closure package includes templates and a redacted owner-reported completion attestation for E01–E08. The repository does not independently authenticate offline professional opinions, appointment instruments, channel inspections or security reports. M0 closure is recorded as owner-reported COMPLETE; M1 is authorized for non-production foundation only.

## Documentation validation

Run the dependency-free validator locally before submitting documentation changes:

```bash
python3 scripts/validate_docs.py
```

The `.github/workflows/docs-validation.yml` workflow runs the same validator for relevant pull requests and pushes to main. It checks indexed documentation paths, Markdown hygiene and selected high-impact M0 policy invariants. A passing documentation check does not replace organizational approval, security review, application tests or release gates.
