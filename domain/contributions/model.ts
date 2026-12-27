import { isValidPaise } from '../ledger/money.ts'
import { isCalendarDate, isUtcInstant } from '../family/family.ts'

export interface ContributionPolicy {
  readonly id: string
  readonly amountPaise: number
  readonly effectiveFrom: string
  readonly decisionReference: string
  readonly approvedBy: string
  readonly approvedAt: string
  readonly reasonCode: string
  readonly supersedesPolicyId?: string
}

export interface MonthlyObligation {
  readonly id: string
  readonly familyId: string
  readonly year: number
  readonly month: number
  readonly expectedAmountPaise: number
  readonly policyId: string
  readonly resourceScope: string
  readonly createdAt: string
  readonly createdBy: string
}

export type ValidationResult<T> =
  | { readonly success: true, readonly data: T, readonly errors: readonly [] }
  | { readonly success: false, readonly errors: readonly string[] }

export type PolicySelectionResult =
  | { readonly success: true, readonly policy: ContributionPolicy }
  | { readonly success: false, readonly reason: 'INVALID_POLICY' | 'DUPLICATE_POLICY_ID' | 'DUPLICATE_EFFECTIVE_MONTH' | 'NO_POLICY_FOR_PERIOD' }

export type ObligationCreationResult =
  | { readonly success: true, readonly obligation: MonthlyObligation }
  | { readonly success: false, readonly reason: 'INVALID_JOIN_DATE' | 'BEFORE_FAMILY_JOIN_MONTH' | 'INVALID_PERIOD' | 'NO_POLICY_FOR_PERIOD' | 'INVALID_POLICY_SET' }

const POLICY_FIELDS = [
  'id',
  'amountPaise',
  'effectiveFrom',
  'decisionReference',
  'approvedBy',
  'approvedAt',
  'reasonCode',
  'supersedesPolicyId'
] as const

const OBLIGATION_FIELDS = [
  'id',
  'familyId',
  'year',
  'month',
  'expectedAmountPaise',
  'policyId',
  'resourceScope',
  'createdAt',
  'createdBy'
] as const

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false
  const prototype = Object.getPrototypeOf(value)
  return prototype === Object.prototype || prototype === null
}

function boundedText(value: unknown, max = 128): value is string {
  return typeof value === 'string' && value.trim().length > 0 && value.trim().length <= max
}

export function isYearMonth(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-(?:0[1-9]|1[0-2])$/.test(value)) return false
  return true
}

export function validateContributionPolicy(input: unknown): ValidationResult<ContributionPolicy> {
  if (!isPlainRecord(input)) return { success: false, errors: ['Contribution policy must be a plain object'] }
  const errors: string[] = []
  const extra = Object.keys(input).filter(key => !POLICY_FIELDS.includes(key as typeof POLICY_FIELDS[number]))
  if (extra.length > 0) errors.push(`Unexpected policy fields: ${extra.join(', ')}`)
  if (!boundedText(input.id)) errors.push('Policy id is required')
  if (!isValidPaise(input.amountPaise) || input.amountPaise <= 0) errors.push('amountPaise must be a positive safe integer')
  if (!isYearMonth(input.effectiveFrom)) errors.push('effectiveFrom must be YYYY-MM')
  if (!boundedText(input.decisionReference)) errors.push('decisionReference is required')
  if (!boundedText(input.approvedBy)) errors.push('approvedBy is required')
  if (!isUtcInstant(input.approvedAt)) errors.push('approvedAt must be a canonical UTC ISO-8601 instant')
  if (isUtcInstant(input.approvedAt) && isYearMonth(input.effectiveFrom)) {
    const effectiveAt = Date.parse(`${input.effectiveFrom}-01T00:00:00.000Z`)
    if (Date.parse(input.approvedAt) >= effectiveAt) errors.push('Policy must be approved before its effective month begins')
  }
  if (!boundedText(input.reasonCode, 80)) errors.push('reasonCode is required')
  if (input.supersedesPolicyId !== undefined && !boundedText(input.supersedesPolicyId)) {
    errors.push('supersedesPolicyId must be a non-empty identifier when supplied')
  }
  if (errors.length > 0) return { success: false, errors }

  const data: ContributionPolicy = Object.freeze({
    id: input.id as string,
    amountPaise: input.amountPaise as number,
    effectiveFrom: input.effectiveFrom as string,
    decisionReference: input.decisionReference as string,
    approvedBy: input.approvedBy as string,
    approvedAt: input.approvedAt as string,
    reasonCode: input.reasonCode as string,
    ...(input.supersedesPolicyId !== undefined ? { supersedesPolicyId: input.supersedesPolicyId as string } : {})
  })
  return { success: true, data, errors: [] }
}

