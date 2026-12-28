# M3 — Physical filesystem fault qualification runbook

**Status: HARNESS IMPLEMENTED; CAMPAIGN NOT RUN.** The repository now contains a path-confined synthetic harness at `scripts/m3-filesystem-fault-harness.ts` and a manual-only GitHub Actions workflow at `.github/workflows/m3-filesystem-fault-qualification.yml`. Neither implementation nor workflow dispatch is evidence that physical ENOSPC or read-only-mount qualification has run. The existing SQLite `max_page_count` and `PRAGMA query_only` tests remain separate database/connection-level simulations.

## 1. Objective and safety boundary

Qualify the test-only SQLite adapter's fail-closed behavior when the operating system or filesystem rejects writes. The campaign must use synthetic fixtures and a disposable Linux VM or isolated runner. It must never target a developer's normal data volume, host root filesystem, shared temp directory, production database, production mount, or any location containing real family/HOF/staff/financial records.

No production persistence, deployment, real identity, live payments, retention disposition, deletion, masking or backup expiry is authorized by this runbook.

## 2. Prerequisites — do not execute until all are true

1. Use only `scripts/m3-filesystem-fault-harness.ts`; it has no default database path and accepts only the exact ext4 mount identified by `LJM_M3_CAMPAIGN_ROOT`, a matching campaign marker and a validated campaign ID.
2. The harness reports whether the transaction callback was entered, captures baseline row counts and integer-paise control totals, and checks them after the failed operation.
3. The harness reopens the database after the injected failure and runs SQLite `integrity_check` and `foreign_key_check`.
4. Use the manual-only `.github/workflows/m3-filesystem-fault-qualification.yml` on its disposable Ubuntu runner. It creates a 128 MiB ext4 loopback image below a unique `/tmp/ljm-m3-fs.*` directory, verifies exact mount target/source/type, and runs as the unprivileged runner account.
5. An independent reviewer must inspect the harness path guards, scenario semantics and workflow cleanup before dispatching the manual workflow.

If the harness is absent, stop. Do not substitute a hand-written command that points the application at an arbitrary path.

## 3. Environment and evidence capture

Record the exact commit, Node version, SQLite engine version, kernel, distribution, filesystem type, mount options, loopback image size, harness version, test seed, command, timestamps and exit status. Store sanitized logs only. Do not record secrets, real identities, personal paths or raw records.

## 4. Disposable loopback filesystem setup

The manual workflow creates a unique `/tmp/ljm-m3-fs.*` directory, a 128 MiB image and a `mount` child directory. It formats only that image as ext4, mounts it through a loop device, and verifies that `findmnt` reports the exact mount target, a `/dev/loop*` source and ext4 before invoking the harness. The harness independently checks the mount target, filesystem type, campaign marker and unprivileged process identity. The workflow tracks the exact image, mount and directory it created.

Do not copy/paste a generic cleanup command such as recursive deletion of a variable path. Cleanup must unmount only the mount created by this run, then remove only the exact image and directory recorded by the campaign. If mount identity cannot be verified, stop and leave cleanup for a human operator.

## 5. Required independent scenarios

### F1 — Baseline write

Initialize the synthetic database on the disposable mount, seed fixtures and run a valid transaction. Verify the expected control totals, close and reopen the database, and capture integrity/foreign-key checks. This proves the harness itself can run on the selected mount before fault injection.

### F2 — Physical ENOSPC

On the disposable filesystem only, the harness writes a separately named filler file in bounded 1 MiB chunks, calls `fsync` after each complete chunk so delayed-allocation/metadata failures surface during the filler phase, and stops on the first OS `ENOSPC` from either write or flush or at a 512 MiB hard cap. It then attempts a synthetic payment, allocation, receipt and audit transaction. The filler is removed before database close/reopen so recovery checks have free space. The harness requires a physical filesystem/SQLite full-disk error, unchanged counts and financial totals, and passing integrity/foreign-key checks. Distinguish this from SQLite page-quota exhaustion.

### F3 — Read-only mount

Close all database handles, remount the campaign filesystem read-only, verify the mount flags with `findmnt`, and attempt the harness operation. It must fail closed without reporting success or switching to another storage path. Remount read-write only after handles are closed and the operator verifies the exact campaign mount.

### F4 — Permission denial

Use a dedicated unprivileged OS identity and a campaign-owned directory whose ownership/mode denies write access. Confirm the process identity and effective permissions before the test. Do not rely on chmod alone while running as root. The adapter must surface the failure without partial state or fallback.

## 6. Acceptance criteria

For each scenario:

- The write operation fails observably; it never reports a committed success.
- The transaction callback/commit boundary is recorded and no partial payment, allocation, receipt or audit record is visible.
- No fallback to memory, JSON, another database file or weakened durability setting occurs.
- Where the database can be reopened, integrity and foreign-key checks pass and synthetic control totals remain unchanged.
- Logs contain no PII, credentials, tokens or raw financial records.
- Cleanup touches only the campaign-owned mount/image/temp directory.

If the filesystem failure makes the database unreadable, record that outcome honestly; do not claim recovery. A fail-closed result is not equivalent to durability or recoverability.

## 7. Evidence packet

Publish only a redacted summary: scenario ID, environment fingerprint, exact commit, harness version, pass/fail, exit status, integrity result, control-total result, known limitations and reviewer status. Keep full machine paths and operational logs in restricted test custody if they reveal host details.

## 8. Automated permission-denial coverage

The repository's Linux CI suite includes a non-root directory-mode denial test. It seeds synthetic state, removes write permission from its disposable test directory, requires the adapter write to fail, restores permissions, reopens the database and checks unchanged counts, integer-paise control totals, integrity and foreign keys. It is skipped on Windows and when CI runs as root. This covers an OS-level directory permission failure in that CI environment only; it does not simulate a read-only mount or physical ENOSPC. Record the exact CI run and process identity when reporting this slice.

## 9. Current status and blockers

**PHYSICAL CAMPAIGN NOT RUN.** The path-confined harness and manual-only disposable ext4 workflow are implemented, but have not been dispatched. The workflow covers baseline, physical ENOSPC, read-only remount, directory permission denial and post-fault reopen checks. An independent reviewer must first inspect path confinement, error classification and cleanup. Until a reviewed workflow run produces evidence, physical ENOSPC/read-only-mount qualification remains outstanding. No production filesystem, database or storage topology has been qualified.
