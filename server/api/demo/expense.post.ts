import { evaluateExpenseApproval } from '../../../domain/ledger/expense-approval'
import { assertNonProductionDemo } from '../../utils/demo-guard'
import { isValidPaise } from '../../../domain/ledger/money'

export default defineEventHandler(async (event) => {
  assertNonProductionDemo()
  const body = await readBody<{
    amountPaise?: unknown
    relatedCommitmentPaise?: unknown
    monthlyAggregatePaise?: unknown
    annualBudgetRemainingPaise?: unknown
    category?: unknown
  }>(event)

  const amountPaise = body.amountPaise
  const relatedCommitmentPaise = body.relatedCommitmentPaise
  const monthlyAggregatePaise = body.monthlyAggregatePaise
  const annualBudgetRemainingPaise = body.annualBudgetRemainingPaise
  const category = body.category
  if (
    !isValidPaise(amountPaise)
    || !isValidPaise(relatedCommitmentPaise)
    || !isValidPaise(monthlyAggregatePaise)
    || !isValidPaise(annualBudgetRemainingPaise)
    || (category !== 'ROUTINE_UTILITY' && category !== 'OTHER')
  ) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid synthetic expense preview input' })
  }

  const result = evaluateExpenseApproval({
    requesterId: 'SYNTHETIC_REQUESTER',
    resourceScope: 'org:ljm',
    category,
    amountPaise,
    relatedCommitmentPaise,
    monthlyAggregatePaise,
    annualBudgetRemainingPaise,
    approvals: []
  })

  return {
    persisted: false,
    state: result.state,
    tier: result.tier,
    requiredApprovals: result.required,
    missingApprovals: result.missing,
    reason: result.reason
  }
})
