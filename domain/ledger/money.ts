export const INR_PAISE = Object.freeze({
  CATEGORY_A_LIMIT: 500_000,
  CATEGORY_B_LIMIT: 1_000_000,
  CATEGORY_C_LIMIT: 2_500_000,
  ZERO: 0
})

export function isValidPaise(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0
}

export function assertPositivePaise(value: unknown): asserts value is number {
  if (!isValidPaise(value) || value <= 0) {
    throw new RangeError('Amount must be a positive integer number of paise')
  }
}

export function rupeesToPaise(rupees: number): number {
  if (!Number.isFinite(rupees) || rupees < 0) {
    throw new RangeError('Rupee amount must be finite and non-negative')
  }
  const paise = rupees * 100
  if (!Number.isSafeInteger(paise)) {
    throw new RangeError('Rupee amount must resolve to an integer safe paise value')
  }
  return paise
}

export function formatINRFromPaise(paise: number): string {
  if (!isValidPaise(paise)) throw new RangeError('Invalid paise amount')
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(paise / 100)
}
