import { ACCOUNT_CATEGORIES, type AccountCategory } from './access'

export const ACCOUNT_STATES = ['INVITED', 'ACTIVE', 'SUSPENDED', 'EXPIRED', 'REVOKED'] as const
export type AccountState = typeof ACCOUNT_STATES[number]

export interface ProvisioningEvidence {
  readonly accountId: string
  readonly grantorAccountId: string
  readonly accountCategory: AccountCategory
  readonly identityVerified: boolean
  readonly appointmentVerified: boolean
  readonly delegationVerified: boolean
  readonly mfaEnrolled: boolean
  readonly recoveryTested: boolean
  readonly grantsIndependentlyReviewed: boolean
  readonly effectiveAt: string
  readonly expiresAt: string
}

export interface ProvisioningReadiness {
  readonly ready: boolean
  readonly blockers: readonly string[]
}

export interface TransitionEvidence {
  readonly provisioningReady?: boolean
  readonly reactivationReviewed?: boolean
}

const REQUIRED_EVIDENCE: readonly [keyof ProvisioningEvidence, string][] = [
  ['identityVerified', 'INDIVIDUAL_IDENTITY_NOT_VERIFIED'],
  ['appointmentVerified', 'APPOINTMENT_NOT_VERIFIED'],
  ['delegationVerified', 'DELEGATION_NOT_VERIFIED'],
  ['mfaEnrolled', 'MFA_NOT_ENROLLED'],
  ['recoveryTested', 'RECOVERY_NOT_TESTED'],
  ['grantsIndependentlyReviewed', 'GRANTS_NOT_INDEPENDENTLY_REVIEWED']
]

/** Pure policy evaluation only; it does not verify evidence or activate accounts. */
export function evaluateProvisioningReadiness(
  evidence: ProvisioningEvidence,
  now: Date
): ProvisioningReadiness {
  const blockers: string[] = []
  if (!evidence.accountId.trim()) blockers.push('ACCOUNT_ID_REQUIRED')
  if (!evidence.grantorAccountId.trim()) blockers.push('GRANTOR_ACCOUNT_REQUIRED')
  if (evidence.accountId === evidence.grantorAccountId) blockers.push('SELF_PROVISIONING_FORBIDDEN')
  if (!ACCOUNT_CATEGORIES.includes(evidence.accountCategory)) blockers.push('INELIGIBLE_ACCOUNT_CATEGORY')

  for (const [key, code] of REQUIRED_EVIDENCE) {
    if (evidence[key] !== true) blockers.push(code)
  }

  const effectiveAt = Date.parse(evidence.effectiveAt)
  const expiresAt = Date.parse(evidence.expiresAt)
  if (!Number.isFinite(effectiveAt) || !Number.isFinite(expiresAt)) {
    blockers.push('INVALID_EFFECTIVE_DATES')
  } else {
    if (effectiveAt >= expiresAt) blockers.push('INVALID_APPOINTMENT_TERM')
    if (effectiveAt > now.getTime()) blockers.push('APPOINTMENT_NOT_YET_EFFECTIVE')
    if (expiresAt <= now.getTime()) blockers.push('APPOINTMENT_EXPIRED')
  }
  return { ready: blockers.length === 0, blockers }
}

const ALLOWED_TRANSITIONS: Readonly<Record<AccountState, readonly AccountState[]>> = {
  INVITED: ['ACTIVE', 'SUSPENDED', 'EXPIRED', 'REVOKED'],
  ACTIVE: ['SUSPENDED', 'EXPIRED', 'REVOKED'],
  SUSPENDED: ['ACTIVE', 'EXPIRED', 'REVOKED'],
  EXPIRED: ['REVOKED'],
  REVOKED: []
}

/** Activation and reactivation require explicit evidence; revocation is terminal. */
export function canTransitionAccountState(
  from: AccountState,
  to: AccountState,
  evidence: TransitionEvidence = {}
): boolean {
  if (!ALLOWED_TRANSITIONS[from].includes(to)) return false
  if (from === 'INVITED' && to === 'ACTIVE') return evidence.provisioningReady === true
  if (from === 'SUSPENDED' && to === 'ACTIVE') return evidence.reactivationReviewed === true
  return true
}
