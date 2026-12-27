import { describe, expect, it } from 'vitest'
import { assertNotSelfApproval, authorize, type Principal } from '../../domain/identity/access'

const basePrincipal: Principal = {
  accountId: 'STAFF-001',
  accountCategory: 'ADMIN',
  officeRoles: [],
  grants: []
}

describe('server authorization policy', () => {
  it('denies anonymous principals', () => {
    expect(authorize(null, 'ledger.read', 'org:ljm', 'read').reason).toBe('UNAUTHENTICATED')
  })

  it('does not grant financial authority from Admin or Superuser account category alone', () => {
    expect(authorize(basePrincipal, 'ledger.expense.approve', 'org:ljm', 'write').reason).toBe('MISSING_GRANT')
    expect(authorize({ ...basePrincipal, accountCategory: 'SUPERUSER' }, 'ledger.expense.approve', 'org:ljm', 'write').allowed).toBe(false)
  })

  it('requires an exact permission and resource scope', () => {
    const principal: Principal = {
      ...basePrincipal,
      grants: [{ permission: 'ledger.read', resourceScope: 'family:FAM-0001' }]
    }
    expect(authorize(principal, 'ledger.read', 'family:FAM-0001', 'read').allowed).toBe(true)
    expect(authorize(principal, 'ledger.read', 'org:ljm', 'read').reason).toBe('MISSING_GRANT')
  })

  it('keeps Audit_SubCommittee read-only', () => {
    const auditor: Principal = {
      ...basePrincipal,
      officeRoles: ['Audit_SubCommittee'],
      grants: [{ permission: 'audit.read', resourceScope: 'org:ljm' }]
    }
    expect(authorize(auditor, 'audit.read', 'org:ljm', 'read').allowed).toBe(true)
    expect(authorize(auditor, 'ledger.expense.approve', 'org:ljm', 'write').reason).toBe('READ_ONLY_ROLE')
  })

  it('does not let Data_Tech_Steward use financial permissions', () => {
    const steward: Principal = {
      ...basePrincipal,
      accountCategory: 'PERMISSIONED_OPERATOR',
      officeRoles: ['Data_Tech_Steward'],
      grants: [{ permission: 'ledger.expense.approve', resourceScope: 'org:ljm' }]
    }
    expect(authorize(steward, 'ledger.expense.approve', 'org:ljm', 'write').reason).toBe('TECHNICAL_ROLE_BOUNDARY')
  })

  it('rejects self-approval', () => {
    expect(assertNotSelfApproval('STAFF-001', 'STAFF-001')).toBe(false)
    expect(assertNotSelfApproval('STAFF-001', 'STAFF-002')).toBe(true)
  })
})
