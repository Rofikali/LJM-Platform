# M3 — Physical filesystem fault qualification runbook

**Status: PREPARATORY ONLY — NOT EXECUTED.** This document defines a future controlled test. It is not evidence of physical ENOSPC, read-only-mount or permission-denial behavior. The existing SQLite `max_page_count` and `PRAGMA query_only` tests are separate database/connection-level simulations.

## 1. Objective and safety boundary

Qualify the test-only SQLite adapter's fail-closed behavior when the operating system or filesystem rejects writes. The campaign must use synthetic fixtures and a disposable Linux VM or isolated runner. It must never target a developer's normal data volume, host root filesystem, shared temp directory, production database, production mount, or any location containing real family/HOF/staff/financial records.

No production persistence, deployment, real identity, live payments, retention disposition, deletion, masking or backup expiry is authorized by this runbook.

## 2. Prerequisites — do not execute until all are true

1. A dedicated integration harness accepts an explicit database path and synthetic fixture seed; it has no default path and refuses paths outside the campaign mount.
2. The harness can report whether the transaction callback was entered, whether payment/allocation/receipt/audit rows changed, and the before/after integer-paise control totals.
3. The harness reopens the database after the injected failure and runs SQLite `integrity_check` and `foreign_key_check`.
4. A disposable Linux VM/runner is available with root privileges, loopback filesystem support and no valuable data on the test image.
5. A reviewer has checked the harness's path validation and cleanup behavior before destructive filesystem tests.

If the harness is absent, stop. Do not substitute a hand-written command that points the application at an arbitrary path.

## 3. Environment and evidence capture

Record the exact commit, Node version, SQLite engine version, kernel, distribution, filesystem type, mount options, loopback image size, harness version, test seed, command, timestamps and exit status. Store sanitized logs only. Do not record secrets, real identities, personal paths or raw records.

## 4. Disposable loopback filesystem setup

Use a disposable VM and create a uniquely named campaign directory under a known scratch location. Create a loopback image inside that directory, format it as ext4, and mount it at a dedicated mount point. The operator must verify the mount source and target with `findmnt` before any test. The campaign script must track the exact image, mount and directory it created.

Do not copy/paste a generic cleanup command such as recursive deletion of a variable path. Cleanup must unmount only the mount created by this run, then remove only the exact image and directory recorded by the campaign. If mount identity cannot be verified, stop and leave cleanup for a human operator.

## 5. Required independent scenarios

### F1 — Baseline write

Initialize the synthetic database on the disposable mount, seed fixtures and run a valid transaction. Verify the expected control totals, close and reopen the database, and capture integrity/foreign-key checks. This proves the harness itself can run on the selected mount before fault injection.

### F2 — Physical ENOSPC

On the disposable filesystem only, consume the remaining free space using a separately named filler file until the harness observes a controlled write failure. Do not use an unbounded fill loop; calculate a conservative bound from the image size and stop on the first expected failure. Run the synthetic transaction through the harness. Verify the callback/commit boundary, no partial dependent records, reopen behavior, integrity and unchanged financial totals. Distinguish filesystem ENOSPC from SQLite page-quota exhaustion.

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

**NOT RUN.** The repository currently has SQLite-level page-quota and query-only simulations only. A path-confined synthetic integration harness, disposable Linux loopback environment, execution evidence and independent review remain outstanding. No production filesystem, database or storage topology has been qualified.
