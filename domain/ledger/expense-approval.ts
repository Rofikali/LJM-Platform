import { assertDistinctActors, assertNotSelfApproval, type OfficeRole } from '../identity/access'
import { INR_PAISE, isValidPaise } from './money'

export type ExpenseTier = 'A' | 'B' | 'C' | 'COMMITTEE'
export type ApprovalAction = 'APPROVE' | 'COUNTERSIGN' | 'VERIFY' | 'RESOLVE'

export interface ExpenseApprovalEvent {
  readonly actorId: string
  readonly officeRole: OfficeRole | 'Committee'
  readonly action: ApprovalAction
  readonly resourceScope: string
}

export interface ExpenseApprovalInput {
  readonly requesterId: string
  readonly resourceScope: string
  readonly category: 'ROUTINE_UTILITY' | 'OTHER'
  readonly amountPaise: number
  readonly relatedCommitmentPaise: number
  /** Monthly aggregate including this commitment; used to prevent splitting. */
  readonly monthlyAggregatePaise: number
  readonly annualBudgetRemainingPaise: number
  readonly approvals: readonly ExpenseApprovalEvent[]
  readonly committeeResolutionRef?: string
}

export interface ExpenseApprovalResult {
  readonly tier: ExpenseTier
  readonly state: 'PENDING_APPROVAL' | 'APPROVED' | 'REJECTED'
  readonly required: readonly string[]
  readonly missing: readonly string[]
  readonly reason: string
}

function reject(tier: ExpenseTier, reason: string): ExpenseApprovalResult {
  return { tier, state: 'REJECTED', required: [], missing: [], reason }
}

export function determineExpenseTier(input: Pick<
  ExpenseApprovalInput,
  'category' | 'amountPaise' | 'relatedCommitmentPaise' | 'monthlyAggregatePaise' | 'annualBudgetRemainingPaise'
>): ExpenseTier | 'INVALID' {
  const values = [
    input.amountPaise,
    input.relatedCommitmentPaise,
    input.monthlyAggregatePaise,
    input.annualBudgetRemainingPaise
  ]
  if (values.some(value => !isValidPaise(value)) || input.amountPaise <= 0 || input.relatedCommitmentPaise <= 0) {
    return 'INVALID'
  }

  if (input.relatedCommitmentPaise < input.amountPaise) return 'INVALID'
  if (input.category === 'ROUTINE_UTILITY' && input.monthlyAggregatePaise < input.amountPaise) return 'INVALID'

  const basis = Math.max(
    input.relatedCommitmentPaise,
    input.category === 'ROUTINE_UTILITY' ? input.monthlyAggregatePaise : input.amountPaise
  )
  if (
    input.category === 'ROUTINE_UTILITY'
    && basis <= INR_PAISE.CATEGORY_A_LIMIT
    && input.annualBudgetRemainingPaise >= input.relatedCommitmentPaise
  ) return 'A'

  if (basis <= INR_PAISE.CATEGORY_B_LIMIT) return 'B'
  if (basis <= INR_PAISE.CATEGORY_C_LIMIT) return 'C'
  return 'COMMITTEE'
}

