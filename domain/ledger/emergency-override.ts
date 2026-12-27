import { assertDistinctActors, assertNotSelfApproval, type OfficeRole } from '../identity/access'
import { INR_PAISE, isValidPaise } from './money'
import type { LedgerEntry } from './ledger'

export interface EmergencyApproval {
  readonly actorId: string
  readonly officeRole: OfficeRole
  readonly resourceScope: string
}

export interface EmergencyOverrideInput {
  readonly id: string
  readonly requesterId: string
  readonly resourceScope: string
  readonly amountPaise: number
  readonly occurredAt: string
  readonly auditLoggedAt: string
  readonly approvals: readonly EmergencyApproval[]
  readonly recordedBy: string
}

export interface EmergencyOverrideResult {
  readonly success: boolean
  readonly reason: string
}

export function validateEmergencyOverride(input: EmergencyOverrideInput): EmergencyOverrideResult {
  if (!input.id || !input.requesterId || !input.resourceScope || !input.recordedBy) {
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
  const scopedApprovals = input.approvals.filter(item => item.resourceScope === input.resourceScope)
  const president = scopedApprovals.find(item => item.officeRole === 'President')
  const secretary = scopedApprovals.find(item => item.officeRole === 'Secretary')
  if (!president || !secretary) return { success: false, reason: 'JOINT_PRESIDENT_SECRETARY_AUTHORIZATION_REQUIRED' }
  const actors = [president.actorId, secretary.actorId]
  if (!assertDistinctActors(actors)) return { success: false, reason: 'APPROVERS_MUST_BE_DISTINCT' }
  if (
    !assertNotSelfApproval(input.requesterId, president.actorId)
    || !assertNotSelfApproval(input.requesterId, secretary.actorId)
    || !assertNotSelfApproval(input.recordedBy, president.actorId)
    || !assertNotSelfApproval(input.recordedBy, secretary.actorId)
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
      recordedBy: input.recordedBy,
      memoCode: 'EMERGENCY_OVERRIDE',
      auditFlag: 'EMERGENCY_OVERRIDE',
      auditLoggedAt: input.auditLoggedAt
    })
  }
}
