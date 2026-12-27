import { validateHofRecord, type HofRecord } from '../hof/schema.ts'

export const FAMILY_STATES = ['ACTIVE', 'ARCHIVED'] as const
export type FamilyState = typeof FAMILY_STATES[number]

export interface FamilyRecord {
  readonly hof: HofRecord
  readonly joinedOn: string
  readonly status: FamilyState
  readonly resourceScope: string
  readonly verifiedByAccountId: string
  readonly verifiedAt: string
  readonly verificationEvidenceRef: string
  readonly createdAt: string
  readonly createdBy: string
  readonly archivedAt?: string
  readonly archivedBy?: string
}

export type FamilyValidationResult =
  | { readonly success: true, readonly data: FamilyRecord, readonly errors: readonly [] }
  | { readonly success: false, readonly errors: readonly string[] }

const FAMILY_FIELDS = [
  'hof',
  'joinedOn',
  'status',
  'resourceScope',
  'verifiedByAccountId',
  'verifiedAt',
  'verificationEvidenceRef',
  'createdAt',
  'createdBy',
  'archivedAt',
  'archivedBy'
] as const

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false
  const prototype = Object.getPrototypeOf(value)
  return prototype === Object.prototype || prototype === null
}

function boundedText(value: unknown, min = 1, max = 128): value is string {
  return typeof value === 'string' && value.trim().length >= min && value.trim().length <= max
}

export function isCalendarDate(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const timestamp = Date.parse(`${value}T00:00:00.000Z`)
  return Number.isFinite(timestamp) && new Date(timestamp).toISOString().slice(0, 10) === value
}

export function isUtcInstant(value: unknown): value is string {
  if (typeof value !== 'string' || !value.endsWith('Z')) return false
  try {
    return new Date(value).toISOString() === value
  } catch {
    return false
  }
}

export function validateFamilyRecord(input: unknown): FamilyValidationResult {
  if (!isPlainRecord(input)) {
    return { success: false, errors: ['Family record must be a plain object'] }
  }

  const errors: string[] = []
  const extra = Object.keys(input).filter(key => !FAMILY_FIELDS.includes(key as typeof FAMILY_FIELDS[number]))
  if (extra.length > 0) errors.push(`Unexpected family fields: ${extra.join(', ')}`)

  const hof = validateHofRecord(input.hof)
  if (!hof.success || !hof.data) errors.push('Family HOF payload failed the six-field whitelist')
  if (!isCalendarDate(input.joinedOn)) errors.push('joinedOn must be a valid YYYY-MM-DD calendar date')
  if (input.status !== 'ACTIVE' && input.status !== 'ARCHIVED') errors.push('status must be ACTIVE or ARCHIVED')
  if (!boundedText(input.resourceScope, 1, 80)) errors.push('resourceScope must be 1–80 characters')
  if (!boundedText(input.verifiedByAccountId)) errors.push('verifiedByAccountId is required')
  if (!isUtcInstant(input.verifiedAt)) errors.push('verifiedAt must be a canonical UTC ISO-8601 instant')
  if (!boundedText(input.verificationEvidenceRef)) errors.push('verificationEvidenceRef is required')
  if (!isUtcInstant(input.createdAt)) errors.push('createdAt must be a canonical UTC ISO-8601 instant')
  if (!boundedText(input.createdBy)) errors.push('createdBy is required')

  const hasArchivedAt = input.archivedAt !== undefined
  const hasArchivedBy = input.archivedBy !== undefined
  if (hasArchivedAt !== hasArchivedBy) errors.push('archivedAt and archivedBy must be supplied together')
  if (input.status === 'ACTIVE' && (hasArchivedAt || hasArchivedBy)) {
    errors.push('ACTIVE family cannot contain archive metadata')
  }
  if (input.status === 'ARCHIVED' && (!isUtcInstant(input.archivedAt) || !boundedText(input.archivedBy))) {
    errors.push('ARCHIVED family requires valid archivedAt and archivedBy')
  }

  if (errors.length > 0 || !hof.success || !hof.data) {
    return { success: false, errors }
  }

  const data: FamilyRecord = Object.freeze({
    hof: hof.data,
    joinedOn: input.joinedOn as string,
    status: input.status as FamilyState,
    resourceScope: input.resourceScope as string,
    verifiedByAccountId: input.verifiedByAccountId as string,
    verifiedAt: input.verifiedAt as string,
    verificationEvidenceRef: input.verificationEvidenceRef as string,
    createdAt: input.createdAt as string,
    createdBy: input.createdBy as string,
    ...(hasArchivedAt ? { archivedAt: input.archivedAt as string } : {}),
    ...(hasArchivedBy ? { archivedBy: input.archivedBy as string } : {})
  })
  return { success: true, data, errors: [] }
}
