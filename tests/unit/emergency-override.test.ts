import { describe, expect, it } from 'vitest'
import { createEmergencyOverrideEntry, validateEmergencyOverride } from '../../domain/ledger/emergency-override'
import { appendLedgerEntry } from '../../domain/ledger/ledger'

const base = {
  id: 'EMERGENCY-SYNTH-001',
  requesterId: 'REQUESTER-001',
  resourceScope: 'org:ljm',
  amountPaise: 2_500_000,
  occurredAt: '2026-12-27T10:00:00.000Z',
  auditLoggedAt: '2026-12-28T10:00:00.000Z',
  approvals: [
    { actorId: 'PRESIDENT-001', officeRole: 'President' as const, resourceScope: 'org:ljm' },
    { actorId: 'SECRETARY-001', officeRole: 'Secretary' as const, resourceScope: 'org:ljm' }
  ],
  recordedBy: 'TREASURER-001'
}

describe('emergency override', () => {
  it('accepts the ₹25,000 ceiling with joint distinct approval and audit at 24 hours', () => {
    expect(validateEmergencyOverride(base).success).toBe(true)
  })

  it('rejects amounts above ₹25,000', () => {
    expect(validateEmergencyOverride({ ...base, amountPaise: 2_500_100 }).success).toBe(false)
  })

  it('rejects audit logging later than 24 hours', () => {
    expect(validateEmergencyOverride({
      ...base,
      auditLoggedAt: '2026-12-28T10:00:00.001Z'
    }).reason).toBe('AUDIT_MUST_BE_LOGGED_WITHIN_24_HOURS')
  })

  it('rejects a missing joint approver', () => {
    expect(validateEmergencyOverride({ ...base, approvals: [base.approvals[0]!] }).reason)
      .toBe('JOINT_PRESIDENT_SECRETARY_AUTHORIZATION_REQUIRED')
  })

  it('rejects self-approval', () => {
    expect(validateEmergencyOverride({
      ...base,
      requesterId: 'PRESIDENT-001'
    }).reason).toBe('SELF_APPROVAL_PROHIBITED')
  })
  it('rejects approvals scoped to a different resource', () => {
    expect(validateEmergencyOverride({
      ...base,
      approvals: base.approvals.map(item => ({ ...item, resourceScope: 'org:other' }))
    }).reason).toBe('JOINT_PRESIDENT_SECRETARY_AUTHORIZATION_REQUIRED')
  })


  it('creates an EMERGENCY_OVERRIDE ledger entry with a mandatory 24-hour audit flag', () => {
    const result = createEmergencyOverrideEntry(base)
    expect(result.success).toBe(true)
    expect(result.entry?.type).toBe('EMERGENCY_OVERRIDE')
    expect(result.entry?.auditFlag).toBe('EMERGENCY_OVERRIDE')
    expect(() => appendLedgerEntry([], result.entry!)).not.toThrow()
  })

  it('does not append an emergency entry without its audit flag', () => {
    expect(() => appendLedgerEntry([], {
      id: 'EMERGENCY-NO-FLAG',
      type: 'EMERGENCY_OVERRIDE',
      amountPaise: 100_000,
      occurredAt: base.occurredAt,
      recordedBy: base.recordedBy,
      memoCode: 'EMERGENCY_OVERRIDE'
    })).toThrow('Emergency override requires an EMERGENCY_OVERRIDE audit flag within 24 hours')
  })

})
