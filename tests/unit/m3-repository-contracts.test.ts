import { describe, expect, it } from 'vitest'
import type { TransactionRepositories } from '../../application/ports/repositories'
import { InMemoryTransactionalStore, RepositoryConflictError } from '../../infrastructure/testing/in-memory-transactional-store'
import {
  syntheticAuditEvent,
  syntheticFamily,
  syntheticFamilyTwo,
  syntheticObligation,
  syntheticPayment,
  syntheticPolicy,
  syntheticReceipt
} from '../fixtures/m3-synthetic'

describe('M3 transactional repository reference contracts', () => {
  it('invalidates repository handles after a transaction closes', async () => {
    const store = new InMemoryTransactionalStore()
    const captured: { repositories?: TransactionRepositories } = {}
    await store.runInTransaction(async (repositories) => {
      captured.repositories = repositories
    })
    const transaction = captured.repositories
    if (!transaction) throw new Error('TRANSACTION_CONTEXT_NOT_CAPTURED')
    await expect(transaction.families.listByScope('org:ljm', 1)).rejects.toThrow('TRANSACTION_CLOSED')
  })

  it('enforces stable family IDs, exact resource scope and deterministic pagination', async () => {
    const store = new InMemoryTransactionalStore()
    await store.runInTransaction(async (repositories) => {
      await repositories.families.create(syntheticFamily)
      await repositories.families.create(syntheticFamilyTwo)
    })

    const hidden = await store.runInTransaction(repositories =>
      repositories.families.getById('FAM_SYNTH_001', 'org:other')
    )
    expect(hidden).toBeNull()

    const firstPage = await store.runInTransaction(repositories =>
      repositories.families.listByScope('org:ljm', 1)
    )
    expect(firstPage.items).toHaveLength(1)
    expect(firstPage.nextCursor).toBe('FAM_SYNTH_001')

    const secondPage = await store.runInTransaction(repositories =>
      repositories.families.listByScope('org:ljm', 1, firstPage.nextCursor)
    )
    expect(secondPage.items).toHaveLength(1)
    expect(secondPage.items[0]?.hof.family_id).toBe('FAM_SYNTH_002')
  })

  it('enforces unique family-period obligations', async () => {
    const store = new InMemoryTransactionalStore()
    await store.runInTransaction(async (repositories) => {
      await repositories.families.create(syntheticFamily)
      await repositories.contributionPolicies.create(syntheticPolicy)
      await repositories.obligations.create(syntheticObligation)
    })

    await expect(store.runInTransaction(repositories =>
      repositories.obligations.create({ ...syntheticObligation, id: 'OBLIGATION_SYNTH_002' })
    )).rejects.toBeInstanceOf(RepositoryConflictError)
  })

  it('replays identical idempotent payments and rejects request-hash mismatch', async () => {
    const store = new InMemoryTransactionalStore()
    await store.runInTransaction(async (repositories) => {
      await repositories.families.create(syntheticFamily)
      await repositories.contributionPolicies.create(syntheticPolicy)
      await repositories.obligations.create(syntheticObligation)
    })

    const first = await store.runInTransaction(repositories =>
      repositories.payments.createOrReplay(syntheticPayment)
    )
    const replay = await store.runInTransaction(repositories =>
      repositories.payments.createOrReplay(syntheticPayment)
    )
    expect(first.outcome).toBe('CREATED')
    expect(replay.outcome).toBe('REPLAYED')
    expect(replay.payment.id).toBe(first.payment.id)

    await expect(store.runInTransaction(repositories =>
      repositories.payments.createOrReplay({ ...syntheticPayment, requestHash: 'sha256:changed-request' })
    )).rejects.toThrow('IDEMPOTENCY_KEY_REUSED_WITH_DIFFERENT_REQUEST')
  })

  it('does not permit two concurrent payments to over-allocate one obligation', async () => {
    const store = new InMemoryTransactionalStore()
    await store.runInTransaction(async (repositories) => {
      await repositories.families.create(syntheticFamily)
      await repositories.contributionPolicies.create(syntheticPolicy)
      await repositories.obligations.create(syntheticObligation)
    })

    const secondPayment = {
      ...syntheticPayment,
      id: 'PAYMENT_SYNTH_002',
      idempotencyKey: 'IDEMPOTENCY-SYNTH-002',
      requestHash: 'sha256:synth-payment-002'
    }
    const results = await Promise.allSettled([
      store.runInTransaction(repositories => repositories.payments.createOrReplay(syntheticPayment)),
      store.runInTransaction(repositories => repositories.payments.createOrReplay(secondPayment))
    ])
    expect(results.filter(result => result.status === 'fulfilled')).toHaveLength(1)
    expect(results.filter(result => result.status === 'rejected')).toHaveLength(1)
    expect(await store.countsForTests()).toMatchObject({ payments: 1 })
  })

  it('enforces globally unique non-reusable receipt numbers', async () => {
    const store = new InMemoryTransactionalStore()
    await store.runInTransaction(async (repositories) => {
      await repositories.families.create(syntheticFamily)
      await repositories.contributionPolicies.create(syntheticPolicy)
      await repositories.obligations.create(syntheticObligation)
      await repositories.payments.createOrReplay(syntheticPayment)
      await repositories.receipts.create(syntheticReceipt)
    })

    await expect(store.runInTransaction(repositories =>
      repositories.receipts.create({ ...syntheticReceipt, id: 'RECEIPT_SYNTH_002' })
    )).rejects.toThrow('RECEIPT_NUMBER_ALREADY_USED')
  })

  it('stores append-only, minimized audit events and returns defensive copies', async () => {
    const store = new InMemoryTransactionalStore()
    await store.runInTransaction(repositories => repositories.auditEvents.append(syntheticAuditEvent))

    const events = await store.runInTransaction(repositories =>
      repositories.auditEvents.listForTarget('PAYMENT', 'PAYMENT_SYNTH_001', 'org:ljm')
    )
    expect(events).toHaveLength(1)
    const mutableFields = events[0]?.changedFields as unknown as string[] | undefined
    mutableFields?.push('callerMutation')

    const reread = await store.runInTransaction(repositories =>
      repositories.auditEvents.listForTarget('PAYMENT', 'PAYMENT_SYNTH_001', 'org:ljm')
    )
    expect(reread[0]?.changedFields).toEqual(['amountPaise', 'allocations'])
  })

  it('rolls back payment, receipt and audit writes together after an injected failure', async () => {
    const store = new InMemoryTransactionalStore()
    await store.runInTransaction(async (repositories) => {
      await repositories.families.create(syntheticFamily)
      await repositories.contributionPolicies.create(syntheticPolicy)
      await repositories.obligations.create(syntheticObligation)
    })

    await expect(store.runInTransaction(async (repositories) => {
      await repositories.payments.createOrReplay(syntheticPayment)
      await repositories.receipts.create(syntheticReceipt)
      await repositories.auditEvents.append(syntheticAuditEvent)
      throw new Error('INJECTED_TRANSACTION_FAILURE')
    })).rejects.toThrow('INJECTED_TRANSACTION_FAILURE')

    expect(await store.countsForTests()).toMatchObject({
      families: 1,
      policies: 1,
      obligations: 1,
      payments: 0,
      receipts: 0,
      auditEvents: 0
    })
  })
})
