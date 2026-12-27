import { isUtcInstant } from '../family/family.ts'

export interface ReceiptRecord {
  readonly id: string
  readonly receiptNumber: string
  readonly paymentId: string
  readonly issuedAt: string
  readonly issuedBy: string
  readonly resourceScope: string
}

export type ReceiptValidationResult =
  | { readonly success: true, readonly data: ReceiptRecord, readonly errors: readonly [] }
  | { readonly success: false, readonly errors: readonly string[] }

const RECEIPT_FIELDS = ['id', 'receiptNumber', 'paymentId', 'issuedAt', 'issuedBy', 'resourceScope'] as const

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false
  const prototype = Object.getPrototypeOf(value)
  return prototype === Object.prototype || prototype === null
}

function boundedText(value: unknown, min = 1, max = 128): value is string {
  return typeof value === 'string' && value.trim().length >= min && value.trim().length <= max
}

/** Receipt records are issuance facts. Corrections and voids are separate append-only events. */
export function validateReceiptRecord(input: unknown): ReceiptValidationResult {
  if (!isPlainRecord(input)) return { success: false, errors: ['Receipt must be a plain object'] }
  const errors: string[] = []
  const extra = Object.keys(input).filter(key => !RECEIPT_FIELDS.includes(key as typeof RECEIPT_FIELDS[number]))
  if (extra.length > 0) errors.push(`Unexpected receipt fields: ${extra.join(', ')}`)
  if (!boundedText(input.id)) errors.push('Receipt id is required')
  if (!boundedText(input.receiptNumber, 1, 40)) errors.push('receiptNumber must be 1–40 characters')
  if (!boundedText(input.paymentId)) errors.push('paymentId is required')
  if (!isUtcInstant(input.issuedAt)) errors.push('issuedAt must be a canonical UTC ISO-8601 instant')
  if (!boundedText(input.issuedBy)) errors.push('issuedBy is required')
  if (!boundedText(input.resourceScope, 1, 80)) errors.push('resourceScope is required')
  if (errors.length > 0) return { success: false, errors }
  return {
    success: true,
    data: Object.freeze({
      id: input.id as string,
      receiptNumber: input.receiptNumber as string,
      paymentId: input.paymentId as string,
      issuedAt: input.issuedAt as string,
      issuedBy: input.issuedBy as string,
      resourceScope: input.resourceScope as string
    }),
    errors: []
  }
}
