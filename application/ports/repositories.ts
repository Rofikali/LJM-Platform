import type { AuditEvent } from '../../domain/audit/events'
import type { ContributionPolicy, MonthlyObligation } from '../../domain/contributions/model'
import type { FamilyRecord } from '../../domain/family/family'
import type { PaymentRecord } from '../../domain/payments/model'
import type { ReceiptRecord } from '../../domain/receipts/model'

export interface Page<T> {
  readonly items: readonly T[]
  readonly nextCursor?: string
}

export interface FamilyRepository {
  create: (record: FamilyRecord) => Promise<void>
  getById: (id: string, resourceScope: string) => Promise<FamilyRecord | null>
  listByScope: (resourceScope: string, pageSize: number, afterId?: string) => Promise<Page<FamilyRecord>>
}

export interface ContributionPolicyRepository {
  create: (record: ContributionPolicy) => Promise<void>
  listAll: () => Promise<readonly ContributionPolicy[]>
}

export interface ObligationRepository {
  create: (record: MonthlyObligation) => Promise<void>
  getById: (id: string, resourceScope: string) => Promise<MonthlyObligation | null>
  getByFamilyPeriod: (familyId: string, year: number, month: number, resourceScope: string) => Promise<MonthlyObligation | null>
}

export interface PaymentRepository {
  createOrReplay: (record: PaymentRecord) => Promise<{
    readonly outcome: 'CREATED' | 'REPLAYED'
    readonly payment: PaymentRecord
  }>
  getById: (id: string, resourceScope: string) => Promise<PaymentRecord | null>
}

export interface ReceiptRepository {
  create: (record: ReceiptRecord) => Promise<void>
  getByNumber: (receiptNumber: string, resourceScope: string) => Promise<ReceiptRecord | null>
}

export interface AuditEventRepository {
  append: (event: AuditEvent) => Promise<void>
  listForTarget: (targetType: string, targetId: string, resourceScope: string) => Promise<readonly AuditEvent[]>
}

export interface TransactionRepositories {
  readonly families: FamilyRepository
  readonly contributionPolicies: ContributionPolicyRepository
  readonly obligations: ObligationRepository
  readonly payments: PaymentRepository
  readonly receipts: ReceiptRepository
  readonly auditEvents: AuditEventRepository
}

/** Infrastructure must commit every write in the callback or roll all of them back. */
export interface TransactionManager {
  runInTransaction: <T>(work: (repositories: TransactionRepositories) => Promise<T>) => Promise<T>
}