export function evaluateExpenseApproval(input: ExpenseApprovalInput): ExpenseApprovalResult {
  if (!input.requesterId || !input.resourceScope) return reject('A', 'INVALID_REQUESTER_OR_SCOPE')
  if (
    input.category === 'ROUTINE_UTILITY'
    && input.relatedCommitmentPaise <= INR_PAISE.CATEGORY_A_LIMIT
    && input.monthlyAggregatePaise <= INR_PAISE.CATEGORY_A_LIMIT
    && input.annualBudgetRemainingPaise < input.relatedCommitmentPaise
  ) return reject('A', 'ANNUAL_BUDGET_EXCEEDED')
  const tier = determineExpenseTier(input)
  if (tier === 'INVALID') return reject('A', 'INVALID_INTEGER_PAISE_AMOUNT')
  const approvals = approvals.filter(event => event.resourceScope === input.resourceScope)
  if (approvals.some(event => event.actorId === input.requesterId && event.officeRole !== 'Committee')) {
    return reject(tier, 'SELF_APPROVAL_PROHIBITED')
  }

  if (tier === 'A') {
    const approvers = input.approvals.filter(event => event.action === 'APPROVE' && event.officeRole === 'Treasurer')
    const valid = approvers.filter(event => assertNotSelfApproval(input.requesterId, event.actorId))
    if (valid.length === 0) {
      return { tier, state: 'PENDING_APPROVAL', required: ['Treasurer:APPROVE'], missing: ['Treasurer:APPROVE'], reason: 'CATEGORY_A_WITHIN_MONTHLY_CAP_AND_BUDGET' }
    }
    if (!assertDistinctActors(valid.map(event => event.actorId))) return reject(tier, 'DUPLICATE_APPROVER')
    return { tier, state: 'APPROVED', required: ['Treasurer:APPROVE'], missing: [], reason: 'CATEGORY_A_APPROVED' }
  }

  if (tier === 'B') {
    const senior = approvals.find(event =>
      event.action === 'APPROVE'
      && (event.officeRole === 'President' || event.officeRole === 'Secretary')
      && assertNotSelfApproval(input.requesterId, event.actorId)
    )
    const treasurer = input.approvals.find(event =>
      event.action === 'COUNTERSIGN'
      && event.officeRole === 'Treasurer'
      && assertNotSelfApproval(input.requesterId, event.actorId)
    )
    if (senior && treasurer && senior.actorId === treasurer.actorId) return reject(tier, 'SEPARATION_OF_DUTIES_VIOLATION')
    if (senior && treasurer) {
      return { tier, state: 'APPROVED', required: ['President OR Secretary:APPROVE', 'Treasurer:COUNTERSIGN'], missing: [], reason: 'TIER_B_APPROVED' }
    }
    const missing = [
      ...(!senior ? ['President OR Secretary:APPROVE'] : []),
      ...(!treasurer ? ['Treasurer:COUNTERSIGN'] : [])
    ]
    return { tier, state: 'PENDING_APPROVAL', required: ['President OR Secretary:APPROVE', 'Treasurer:COUNTERSIGN'], missing, reason: 'TIER_B_APPROVALS_INCOMPLETE' }
  }

  if (tier === 'C') {
    const president = input.approvals.find(event =>
      event.action === 'APPROVE' && event.officeRole === 'President'
      && assertNotSelfApproval(input.requesterId, event.actorId)
    )
    const secretary = input.approvals.find(event =>
      event.action === 'APPROVE' && event.officeRole === 'Secretary'
      && assertNotSelfApproval(input.requesterId, event.actorId)
    )
    const treasurer = input.approvals.find(event =>
      event.action === 'VERIFY' && event.officeRole === 'Treasurer'
      && assertNotSelfApproval(input.requesterId, event.actorId)
    )
    const actors = [president?.actorId, secretary?.actorId, treasurer?.actorId].filter((id): id is string => Boolean(id))
    if (actors.length === 3 && !assertDistinctActors(actors)) return reject(tier, 'SEPARATION_OF_DUTIES_VIOLATION')
    if (actors.length === 3) {
      return { tier, state: 'APPROVED', required: ['President:APPROVE', 'Secretary:APPROVE', 'Treasurer:VERIFY'], missing: [], reason: 'TIER_C_APPROVED' }
    }
    const missing = [
      ...(!president ? ['President:APPROVE'] : []),
      ...(!secretary ? ['Secretary:APPROVE'] : []),
      ...(!treasurer ? ['Treasurer:VERIFY'] : [])
    ]
    return { tier, state: 'PENDING_APPROVAL', required: ['President:APPROVE', 'Secretary:APPROVE', 'Treasurer:VERIFY'], missing, reason: 'TIER_C_APPROVALS_INCOMPLETE' }
  }

  const resolution = input.approvals.find(event =>
    event.action === 'RESOLVE'
    && event.officeRole === 'Committee'
    && event.actorId.startsWith('COMMITTEE:')
  )
  if (!input.committeeResolutionRef || !resolution || resolution.actorId !== `COMMITTEE:${input.committeeResolutionRef}`) {
    return {
      tier,
      state: 'PENDING_APPROVAL',
      required: ['Committee resolution reference and recorded decision'],
      missing: ['Committee resolution reference and recorded decision'],
      reason: 'COMMITTEE_RESOLUTION_REQUIRED'
    }
  }
  return { tier, state: 'APPROVED', required: ['Committee resolution reference and recorded decision'], missing: [], reason: 'COMMITTEE_APPROVED' }
}
