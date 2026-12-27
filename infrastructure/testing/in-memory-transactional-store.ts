import type { AuditEvent } from '../../domain/audit/events'
import { validateAuditEvent } from '../../domain/audit/events'
import type { ContributionPolicy, MonthlyObligation } from '../../domain/contributions/model'
import { validateContributionPolicy, validateMonthlyObligation } from '../../domain/contributions/model'
import type { FamilyRecord } from '../../domain/family/family'
import { validateFamilyRecord } from '../../domain/family/family'
import type { PaymentRecord } from '../../domain/payments/model'
import { validatePaymentRecord } from '../../domain/payments/model'
import type { ReceiptRecord } from '../../domain/receipts/model'
import { validateReceiptRecord } from '../../domain/receipts/model'
import type {
  AuditEventRepository,
  ContributionPolicyRepository,
  FamilyRepository,
  ObligationRepository,
  Page,
  PaymentRepository,
  ReceiptRepository,
  TransactionManager,
  TransactionRepositories
} from '../../application/ports/repositories'

export class RepositoryConflictError extends Error {
  constructor(readonly code: string) {
    super(code)
    this.name = 'RepositoryConflictError'
  }
}

interface StoreState {
  families: Map<string, FamilyRecord>
  policies: Map<string, ContributionPolicy>
  obligations: Map<string, MonthlyObligation>
  payments: Map<string, PaymentRecord>
  receipts: Map<string, ReceiptRecord>
  auditEvents: Map<string, AuditEvent>
  idempotency: Map<string, PaymentRecord>
  obligationKeys: Set<string>
  receiptNumbers: Set<string>
}

function cloneFamily(record: FamilyRecord): FamilyRecord {
  return { ...record, hof: { ...record.hof } }
}

function clonePayment(record: PaymentRecord): PaymentRecord {
  return { ...record, allocations: record.allocations.map(item => ({ ...item })) }
}

function cloneAuditEvent(event: AuditEvent): AuditEvent {
  return { ...event, changedFields: [...event.changedFields] }
}

function cloneState(state: StoreState): StoreState {
  return {
    families: new Map([...state.families].map(([key, value]) => [key, cloneFamily(value)])),
    policies: new Map([...state.policies].map(([key, value]) => [key, { ...value }])),
    obligations: new Map([...state.obligations].map(([key, value]) => [key, { ...value }])),
    payments: new Map([...state.payments].map(([key, value]) => [key, clonePayment(value)])),
    receipts: new Map([...state.receipts].map(([key, value]) => [key, { ...value }])),
    auditEvents: new Map([...state.auditEvents].map(([key, value]) => [key, cloneAuditEvent(value)])),
    idempotency: new Map([...state.idempotency].map(([key, value]) => [key, clonePayment(value)])),
    obligationKeys: new Set(state.obligationKeys),
    receiptNumbers: new Set(state.receiptNumbers)
  }
}

function emptyState(): StoreState {
  return {
    families: new Map(),
    policies: new Map(),
    obligations: new Map(),
    payments: new Map(),
    receipts: new Map(),
    auditEvents: new Map(),
    idempotency: new Map(),
    obligationKeys: new Set(),
    receiptNumbers: new Set()
  }
}

function page<T>(items: readonly T[], pageSize: number, idOf: (item: T) => string): Page<T> {
  if (!Number.isInteger(pageSize) || pageSize < 1 || pageSize > 100) {
    throw new RangeError('pageSize must be an integer from 1 to 100')
  }
  const selected = items.slice(0, pageSize)
  const last = selected[selected.length - 1]
  return items.length > pageSize && last
    ? { items: selected, nextCursor: idOf(last) }
    : { items: selected }
}

function idempotencyIndex(resourceScope: string, actorId: string, requestKey: string): string {
  return JSON.stringify([resourceScope, actorId, 'PAYMENT_RECORD', requestKey])
}

