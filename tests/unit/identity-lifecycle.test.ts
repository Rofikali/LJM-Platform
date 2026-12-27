import { describe, expect, it } from 'vitest'
import {
  canTransitionAccountState,
  evaluateProvisioningReadiness,
  type ProvisioningEvidence
} from '../../domain/identity/lifecycle'

const now = new Date('2026-12-27T12:00:00.000Z')
const completeEvidence: ProvisioningEvidence = {
  accountId: 'STAFF-SYNTH-001',
  grantorAccountId: 'STAFF-SYNTH-002',
  accountCategory: 'PERMISSIONED_OPERATOR',
  identityVerified: true,
  appointmentVerified: true,
  delegationVerified: true,
  mfaEnrolled: true,
  recoveryTested: true,
  grantsIndependentlyReviewed: true,
  effectiveAt: '2026-01-01T00:00:00.000Z',
  expiresAt: '2027-01-01T00:00:00.000Z'
}

describe('identity provisioning readiness policy', () => {
  it('accepts complete synthetic provisioning evidence', () => {
    expect(evaluateProvisioningReadiness(completeEvidence, now)).toEqual({ ready: true, blockers: [] })
  })

  it('fails closed when required evidence is missing', () => {
    const result = evaluateProvisioningReadiness({
      ...completeEvidence,
      appointmentVerified: false,
      mfaEnrolled: false,
      grantsIndependentlyReviewed: false
    }, now)
    expect(result.ready).toBe(false)
    expect(result.blockers).toContain('APPOINTMENT_NOT_VERIFIED')
    expect(result.blockers).toContain('MFA_NOT_ENROLLED')
    expect(result.blockers).toContain('GRANTS_NOT_INDEPENDENTLY_REVIEWED')
  })

  it('rejects self-provisioning and invalid appointment terms', () => {
    const selfProvisioned = evaluateProvisioningReadiness({
      ...completeEvidence,
      grantorAccountId: completeEvidence.accountId
    }, now)
    const invalidTerm = evaluateProvisioningReadiness({
      ...completeEvidence,
      effectiveAt: '2027-01-01T00:00:00.000Z',
      expiresAt: '2026-01-01T00:00:00.000Z'
    }, now)
    expect(selfProvisioned.blockers).toContain('SELF_PROVISIONING_FORBIDDEN')
    expect(invalidTerm.blockers).toContain('INVALID_APPOINTMENT_TERM')
    expect(invalidTerm.blockers).toContain('APPOINTMENT_NOT_YET_EFFECTIVE')
  })

  it('rejects expired and not-yet-effective appointments', () => {
    const expired = evaluateProvisioningReadiness({
      ...completeEvidence,
      expiresAt: '2026-12-01T00:00:00.000Z'
    }, now)
    const future = evaluateProvisioningReadiness({
      ...completeEvidence,
      effectiveAt: '2027-01-01T00:00:00.000Z'
    }, now)
    expect(expired.blockers).toContain('APPOINTMENT_EXPIRED')
    expect(future.blockers).toContain('APPOINTMENT_NOT_YET_EFFECTIVE')
  })
})

describe('account lifecycle transitions', () => {
  it('requires complete provisioning evidence before invitation activation', () => {
    expect(canTransitionAccountState('INVITED', 'ACTIVE')).toBe(false)
    expect(canTransitionAccountState('INVITED', 'ACTIVE', { provisioningReady: true })).toBe(true)
  })

  it('requires a fresh review before suspended account reactivation', () => {
    expect(canTransitionAccountState('SUSPENDED', 'ACTIVE')).toBe(false)
    expect(canTransitionAccountState('SUSPENDED', 'ACTIVE', { reactivationReviewed: true })).toBe(true)
    expect(canTransitionAccountState('ACTIVE', 'SUSPENDED')).toBe(true)
  })

  it('makes revocation terminal and expiry non-reactivatable', () => {
    expect(canTransitionAccountState('REVOKED', 'ACTIVE')).toBe(false)
    expect(canTransitionAccountState('REVOKED', 'SUSPENDED')).toBe(false)
    expect(canTransitionAccountState('EXPIRED', 'ACTIVE')).toBe(false)
    expect(canTransitionAccountState('EXPIRED', 'REVOKED')).toBe(true)
  })
})
