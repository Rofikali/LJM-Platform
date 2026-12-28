# LJM Platform — execution checkpoint

Updated: 2026-12-28

## Governance and release status

- **M0 formal closure:** COMPLETE — owner-reported E01–E08 accepted offline; Committee decision LJM-RES-2026-12-26, effective 2026-12-27.
- **M1:** COMPLETE — PR #17 merged; exact-head CI and documentation validation passed.
- **M2 identity architecture:** BASELINE MERGED — PR #18, merge commit 82f35b19a3ec1a74e0b6abb4db0a763f168a1978. Exact-head CI Run #101 and documentation validation Run #145 passed; post-merge main CI Run #102 and docs validation Run #146 passed.
- **M3:** Runtime/domain contracts and test-only SQLite qualification slices are merged through PR #52. PR #40 committed-WAL process recovery passed exact-head CI #173/docs #217 and post-merge main CI #174/docs #218. PR #43–#44 added synthetic integer-paise control-total and cross-record reconciliation tests; PR #45 added fail-closed lock-timeout coverage; PR #46 added SQLite page-quota and query-only write-failure simulations. PR #48 added the filesystem fault runbook. PR #49 added Linux/non-root OS directory-permission-denial coverage; exact-head CI #193/docs #230 and post-merge main CI #194/docs #231 passed. PR #50 corrected the evidence checkpoint; exact-head CI #195/docs #232 and post-merge main CI #196/docs #233 passed. PR #51 merged the path-confined harness and manual-only ext4 loopback workflow; PR #52 added fsync-backed ENOSPC observation. The workflow has not been independently reviewed or dispatched. Physical ENOSPC and read-only-mount results therefore remain NOT RUN. No production filesystem, host/power-loss durability, production backup/restore or production persistence is qualified.
- **Production:** NOT AUTHORIZED. No real HOF/family data, staff login, live payments, production deployment, deletion, contact masking or backup expiry.

## M0 evidence — redacted owner-reported status

| Evidence | Status | Completion record |
|---|---|---|
| E01 — Qualified CA review | COMPLETE | 2026-12-27; 8-financial-year read-only ledger baseline reported confirmed |
| E02 — Qualified legal review | COMPLETE | 2026-12-27; HOF minimization, media-removal target and private register custody reported reviewed |
| E03 — Private appointments/scopes | COMPLETE | 2026-12-27; restricted register LJM-REG-2026-01; no shared logins |
| E04 — Grievance mailbox | COMPLETE | 2026-12-27; mailbox operational and Secretary-only access reported tested |
| E05 — Physical grievance desk | COMPLETE | 2026-12-27; locked drop-box and confidential custody reported inspected |
| E06 — HOF privacy | COMPLETE | 2026-12-27; six-field whitelist reported accepted |
| E07 — Security assurance | COMPLETE | 2026-12-27; build-specific assurance reported complete offline |
| E08 — Formal Committee closure | COMPLETE | Resolution LJM-RES-2026-12-26; quorum 150 reported; effective 2026-12-27 |

The public repository contains redacted owner-reported statuses only. Signed opinions, identities, appointment instruments, private minutes, attendance, mailbox recovery evidence, physical inspection records and full security reports remain in restricted offline custody. These reports are not independently verified by this repository.

## M1 engineering foundation — complete

