import { fork } from 'node:child_process'
import type { ForkOptions } from 'node:child_process'
import { createHash } from 'node:crypto'
import { chmodSync, copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'
import { Worker } from 'node:worker_threads'
import { describe, expect, it } from 'vitest'

import type { TransactionRepositories } from '../../application/ports/repositories'
import { SqliteTransactionalStore } from '../../infrastructure/testing/sqlite-transactional-store'
import {
  syntheticAuditEvent,
  syntheticFamily,
  syntheticFamilyTwo,
  syntheticObligation,
  syntheticPayment,
  syntheticPolicy,
  syntheticReceipt
} from '../fixtures/m3-synthetic'

const sqliteBuiltin = process.getBuiltinModule('node:sqlite')
if (!sqliteBuiltin) throw new Error('NODE_SQLITE_BUILTIN_UNAVAILABLE')
const { DatabaseSync } = sqliteBuiltin as typeof import('node:sqlite')

async function withTemporaryStore(
  work: (store: SqliteTransactionalStore, path: string) => Promise<void>
): Promise<void> {
  const directory = mkdtempSync(join(tmpdir(), 'ljm-sqlite-contract-'))
  const path = join(directory, 'ljm-test.sqlite')
  const store = new SqliteTransactionalStore(path)
  try {
    await work(store, path)
  } finally {
    store.close()
    rmSync(directory, { recursive: true, force: true })
  }
}

async function seedBase(repositories: TransactionRepositories): Promise<void> {
  await repositories.families.create(syntheticFamily)
  await repositories.contributionPolicies.create(syntheticPolicy)
  await repositories.obligations.create(syntheticObligation)
}

function resetDatabaseToSchemaV1(path: string, insertInvalidScopeRow = false): void {
  const database = new DatabaseSync(path, { enableForeignKeyConstraints: true, defensive: true })
  try {
    database.exec([
      'DROP TRIGGER IF EXISTS obligations_scope_guard;',
      'DROP TRIGGER IF EXISTS payments_scope_guard;',
      'DROP TRIGGER IF EXISTS allocations_scope_guard;',
      'DROP TRIGGER IF EXISTS receipts_scope_guard;',
      'DROP TRIGGER IF EXISTS schema_migrations_no_update;',
      'DROP TRIGGER IF EXISTS schema_migrations_no_delete;',
      'DROP TABLE IF EXISTS schema_migrations;',
      'PRAGMA user_version = 1;'
    ].join('\n'))
    if (insertInvalidScopeRow) {
      const insert = database.prepare(
        'INSERT INTO obligations (obligation_id, resource_scope, family_id, year, month, policy_id, expected_amount_paise, payload) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
      )
      try {
        insert.run('OBLIGATION_SYNTH_BAD_SCOPE', 'org:other', 'FAM_SYNTH_001', 2026, 2, 'POLICY_SYNTH_001', 10_000, '{}')
      } finally {
        insert.close()
      }
    }
  } finally {
    database.close()
  }
}
interface SqliteWorkerMessage {
  readonly type: string
  readonly outcome?: string
  readonly error?: string
}

function waitForWorkerMessage(
  worker: Worker,
  expectedType: string,
  timeoutMs = 10_000
): Promise<SqliteWorkerMessage> {
  return new Promise((resolve, reject) => {
    let timer: ReturnType<typeof setTimeout> | undefined
    let onMessage: (message: SqliteWorkerMessage) => void = () => undefined
    let onError: (error: Error) => void = () => undefined
    let onExit: (code: number) => void = () => undefined

    const cleanup = () => {
      if (timer) clearTimeout(timer)
      worker.off('message', onMessage)
      worker.off('error', onError)
      worker.off('exit', onExit)
    }
    onMessage = (message: SqliteWorkerMessage) => {
      if (message.type === 'fatal') {
        cleanup()
        reject(new Error(message.error ?? 'SQLITE_WORKER_FAILED'))
      } else if (message.type === expectedType) {
        cleanup()
        resolve(message)
      }
    }
    onError = (error: Error) => {
      cleanup()
      reject(error)
    }
    onExit = (code: number) => {
      cleanup()
      reject(new Error(`SQLITE_WORKER_EXITED_BEFORE_${expectedType}:${code}`))
    }
    timer = setTimeout(() => {
      cleanup()
      reject(new Error(`SQLITE_WORKER_TIMEOUT:${expectedType}`))
    }, timeoutMs)
    worker.on('message', onMessage)
    worker.on('error', onError)
    worker.on('exit', onExit)
  })
}

function waitForWorkerExit(worker: Worker): Promise<number> {
  return new Promise((resolve) => {
    worker.once('exit', resolve)
  })
}

function waitForChildMessage(
  child: ReturnType<typeof fork>,
  expectedType: string,
  timeoutMs = 10_000
): Promise<SqliteWorkerMessage> {
  return new Promise((resolve, reject) => {
    let timer: ReturnType<typeof setTimeout> | undefined
    let onMessage: (message: SqliteWorkerMessage) => void = () => undefined
    let onError: (error: Error) => void = () => undefined
    let onExit: (code: number | null, signal: NodeJS.Signals | null) => void = () => undefined

    const cleanup = () => {
      if (timer) clearTimeout(timer)
      child.off('message', onMessage)
      child.off('error', onError)
      child.off('exit', onExit)
    }
    onMessage = (message: SqliteWorkerMessage) => {
      if (message.type === 'fatal') {
        cleanup()
        reject(new Error(message.error ?? 'SQLITE_CHILD_PROCESS_FAILED'))
      } else if (message.type === expectedType) {
        cleanup()
        resolve(message)
      }
    }
    onError = (error: Error) => {
      cleanup()
      reject(error)
    }
    onExit = (code, signal) => {
      cleanup()
      reject(new Error(`SQLITE_CHILD_EXITED_BEFORE_${expectedType}:${code ?? signal ?? 'unknown'}`))
    }
    timer = setTimeout(() => {
      cleanup()
      reject(new Error(`SQLITE_CHILD_TIMEOUT:${expectedType}`))
    }, timeoutMs)
    child.on('message', onMessage)
    child.on('error', onError)
    child.on('exit', onExit)
  })
}

function waitForChildExit(child: ReturnType<typeof fork>): Promise<{
  readonly code: number | null
  readonly signal: NodeJS.Signals | null
}> {
  return new Promise((resolve) => {
    child.once('exit', (code, signal) => resolve({ code, signal }))
  })
}


async function openWithConcurrentProcesses(path: string): Promise<void> {
  const fixturePath = fileURLToPath(new URL('../fixtures/m3-sqlite-startup-race.ts', import.meta.url))
  const options: ForkOptions = { execArgv: ['--import', 'tsx'], stdio: ['ignore', 'ignore', 'ignore', 'ipc'] }
  const children = [
    fork(fixturePath, [path], options),
    fork(fixturePath, [path], options)
  ]
  const exits = children.map(waitForChildExit)

  try {
    await Promise.all(children.map(child => waitForChildMessage(child, 'ready')))
    const opened = children.map(child => waitForChildMessage(child, 'opened'))
    for (const child of children) child.send({ type: 'open' })
    await Promise.all(opened)
    expect(await Promise.all(exits)).toEqual([
      { code: 0, signal: null },
      { code: 0, signal: null }
    ])
  } finally {
    for (const child of children) {
      if (child.exitCode === null && child.signalCode === null) child.kill('SIGKILL')
    }
    await Promise.all(exits)
  }
}

describe('M3 Node SQLite non-production adapter contracts', () => {
  it('persists validated family, policy, obligation, payment, receipt and audit records after reopen', async () => {
    await withTemporaryStore(async (store, path) => {
      await store.runInTransaction(async (repositories) => {
        await seedBase(repositories)
      })
      await store.runInTransaction(async (repositories) => {
        await repositories.payments.createOrReplay(syntheticPayment)
        await repositories.receipts.create(syntheticReceipt)
        await repositories.auditEvents.append(syntheticAuditEvent)
      })
      store.close()

      const reopened = new SqliteTransactionalStore(path)
      try {
        const records = await reopened.runInTransaction(async repositories => ({
          family: await repositories.families.getById('FAM_SYNTH_001', 'org:ljm'),
          policy: await repositories.contributionPolicies.listAll(),
          obligation: await repositories.obligations.getByFamilyPeriod('FAM_SYNTH_001', 2026, 1, 'org:ljm'),
          payment: await repositories.payments.getById('PAYMENT_SYNTH_001', 'org:ljm'),
          receipt: await repositories.receipts.getByNumber('LJM-SYNTH-2026-0001', 'org:ljm'),
          audit: await repositories.auditEvents.listForTarget('PAYMENT', 'PAYMENT_SYNTH_001', 'org:ljm')
        }))
        expect(records.family?.hof.family_id).toBe('FAM_SYNTH_001')
        expect(records.policy).toHaveLength(1)
        expect(records.obligation?.expectedAmountPaise).toBe(10_000)
        expect(records.payment?.amountPaise).toBe(10_000)
        expect(records.receipt?.receiptNumber).toBe('LJM-SYNTH-2026-0001')
        expect(records.audit).toHaveLength(1)
      } finally {
        reopened.close()
      }
    })
  })

  it('produces reconciled integer-paise control totals across payments, allocations, credit and obligations', async () => {
    await withTemporaryStore(async (store, path) => {
      const secondObligation = {
        ...syntheticObligation,
        id: 'OBLIGATION_SYNTH_002',
        month: 2,
        createdAt: '2026-02-01T00:00:00.000Z'
      }
      const secondPayment = {
        ...syntheticPayment,
        id: 'PAYMENT_SYNTH_002',
        amountPaise: 15_000,
        receivedAt: '2026-02-02T10:00:00.000Z',
        recordedAt: '2026-02-02T10:01:00.000Z',
        idempotencyKey: 'IDEMPOTENCY-SYNTH-002',
        requestHash: 'sha256:synth-payment-002',
        allocations: [{ obligationId: 'OBLIGATION_SYNTH_002', amountPaise: 10_000 }],
        unallocatedCreditPaise: 5_000
      }
      const secondReceipt = {
        ...syntheticReceipt,
        id: 'RECEIPT_SYNTH_002',
        receiptNumber: 'LJM-SYNTH-2026-0002',
        paymentId: 'PAYMENT_SYNTH_002',
        issuedAt: '2026-02-02T10:02:00.000Z'
      }
      const secondAudit = {
        ...syntheticAuditEvent,
        id: 'AUDIT_SYNTH_002',
        targetId: 'PAYMENT_SYNTH_002',
        occurredAt: '2026-02-02T10:01:00.000Z',
        correlationId: 'CORRELATION-SYNTH-002'
      }

      await store.runInTransaction(async (repositories) => {
        await seedBase(repositories)
        await repositories.obligations.create(secondObligation)
        await repositories.payments.createOrReplay(syntheticPayment)
        await repositories.payments.createOrReplay(secondPayment)
        await repositories.receipts.create(syntheticReceipt)
        await repositories.receipts.create(secondReceipt)
        await repositories.auditEvents.append(syntheticAuditEvent)
        await repositories.auditEvents.append(secondAudit)
      })
      store.close()

      const database = new DatabaseSync(path, { enableForeignKeyConstraints: true, defensive: true })
      try {
        const totals = database.prepare(`
          SELECT
            COALESCE((SELECT SUM(amount_paise) FROM payments), 0) AS payment_total_paise,
            COALESCE((SELECT SUM(amount_paise) FROM payment_allocations), 0) AS allocated_total_paise,
            COALESCE((SELECT SUM(CAST(json_extract(payload, '$.unallocatedCreditPaise') AS INTEGER)) FROM payments), 0) AS unallocated_credit_total_paise,
            COALESCE((SELECT SUM(expected_amount_paise) FROM obligations), 0) AS obligation_total_paise,
            COALESCE((SELECT SUM(o.expected_amount_paise - COALESCE((
              SELECT SUM(a.amount_paise) FROM payment_allocations a WHERE a.obligation_id = o.obligation_id
            ), 0)) FROM obligations o), 0) AS outstanding_due_total_paise
        `).get() as {
          payment_total_paise: number
          allocated_total_paise: number
          unallocated_credit_total_paise: number
          obligation_total_paise: number
          outstanding_due_total_paise: number
        }
        expect(totals).toEqual({
          payment_total_paise: 25_000,
          allocated_total_paise: 20_000,
          unallocated_credit_total_paise: 5_000,
          obligation_total_paise: 20_000,
          outstanding_due_total_paise: 0
        })

        const paymentVariances = database.prepare(`
          SELECT COUNT(*) AS total FROM payments p
          WHERE p.amount_paise <> COALESCE((
            SELECT SUM(a.amount_paise) FROM payment_allocations a WHERE a.payment_id = p.payment_id
          ), 0) + CAST(json_extract(p.payload, '$.unallocatedCreditPaise') AS INTEGER)
        `).get() as { total: number }
        const overallocatedObligations = database.prepare(`
          SELECT COUNT(*) AS total FROM obligations o
          WHERE COALESCE((
            SELECT SUM(a.amount_paise) FROM payment_allocations a WHERE a.obligation_id = o.obligation_id
          ), 0) > o.expected_amount_paise
        `).get() as { total: number }
        const scopeViolations = database.prepare(`
          SELECT COUNT(*) AS total
          FROM payment_allocations a
          JOIN payments p ON p.payment_id = a.payment_id
          JOIN obligations o ON o.obligation_id = a.obligation_id
          WHERE p.resource_scope <> o.resource_scope OR p.family_id <> o.family_id
        `).get() as { total: number }
        const unlinkedReceipts = database.prepare(`
          SELECT COUNT(*) AS total FROM receipts r
          LEFT JOIN payments p ON p.payment_id = r.payment_id AND p.resource_scope = r.resource_scope
          WHERE p.payment_id IS NULL
        `).get() as { total: number }
        const paymentsWithoutAudit = database.prepare(`
          SELECT COUNT(*) AS total FROM payments p
          WHERE NOT EXISTS (
            SELECT 1 FROM audit_events e
            WHERE e.target_type = 'PAYMENT' AND e.target_id = p.payment_id AND e.resource_scope = p.resource_scope
          )
        `).get() as { total: number }
        const receipts = database.prepare('SELECT COUNT(*) AS total FROM receipts').get() as { total: number }
        const auditEvents = database.prepare('SELECT COUNT(*) AS total FROM audit_events').get() as { total: number }

        expect(paymentVariances.total).toBe(0)
        expect(overallocatedObligations.total).toBe(0)
        expect(scopeViolations.total).toBe(0)
        expect(unlinkedReceipts.total).toBe(0)
        expect(paymentsWithoutAudit.total).toBe(0)
        expect(receipts.total).toBe(2)
        expect(auditEvents.total).toBe(2)
        expect(database.prepare('PRAGMA integrity_check').get()).toMatchObject({ integrity_check: 'ok' })
        expect(database.prepare('PRAGMA foreign_key_check').all()).toHaveLength(0)
      } finally {
        database.close()
      }
    })
  })

  it('rolls back payment, receipt and audit rows atomically after injected failure', async () => {
    await withTemporaryStore(async (store) => {
      await store.runInTransaction(async (repositories) => {
        await seedBase(repositories)
      })
      await expect(store.runInTransaction(async (repositories) => {
        await repositories.payments.createOrReplay(syntheticPayment)
        await repositories.receipts.create(syntheticReceipt)
        await repositories.auditEvents.append(syntheticAuditEvent)
        throw new Error('INJECTED_SQLITE_TRANSACTION_FAILURE')
      })).rejects.toThrow('INJECTED_SQLITE_TRANSACTION_FAILURE')

      expect(store.countsForTests()).toMatchObject({
        families: 1,
        policies: 1,
        obligations: 1,
        payments: 0,
        receipts: 0,
        auditEvents: 0
      })
    })
  })

  it('enforces idempotency and obligation allocation limits in SQL transactions', async () => {
    await withTemporaryStore(async (store) => {
      await store.runInTransaction(async (repositories) => {
        await seedBase(repositories)
      })
      const first = await store.runInTransaction(repositories =>
        repositories.payments.createOrReplay(syntheticPayment)
      )
      const replay = await store.runInTransaction(repositories =>
        repositories.payments.createOrReplay(syntheticPayment)
      )
      expect(first.outcome).toBe('CREATED')
      expect(replay.outcome).toBe('REPLAYED')

      await expect(store.runInTransaction(repositories =>
        repositories.payments.createOrReplay({
          ...syntheticPayment,
          requestHash: 'sha256:changed-request'
        })
      )).rejects.toThrow('IDEMPOTENCY_KEY_REUSED_WITH_DIFFERENT_REQUEST')

      await expect(store.runInTransaction(repositories =>
        repositories.payments.createOrReplay({
          ...syntheticPayment,
          id: 'PAYMENT_SYNTH_002',
          idempotencyKey: 'IDEMPOTENCY-SYNTH-002',
          requestHash: 'sha256:synth-payment-002'
        })
      )).rejects.toThrow('OBLIGATION_ALLOCATION_EXCEEDS_REMAINING_DUE')
      expect(store.countsForTests()).toMatchObject({ payments: 1 })
    })
  })

  it('enforces append-only audit and receipt tables with database triggers', async () => {
    await withTemporaryStore(async (store, path) => {
      await store.runInTransaction(async (repositories) => {
        await seedBase(repositories)
        await repositories.payments.createOrReplay(syntheticPayment)
        await repositories.receipts.create(syntheticReceipt)
        await repositories.auditEvents.append(syntheticAuditEvent)
      })
      store.close()

      const database = new DatabaseSync(path, { enableForeignKeyConstraints: true, defensive: true })
      try {
        const updateAudit = database.prepare('UPDATE audit_events SET target_id = ? WHERE event_id = ?')
        expect(() => updateAudit.run('PAYMENT_TAMPERED', 'AUDIT_SYNTH_001')).toThrow()
        updateAudit.close()

        const deleteAudit = database.prepare('DELETE FROM audit_events WHERE event_id = ?')
        expect(() => deleteAudit.run('AUDIT_SYNTH_001')).toThrow()
        deleteAudit.close()

        const deleteReceipt = database.prepare('DELETE FROM receipts WHERE receipt_id = ?')
        expect(() => deleteReceipt.run('RECEIPT_SYNTH_001')).toThrow()
        deleteReceipt.close()

        const updatePayment = database.prepare('UPDATE payments SET amount_paise = 1 WHERE payment_id = ?')
        expect(() => updatePayment.run('PAYMENT_SYNTH_001')).toThrow()
        updatePayment.close()

        const updateFamily = database.prepare('UPDATE families SET resource_scope = ? WHERE family_id = ?')
        expect(() => updateFamily.run('org:tampered', 'FAM_SYNTH_001')).toThrow()
        updateFamily.close()

        const updatePolicy = database.prepare('UPDATE contribution_policies SET effective_from = ? WHERE policy_id = ?')
        expect(() => updatePolicy.run('2027-01', 'POLICY_SYNTH_001')).toThrow()
        updatePolicy.close()

        const deletePolicy = database.prepare('DELETE FROM contribution_policies WHERE policy_id = ?')
        expect(() => deletePolicy.run('POLICY_SYNTH_001')).toThrow()
        deletePolicy.close()

        const updateObligation = database.prepare('UPDATE obligations SET expected_amount_paise = 1 WHERE obligation_id = ?')
        expect(() => updateObligation.run('OBLIGATION_SYNTH_001')).toThrow()
        updateObligation.close()

        const deleteObligation = database.prepare('DELETE FROM obligations WHERE obligation_id = ?')
        expect(() => deleteObligation.run('OBLIGATION_SYNTH_001')).toThrow()
        deleteObligation.close()

        const updateAllocation = database.prepare('UPDATE payment_allocations SET amount_paise = 1 WHERE payment_id = ?')
        expect(() => updateAllocation.run('PAYMENT_SYNTH_001')).toThrow()
        updateAllocation.close()

        const deleteAllocation = database.prepare('DELETE FROM payment_allocations WHERE payment_id = ?')
        expect(() => deleteAllocation.run('PAYMENT_SYNTH_001')).toThrow()
        deleteAllocation.close()
      } finally {
        database.close()
      }
    })
  })

  it('rejects unsupported schema versions before mutating the database file', async () => {
    const directory = mkdtempSync(join(tmpdir(), 'ljm-sqlite-version-'))
    const path = join(directory, 'future-schema.sqlite')
    const initial = new DatabaseSync(path)
    try {
      initial.exec('PRAGMA journal_mode = DELETE')
      initial.exec('PRAGMA user_version = 3')
    } finally {
      initial.close()
    }

    try {
      expect(() => new SqliteTransactionalStore(path)).toThrow('DATABASE_SCHEMA_VERSION_NEWER_THAN_ADAPTER')
      const verification = new DatabaseSync(path)
      try {
        const version = verification.prepare('PRAGMA user_version').get() as { user_version: number }
        const journal = verification.prepare('PRAGMA journal_mode').get() as { journal_mode: string }
        const tables = verification.prepare('SELECT name FROM sqlite_master WHERE type = \'table\'').all()
        expect(version.user_version).toBe(3)
        expect(journal.journal_mode).toBe('delete')
        expect(tables).toHaveLength(0)
      } finally {
        verification.close()
      }
    } finally {
      rmSync(directory, { recursive: true, force: true })
    }
  })

  it('serializes concurrent first-open schema initialization across OS processes', async () => {
    const directory = mkdtempSync(join(tmpdir(), 'ljm-sqlite-startup-'))
    const path = join(directory, 'fresh.sqlite')
    try {
      await openWithConcurrentProcesses(path)
      const verification = new DatabaseSync(path, { enableForeignKeyConstraints: true, defensive: true })
      try {
        const version = verification.prepare('PRAGMA user_version').get() as { user_version: number }
        const migrations = verification.prepare('SELECT COUNT(*) AS total FROM schema_migrations').get() as { total: number }
        expect(version.user_version).toBe(2)
        expect(migrations.total).toBe(1)
        expect(verification.prepare('PRAGMA integrity_check').get()).toMatchObject({ integrity_check: 'ok' })
        expect(verification.prepare('PRAGMA foreign_key_check').all()).toHaveLength(0)
      } finally {
        verification.close()
      }
    } finally {
      rmSync(directory, { recursive: true, force: true })
    }
  }, 20_000)

  it('serializes concurrent v1-to-v2 migrations across OS processes', async () => {
    await withTemporaryStore(async (store, path) => {
      await store.runInTransaction(repositories => seedBase(repositories))
      store.close()
      resetDatabaseToSchemaV1(path)

      await openWithConcurrentProcesses(path)
      const verification = new DatabaseSync(path, { enableForeignKeyConstraints: true, defensive: true })
      try {
        const version = verification.prepare('PRAGMA user_version').get() as { user_version: number }
        const migrations = verification.prepare('SELECT COUNT(*) AS total FROM schema_migrations').get() as { total: number }
        const families = verification.prepare('SELECT COUNT(*) AS total FROM families').get() as { total: number }
        expect(version.user_version).toBe(2)
        expect(migrations.total).toBe(1)
        expect(families.total).toBe(1)
        expect(verification.prepare('PRAGMA integrity_check').get()).toMatchObject({ integrity_check: 'ok' })
        expect(verification.prepare('PRAGMA foreign_key_check').all()).toHaveLength(0)
      } finally {
        verification.close()
      }
    })
  }, 20_000)

  it('migrates schema v1 atomically and enforces database-level resource-scope guards', async () => {
    await withTemporaryStore(async (store, path) => {
      await store.runInTransaction(async (repositories) => {
        await seedBase(repositories)
        await repositories.families.create({ ...syntheticFamilyTwo, resourceScope: 'org:other' })
        await repositories.obligations.create({
          ...syntheticObligation,
          id: 'OBLIGATION_SYNTH_002',
          familyId: 'FAM_SYNTH_002',
          month: 2,
          resourceScope: 'org:other'
        })
        await repositories.payments.createOrReplay(syntheticPayment)
        await repositories.payments.createOrReplay({
          ...syntheticPayment,
          id: 'PAYMENT_SYNTH_002',
          familyId: 'FAM_SYNTH_002',
          resourceScope: 'org:other',
          idempotencyKey: 'IDEMPOTENCY-SYNTH-002',
          requestHash: 'sha256:synth-payment-002',
          allocations: [{ obligationId: 'OBLIGATION_SYNTH_002', amountPaise: 10_000 }]
        })
        await repositories.receipts.create(syntheticReceipt)
        await repositories.auditEvents.append(syntheticAuditEvent)
      })
      store.close()
      resetDatabaseToSchemaV1(path)

      const migrated = new SqliteTransactionalStore(path)
      try {
        const verification = new DatabaseSync(path, { enableForeignKeyConstraints: true, defensive: true })
        try {
          const version = verification.prepare('PRAGMA user_version').get() as { user_version: number }
          const migration = verification.prepare('SELECT name FROM schema_migrations WHERE version = ?').get(2) as { name: string }
          expect(version.user_version).toBe(2)
          expect(migration.name).toBe('resource_scope_guards')

          const invalidObligation = verification.prepare(
            'INSERT INTO obligations (obligation_id, resource_scope, family_id, year, month, policy_id, expected_amount_paise, payload) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
          )
          expect(() => invalidObligation.run('OBLIGATION_SCOPE_ATTACK', 'org:other', 'FAM_SYNTH_001', 2026, 3, 'POLICY_SYNTH_001', 10_000, '{}')).toThrow('OBLIGATION_FAMILY_SCOPE_MISMATCH')
          invalidObligation.close()

          const invalidPayment = verification.prepare(
            'INSERT INTO payments (payment_id, resource_scope, family_id, recorded_by, idempotency_key, request_hash, amount_paise, payload) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
          )
          expect(() => invalidPayment.run('PAYMENT_SCOPE_ATTACK', 'org:other', 'FAM_SYNTH_001', 'TREASURER-SYNTH-001', 'IDEMPOTENCY-SCOPE-ATTACK', 'sha256:scope-attack', 10_000, '{}')).toThrow('PAYMENT_FAMILY_SCOPE_MISMATCH')
          invalidPayment.close()

          const invalidAllocation = verification.prepare(
            'INSERT INTO payment_allocations (payment_id, obligation_id, amount_paise) VALUES (?, ?, ?)'
          )
          expect(() => invalidAllocation.run('PAYMENT_SYNTH_001', 'OBLIGATION_SYNTH_002', 10_000)).toThrow('PAYMENT_ALLOCATION_SCOPE_MISMATCH')
          invalidAllocation.close()

          const invalidReceipt = verification.prepare(
            'INSERT INTO receipts (receipt_id, receipt_number, payment_id, resource_scope, payload) VALUES (?, ?, ?, ?, ?)'
          )
          expect(() => invalidReceipt.run('RECEIPT_SCOPE_ATTACK', 'LJM-SYNTH-2026-9999', 'PAYMENT_SYNTH_001', 'org:other', '{}')).toThrow('RECEIPT_PAYMENT_SCOPE_MISMATCH')
          invalidReceipt.close()

          const updateMigration = verification.prepare('UPDATE schema_migrations SET name = ? WHERE version = ?')
          expect(() => updateMigration.run('tampered', 2)).toThrow()
          updateMigration.close()
          const deleteMigration = verification.prepare('DELETE FROM schema_migrations WHERE version = ?')
          expect(() => deleteMigration.run(2)).toThrow()
          deleteMigration.close()
        } finally {
          verification.close()
        }

        const records = await migrated.runInTransaction(async repositories => ({
          familyOne: await repositories.families.getById('FAM_SYNTH_001', 'org:ljm'),
          familyTwo: await repositories.families.getById('FAM_SYNTH_002', 'org:other'),
          paymentOne: await repositories.payments.getById('PAYMENT_SYNTH_001', 'org:ljm'),
          paymentTwo: await repositories.payments.getById('PAYMENT_SYNTH_002', 'org:other')
        }))
        expect(records.familyOne?.hof.family_id).toBe('FAM_SYNTH_001')
        expect(records.familyTwo?.hof.family_id).toBe('FAM_SYNTH_002')
        expect(records.paymentOne?.amountPaise).toBe(10_000)
        expect(records.paymentTwo?.amountPaise).toBe(10_000)
      } finally {
        migrated.close()
      }
    })
  })

  it('rolls back a v1-to-v2 migration when legacy rows violate resource scope', async () => {
    await withTemporaryStore(async (store, path) => {
      await store.runInTransaction(repositories => seedBase(repositories))
      store.close()
      resetDatabaseToSchemaV1(path, true)

      expect(() => new SqliteTransactionalStore(path)).toThrow('DATABASE_SCOPE_INTEGRITY_MIGRATION_FAILED')

      const verification = new DatabaseSync(path, { enableForeignKeyConstraints: true, defensive: true })
      try {
        const version = verification.prepare('PRAGMA user_version').get() as { user_version: number }
        const migrationTable = verification.prepare('SELECT name FROM sqlite_master WHERE type = \'table\' AND name = \'schema_migrations\'').get()
        const scopeTrigger = verification.prepare('SELECT name FROM sqlite_master WHERE type = \'trigger\' AND name = \'obligations_scope_guard\'').get()
        const invalidRows = verification.prepare('SELECT COUNT(*) AS total FROM obligations WHERE obligation_id = ?').get('OBLIGATION_SYNTH_BAD_SCOPE') as { total: number }
        expect(version.user_version).toBe(1)
        expect(migrationTable).toBeUndefined()
        expect(scopeTrigger).toBeUndefined()
        expect(invalidRows.total).toBe(1)
      } finally {
        verification.close()
      }
    })
  })
  it('rejects invalid busy-timeout configuration before opening a database', () => {
    expect(() => new SqliteTransactionalStore(':memory:', -1)).toThrow('BUSY_TIMEOUT_OUT_OF_RANGE')
    expect(() => new SqliteTransactionalStore(':memory:', 30_001)).toThrow('BUSY_TIMEOUT_OUT_OF_RANGE')
  })

  it('enforces resource-scope isolation for family, obligation, payment and receipt repositories', async () => {
    await withTemporaryStore(async (store) => {
      await store.runInTransaction(async (repositories) => {
        await seedBase(repositories)
        expect(await repositories.families.getById('FAM_SYNTH_001', 'org:other')).toBeNull()
        expect(await repositories.obligations.getByFamilyPeriod('FAM_SYNTH_001', 2026, 1, 'org:other')).toBeNull()

        await expect(repositories.obligations.create({
          ...syntheticObligation,
          id: 'OBLIGATION_SYNTH_OTHER_SCOPE',
          resourceScope: 'org:other'
        })).rejects.toThrow('FAMILY_NOT_FOUND_OR_OUT_OF_SCOPE')

        await expect(repositories.payments.createOrReplay({
          ...syntheticPayment,
          id: 'PAYMENT_SYNTH_OTHER_SCOPE',
          idempotencyKey: 'IDEMPOTENCY-SYNTH-OTHER-SCOPE',
          requestHash: 'sha256:synth-payment-other-scope',
          resourceScope: 'org:other'
        })).rejects.toThrow('FAMILY_NOT_FOUND_OR_OUT_OF_SCOPE')

        await repositories.payments.createOrReplay(syntheticPayment)
        await expect(repositories.receipts.create({
          ...syntheticReceipt,
          resourceScope: 'org:other'
        })).rejects.toThrow('PAYMENT_NOT_FOUND_OR_OUT_OF_SCOPE')
      })
    })
  })

  it('serializes allocation checks across independent SQLite connections in worker threads', async () => {
    await withTemporaryStore(async (seedStore, path) => {
      await seedStore.runInTransaction(repositories => seedBase(repositories))
      seedStore.close()

      const signal = new Int32Array(new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT * 3))
      const workerUrl = new URL('../fixtures/m3-sqlite-concurrency-worker.ts', import.meta.url)
      const workers: Worker[] = []
      try {
        const holder = new Worker(workerUrl, {
          workerData: { mode: 'hold', path, signalBuffer: signal.buffer },
          execArgv: ['--import', 'tsx']
        })
        workers.push(holder)
        const holderExit = waitForWorkerExit(holder)
        await waitForWorkerMessage(holder, 'ready')

        const contender = new Worker(workerUrl, {
          workerData: { mode: 'compete', path, signalBuffer: signal.buffer },
          execArgv: ['--import', 'tsx']
        })
        workers.push(contender)
        const contenderExit = waitForWorkerExit(contender)
        await waitForWorkerMessage(contender, 'ready')

        const holderLocked = waitForWorkerMessage(holder, 'transaction-held')
        Atomics.store(signal, 0, 1)
        Atomics.notify(signal, 0)
        await holderLocked

        const contenderAttempting = waitForWorkerMessage(contender, 'attempting')
        const contenderResult = waitForWorkerMessage(contender, 'result')
        const holderCommitted = waitForWorkerMessage(holder, 'committed')
        Atomics.store(signal, 2, 1)
        Atomics.notify(signal, 2)
        await contenderAttempting
        await new Promise(resolve => setTimeout(resolve, 100))

        Atomics.store(signal, 1, 1)
        Atomics.notify(signal, 1)
        await holderCommitted
        const result = await contenderResult
        expect(result.error).toBe('OBLIGATION_ALLOCATION_EXCEEDS_REMAINING_DUE')
        const exitCodes = await Promise.all([holderExit, contenderExit])
        expect(exitCodes).toEqual([0, 0])

        const reopened = new SqliteTransactionalStore(path)
        try {
          expect(reopened.countsForTests()).toMatchObject({ payments: 1 })
        } finally {
          reopened.close()
        }
      } finally {
        Atomics.store(signal, 1, 1)
        Atomics.notify(signal, 1)
        Atomics.store(signal, 0, 1)
        Atomics.notify(signal, 0)
        Atomics.store(signal, 2, 1)
        Atomics.notify(signal, 2)
        await Promise.all(workers.map(worker => worker.terminate().catch(() => 0)))
      }
    })
  }, 20_000)

  it('serializes snapshot backup behind active writes and restores a checksum-verified database', async () => {
    await withTemporaryStore(async (store, path) => {
      let releaseTransaction: () => void = () => undefined
      const transactionGate = new Promise<void>((resolveGate) => {
        releaseTransaction = resolveGate
      })
      let notifyTransactionReady: () => void = () => undefined
      const transactionReady = new Promise<void>((resolveReady) => {
        notifyTransactionReady = resolveReady
      })

      const transaction = store.runInTransaction(async (repositories) => {
        await seedBase(repositories)
        await repositories.payments.createOrReplay(syntheticPayment)
        await repositories.receipts.create(syntheticReceipt)
        await repositories.auditEvents.append(syntheticAuditEvent)
        notifyTransactionReady()
        await transactionGate
      })

      const backupPath = join(dirname(path), 'ljm-backup.sqlite')
      const existingPath = join(dirname(path), 'existing-backup.sqlite')
      const restorePath = join(dirname(path), 'ljm-restored.sqlite')
      let backupPromise: Promise<number> | undefined

      try {
        await transactionReady
        await expect(store.backupTo(path)).rejects.toThrow('BACKUP_DESTINATION_MUST_DIFFER')
        writeFileSync(existingPath, 'do-not-overwrite')
        await expect(store.backupTo(existingPath)).rejects.toThrow('BACKUP_DESTINATION_ALREADY_EXISTS')
        expect(readFileSync(existingPath, 'utf8')).toBe('do-not-overwrite')

        backupPromise = store.backupTo(backupPath)
        expect(() => store.close()).toThrow('DATABASE_TRANSACTION_IN_PROGRESS')
        releaseTransaction()
        await transaction

        const pageCount = await backupPromise
        expect(pageCount).toBeGreaterThan(0)
        const backupBytes = readFileSync(backupPath)
        const manifest = {
          schemaVersion: 2,
          byteLength: backupBytes.byteLength,
          sha256: createHash('sha256').update(backupBytes).digest('hex')
        }
        expect(manifest.byteLength).toBeGreaterThan(0)
        expect(createHash('sha256').update(readFileSync(backupPath)).digest('hex')).toBe(manifest.sha256)

        const verification = new DatabaseSync(backupPath, {
          enableForeignKeyConstraints: true,
          defensive: true
        })
        try {
          expect(verification.prepare('PRAGMA integrity_check').get()).toMatchObject({ integrity_check: 'ok' })
          expect(verification.prepare('PRAGMA foreign_key_check').all()).toHaveLength(0)
          const version = verification.prepare('PRAGMA user_version').get() as { user_version: number }
          expect(version.user_version).toBe(manifest.schemaVersion)
        } finally {
          verification.close()
        }

        copyFileSync(backupPath, restorePath)
        expect(createHash('sha256').update(readFileSync(restorePath)).digest('hex')).toBe(manifest.sha256)

        const restored = new SqliteTransactionalStore(restorePath)
        try {
          const records = await restored.runInTransaction(async repositories => ({
            family: await repositories.families.getById('FAM_SYNTH_001', 'org:ljm'),
            policy: await repositories.contributionPolicies.listAll(),
            obligation: await repositories.obligations.getByFamilyPeriod('FAM_SYNTH_001', 2026, 1, 'org:ljm'),
            payment: await repositories.payments.getById('PAYMENT_SYNTH_001', 'org:ljm'),
            receipt: await repositories.receipts.getByNumber('LJM-SYNTH-2026-0001', 'org:ljm'),
            audit: await repositories.auditEvents.listForTarget('PAYMENT', 'PAYMENT_SYNTH_001', 'org:ljm')
          }))
          expect(records.family?.hof.family_id).toBe('FAM_SYNTH_001')
          expect(records.policy).toHaveLength(1)
          expect(records.obligation?.expectedAmountPaise).toBe(10_000)
          expect(records.payment?.amountPaise).toBe(10_000)
          expect(records.receipt?.receiptNumber).toBe('LJM-SYNTH-2026-0001')
          expect(records.audit).toHaveLength(1)
        } finally {
          restored.close()
        }
        expect(store.countsForTests()).toMatchObject({
          families: 1,
          policies: 1,
          obligations: 1,
          payments: 1,
          receipts: 1,
          auditEvents: 1
        })
      } finally {
        releaseTransaction()
        await transaction.catch(() => undefined)
        if (backupPromise) await backupPromise.catch(() => undefined)
      }
    })
  }, 20_000)

  it('rolls back uncommitted writes after abrupt worker-thread termination', async () => {
    await withTemporaryStore(async (seedStore, path) => {
      await seedStore.runInTransaction(repositories => seedBase(repositories))
      seedStore.close()

      const signal = new Int32Array(new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT * 2))
      const workerUrl = new URL('../fixtures/m3-sqlite-concurrency-worker.ts', import.meta.url)
      const worker = new Worker(workerUrl, {
        workerData: { mode: 'crash', path, signalBuffer: signal.buffer },
        execArgv: ['--import', 'tsx']
      })
      const workerExit = waitForWorkerExit(worker)

      try {
        await waitForWorkerMessage(worker, 'ready')
        const transactionHeld = waitForWorkerMessage(worker, 'transaction-held')
        Atomics.store(signal, 0, 1)
        Atomics.notify(signal, 0)
        await transactionHeld

        const terminationExitCode = await worker.terminate()
        const observedExitCode = await workerExit
        expect(terminationExitCode).not.toBe(0)
        expect(observedExitCode).toBe(terminationExitCode)

        const recovered = new SqliteTransactionalStore(path, 1_000)
        try {
          expect(recovered.countsForTests()).toMatchObject({
            families: 1,
            policies: 1,
            obligations: 1,
            payments: 0,
            receipts: 0,
            auditEvents: 0
          })

          const verification = new DatabaseSync(path, {
            enableForeignKeyConstraints: true,
            defensive: true
          })
          try {
            expect(verification.prepare('PRAGMA integrity_check').get()).toMatchObject({ integrity_check: 'ok' })
            expect(verification.prepare('PRAGMA foreign_key_check').all()).toHaveLength(0)
          } finally {
            verification.close()
          }
        } finally {
          recovered.close()
        }
      } finally {
        Atomics.store(signal, 1, 1)
        Atomics.notify(signal, 1)
        Atomics.store(signal, 0, 1)
        Atomics.notify(signal, 0)
        await worker.terminate().catch(() => 0)
      }
    })
  }, 20_000)

  it('serializes competing allocations across independent OS processes', async () => {
    await withTemporaryStore(async (seedStore, path) => {
      await seedStore.runInTransaction(repositories => seedBase(repositories))
      seedStore.close()

      const fixturePath = fileURLToPath(new URL('../fixtures/m3-sqlite-process-concurrency.ts', import.meta.url))
      const options: ForkOptions = { execArgv: ['--import', 'tsx'], stdio: ['ignore', 'ignore', 'ignore', 'ipc'] }
      const holder = fork(fixturePath, ['hold', path], options)
      const contender = fork(fixturePath, ['compete', path], options)
      const holderExit = waitForChildExit(holder)
      const contenderExit = waitForChildExit(contender)

      try {
        const holderReady = waitForChildMessage(holder, 'ready')
        const contenderReady = waitForChildMessage(contender, 'ready')
        await Promise.all([holderReady, contenderReady])

        const transactionHeld = waitForChildMessage(holder, 'transaction-held')
        const attempting = waitForChildMessage(contender, 'attempting')
        const contenderResult = waitForChildMessage(contender, 'result')
        const holderCommitted = waitForChildMessage(holder, 'committed')
        holder.send({ type: 'start' })
        await transactionHeld
        contender.send({ type: 'start' })
        await attempting

        const beforeCommit = await Promise.race([
          contenderResult.then(() => 'completed'),
          new Promise<'blocked'>(resolve => setTimeout(() => resolve('blocked'), 100))
        ])
        expect(beforeCommit).toBe('blocked')

        holder.send({ type: 'commit' })
        await holderCommitted
        const result = await contenderResult
        expect(result.error).toBe('OBLIGATION_ALLOCATION_EXCEEDS_REMAINING_DUE')
        expect(await holderExit).toEqual({ code: 0, signal: null })
        expect(await contenderExit).toEqual({ code: 0, signal: null })

        const reopened = new SqliteTransactionalStore(path)
        try {
          expect(reopened.countsForTests()).toMatchObject({
            families: 1,
            policies: 1,
            obligations: 1,
            payments: 1,
            receipts: 0,
            auditEvents: 0
          })
        } finally {
          reopened.close()
        }
      } finally {
        if (holder.exitCode === null && holder.signalCode === null) holder.kill('SIGKILL')
        if (contender.exitCode === null && contender.signalCode === null) contender.kill('SIGKILL')
        await Promise.all([holderExit, contenderExit])
      }
    })
  }, 20_000)

  it.skipIf(process.platform === 'win32')('recovers SQLite after the owning OS process is killed during an uncommitted write', async () => {
    await withTemporaryStore(async (seedStore, path) => {
      await seedStore.runInTransaction(repositories => seedBase(repositories))
      seedStore.close()

      const child = fork(
        fileURLToPath(new URL('../fixtures/m3-sqlite-process-crash.ts', import.meta.url)),
        [path],
        { execArgv: ['--import', 'tsx'], stdio: ['ignore', 'ignore', 'ignore', 'ipc'] }
      )
      const childExit = waitForChildExit(child)

      try {
        await waitForChildMessage(child, 'ready')
        await waitForChildMessage(child, 'transaction-held')
        expect(child.kill('SIGKILL')).toBe(true)
        expect(await childExit).toEqual({ code: null, signal: 'SIGKILL' })

        const recovered = new SqliteTransactionalStore(path, 1_000)
        try {
          expect(recovered.countsForTests()).toMatchObject({
            families: 1,
            policies: 1,
            obligations: 1,
            payments: 0,
            receipts: 0,
            auditEvents: 0
          })

          const verification = new DatabaseSync(path, {
            enableForeignKeyConstraints: true,
            defensive: true
          })
          try {
            expect(verification.prepare('PRAGMA integrity_check').get()).toMatchObject({ integrity_check: 'ok' })
            expect(verification.prepare('PRAGMA foreign_key_check').all()).toHaveLength(0)
          } finally {
            verification.close()
          }
        } finally {
          recovered.close()
        }
      } finally {
        if (child.exitCode === null && child.signalCode === null) child.kill('SIGKILL')
      }
    })
  }, 20_000)

  it.skipIf(process.platform === 'win32')('recovers a committed WAL transaction after the owning OS process is killed before graceful close', async () => {
    await withTemporaryStore(async (seedStore, path) => {
      await seedStore.runInTransaction(repositories => seedBase(repositories))
      seedStore.close()

      const child = fork(
        fileURLToPath(new URL('../fixtures/m3-sqlite-process-committed.ts', import.meta.url)),
        [path],
        { execArgv: ['--import', 'tsx'], stdio: ['ignore', 'ignore', 'ignore', 'ipc'] }
      )
      const childExit = waitForChildExit(child)

      try {
        await waitForChildMessage(child, 'ready')
        await waitForChildMessage(child, 'committed')

        const walPath = `${path}-wal`
        expect(existsSync(walPath)).toBe(true)
        expect(statSync(walPath).size).toBeGreaterThan(0)
        expect(child.kill('SIGKILL')).toBe(true)
        expect(await childExit).toEqual({ code: null, signal: 'SIGKILL' })

        const recovered = new SqliteTransactionalStore(path, 1_000)
        try {
          expect(recovered.countsForTests()).toMatchObject({
            families: 1,
            policies: 1,
            obligations: 1,
            payments: 1,
            receipts: 0,
            auditEvents: 0
          })
          const payment = await recovered.runInTransaction(repositories =>
            repositories.payments.getById('PAYMENT_SYNTH_001', 'org:ljm')
          )
          expect(payment).toMatchObject({ id: 'PAYMENT_SYNTH_001', amountPaise: 10_000 })

          const verification = new DatabaseSync(path, {
            enableForeignKeyConstraints: true,
            defensive: true
          })
          try {
            expect(verification.prepare('PRAGMA integrity_check').get()).toMatchObject({ integrity_check: 'ok' })
            expect(verification.prepare('PRAGMA foreign_key_check').all()).toHaveLength(0)
          } finally {
            verification.close()
          }
        } finally {
          recovered.close()
        }
      } finally {
        if (child.exitCode === null && child.signalCode === null) child.kill('SIGKILL')
        await childExit
      }
    })
  }, 20_000)

  it('reconciles synthetic cash, UPI, allocations, credit and obligation control totals without counting idempotent replay twice', async () => {
    await withTemporaryStore(async (store) => {
      await store.runInTransaction(async (repositories) => {
        await seedBase(repositories)
        await repositories.payments.createOrReplay({
          ...syntheticPayment,
          amountPaise: 8_000,
          method: 'CASH',
          allocations: [{ obligationId: syntheticObligation.id, amountPaise: 6_000 }],
          unallocatedCreditPaise: 2_000
        })
      })

      const secondPayment = {
        ...syntheticPayment,
        id: 'PAYMENT_SYNTH_002',
        amountPaise: 4_000,
        method: 'UPI' as const,
        idempotencyKey: 'IDEMPOTENCY-SYNTH-002',
        requestHash: 'sha256:synth-payment-002',
        allocations: [{ obligationId: syntheticObligation.id, amountPaise: 4_000 }],
        unallocatedCreditPaise: 0
      }
      await store.runInTransaction(repositories => repositories.payments.createOrReplay(secondPayment))
      const replay = await store.runInTransaction(repositories => repositories.payments.createOrReplay({
        ...syntheticPayment,
        amountPaise: 8_000,
        method: 'CASH',
        allocations: [{ obligationId: syntheticObligation.id, amountPaise: 6_000 }],
        unallocatedCreditPaise: 2_000
      }))
      expect(replay.outcome).toBe('REPLAYED')

      expect(store.financialControlTotalsForTests('org:ljm')).toEqual({
        paymentCount: 2,
        obligationCount: 1,
        allocationCount: 2,
        paymentAmountPaise: 12_000,
        cashReceivedPaise: 8_000,
        upiReceivedPaise: 4_000,
        allocatedPaise: 10_000,
        unallocatedCreditPaise: 2_000,
        expectedPaise: 10_000,
        outstandingPaise: 0,
        overAllocatedPaise: 0,
        overAllocatedObligationCount: 0
      })
      expect(store.financialControlTotalsForTests('org:other')).toMatchObject({
        paymentCount: 0,
        obligationCount: 0,
        paymentAmountPaise: 0,
        expectedPaise: 0
      })
    })
  })

  it('fails closed when an independent writer holds the SQLite lock beyond the configured busy timeout', async () => {
    const directory = mkdtempSync(join(tmpdir(), 'ljm-sqlite-lock-timeout-'))
    const path = join(directory, 'ljm-test.sqlite')
    const store = new SqliteTransactionalStore(path, 25)
    const blocker = new DatabaseSync(path, { enableForeignKeyConstraints: true, defensive: true })
    let callbackInvoked = false
    try {
      await store.runInTransaction(repositories => seedBase(repositories))
      blocker.exec('BEGIN IMMEDIATE')

      await expect(store.runInTransaction(async (repositories) => {
        callbackInvoked = true
        await repositories.payments.createOrReplay(syntheticPayment)
      })).rejects.toThrow(/database is locked/i)

      expect(callbackInvoked).toBe(false)
      blocker.exec('ROLLBACK')
      expect(store.countsForTests()).toMatchObject({
        families: 1,
        policies: 1,
        obligations: 1,
        payments: 0,
        receipts: 0,
        auditEvents: 0
      })
    } finally {
      if (blocker.isTransaction) blocker.exec('ROLLBACK')
      blocker.close()
      store.close()
      rmSync(directory, { recursive: true, force: true })
    }
  }, 20_000)

  it('rolls back all synthetic writes when SQLite reaches a configured page quota', async () => {
    const store = new SqliteTransactionalStore(':memory:')
    try {
      await store.runInTransaction(repositories => seedBase(repositories))
      const currentPageCount = store.pageCountForTests()
      expect(currentPageCount).toBeGreaterThan(0)
      expect(store.setMaxPageCountForTests(currentPageCount)).toBe(currentPageCount)

      await expect(store.runInTransaction(async (repositories) => {
        for (let index = 0; index < 2_000; index += 1) {
          await repositories.families.create({
            ...syntheticFamily,
            hof: {
              ...syntheticFamily.hof,
              family_id: `FAM_QUOTA_${String(index).padStart(4, '0')}`,
              hof_full_name: `Synthetic quota family ${index}`,
              primary_phone: `SYNTHETIC-DO-NOT-CALL-${index}`
            },
            verificationEvidenceRef: `SYNTH-QUOTA-EVIDENCE-${index}`
          })
        }
      })).rejects.toThrow(/database or disk is full/i)

      expect(store.countsForTests()).toMatchObject({
        families: 1,
        policies: 1,
        obligations: 1,
        payments: 0,
        receipts: 0,
        auditEvents: 0
      })
    } finally {
      store.close()
    }
  }, 20_000)

  it('rejects writes in SQLite query-only mode without persisting a partial payment', async () => {
    const store = new SqliteTransactionalStore(':memory:')
    try {
      await store.runInTransaction(repositories => seedBase(repositories))
      store.setQueryOnlyForTests(true)
      await expect(store.runInTransaction(repositories =>
        repositories.payments.createOrReplay(syntheticPayment)
      )).rejects.toThrow(/readonly database/i)
      store.setQueryOnlyForTests(false)

      expect(store.countsForTests()).toMatchObject({
        families: 1,
        policies: 1,
        obligations: 1,
        payments: 0,
        receipts: 0,
        auditEvents: 0
      })
    } finally {
      store.close()
    }
  })

  it('invalidates repository handles after the SQLite transaction closes', async () => {
    await withTemporaryStore(async (store) => {
      const captured: { repositories?: TransactionRepositories } = {}
      await store.runInTransaction(async (repositories) => {
        captured.repositories = repositories
      })
      const transaction = captured.repositories
      if (!transaction) throw new Error('TRANSACTION_CONTEXT_NOT_CAPTURED')
      await expect(transaction.families.listByScope('org:ljm', 1)).rejects.toThrow('TRANSACTION_CLOSED')

  it.skipIf(process.platform === 'win32' || process.getuid?.() === 0)('fails closed when OS directory permissions deny SQLite WAL writes', async () => {
    const directory = mkdtempSync(join(tmpdir(), 'ljm-sqlite-permission-denial-'))
    const path = join(directory, 'ljm-test.sqlite')
    const store = new SqliteTransactionalStore(path)
    let deniedStore: SqliteTransactionalStore | undefined

    try {
      await store.runInTransaction(repositories => seedBase(repositories))
      const baselineCounts = store.countsForTests()
      const baselineTotals = store.financialControlTotalsForTests('org:ljm')
      store.close()

      // The test runner must be unprivileged; chmod cannot constrain root.
      chmodSync(directory, 0o500)
      let writeError: unknown
      try {
        deniedStore = new SqliteTransactionalStore(path, 25)
        await deniedStore.runInTransaction(repositories =>
          repositories.payments.createOrReplay(syntheticPayment)
        )
      } catch (error) {
        writeError = error
      } finally {
        deniedStore?.close()
      }

      expect(writeError).toBeInstanceOf(Error)
      expect((writeError as Error).message).toMatch(/readonly|read-only|permission|unable to open database/i)
      chmodSync(directory, 0o700)

      const recovered = new SqliteTransactionalStore(path, 25)
      try {
        expect(recovered.countsForTests()).toEqual(baselineCounts)
        expect(recovered.financialControlTotalsForTests('org:ljm')).toEqual(baselineTotals)

        const verification = new DatabaseSync(path, {
          enableForeignKeyConstraints: true,
          defensive: true
        })
        try {
          expect(verification.prepare('PRAGMA integrity_check').get()).toMatchObject({ integrity_check: 'ok' })
          expect(verification.prepare('PRAGMA foreign_key_check').all()).toHaveLength(0)
        } finally {
          verification.close()
        }
      } finally {
        recovered.close()
      }
    } finally {
      chmodSync(directory, 0o700)
      store.close()
      rmSync(directory, { recursive: true, force: true })
    }
  }, 20_000)

    })
  })
})
