import { describe, expect, it } from 'vitest'
import { validateHofRecord } from '../../domain/hof/schema'
import { syntheticHofFixtures } from '../fixtures/synthetic-hof'

describe('strict HOF whitelist', () => {
  it('accepts all five synthetic fixtures', () => {
    for (const fixture of syntheticHofFixtures) {
      expect(validateHofRecord(fixture).success).toBe(true)
    }
  })

  it('rejects dependent-person and other extra PII fields', () => {
    const result = validateHofRecord({
      ...syntheticHofFixtures[0],
      dependent_names: ['Synthetic Dependent'],
      dependent_phone: 'SYNTHETIC-DO-NOT-CALL'
    })
    expect(result.success).toBe(false)
    expect(result.errors.join(' ')).toContain('Unexpected fields')
  })

  it('rejects family-member count below one or non-integer values', () => {
    expect(validateHofRecord({ ...syntheticHofFixtures[0], family_member_count: 0 }).success).toBe(false)
    expect(validateHofRecord({ ...syntheticHofFixtures[0], family_member_count: 1.5 }).success).toBe(false)
  })

  it('rejects missing whitelist fields', () => {
    const { primary_phone: _phone, ...incomplete } = syntheticHofFixtures[0]!
    expect(validateHofRecord(incomplete).success).toBe(false)
  })
})
