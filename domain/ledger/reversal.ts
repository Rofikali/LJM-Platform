import { assertNotSelfApproval, authorize, hasOfficeRole, type Principal } from '../identity/access'
import { assertPositivePaise, isValidPaise } from './money'
import type { LedgerEntry } from './ledger'

export interface ReversalInput {
  readonly id: string
  readonly original: LedgerEntry
  readonly amountPaise: number
  readonly alreadyReversedPaise?: number
  readonly requesterId: string
  readonly recorder: Principal
  readonly approver: Principal
  readonly resourceScope: string
  readonly occurredAt: string
  readonly memoCode: string
}

export interface ReversalResult {
  readonly success: boolean
  readonly entry?: LedgerEntry
  readonly reason?: string
}

export function createApprovedReversal(input: ReversalInput): ReversalResult {
  try {
    assertPositivePaise(input.amountPaise)
  } catch {
    return { success: false, reason: 'INVALID_AMOUNT' }
  }

  if (input.original.type !== 'CONTRIBUTION' && input.original.type !== 'EXPENSE' && input.original.type !== 'EMERGENCY_OVERRIDE') {
    return { success: false, reason: 'ORIGINAL_ENTRY_NOT_REVERSIBLE' }
  }
  const alreadyReversedPaise = input.alreadyReversedPaise ?? 0
  if (!isValidPaise(alreadyReversedPaise)) return { success: false, reason: 'INVALID_PRIOR_REVERSAL_TOTAL' }
  if (input.amountPaise + alreadyReversedPaise > input.original.amountPaise) return { success: false, reason: 'REVERSAL_EXCEEDS_REMAINING_BALANCE' }
  if (!hasOfficeRole(input.recorder, 'Treasurer')) return { success: false, reason: 'RECORDER_MUST_BE_TREASURER' }
  if (input.recorder.accountCategory !== 'TREASURER' && input.recorder.accountCategory !== 'PERMISSIONED_OPERATOR') return { success: false, reason: 'RECORDER_ACCOUNT_CATEGORY_NOT_ELIGIBLE' }
  if (!hasOfficeRole(input.approver, 'President') && !hasOfficeRole(input.approver, 'Secretary')) {
    return { success: false, reason: 'APPROVER_MUST_BE_PRESIDENT_OR_SECRETARY' }
  }
  if (input.approver.accountCategory !== 'PERMISSIONED_OPERATOR') return { success: false, reason: 'APPROVER_ACCOUNT_CATEGORY_NOT_ELIGIBLE' }
  if (!assertNotSelfApproval(input.requesterId, input.approver.accountId)) {
    return { success: false, reason: 'SELF_APPROVAL_PROHIBITED' }
  }
  if (!assertNotSelfApproval(input.recorder.accountId, input.approver.accountId)) {
    return { success: false, reason: 'MAKER_CANNOT_APPROVE' }
  }

  const recordAuthorization = authorize(input.recorder, 'ledger.reversal.record', input.resourceScope, 'write')
  const approvalAuthorization = authorize(input.approver, 'ledger.reversal.approve', input.resourceScope, 'write')
  if (!recordAuthorization.allowed || !approvalAuthorization.allowed) {
    return { success: false, reason: 'EXPLICIT_PERMISSION_REQUIRED' }
  }

  return {
    success: true,
    entry: Object.freeze({
      id: input.id,
      type: 'REVERSAL',
      amountPaise: input.amountPaise,
      occurredAt: input.occurredAt,
      recordedBy: input.recorder.accountId,
      relatedEntryId: input.original.id,
      memoCode: input.memoCode
    })
  }
}