export function validateMonthlyObligation(input: unknown): ValidationResult<MonthlyObligation> {
  if (!isPlainRecord(input)) return { success: false, errors: ['Obligation must be a plain object'] }
  const errors: string[] = []
  const extra = Object.keys(input).filter(key => !OBLIGATION_FIELDS.includes(key as typeof OBLIGATION_FIELDS[number]))
  if (extra.length > 0) errors.push(`Unexpected obligation fields: ${extra.join(', ')}`)
  if (!boundedText(input.id)) errors.push('Obligation id is required')
  if (!boundedText(input.familyId)) errors.push('familyId is required')
  if (!Number.isInteger(input.year) || (input.year as number) < 2000 || (input.year as number) > 9999) {
    errors.push('year must be an integer from 2000 to 9999')
  }
  if (!Number.isInteger(input.month) || (input.month as number) < 1 || (input.month as number) > 12) {
    errors.push('month must be an integer from 1 to 12')
  }
  if (!isValidPaise(input.expectedAmountPaise) || input.expectedAmountPaise <= 0) {
    errors.push('expectedAmountPaise must be a positive safe integer')
  }
  if (!boundedText(input.policyId)) errors.push('policyId is required')
  if (!boundedText(input.resourceScope, 80)) errors.push('resourceScope is required')
  if (!isUtcInstant(input.createdAt)) errors.push('createdAt must be a canonical UTC ISO-8601 instant')
  if (!boundedText(input.createdBy)) errors.push('createdBy is required')
  if (errors.length > 0) return { success: false, errors }

  const data: MonthlyObligation = Object.freeze({
    id: input.id as string,
    familyId: input.familyId as string,
    year: input.year as number,
    month: input.month as number,
    expectedAmountPaise: input.expectedAmountPaise as number,
    policyId: input.policyId as string,
    resourceScope: input.resourceScope as string,
    createdAt: input.createdAt as string,
    createdBy: input.createdBy as string
  })
  return { success: true, data, errors: [] }
}

export function selectContributionPolicy(
  policies: readonly ContributionPolicy[],
  period: string
): PolicySelectionResult {
  if (!isYearMonth(period)) return { success: false, reason: 'NO_POLICY_FOR_PERIOD' }
  const validated: ContributionPolicy[] = []
  const ids = new Set<string>()
  const effectiveMonths = new Set<string>()

  for (const candidate of policies) {
    const result = validateContributionPolicy(candidate)
    if (!result.success) return { success: false, reason: 'INVALID_POLICY' }
    if (ids.has(result.data.id)) return { success: false, reason: 'DUPLICATE_POLICY_ID' }
    if (effectiveMonths.has(result.data.effectiveFrom)) return { success: false, reason: 'DUPLICATE_EFFECTIVE_MONTH' }
    ids.add(result.data.id)
    effectiveMonths.add(result.data.effectiveFrom)
    validated.push(result.data)
  }

  const eligible = validated
    .filter(policy => policy.effectiveFrom <= period)
    .sort((left, right) => left.effectiveFrom.localeCompare(right.effectiveFrom))
  const selected = eligible[eligible.length - 1]
  return selected ? { success: true, policy: selected } : { success: false, reason: 'NO_POLICY_FOR_PERIOD' }
}

export function createMonthlyObligation(input: {
  readonly id: string
  readonly familyId: string
  readonly joinedOn: string
  readonly year: number
  readonly month: number
  readonly policies: readonly ContributionPolicy[]
  readonly resourceScope: string
  readonly createdAt: string
  readonly createdBy: string
}): ObligationCreationResult {
  if (!isCalendarDate(input.joinedOn)) return { success: false, reason: 'INVALID_JOIN_DATE' }
  if (!Number.isInteger(input.year) || input.year < 2000 || input.year > 9999
    || !Number.isInteger(input.month) || input.month < 1 || input.month > 12) {
    return { success: false, reason: 'INVALID_PERIOD' }
  }

  const period = `${String(input.year).padStart(4, '0')}-${String(input.month).padStart(2, '0')}`
  if (period < input.joinedOn.slice(0, 7)) {
    return { success: false, reason: 'BEFORE_FAMILY_JOIN_MONTH' }
  }

  const selection = selectContributionPolicy(input.policies, period)
  if (!selection.success) {
    return {
      success: false,
      reason: selection.reason === 'NO_POLICY_FOR_PERIOD' ? 'NO_POLICY_FOR_PERIOD' : 'INVALID_POLICY_SET'
    }
  }

  const result = validateMonthlyObligation({
    id: input.id,
    familyId: input.familyId,
    year: input.year,
    month: input.month,
    expectedAmountPaise: selection.policy.amountPaise,
    policyId: selection.policy.id,
    resourceScope: input.resourceScope,
    createdAt: input.createdAt,
    createdBy: input.createdBy
  })
  return result.success
    ? { success: true, obligation: result.data }
    : { success: false, reason: 'INVALID_POLICY_SET' }
}
