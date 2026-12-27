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

  const values = [
    body.amountPaise,
    body.relatedCommitmentPaise,
    body.monthlyAggregatePaise,
    body.annualBudgetRemainingPaise
  ]
  if (
    values.some(value => !isValidPaise(value))
    || body.category !== 'ROUTINE_UTILITY' && body.category !== 'OTHER'
  ) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid synthetic expense preview input' })
  }

  const result = evaluateExpenseApproval({
    requesterId: 'SYNTHETIC_REQUESTER',
    resourceScope: 'org:ljm',
    category: body.category,
    amountPaise: body.amountPaise,
    relatedCommitmentPaise: body.relatedCommitmentPaise,
    monthlyAggregatePaise: body.monthlyAggregatePaise,
    annualBudgetRemainingPaise: body.annualBudgetRemainingPaise,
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
