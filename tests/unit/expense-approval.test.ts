import { describe, expect, it } from 'vitest'
import { determineExpenseTier, evaluateExpenseApproval, type ExpenseApprovalInput } from '../../domain/ledger/expense-approval'

const base: ExpenseApprovalInput = {
  requesterId: 'REQUESTER-001',
  resourceScope: 'org:ljm',
  category: 'ROUTINE_UTILITY',
  amountPaise: 300_000,
  relatedCommitmentPaise: 300_000,
  monthlyAggregatePaise: 300_000,
  annualBudgetRemainingPaise: 1_000_000,
  approvals: []
}

describe('expense approval tiers (integer paise)', () => {
  it('uses Treasurer-only Category A at exactly ₹5,000 monthly aggregate within budget', () => {
    expect(determineExpenseTier({ ...base, amountPaise: 500_000, relatedCommitmentPaise: 500_000, monthlyAggregatePaise: 500_000 })).toBe('A')
    expect(evaluateExpenseApproval({ ...base, amountPaise: 500_000, relatedCommitmentPaise: 500_000, monthlyAggregatePaise: 500_000 }).missing).toEqual(['Treasurer:APPROVE'])
    expect(evaluateExpenseApproval({
      ...base,
      amountPaise: 500_000,
      relatedCommitmentPaise: 500_000,
      monthlyAggregatePaise: 500_000,
      approvals: [{ actorId: 'TREASURER-001', officeRole: 'Treasurer', action: 'APPROVE', resourceScope: 'org:ljm' }]
    }).state).toBe('APPROVED')
  })

  it('moves ₹5,001 through ₹10,000 to President OR Secretary plus Treasurer countersign', () => {
    expect(determineExpenseTier({ ...base, amountPaise: 500_100, relatedCommitmentPaise: 500_100, monthlyAggregatePaise: 500_100 })).toBe('B')
    const input = { ...base, amountPaise: 1_000_000, relatedCommitmentPaise: 1_000_000, monthlyAggregatePaise: 1_000_000 }
    expect(evaluateExpenseApproval({
      ...input,
      approvals: [
        { actorId: 'PRESIDENT-001', officeRole: 'President', action: 'APPROVE', resourceScope: 'org:ljm' },
        { actorId: 'TREASURER-001', officeRole: 'Treasurer', action: 'COUNTERSIGN', resourceScope: 'org:ljm' }
      ]
    }).state).toBe('APPROVED')
  })

  it('moves ₹10,001 through ₹25,000 to joint President and Secretary plus Treasurer verification', () => {
    expect(determineExpenseTier({ ...base, amountPaise: 1_000_100, relatedCommitmentPaise: 1_000_100, monthlyAggregatePaise: 1_000_100 })).toBe('C')
    const input = { ...base, amountPaise: 2_500_000, relatedCommitmentPaise: 2_500_000, monthlyAggregatePaise: 2_500_000 }
    expect(evaluateExpenseApproval({
      ...input,
      approvals: [
        { actorId: 'PRESIDENT-001', officeRole: 'President', action: 'APPROVE', resourceScope: 'org:ljm' },
        { actorId: 'SECRETARY-001', officeRole: 'Secretary', action: 'APPROVE', resourceScope: 'org:ljm' },
        { actorId: 'TREASURER-001', officeRole: 'Treasurer', action: 'VERIFY', resourceScope: 'org:ljm' }
      ]
    }).state).toBe('APPROVED')
  })

  it('requires a Committee resolution above ₹25,000', () => {
    const input = { ...base, amountPaise: 2_500_100, relatedCommitmentPaise: 2_500_100, monthlyAggregatePaise: 2_500_100 }
    expect(determineExpenseTier(input)).toBe('COMMITTEE')
    expect(evaluateExpenseApproval(input).state).toBe('PENDING_APPROVAL')
    expect(evaluateExpenseApproval({
      ...input,
      committeeResolutionRef: 'RES-SYNTH-001',
      approvals: [{ actorId: 'COMMITTEE:RES-SYNTH-001', officeRole: 'Committee', action: 'RESOLVE', resourceScope: 'org:ljm' }]
    }).state).toBe('APPROVED')
  })

  it('prevents expense splitting by evaluating the related commitment total', () => {
    expect(determineExpenseTier({
      ...base,
      amountPaise: 200_000,
      relatedCommitmentPaise: 600_000,
      monthlyAggregatePaise: 200_000
    })).toBe('B')
  })

  it('escalates a Category A monthly aggregate that crosses ₹5,000', () => {
    expect(determineExpenseTier({
      ...base,
      amountPaise: 100_000,
      relatedCommitmentPaise: 100_000,
      monthlyAggregatePaise: 500_100
    })).toBe('B')
  })

  it('does not permit the requester to approve their own expense', () => {
    const result = evaluateExpenseApproval({
      ...base,
      amountPaise: 600_000,
      relatedCommitmentPaise: 600_000,
      monthlyAggregatePaise: 600_000,
      approvals: [
        { actorId: 'REQUESTER-001', officeRole: 'President', action: 'APPROVE', resourceScope: 'org:ljm' },
        { actorId: 'TREASURER-001', officeRole: 'Treasurer', action: 'COUNTERSIGN', resourceScope: 'org:ljm' }
      ]
    })
    expect(result.state).not.toBe('APPROVED')
  })
  it('rejects approval events from a different resource scope', () => {
    const result = evaluateExpenseApproval({
      ...base,
      amountPaise: 600_000,
      relatedCommitmentPaise: 600_000,
      monthlyAggregatePaise: 600_000,
      approvals: [
        { actorId: 'PRESIDENT-001', officeRole: 'President', action: 'APPROVE', resourceScope: 'family:FAM-OTHER' },
        { actorId: 'TREASURER-001', officeRole: 'Treasurer', action: 'COUNTERSIGN', resourceScope: 'org:ljm' }
      ]
    })
    expect(result.state).toBe('PENDING_APPROVAL')
    expect(result.missing).toContain('President OR Secretary:APPROVE')
  })

  it('rejects the same actor acting as both Tier B approvers', () => {
    const result = evaluateExpenseApproval({
      ...base,
      amountPaise: 600_000,
      relatedCommitmentPaise: 600_000,
      monthlyAggregatePaise: 600_000,
      approvals: [
        { actorId: 'DUAL-ROLE-001', officeRole: 'President', action: 'APPROVE', resourceScope: 'org:ljm' },
        { actorId: 'DUAL-ROLE-001', officeRole: 'Treasurer', action: 'COUNTERSIGN', resourceScope: 'org:ljm' }
      ]
    })
    expect(result.state).toBe('REJECTED')
    expect(result.reason).toBe('SEPARATION_OF_DUTIES_VIOLATION')
  })

  it('rejects Category A when the annual budget remaining is insufficient', () => {
    const result = evaluateExpenseApproval({
      ...base,
      amountPaise: 300_000,
      relatedCommitmentPaise: 300_000,
      monthlyAggregatePaise: 300_000,
      annualBudgetRemainingPaise: 200_000
    })
    expect(result.state).toBe('REJECTED')
    expect(result.reason).toBe('ANNUAL_BUDGET_EXCEEDED')
  })

})
