import { isValidPaise } from '../ledger/money'
import { isUtcInstant } from '../family/family'

export const PAYMENT_METHODS = ['CASH', 'UPI'] as const
export type PaymentMethod = typeof PAYMENT_METHODS[number]

export interface PaymentAllocation {
  readonly obligationId: string
  readonly amountPaise: number
}

export interface PaymentRecord {
  readonly id: string
  readonly familyId: string
  readonly amountPaise: number
  readonly method: PaymentMethod
  readonly receivedAt: string
  readonly recordedAt: string
  readonly recordedBy: string
  readonly idempotencyKey: string
  readonly requestHash: string
  readonly allocations: readonly PaymentAllocation[]
  readonly unallocatedCreditPaise: number
  readonly resourceScope: string
}

export type PaymentValidationResult =
  | { readonly success: true; readonly data: PaymentRecord; readonly errors: readonly [] }
  | { readonly success: false; readonly errors: readonly string[] }

export type ObligationStatus = 'UNPAID' | 'PARTIAL' | 'PAID' | 'OVERPAID'

const PAYMENT_FIELDS = [
  'id',
  'familyId',
  'amountPaise',
  'method',
  'receivedAt',
  'recordedAt',
  'recordedBy',
  'idempotencyKey',
  'requestHash',
  'allocations',
  'unallocatedCreditPaise',
  'resourceScope'
] as const

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false
  const prototype = Object.getPrototypeOf(value)
  return prototype === Object.prototype || prototype === null
}

function boundedText(value: unknown, min = 1, max = 128): value is string {
  return typeof value === 'string' && value.trim().length >= min && value.trim().length <= max
}

export function validatePaymentRecord(input: unknown): PaymentValidationResult {
  if (!isPlainRecord(input)) return { success: false, errors: ['Payment must be a plain object'] }
  const errors: string[] = []
  const extra = Object.keys(input).filter(key => !PAYMENT_FIELDS.includes(key as typeof PAYMENT_FIELDS[number]))
  if (extra.length > 0) errors.push('Unexpected payment fields: ' + extra.join(', '))
  if (!boundedText(input.id)) errors.push('Payment id is required')
  if (!boundedText(input.familyId)) errors.push('familyId is required')
  if (!isValidPaise(input.amountPaise) || input.amountPaise <= 0) errors.push('amountPaise must be a positive safe integer')
  if (input.method !== 'CASH' && input.method !== 'UPI') errors.push('method must be CASH or UPI')
  if (!isUtcInstant(input.receivedAt)) errors.push('receivedAt must be a canonical UTC ISO-8601 instant')
  if (!isUtcInstant(input.recordedAt)) errors.push('recordedAt must be a canonical UTC ISO-8601 instant')
  if (isUtcInstant(input.receivedAt) && isUtcInstant(input.recordedAt)
    && Date.parse(input.recordedAt) < Date.parse(input.receivedAt)) {
    errors.push('recordedAt cannot precede receivedAt')
  }
  if (!boundedText(input.recordedBy)) errors.push('recordedBy is required')
  if (!boundedText(input.idempotencyKey, 8, 128)) errors.push('idempotencyKey must be 8–128 characters')
  if (!boundedText(input.requestHash, 8, 128)) errors.push('requestHash must be 8–128 characters')
  if (!Array.isArray(input.allocations)) {
    errors.push('allocations must be an array')
  } else {
    const seenObligations = new Set<string>()
    let allocatedPaise = 0
    input.allocations.forEach((candidate, index) => {
      if (!isPlainRecord(candidate)) {
        errors.push('allocation ' + index + ' must be a plain object')
        return
      }
      const extraAllocationFields = Object.keys(candidate).filter(key => key !== 'obligationId' && key !== 'amountPaise')
      if (extraAllocationFields.length > 0) errors.push('allocation ' + index + ' contains unexpected fields')
      if (!boundedText(candidate.obligationId)) errors.push('allocation ' + index + ' requires obligationId')
      if (!isValidPaise(candidate.amountPaise) || candidate.amountPaise <= 0) {
        errors.push('allocation ' + index + ' amountPaise must be a positive safe integer')
      }
      if (typeof candidate.obligationId === 'string') {
        if (seenObligations.has(candidate.obligationId)) errors.push('duplicate obligation allocation')
        seenObligations.add(candidate.obligationId)
      }
      if (isValidPaise(candidate.amountPaise)) {
        allocatedPaise += candidate.amountPaise
        if (!Number.isSafeInteger(allocatedPaise)) errors.push('allocation total exceeds safe integer range')
      }
    })
  }
  if (!isValidPaise(input.unallocatedCreditPaise)) {
    errors.push('unallocatedCreditPaise must be a non-negative safe integer')
  }
  if (isValidPaise(input.amountPaise) && isValidPaise(input.unallocatedCreditPaise) && Array.isArray(input.allocations)) {
    const allocated = input.allocations.reduce((total: number, item: unknown) => {
      if (!isPlainRecord(item) || !isValidPaise(item.amountPaise)) return total
      return total + item.amountPaise
    }, 0)
    if (!Number.isSafeInteger(allocated + input.unallocatedCreditPaise)
      || allocated + input.unallocatedCreditPaise !== input.amountPaise) {
      errors.push('allocations plus unallocated credit must equal payment amount')
    }
  }
  if (!boundedText(input.resourceScope, 1, 80)) errors.push('resourceScope is required')

  if (errors.length > 0) return { success: false, errors }
  const allocations = (input.allocations as Record<string, unknown>[]).map(item => Object.freeze({
    obligationId: item.obligationId as string,
    amountPaise: item.amountPaise as number
  }))
  const data: PaymentRecord = Object.freeze({
    id: input.id as string,
    familyId: input.familyId as string,
    amountPaise: input.amountPaise as number,
    method: input.method as PaymentMethod,
    receivedAt: input.receivedAt as string,
    recordedAt: input.recordedAt as string,
    recordedBy: input.recordedBy as string,
    idempotencyKey: input.idempotencyKey as string,
    requestHash: input.requestHash as string,
    allocations: Object.freeze(allocations),
    unallocatedCreditPaise: input.unallocatedCreditPaise as number,
    resourceScope: input.resourceScope as string
  })
  return { success: true, data, errors: [] }
}

export function deriveObligationStatus(expectedPaise: number, allocatedPaise: number): ObligationStatus {
  if (!isValidPaise(expectedPaise) || expectedPaise <= 0 || !isValidPaise(allocatedPaise)) {
    throw new RangeError('Obligation balances must be safe integer paise values')
  }
  if (allocatedPaise === 0) return 'UNPAID'
  if (allocatedPaise < expectedPaise) return 'PARTIAL'
  if (allocatedPaise === expectedPaise) return 'PAID'
  return 'OVERPAID'
}

export function canAllocateToObligation(amountPaise: number, remainingPaise: number): boolean {
  return isValidPaise(amountPaise)
    && amountPaise > 0
    && isValidPaise(remainingPaise)
    && amountPaise <= remainingPaise
}