function createRepositories(state: StoreState, assertActive: () => void): TransactionRepositories {
  const families: FamilyRepository = {
    async create(record) {
      assertActive()
      const result = validateFamilyRecord(record)
      if (!result.success) throw new TypeError('INVALID_FAMILY_RECORD')
      const id = result.data.hof.family_id
      if (state.families.has(id)) throw new RepositoryConflictError('FAMILY_ID_ALREADY_EXISTS')
      state.families.set(id, cloneFamily(result.data))
    },
    async getById(id, resourceScope) {
      assertActive()
      const record = state.families.get(id)
      return record && record.resourceScope === resourceScope ? cloneFamily(record) : null
    },
    async listByScope(resourceScope, pageSize, afterId) {
      assertActive()
      const records = [...state.families.values()]
        .filter(record => record.resourceScope === resourceScope)
        .sort((left, right) => left.hof.family_id.localeCompare(right.hof.family_id))
        .filter(record => !afterId || record.hof.family_id > afterId)
      const result = page(records, pageSize, record => record.hof.family_id)
      return { ...result, items: result.items.map(cloneFamily) }
    }
  }

  const contributionPolicies: ContributionPolicyRepository = {
    async create(record) {
      assertActive()
      const result = validateContributionPolicy(record)
      if (!result.success) throw new TypeError('INVALID_CONTRIBUTION_POLICY')
      if (state.policies.has(result.data.id)) throw new RepositoryConflictError('POLICY_ID_ALREADY_EXISTS')
      if ([...state.policies.values()].some(item => item.effectiveFrom === result.data.effectiveFrom)) {
        throw new RepositoryConflictError('POLICY_EFFECTIVE_MONTH_ALREADY_EXISTS')
      }
      state.policies.set(result.data.id, { ...result.data })
    },
    async listAll() {
      assertActive()
      return [...state.policies.values()]
        .sort((left, right) => left.effectiveFrom.localeCompare(right.effectiveFrom))
        .map(item => ({ ...item }))
    }
  }

  const obligations: ObligationRepository = {
    async create(record) {
      assertActive()
      const result = validateMonthlyObligation(record)
      if (!result.success) throw new TypeError('INVALID_MONTHLY_OBLIGATION')
      const family = state.families.get(result.data.familyId)
      if (!family || family.resourceScope !== result.data.resourceScope) {
        throw new RepositoryConflictError('FAMILY_NOT_FOUND_OR_OUT_OF_SCOPE')
      }
      if (!state.policies.has(result.data.policyId)) {
        throw new RepositoryConflictError('CONTRIBUTION_POLICY_NOT_FOUND')
      }
      const key = JSON.stringify([result.data.resourceScope, result.data.familyId, result.data.year, result.data.month])
      if (state.obligations.has(result.data.id)) throw new RepositoryConflictError('OBLIGATION_ID_ALREADY_EXISTS')
      if (state.obligationKeys.has(key)) throw new RepositoryConflictError('FAMILY_PERIOD_OBLIGATION_ALREADY_EXISTS')
      state.obligations.set(result.data.id, { ...result.data })
      state.obligationKeys.add(key)
    },
    async getById(id, resourceScope) {
      assertActive()
      const record = state.obligations.get(id)
      return record && record.resourceScope === resourceScope ? { ...record } : null
    },
    async getByFamilyPeriod(familyId, year, month, resourceScope) {
      assertActive()
      const record = [...state.obligations.values()].find(item =>
        item.familyId === familyId && item.year === year && item.month === month && item.resourceScope === resourceScope
      )
      return record ? { ...record } : null
    }
  }

  const payments: PaymentRepository = {
    async createOrReplay(record) {
      assertActive()
      const result = validatePaymentRecord(record)
      if (!result.success) throw new TypeError('INVALID_PAYMENT_RECORD')
      const key = idempotencyIndex(result.data.resourceScope, result.data.recordedBy, result.data.idempotencyKey)
      const existing = state.idempotency.get(key)
      if (existing) {
        if (existing.requestHash !== result.data.requestHash) {
          throw new RepositoryConflictError('IDEMPOTENCY_KEY_REUSED_WITH_DIFFERENT_REQUEST')
        }
        return { outcome: 'REPLAYED', payment: clonePayment(existing) }
      }
      if (state.payments.has(result.data.id)) throw new RepositoryConflictError('PAYMENT_ID_ALREADY_EXISTS')

      const family = state.families.get(result.data.familyId)
      if (!family || family.resourceScope !== result.data.resourceScope) {
        throw new RepositoryConflictError('FAMILY_NOT_FOUND_OR_OUT_OF_SCOPE')
      }
      for (const allocation of result.data.allocations) {
        const obligation = state.obligations.get(allocation.obligationId)
        if (!obligation || obligation.resourceScope !== result.data.resourceScope || obligation.familyId !== result.data.familyId) {
          throw new RepositoryConflictError('OBLIGATION_NOT_FOUND_OR_OUT_OF_SCOPE')
        }
        const alreadyAllocated = [...state.payments.values()].reduce((total, payment) => {
          if (payment.resourceScope !== result.data.resourceScope) return total
          return total + payment.allocations
            .filter(item => item.obligationId === obligation.id)
            .reduce((subtotal, item) => subtotal + item.amountPaise, 0)
        }, 0)
        if (!Number.isSafeInteger(alreadyAllocated)
          || allocation.amountPaise > obligation.expectedAmountPaise - alreadyAllocated) {
          throw new RepositoryConflictError('OBLIGATION_ALLOCATION_EXCEEDS_REMAINING_DUE')
        }
      }

      const stored = clonePayment(result.data)
      state.payments.set(stored.id, stored)
      state.idempotency.set(key, stored)
      return { outcome: 'CREATED', payment: clonePayment(stored) }
    },
    async getById(id, resourceScope) {
      assertActive()
      const record = state.payments.get(id)
      return record && record.resourceScope === resourceScope ? clonePayment(record) : null
    }
  }

  const receipts: ReceiptRepository = {
    async create(record) {
      assertActive()
      const result = validateReceiptRecord(record)
      if (!result.success) throw new TypeError('INVALID_RECEIPT_RECORD')
      const payment = state.payments.get(result.data.paymentId)
      if (!payment || payment.resourceScope !== result.data.resourceScope) {
        throw new RepositoryConflictError('PAYMENT_NOT_FOUND_OR_OUT_OF_SCOPE')
      }
      if (state.receipts.has(result.data.id)) throw new RepositoryConflictError('RECEIPT_ID_ALREADY_EXISTS')
      if (state.receiptNumbers.has(result.data.receiptNumber)) {
        throw new RepositoryConflictError('RECEIPT_NUMBER_ALREADY_USED')
      }
      state.receipts.set(result.data.id, { ...result.data })
      state.receiptNumbers.add(result.data.receiptNumber)
    },
    async getByNumber(receiptNumber, resourceScope) {
      assertActive()
      const record = [...state.receipts.values()].find(item =>
        item.receiptNumber === receiptNumber && item.resourceScope === resourceScope
      )
      return record ? { ...record } : null
    }
  }

  const auditEvents: AuditEventRepository = {
    async append(event) {
      assertActive()
      const result = validateAuditEvent(event)
      if (!result.success) throw new TypeError('INVALID_AUDIT_EVENT')
      if (state.auditEvents.has(result.data.id)) throw new RepositoryConflictError('AUDIT_EVENT_ID_ALREADY_EXISTS')
      state.auditEvents.set(result.data.id, cloneAuditEvent(result.data))
    },
    async listForTarget(targetType, targetId, resourceScope) {
      assertActive()
      return [...state.auditEvents.values()]
        .filter(event => event.targetType === targetType && event.targetId === targetId && event.resourceScope === resourceScope)
        .sort((left, right) => left.occurredAt.localeCompare(right.occurredAt) || left.id.localeCompare(right.id))
        .map(cloneAuditEvent)
    }
  }

  return { families, contributionPolicies, obligations, payments, receipts, auditEvents }
}

/**
 * Test-only reference adapter. It is process-local, non-durable and not safe for
 * production or multiple instances. It exists to exercise repository contracts.
 */
export class InMemoryTransactionalStore implements TransactionManager {
  private state = emptyState()
  private queue: Promise<void> = Promise.resolve()

  async runInTransaction<T>(work: (repositories: TransactionRepositories) => Promise<T>): Promise<T> {
    let release: () => void = () => undefined
    const previous = this.queue
    this.queue = new Promise<void>((resolve) => {
      release = resolve
    })
    await previous

    let active = false
    try {
      const draft = cloneState(this.state)
      active = true
      const assertActive = () => {
        if (!active) throw new Error('TRANSACTION_CLOSED')
      }
      const result = await work(createRepositories(draft, assertActive))
      this.state = draft
      return result
    } finally {
      active = false
      release()
    }
  }

  async countsForTests(): Promise<Readonly<Record<string, number>>> {
    return {
      families: this.state.families.size,
      policies: this.state.policies.size,
      obligations: this.state.obligations.size,
      payments: this.state.payments.size,
      receipts: this.state.receipts.size,
      auditEvents: this.state.auditEvents.size
    }
  }
}
