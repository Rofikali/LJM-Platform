import { isUtcInstant } from '../family/family.ts'

export interface AuditEvent {
  readonly id: string
  readonly actorAccountId: string
  readonly action: string
  readonly targetType: string
  readonly targetId: string
  readonly occurredAt: string
  readonly reasonCode: string
  readonly authorityReference: string
  readonly correlationId: string
  readonly resourceScope: string
  /** Field names only; raw before/after values and PII snapshots are prohibited. */
  readonly changedFields: readonly string[]
}

export type AuditValidationResult =
  | { readonly success: true, readonly data: AuditEvent, readonly errors: readonly [] }
  | { readonly success: false, readonly errors: readonly string[] }

const AUDIT_FIELDS = [
  'id',
  'actorAccountId',
  'action',
  'targetType',
  'targetId',
  'occurredAt',
  'reasonCode',
  'authorityReference',
  'correlationId',
  'resourceScope',
  'changedFields'
] as const

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false
  const prototype = Object.getPrototypeOf(value)
  return prototype === Object.prototype || prototype === null
}

function boundedText(value: unknown, max = 128): value is string {
  return typeof value === 'string' && value.trim().length > 0 && value.trim().length <= max
}

export function validateAuditEvent(input: unknown): AuditValidationResult {
  if (!isPlainRecord(input)) return { success: false, errors: ['Audit event must be a plain object'] }
  const errors: string[] = []
  const extra = Object.keys(input).filter(key => !AUDIT_FIELDS.includes(key as typeof AUDIT_FIELDS[number]))
  if (extra.length > 0) errors.push(`Unexpected audit fields: ${extra.join(', ')}`)
  if (!boundedText(input.id)) errors.push('Audit id is required')
  if (!boundedText(input.actorAccountId)) errors.push('actorAccountId is required')
  if (!boundedText(input.action, 80)) errors.push('action is required')
  if (!boundedText(input.targetType, 80)) errors.push('targetType is required')
  if (!boundedText(input.targetId)) errors.push('targetId is required')
  if (!isUtcInstant(input.occurredAt)) errors.push('occurredAt must be a canonical UTC ISO-8601 instant')
  if (!boundedText(input.reasonCode, 80)) errors.push('reasonCode is required')
  if (!boundedText(input.authorityReference)) errors.push('authorityReference is required')
  if (!boundedText(input.correlationId)) errors.push('correlationId is required')
  if (!boundedText(input.resourceScope, 80)) errors.push('resourceScope is required')
  if (!Array.isArray(input.changedFields) || input.changedFields.length > 40
    || input.changedFields.some(field => !boundedText(field, 80))) {
    errors.push('changedFields must contain at most 40 non-empty field names')
  }
  if (errors.length > 0) return { success: false, errors }
  return {
    success: true,
    data: Object.freeze({
      id: input.id as string,
      actorAccountId: input.actorAccountId as string,
      action: input.action as string,
      targetType: input.targetType as string,
      targetId: input.targetId as string,
      occurredAt: input.occurredAt as string,
      reasonCode: input.reasonCode as string,
      authorityReference: input.authorityReference as string,
      correlationId: input.correlationId as string,
      resourceScope: input.resourceScope as string,
      changedFields: Object.freeze([...(input.changedFields as string[])])
    }),
    errors: []
  }
}
