import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import process from 'node:process'
import { describe, expect, it } from 'vitest'

import type { TransactionRepositories } from '../../application/ports/repositories'
import { SqliteTransactionalStore } from '../../infrastructure/testing/sqlite-transactional-store'
import {
  syntheticAuditEvent,
  syntheticFamily,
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
      } finally {
        database.close()
      }
    })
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
    })
  })
})
