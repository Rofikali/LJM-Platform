import { describe, expect, it } from 'vitest'
import {
  authorizeEmergencyApproval,
  createAuthorizedExpenseApproval,
  createAuthorizedReversalApproval
} from '../../domain/ledger/approval-authorization'
import type { Principal } from '../../domain/identity/access'

describe('approval actions require explicit server-side grants', () => {
  it('creates a President approval event only with an exact senior-approval grant', () => {
    const president: Principal = {
      accountId: 'PRESIDENT-001',
      accountCategory: 'PERMISSIONED_OPERATOR',
      officeRoles: ['President'],
      grants: [{ permission: 'ledger.expense.approve.senior', resourceScope: 'org:ljm' }]
    }
    expect(createAuthorizedExpenseApproval(president, 'APPROVE', 'org:ljm').officeRole).toBe('President')
    expect(() => createAuthorizedExpenseApproval(president, 'APPROVE', 'family:FAM-0001')).toThrow()
  })

  it('does not let a system Admin approve an expense from title/category alone', () => {
    const admin: Principal = {
      accountId: 'ADMIN-001',
      accountCategory: 'ADMIN',
      officeRoles: ['President'],
      grants: []
    }
    expect(() => createAuthorizedExpenseApproval(admin, 'APPROVE', 'org:ljm')).toThrow()
  })

  it('requires explicit reversal approval permission for President or Secretary', () => {
    const secretary: Principal = {
      accountId: 'SECRETARY-001',
      accountCategory: 'PERMISSIONED_OPERATOR',
      officeRoles: ['Secretary'],
      grants: [{ permission: 'ledger.reversal.approve', resourceScope: 'org:ljm' }]
    }
    expect(() => createAuthorizedReversalApproval(secretary, 'org:ljm')).not.toThrow()
    expect(() => createAuthorizedReversalApproval(secretary, 'org:other')).toThrow()
  })

  it('requires explicit emergency permission for President or Secretary', () => {
    const president: Principal = {
      accountId: 'PRESIDENT-001',
      accountCategory: 'PERMISSIONED_OPERATOR',
      officeRoles: ['President'],
      grants: [{ permission: 'ledger.expense.emergency.approve', resourceScope: 'org:ljm' }]
    }
    expect(authorizeEmergencyApproval(president, 'org:ljm')).toBe('President')
  })
})