- PR #17 merged: https://github.com/Rofikali/LJM-Platform/pull/17
- Merge commit: ec4f30ed249097c1fd34217e0f8a65615b024b96
- Exact-head M1 CI Run #93: https://github.com/Rofikali/LJM-Platform/actions/runs/52082012839
- Documentation validation Run #137: https://github.com/Rofikali/LJM-Platform/actions/runs/52082012869
- Post-merge main CI and docs validation also passed (Runs #100 and #144).
- No independent external reviewer submitted a PR review; owner-authorized merge after CI is not an independent security audit.

## M2 identity architecture — baseline merged

- PR #18 merged; merge commit 82f35b19a3ec1a74e0b6abb4db0a763f168a1978.
- Pure provisioning-readiness evaluator and account lifecycle transition policy, with unit tests.
- Provider-neutral identity architecture, session/MFA/recovery requirements, threat register and provider-selection deferral.
- No identity provider, credentials, MFA secrets, recovery codes, live sessions, staff account provisioning or active individual grants.

## M3 domain and persistence — runtime contracts and test adapters merged (PR #21 / PR #22)

- Design baseline PR #19 remains the architecture authority.
- Runtime schemas cover family/HOF, contribution policy, monthly obligation, payment/allocation, receipt issuance and minimized audit event contracts.
- Repository ports define scoped family, policy, obligation, payment, receipt and audit access.
- A test-only in-memory reference adapter exercises uniqueness, idempotency, scope isolation, allocation limits, rollback, transaction-handle expiry and serialized concurrent writes.
- A test-only Node SQLite file-backed adapter merged through PR #22 exercises database reopen, SQL foreign-key/unique constraints, idempotency, allocation limits, rollback and append-only triggers.
- PR #23: https://github.com/Rofikali/LJM-Platform/pull/23 — merged as `2b67a90fdd129737b986defdb2490371748f53f2`; independent-connection worker-thread contention, resource-scope checks, full append-only trigger coverage and future-schema rejection. Exact-head CI #130/docs #174 and post-merge main CI #131/docs #175 passed.
- PR #24: https://github.com/Rofikali/LJM-Platform/pull/24 — merged as `09c723861f6fff8a7f2efad27ffaa682be378b5d`; test-only snapshot/restore using Node SQLite backup, SHA-256 checksum, integrity/foreign-key checks and synthetic record restoration. Exact-head CI #133/docs #177 and post-merge main CI #134/docs #178 passed.
- PR #25: https://github.com/Rofikali/LJM-Platform/pull/25 — merged as `80931b75b452ab5d8d9c3ed751adacfc466b8267`; abrupt worker-thread termination rollback and database reopen/integrity checks. Exact-head CI #136/docs #180 and post-merge main CI #137/docs #181 passed.
- PR #26: https://github.com/Rofikali/LJM-Platform/pull/26 — merged as `5b993d9ef654eef9c04cde0fcea71b56f2224977`; a separate Node child process is SIGKILLed during an uncommitted write, then the SQLite file is reopened and rollback/integrity/foreign-key checks pass. Exact-head CI #138/docs #182 and post-merge main CI #140/docs #184 passed.
- PR #30: https://github.com/Rofikali/LJM-Platform/pull/30 — merged as `30105b9182814144179591275b7104fab493bece`; test-only schema v1-to-v2 migration, append-only migration history, resource-scope preflight, SQL-level family/payment/allocation/receipt guards, and rollback on invalid legacy data. Exact-head CI #146/docs #190 and post-merge main CI #148/docs #192 passed.
- PR #29: https://github.com/Rofikali/LJM-Platform/pull/29 — merged as `fb3d90edbb032e14339b98fa7c44ccbd9d134511`; two independent Node processes contend for the same SQLite obligation allocation; exactly one payment commits and the competing process rejects the over-allocation. Exact-head CI #152/docs #196 and post-merge main CI #154/docs #198 passed.
- PR #33: https://github.com/Rofikali/LJM-Platform/pull/33 — merged; documentation records PR #29 cross-process contention evidence and preserves production limitations.
- PR #34: https://github.com/Rofikali/LJM-Platform/pull/34 — merged as `e7672cc86e7b26d1cb8aa22e82bd5fab55767f67`; two independent OS processes concurrently open a fresh database and a schema-v1 database. The implementation re-reads `PRAGMA user_version` after acquiring `BEGIN IMMEDIATE`, preventing duplicate bootstrap DDL or duplicate v1-to-v2 migration. Tests verify schema v2, one migration-history row, retained synthetic data, SQLite integrity and foreign-key integrity. Exact-head CI #158/docs #202 and post-merge main CI #159/docs #203 passed.
- PR #40: https://github.com/Rofikali/LJM-Platform/pull/40 — merged as `b348e832bdb91cf58af99125a43ad22c5f048399`; a child process commits a synthetic payment in WAL mode, keeps the connection open, and is SIGKILLed before graceful close. A fresh connection recovers the committed payment and passes integrity/foreign-key checks. Exact-head CI #173/docs #217 and post-merge main CI #174/docs #218 passed (92 unit tests across 12 files; 8 Playwright smoke tests). This is process-termination recovery only, not OS/power-loss durability.
- PR #43: https://github.com/Rofikali/LJM-Platform/pull/43 — merged as `1240821c6bd3e6b87da70e14ba6e539a7b7e5b0f`; test-only scoped SQLite control totals reconcile cash/UPI receipts, allocations, unallocated credit and obligation due, and confirm idempotent replay does not double count. Exact-head CI #179 and post-merge main CI #180 passed.
- PR #44: https://github.com/Rofikali/LJM-Platform/pull/44 — merged as `c6e7631fa90a2d3e4a532ca710dc9409e9d44e75`; extends reconciliation with two obligations, payment/allocation/credit equations, cross-family/scope checks, receipt/payment links, payment audit links and integrity/foreign-key checks. Exact-head CI #181/docs #222 and post-merge main CI #182/docs #223 passed. Synthetic control totals: ₹250 received, ₹200 allocated, ₹50 unallocated credit, ₹200 obligations, ₹0 remaining due.
- PR #45: https://github.com/Rofikali/LJM-Platform/pull/45 — merged as `c11b27d8726627373b6de3bb19067093ace0ec99`; an independent SQLite writer lock outlives a 25 ms busy timeout. The transaction callback is not entered and no partial payment/receipt/audit state is written. Exact-head CI #183 and post-merge main CI #184 passed.
- PR #46: https://github.com/Rofikali/LJM-Platform/pull/46 — merged as `04a7789649c86c6b349c1f878bd381cbe8234889`; synthetic in-memory SQLite `max_page_count` exhaustion and connection-level `query_only` reject writes and roll back the full transaction. Exact-head CI #185 and post-merge main CI #186 passed. These are SQLite-level simulations, not physical ENOSPC, OS read-only mount, filesystem quota or storage-device tests.
- PR #22 merge commit: `a29b02f6d17bca3cddc880f0edb36ae10aeaf72e`.
- Exact-head CI #121: https://github.com/Rofikali/LJM-Platform/actions/runs/52120603682
- Exact-head docs validation #165: https://github.com/Rofikali/LJM-Platform/actions/runs/52120603831
- Post-merge main CI #122: https://github.com/Rofikali/LJM-Platform/actions/runs/52120869025
- Post-merge docs validation #166: https://github.com/Rofikali/LJM-Platform/actions/runs/52120869084
- PR #21 merge commit: `fa6d788f9329e9601116ee9a56851106c329cbdc`.
- Exact-head CI #114: https://github.com/Rofikali/LJM-Platform/actions/runs/52118566680
- Exact-head docs validation #158: https://github.com/Rofikali/LJM-Platform/actions/runs/52118566764
- Post-merge main CI #115: https://github.com/Rofikali/LJM-Platform/actions/runs/52118756419
- Post-merge docs validation #159: https://github.com/Rofikali/LJM-Platform/actions/runs/52118756424
- Owner authorized merge; no independent external application-security review is claimed.
- Both adapters are test-only and not production-safe. The Node SQLite API is synchronous and a release candidate on the pinned Node 24 line; no production database, server write API or real financial transaction is enabled.
- Independent review, production worker/process isolation and production SQLite qualification remain outstanding.

## Next steps

1. Continue M3 fault qualification with representative disposable filesystem tests for physical ENOSPC, read-only mounts and permission denial; keep the current SQLite page-quota/query-only simulations clearly distinguished from host filesystem evidence.
2. Extend payment reconciliation to reversals, expenses, opening balances and independently sourced cash/UPI settlement only after their persistence contracts exist; do not infer these from the current payment adapter.
3. Complete target-host/filesystem, worker-isolation, backup/restore and migration qualification without selecting production storage or inventing RPO/RTO.
4. Obtain independent application-security review of M1/M2/M3 and remediate findings.
5. Obtain owner/Committee approval before provider selection, production identity, durable persistence or live financial operations.
6. Keep every production/payment/deletion/masking/backup-expiry flag false.

PR #16 remains closed without merge; its source branch is retained for traceability. No production deployment is authorized.

## M3 filesystem qualification — harness prepared; execution gated by independent review

- Added `scripts/m3-filesystem-fault-harness.ts`. It requires an explicit campaign ID and root path, rejects root execution and symlink roots, requires an exact ext4 mount and matching campaign marker, and uses a fixed database path inside that mount.
- Added manual-only `.github/workflows/m3-filesystem-fault-qualification.yml`. It creates a unique 128 MiB ext4 loopback image under `/tmp/ljm-m3-fs.*`, verifies the loop device/mount identity, runs synthetic baseline/ENOSPC/read-only/permission scenarios as the unprivileged runner, and only unmounts/removes the exact campaign resources after identity checks.
- The workflow has not been dispatched. A separate reviewer must inspect path confinement, fault semantics and cleanup before it is run. No physical ENOSPC or read-only-mount result is claimed.
- No host root filesystem, user files, production data, production database or production mount may be used. Capture sanitized environment fingerprints and scenario outcomes only.
- Do not promote the SQLite adapter or advance to M4 authentication/production persistence based on this harness. Physical filesystem evidence, target-host durability, backup/restore and independent review remain open.



## M3 OS permission-denial test — PR #49 merged; post-merge CI passed

- PR #49 merged as `fc670b2e87d45c30f1f98ccbad14fbf5f1203e6c`.
- Exact-head engineering CI #193 and documentation validation #230 passed. Post-merge engineering CI #194 and documentation validation #231 passed.
- The Linux/non-root test denies write access to the disposable SQLite test directory, requires the adapter operation to fail, restores permissions, then verifies unchanged synthetic row counts, integer-paise control totals, SQLite integrity and foreign keys.
- This is a real directory permission-denial test on the CI runner, not a read-only mount or physical ENOSPC test. Windows and root execution skip this case. The separate loopback filesystem campaign remains NOT RUN.

## M3 filesystem harness checkpoint — PRs #51–#52 merged

- PR #51 merged as `6b93f8fc403f7c84626f24fe8bdd90867a692ea0`; added a disposable ext4 loopback harness and manual-only workflow with path/mount guards and bounded cleanup.
- PR #52 merged as `89e2147229ed6c0c2498a01c6945e103c2010b5a`; filler writes are fsync-backed so delayed-allocation/metadata ENOSPC is observed during the filler phase, not misclassified as a later database failure.
- Exact-head CI #204/docs #240 passed. Post-merge CI #205/docs #241 were still running at the time this checkpoint was authored.
- Independent review is still required before dispatch. Physical ENOSPC and read-only-mount campaign results remain NOT RUN.

## M3 evidence checkpoint — PR #50 merged

- PR #50 merged as `4f46ceeaa36259256e89752e2e2d66f19bd23231`.
- Exact-head engineering CI #195 and documentation validation #232 passed; post-merge engineering CI #196 and documentation validation #233 passed.
- Updated the runbook, documentation index and M3 test strategy to record PR #49 OS directory-permission evidence and its limitations.
