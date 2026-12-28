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
40. M1_SECURITY_MODEL.md
41. M2_IDENTITY_ARCHITECTURE.md
42. M2_THREAT_MODEL.md
43. M3_DOMAIN_PERSISTENCE_DESIGN.md
44. M3_PERSISTENCE_DECISION.md
45. M3_THREAT_AND_RECOVERY.md
46. M3_TEST_STRATEGY.md
47. M3_RUNTIME_CONTRACTS.md
48. M3_SQLITE_CANDIDATE_EVALUATION.md
49. M3_PRODUCTION_QUALIFICATION_PLAN.md
50. ROADMAP.md
51. RELEASE_GATES.md
52. adr/
53. adr/0012-in-memory-transaction-contract-test-adapter.md
54. adr/0013-node-sqlite-test-adapter.md
55. adr/0014-node-sqlite-test-backup.md
56. adr/0015-sqlite-worker-termination-recovery-test.md
57. adr/0016-sqlite-process-termination-recovery-test.md
58. adr/0017-sqlite-schema-v2-scope-guards.md
59. adr/0018-sqlite-cross-process-contention-test.md
60. adr/0019-sqlite-concurrent-startup-migration.md
61. adr/0020-sqlite-committed-wal-process-recovery-test.md
62. adr/0021-sqlite-reconciliation-control-totals-test.md
63. adr/0022-sqlite-fail-closed-write-failure-tests.md
64. M3_FILESYSTEM_FAULT_QUALIFICATION_RUNBOOK.md

Status terms: Proposed, Accepted, Implemented, Blocked, Not started. Documentation never implies implementation; implemented claims require code, tests, CI or operational evidence.

The Committee ratification record and decision register document GOV-01–GOV-09 adopted under LJM-RES-2026-12-26. The owner reports M0-E01–E08 complete offline and M0 formal closure effective 2026-12-27. The public repository contains redacted status only; source evidence remains offline. M1 is a non-production engineering foundation. M2 is identity architecture and pure policy evaluation; it does not activate staff accounts or authentication. M3 design/runtime contracts and test-only Node SQLite adapters are merged through PR #49. PR #29 added separate-process allocation contention tests (exact-head CI #152/docs #196; post-merge main CI #154/docs #198). PR #30 added test-only schema v1-to-v2 migration and database-level scope guards (exact-head CI #146/docs #190; post-merge main CI #148/docs #192). PR #34 added concurrent fresh-schema bootstrap and migration re-check tests across two OS processes (exact-head CI #158/docs #202; post-merge docs #203; post-merge main CI #159 passed). PR #40 added committed-WAL recovery after abrupt process termination (exact-head CI #173/docs #217; post-merge main CI #174/docs #218 passed). PR #43–#44 added integer-paise reconciliation/control-total tests; PR #45 added independent-writer lock-timeout fail-closed coverage; PR #46 added SQLite page-quota and query-only write-failure simulations; PR #48 added the preparatory physical-filesystem fault runbook; PR #49 added Linux/non-root OS directory-permission-denial coverage with fail-closed write and reopen/control-total/integrity checks. PR #49 exact-head engineering CI #193/docs #230 and post-merge engineering CI #194/docs #231 passed. PR #50 updated the evidence checkpoint; exact-head engineering CI #195/docs #232 and post-merge engineering CI #196/docs #233 passed. These are test-only results on the pinned Node runtime and GitHub CI filesystem. The production persistence qualification plan is design-only; it does not select a database or authorize production data. No production database, server write API or live financial operation is implemented.

## Documentation validation

Run the dependency-free validator locally before submitting documentation changes:

    python3 scripts/validate_docs.py

The docs-validation workflow runs the same validator for relevant pull requests and pushes to main. It checks indexed documentation paths, Markdown hygiene and selected high-impact M0 policy invariants. A passing documentation check does not replace organizational approval, security review, application tests or release gates.
