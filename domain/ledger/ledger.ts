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
}

export function appendLedgerEntry(
  entries: readonly LedgerEntry[],
  entry: LedgerEntry
): readonly LedgerEntry[] {
  if (!entry.id || !entry.recordedBy || !entry.memoCode) {
    throw new Error('Ledger entry requires id, actor and memo code')
  }
  assertPositivePaise(entry.amountPaise)
  if (entries.some(existing => existing.id === entry.id)) {
    throw new Error('Ledger entry ID must be unique')
  }
  if (!Number.isFinite(Date.parse(entry.occurredAt))) {
    throw new Error('Ledger entry requires a valid ISO timestamp')
  }
  if (entry.type === 'REVERSAL' && !entry.relatedEntryId) {
    throw new Error('Reversal must reference its original ledger entry')
  }
  const immutableEntry = Object.freeze({ ...entry })
  return Object.freeze([...entries, immutableEntry])
}
