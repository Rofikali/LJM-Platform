import { describe, expect, it } from 'vitest'
import { validateAuditEvent } from '../../domain/audit/events'
import {
  createMonthlyObligation,
  selectContributionPolicy,
  validateContributionPolicy,
  validateMonthlyObligation
} from '../../domain/contributions/model'
import { validateFamilyRecord } from '../../domain/family/family'
import {
  canAllocateToObligation,
  deriveObligationStatus,
  validatePaymentRecord
} from '../../domain/payments/model'
import { validateReceiptRecord } from '../../domain/receipts/model'
import {
  syntheticAuditEvent,
  syntheticFamily,
  syntheticObligation,
  syntheticPayment,
  syntheticPolicy,
  syntheticReceipt
} from '../fixtures/m3-synthetic'

describe('M3 runtime domain contracts', () => {
  it('accepts a family with only the approved six-field HOF payload', () => {
    expect(validateFamilyRecord(syntheticFamily).success).toBe(true)
  })

  it('rejects extra family and dependent-person fields', () => {
    expect(validateFamilyRecord({ ...syntheticFamily, dependentNames: ['Synthetic Person'] }).success).toBe(false)
    expect(validateFamilyRecord({
      ...syntheticFamily,
      hof: { ...syntheticFamily.hof, dependent_phone: 'SYNTHETIC-DO-NOT-CALL' }
    }).success).toBe(false)
  })

  it('rejects invalid calendar dates and incomplete archive metadata', () => {
    expect(validateFamilyRecord({ ...syntheticFamily, joinedOn: '2026-02-30' }).success).toBe(false)
    expect(validateFamilyRecord({ ...syntheticFamily, status: 'ARCHIVED' }).success).toBe(false)
  })

  it('accepts integer-paise contribution policies and rejects fractional paise', () => {
    expect(validateContributionPolicy(syntheticPolicy).success).toBe(true)
    expect(validateContributionPolicy({ ...syntheticPolicy, amountPaise: 10_000.5 }).success).toBe(false)
    expect(validateContributionPolicy({ ...syntheticPolicy, approvedAt: '2026-01-01T00:00:00.000Z' }).success).toBe(false)
  })

  it('selects the latest policy effective on or before the obligation month', () => {
    const laterPolicy = {
      ...syntheticPolicy,
      id: 'POLICY_SYNTH_002',
      amountPaise: 15_000,
      effectiveFrom: '2026-07',
      supersedesPolicyId: syntheticPolicy.id
    }
    const result = selectContributionPolicy([syntheticPolicy, laterPolicy], '2026-08')
    expect(result.success).toBe(true)
    if (result.success) expect(result.policy.id).toBe('POLICY_SYNTH_002')
  })

  it('does not apply a future policy to an earlier obligation month', () => {
    const futureOnly = { ...syntheticPolicy, effectiveFrom: '2027-01' }
    expect(selectContributionPolicy([futureOnly], '2026-12')).toEqual({
      success: false,
      reason: 'NO_POLICY_FOR_PERIOD'
    })
  })

  it('rejects duplicate policy effective months', () => {
    const duplicate = { ...syntheticPolicy, id: 'POLICY_SYNTH_002' }
    expect(selectContributionPolicy([syntheticPolicy, duplicate], '2026-02')).toEqual({
      success: false,
      reason: 'DUPLICATE_EFFECTIVE_MONTH'
    })
  })

  it('creates a full joining-month obligation and never back-bills earlier months', () => {
    const created = createMonthlyObligation({
      id: 'OBLIGATION_SYNTH_2026_03',
      familyId: syntheticFamily.hof.family_id,
      joinedOn: '2026-03-19',
      year: 2026,
      month: 3,
      policies: [syntheticPolicy],
      resourceScope: 'org:ljm',
      createdAt: '2026-03-19T10:00:00.000Z',
      createdBy: 'TREASURER-SYNTH-001'
    })
    expect(created.success).toBe(true)
    if (created.success) expect(created.obligation.expectedAmountPaise).toBe(10_000)

    expect(createMonthlyObligation({
      id: 'OBLIGATION_SYNTH_2026_02',
      familyId: syntheticFamily.hof.family_id,
      joinedOn: '2026-03-19',
      year: 2026,
      month: 2,
      policies: [syntheticPolicy],
      resourceScope: 'org:ljm',
      createdAt: '2026-03-19T10:00:00.000Z',
      createdBy: 'TREASURER-SYNTH-001'
    })).toEqual({ success: false, reason: 'BEFORE_FAMILY_JOIN_MONTH' })
  })

  it('validates obligation calendar periods and snapshots', () => {
    expect(validateMonthlyObligation(syntheticObligation).success).toBe(true)
    expect(validateMonthlyObligation({ ...syntheticObligation, month: 13 }).success).toBe(false)
  })

  it('accepts CASH/UPI payment records when allocations plus explicit credit reconcile', () => {
    expect(validatePaymentRecord(syntheticPayment).success).toBe(true)
    expect(validatePaymentRecord({
      ...syntheticPayment,
      allocations: [{ obligationId: 'OBLIGATION_SYNTH_001', amountPaise: 7_000 }],
      unallocatedCreditPaise: 3_000
    }).success).toBe(true)
  })

  it('rejects cheque, decimal amounts, duplicate allocations and unreconciled totals', () => {
    expect(validatePaymentRecord({ ...syntheticPayment, method: 'CHEQUE' }).success).toBe(false)
    expect(validatePaymentRecord({ ...syntheticPayment, amountPaise: 10_000.25 }).success).toBe(false)
    expect(validatePaymentRecord({ ...syntheticPayment, recordedAt: '2026-01-02T09:59:00.000Z' }).success).toBe(false)
    expect(validatePaymentRecord({
      ...syntheticPayment,
      allocations: [
        { obligationId: 'OBLIGATION_SYNTH_001', amountPaise: 5_000 },
        { obligationId: 'OBLIGATION_SYNTH_001', amountPaise: 5_000 }
      ]
    }).success).toBe(false)
    expect(validatePaymentRecord({ ...syntheticPayment, unallocatedCreditPaise: 1 }).success).toBe(false)
  })

  it('derives obligation status and prevents allocating beyond remaining due', () => {
    expect(deriveObligationStatus(10_000, 0)).toBe('UNPAID')
    expect(deriveObligationStatus(10_000, 4_000)).toBe('PARTIAL')
    expect(deriveObligationStatus(10_000, 10_000)).toBe('PAID')
    expect(deriveObligationStatus(10_000, 11_000)).toBe('OVERPAID')
    expect(canAllocateToObligation(4_000, 6_000)).toBe(true)
    expect(canAllocateToObligation(6_001, 6_000)).toBe(false)
  })

  it('accepts immutable receipt issuance facts and rejects additional mutable state', () => {
    expect(validateReceiptRecord(syntheticReceipt).success).toBe(true)
    expect(validateReceiptRecord({ ...syntheticReceipt, state: 'VOID' }).success).toBe(false)
  })

  it('accepts minimized audit field names but rejects raw snapshots', () => {
    expect(validateAuditEvent(syntheticAuditEvent).success).toBe(true)
    expect(validateAuditEvent({
      ...syntheticAuditEvent,
      before: { primary_phone: 'SYNTHETIC-DO-NOT-CALL' }
    }).success).toBe(false)
  })
})
