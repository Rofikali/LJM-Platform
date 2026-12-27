import { describe, expect, it } from 'vitest'
import { createEmergencyOverrideEntry, validateEmergencyOverride } from '../../domain/ledger/emergency-override'
import { appendLedgerEntry } from '../../domain/ledger/ledger'
import type { Principal } from '../../domain/identity/access'

const president: Principal = {
  accountId: 'PRESIDENT-001',
  accountCategory: 'PERMISSIONED_OPERATOR',
  officeRoles: ['President'],
  grants: [{ permission: 'ledger.expense.emergency.approve', resourceScope: 'org:ljm' }]
}
const secretary: Principal = {
  accountId: 'SECRETARY-001',
  accountCategory: 'PERMISSIONED_OPERATOR',
  officeRoles: ['Secretary'],
  grants: [{ permission: 'ledger.expense.emergency.approve', resourceScope: 'org:ljm' }]
}
const treasurer: Principal = {
  accountId: 'TREASURER-001',
  accountCategory: 'TREASURER',
  officeRoles: ['Treasurer'],
  grants: [{ permission: 'ledger.entry.record', resourceScope: 'org:ljm' }]
}

const base = {
  id: 'EMERGENCY-SYNTH-001',
  requesterId: 'REQUESTER-001',
  resourceScope: 'org:ljm',
  amountPaise: 2_500_000,
  occurredAt: '2026-12-27T10:00:00.000Z',
  auditLoggedAt: '2026-12-28T10:00:00.000Z',
  approvals: [president, secretary],
  recorder: treasurer
}

describe('emergency override', () => {
  it('accepts the ₹25,000 ceiling with independently authorized joint approval and a Treasurer recorder', () => {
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
    expect(validateEmergencyOverride({ ...base, approvals: [president] }).reason)
      .toBe('JOINT_PRESIDENT_SECRETARY_AUTHORIZATION_REQUIRED')
  })

  it('rejects self-approval', () => {
    expect(validateEmergencyOverride({
      ...base,
      requesterId: 'PRESIDENT-001'
    }).reason).toBe('SELF_APPROVAL_PROHIBITED')
  })

  it('rejects approvers without the exact emergency grant', () => {
    const ungrantedSecretary: Principal = { ...secretary, grants: [] }
    expect(validateEmergencyOverride({
      ...base,
      approvals: [president, ungrantedSecretary]
    }).reason).toBe('JOINT_PRESIDENT_SECRETARY_AUTHORIZATION_REQUIRED')
  })

  it('rejects approvals scoped to a different resource', () => {
    const wrongScopePresident: Principal = {
      ...president,
      grants: [{ permission: 'ledger.expense.emergency.approve', resourceScope: 'org:other' }]
    }
    expect(validateEmergencyOverride({
      ...base,
      approvals: [wrongScopePresident, secretary]
    }).reason).toBe('JOINT_PRESIDENT_SECRETARY_AUTHORIZATION_REQUIRED')
  })

  it('rejects a non-Treasurer recorder and a Treasurer without an exact record grant', () => {
    const admin: Principal = {
      accountId: 'ADMIN-001',
      accountCategory: 'ADMIN',
      officeRoles: [],
      grants: [{ permission: 'ledger.entry.record', resourceScope: 'org:ljm' }]
    }
    expect(validateEmergencyOverride({ ...base, recorder: admin }).reason).toBe('RECORDER_MUST_BE_TREASURER')
    expect(validateEmergencyOverride({ ...base, recorder: { ...treasurer, grants: [] } }).reason)
      .toBe('RECORDER_EXPLICIT_PERMISSION_REQUIRED')
  })

  it('rejects a single person attempting to occupy both approval roles', () => {
    const dualRole: Principal = {
      ...president,
      officeRoles: ['President', 'Secretary']
    }
    expect(validateEmergencyOverride({ ...base, approvals: [dualRole] }).reason)
      .toBe('APPROVERS_MUST_BE_DISTINCT')
  })

  it('creates an EMERGENCY_OVERRIDE ledger entry with a mandatory 24-hour audit flag', () => {
    const result = createEmergencyOverrideEntry(base)
    expect(result.success).toBe(true)
    expect(result.entry?.type).toBe('EMERGENCY_OVERRIDE')
    expect(result.entry?.recordedBy).toBe('TREASURER-001')
    expect(result.entry?.auditFlag).toBe('EMERGENCY_OVERRIDE')
    expect(() => appendLedgerEntry([], result.entry!)).not.toThrow()
  })

  it('does not append an emergency entry without its audit flag', () => {
    expect(() => appendLedgerEntry([], {
      id: 'EMERGENCY-NO-FLAG',
      type: 'EMERGENCY_OVERRIDE',
      amountPaise: 100_000,
      occurredAt: base.occurredAt,
      recordedBy: base.recorder.accountId,
      memoCode: 'EMERGENCY_OVERRIDE'
    })).toThrow('Emergency override requires an EMERGENCY_OVERRIDE audit flag within 24 hours')
  })
})
