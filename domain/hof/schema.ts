export const HOF_FIELDS = [
  'hof_full_name',
  'family_id',
  'ward_or_para',
  'primary_phone',
  'family_member_count',
  'contribution_category'
] as const

export type HofField = typeof HOF_FIELDS[number]

export interface HofRecord {
  readonly hof_full_name: string
  readonly family_id: string
  readonly ward_or_para: string
  readonly primary_phone: string
  readonly family_member_count: number
  readonly contribution_category: string
}

export interface HofValidationResult {
  readonly success: boolean
  readonly data?: HofRecord
  readonly errors: readonly string[]
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false
  const prototype = Object.getPrototypeOf(value)
  return prototype === Object.prototype || prototype === null
}

function boundedText(value: unknown, min: number, max: number): value is string {
  return typeof value === 'string' && value.trim().length >= min && value.trim().length <= max
}

export function validateHofRecord(input: unknown): HofValidationResult {
  if (!isPlainRecord(input)) {
    return { success: false, errors: ['HOF record must be a plain object'] }
  }

  const keys = Object.keys(input)
  const extra = keys.filter(key => !HOF_FIELDS.includes(key as HofField))
  const missing = HOF_FIELDS.filter(key => !(key in input))
  const errors: string[] = []

  if (extra.length > 0) errors.push(`Unexpected fields: ${extra.join(', ')}`)
  if (missing.length > 0) errors.push(`Missing fields: ${missing.join(', ')}`)
  if (!boundedText(input.hof_full_name, 1, 120)) errors.push('hof_full_name must be 1–120 characters')
  if (!boundedText(input.family_id, 4, 32)) errors.push('family_id must be 4–32 characters')
  if (!boundedText(input.ward_or_para, 1, 80)) errors.push('ward_or_para must be 1–80 characters')
  if (!boundedText(input.primary_phone, 3, 32)) errors.push('primary_phone must be 3–32 characters')
  if (
    typeof input.family_member_count !== 'number'
    || !Number.isInteger(input.family_member_count)
    || input.family_member_count < 1
  ) {
    errors.push('family_member_count must be an integer greater than or equal to 1')
  }
  if (!boundedText(input.contribution_category, 1, 40)) {
    errors.push('contribution_category must be 1–40 characters')
  }

  if (errors.length > 0) return { success: false, errors }

  return {
    success: true,
    data: Object.freeze({
      hof_full_name: input.hof_full_name as string,
      family_id: input.family_id as string,
      ward_or_para: input.ward_or_para as string,
      primary_phone: input.primary_phone as string,
      family_member_count: input.family_member_count as number,
      contribution_category: input.contribution_category as string
    }),
    errors: []
  }
}
