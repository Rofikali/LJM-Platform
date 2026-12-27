import { assertPositivePaise } from './money'

export type LedgerEntryType = 'CONTRIBUTION' | 'EXPENSE' | 'REVERSAL' | 'EMERGENCY_OVERRIDE'

export interface LedgerEntry {
  readonly id: string
  readonly type: LedgerEntryType
  readonly amountPaise: number
  readonly occurredAt: string
  readonly recordedBy: string
  readonly relatedEntryId?: string
  readonly memoCode: string
  readonly auditFlag?: 'EMERGENCY_OVERRIDE'
  readonly auditLoggedAt?: string
}

export function appendLedgerEntry(
  entries: readonly LedgerEntry[],
  entry: LedgerEntry
): readonly LedgerEntry[] {
  if (!entry.id || !entry.recordedBy || !entry.memoCode) {
    throw new TypeError('Ledger entry requires id, actor and memo code')
  }
  assertPositivePaise(entry.amountPaise)
  if (entries.some(existing => existing.id === entry.id)) {
    throw new TypeError('Ledger entry ID must be unique')
  }
  if (!Number.isFinite(Date.parse(entry.occurredAt))) {
    throw new TypeError('Ledger entry requires a valid ISO timestamp')
  }
  if (entry.type === 'REVERSAL' && !entry.relatedEntryId) {
    throw new TypeError('Reversal must reference its original ledger entry')
  }
  if (entry.type === 'EMERGENCY_OVERRIDE') {
    const occurredAt = Date.parse(entry.occurredAt)
    const auditLoggedAt = entry.auditLoggedAt ? Date.parse(entry.auditLoggedAt) : Number.NaN
    if (entry.auditFlag !== 'EMERGENCY_OVERRIDE' || !Number.isFinite(auditLoggedAt) || auditLoggedAt < occurredAt || auditLoggedAt - occurredAt > 24 * 60 * 60 * 1000) {
      throw new TypeError('Emergency override requires an EMERGENCY_OVERRIDE audit flag within 24 hours')
    }
  }
  const immutableEntry = Object.freeze({ ...entry })
  return Object.freeze([...entries, immutableEntry])
}
