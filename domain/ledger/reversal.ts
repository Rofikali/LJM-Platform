import { assertNotSelfApproval, hasOfficeRole, type Principal } from '../identity/access'
import { assertPositivePaise } from './money'
import type { LedgerEntry } from './ledger'

export interface ReversalInput {
  readonly id: string
  readonly original: LedgerEntry
  readonly amountPaise: number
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
  if (input.amountPaise > input.original.amountPaise) return { success: false, reason: 'REVERSAL_EXCEEDS_ORIGINAL' }
  if (!hasOfficeRole(input.recorder, 'Treasurer')) return { success: false, reason: 'RECORDER_MUST_BE_TREASURER' }
  if (!hasOfficeRole(input.approver, 'President') && !hasOfficeRole(input.approver, 'Secretary')) {
    return { success: false, reason: 'APPROVER_MUST_BE_PRESIDENT_OR_SECRETARY' }
  }
  if (!assertNotSelfApproval(input.requesterId, input.approver.accountId)) {
    return { success: false, reason: 'SELF_APPROVAL_PROHIBITED' }
  }
  if (!assertNotSelfApproval(input.recorder.accountId, input.approver.accountId)) {
    return { success: false, reason: 'MAKER_CANNOT_APPROVE' }
  }

  const recordGrant = input.recorder.grants.some(grant =>
    grant.permission === 'ledger.reversal.record' && grant.resourceScope === input.resourceScope
  )
  const approveGrant = input.approver.grants.some(grant =>
    grant.permission === 'ledger.reversal.approve' && grant.resourceScope === input.resourceScope
  )
  if (!recordGrant || !approveGrant) return { success: false, reason: 'EXPLICIT_PERMISSION_REQUIRED' }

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
