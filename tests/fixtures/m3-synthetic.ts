import type { AuditEvent } from '../../domain/audit/events'
import type { ContributionPolicy, MonthlyObligation } from '../../domain/contributions/model'
import type { FamilyRecord } from '../../domain/family/family'
import type { PaymentRecord } from '../../domain/payments/model'
import type { ReceiptRecord } from '../../domain/receipts/model'

export const syntheticFamily: FamilyRecord = {
  hof: {
    hof_full_name: 'Synthetic Family One',
    family_id: 'FAM_SYNTH_001',
    ward_or_para: 'SYNTHETIC-WARD-A',
    primary_phone: 'SYNTHETIC-DO-NOT-CALL',
    family_member_count: 4,
    contribution_category: 'STANDARD'
  },
  joinedOn: '2026-01-01',
  status: 'ACTIVE',
  resourceScope: 'org:ljm',
  verifiedByAccountId: 'SECRETARY-SYNTH-001',
  verifiedAt: '2026-01-01T00:00:00.000Z',
  verificationEvidenceRef: 'SYNTH-EVIDENCE-001',
  createdAt: '2026-01-01T00:00:00.000Z',
  createdBy: 'SECRETARY-SYNTH-001'
}

export const syntheticFamilyTwo: FamilyRecord = {
  ...syntheticFamily,
  hof: {
    ...syntheticFamily.hof,
    hof_full_name: 'Synthetic Family Two',
    family_id: 'FAM_SYNTH_002'
  }
}

export const syntheticPolicy: ContributionPolicy = {
  id: 'POLICY_SYNTH_001',
  amountPaise: 10_000,
  effectiveFrom: '2026-01',
  decisionReference: 'SYNTH-DECISION-001',
  approvedBy: 'PRESIDENT-SYNTH-001',
  approvedAt: '2025-12-20T00:00:00.000Z',
  reasonCode: 'BASELINE_SYNTHETIC'
}

export const syntheticObligation: MonthlyObligation = {
  id: 'OBLIGATION_SYNTH_001',
  familyId: 'FAM_SYNTH_001',
  year: 2026,
  month: 1,
  expectedAmountPaise: 10_000,
  policyId: 'POLICY_SYNTH_001',
  resourceScope: 'org:ljm',
  createdAt: '2026-01-01T00:00:00.000Z',
  createdBy: 'TREASURER-SYNTH-001'
}

export const syntheticPayment: PaymentRecord = {
  id: 'PAYMENT_SYNTH_001',
  familyId: 'FAM_SYNTH_001',
  amountPaise: 10_000,
  method: 'CASH',
  receivedAt: '2026-01-02T10:00:00.000Z',
  recordedAt: '2026-01-02T10:01:00.000Z',
  recordedBy: 'TREASURER-SYNTH-001',
  idempotencyKey: 'IDEMPOTENCY-SYNTH-001',
  requestHash: 'sha256:synth-payment-001',
  allocations: [{ obligationId: 'OBLIGATION_SYNTH_001', amountPaise: 10_000 }],
  unallocatedCreditPaise: 0,
  resourceScope: 'org:ljm'
}

export const syntheticReceipt: ReceiptRecord = {
  id: 'RECEIPT_SYNTH_001',
  receiptNumber: 'LJM-SYNTH-2026-0001',
  paymentId: 'PAYMENT_SYNTH_001',
  issuedAt: '2026-01-02T10:02:00.000Z',
  issuedBy: 'SECRETARY-SYNTH-001',
  resourceScope: 'org:ljm'
}

export const syntheticAuditEvent: AuditEvent = {
  id: 'AUDIT_SYNTH_001',
  actorAccountId: 'TREASURER-SYNTH-001',
  action: 'PAYMENT_RECORDED',
  targetType: 'PAYMENT',
  targetId: 'PAYMENT_SYNTH_001',
  occurredAt: '2026-01-02T10:01:00.000Z',
  reasonCode: 'SYNTHETIC_TEST',
  authorityReference: 'SYNTH-DELEGATION-001',
  correlationId: 'CORRELATION-SYNTH-001',
  resourceScope: 'org:ljm',
  changedFields: ['amountPaise', 'allocations']
}
