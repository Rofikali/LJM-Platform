import { authorize, assertDistinctActors, assertNotSelfApproval, hasOfficeRole, type Principal } from '../identity/access'
import { INR_PAISE, isValidPaise } from './money'
import type { LedgerEntry } from './ledger'

export interface EmergencyOverrideInput {
  readonly id: string
  readonly requesterId: string
  readonly resourceScope: string
  readonly amountPaise: number
  readonly occurredAt: string
  readonly auditLoggedAt: string
  /** Verified principals, not caller-supplied role labels or actor IDs. */
  readonly approvals: readonly Principal[]
  /** The Treasurer identity that records the override. */
  readonly recorder: Principal
}

export interface EmergencyOverrideResult {
  readonly success: boolean
  readonly reason: string
}

function authorizedEmergencyApprovers(input: EmergencyOverrideInput): readonly { actorId: string, officeRole: 'President' | 'Secretary' }[] {
  const authorized: { actorId: string, officeRole: 'President' | 'Secretary' }[] = []

  for (const principal of input.approvals) {
    if (principal.accountCategory !== 'PERMISSIONED_OPERATOR') continue
    for (const role of ['President', 'Secretary'] as const) {
      if (!hasOfficeRole(principal, role)) continue
      const result = authorize(principal, 'ledger.expense.emergency.approve', input.resourceScope, 'write')
      if (result.allowed) authorized.push({ actorId: principal.accountId, officeRole: role })
    }
  }

  return authorized
}

export function validateEmergencyOverride(input: EmergencyOverrideInput): EmergencyOverrideResult {
  if (!input.id || !input.requesterId || !input.resourceScope || !input.recorder.accountId) {
    return { success: false, reason: 'MISSING_EMERGENCY_AUDIT_IDENTITY_OR_SCOPE' }
  }
  if (!isValidPaise(input.amountPaise) || input.amountPaise <= 0 || input.amountPaise > INR_PAISE.CATEGORY_C_LIMIT) {
    return { success: false, reason: 'EMERGENCY_LIMIT_EXCEEDED_OR_INVALID' }
  }
  const occurredAt = Date.parse(input.occurredAt)
  const auditLoggedAt = Date.parse(input.auditLoggedAt)
  if (!Number.isFinite(occurredAt) || !Number.isFinite(auditLoggedAt) || auditLoggedAt < occurredAt) {
    return { success: false, reason: 'INVALID_AUDIT_TIMESTAMPS' }
  }
  if (auditLoggedAt - occurredAt > 24 * 60 * 60 * 1000) {
    return { success: false, reason: 'AUDIT_MUST_BE_LOGGED_WITHIN_24_HOURS' }
  }

  const recorder = input.recorder
  if (
    !hasOfficeRole(recorder, 'Treasurer')
    || (recorder.accountCategory !== 'TREASURER' && recorder.accountCategory !== 'PERMISSIONED_OPERATOR')
  ) {
    return { success: false, reason: 'RECORDER_MUST_BE_TREASURER' }
  }
  const recordGrant = authorize(recorder, 'ledger.entry.record', input.resourceScope, 'write')
  if (!recordGrant.allowed) return { success: false, reason: 'RECORDER_EXPLICIT_PERMISSION_REQUIRED' }

  const approvals = authorizedEmergencyApprovers(input)
  const president = approvals.find(item => item.officeRole === 'President')
  const secretary = approvals.find(item => item.officeRole === 'Secretary')
  if (!president || !secretary) return { success: false, reason: 'JOINT_PRESIDENT_SECRETARY_AUTHORIZATION_REQUIRED' }

  const actors = [president.actorId, secretary.actorId]
  if (!assertDistinctActors(actors)) return { success: false, reason: 'APPROVERS_MUST_BE_DISTINCT' }
  if (
    !assertNotSelfApproval(input.requesterId, president.actorId)
    || !assertNotSelfApproval(input.requesterId, secretary.actorId)
    || !assertNotSelfApproval(recorder.accountId, president.actorId)
    || !assertNotSelfApproval(recorder.accountId, secretary.actorId)
  ) return { success: false, reason: 'SELF_APPROVAL_PROHIBITED' }

  return { success: true, reason: 'EMERGENCY_OVERRIDE_AUTHORIZED_AND_AUDITED' }
}

export interface EmergencyOverrideEntryResult {
  readonly success: boolean
  readonly entry?: LedgerEntry
  readonly reason: string
}

export function createEmergencyOverrideEntry(input: EmergencyOverrideInput): EmergencyOverrideEntryResult {
  const validation = validateEmergencyOverride(input)
  if (!validation.success) return { success: false, reason: validation.reason }

  return {
    success: true,
    reason: validation.reason,
    entry: Object.freeze({
      id: input.id,
      type: 'EMERGENCY_OVERRIDE',
      amountPaise: input.amountPaise,
      occurredAt: input.occurredAt,
      recordedBy: input.recorder.accountId,
      memoCode: 'EMERGENCY_OVERRIDE',
      auditFlag: 'EMERGENCY_OVERRIDE',
      auditLoggedAt: input.auditLoggedAt
    })
  }
}
