import { describe, expect, it } from 'vitest'
import { appendLedgerEntry } from '../../domain/ledger/ledger'
import { createApprovedReversal } from '../../domain/ledger/reversal'
import type { Principal } from '../../domain/identity/access'

const recorder: Principal = {
  accountId: 'TREASURER-001',
  accountCategory: 'TREASURER',
  officeRoles: ['Treasurer'],
  grants: [{ permission: 'ledger.reversal.record', resourceScope: 'org:ljm' }]
}

const approver: Principal = {
  accountId: 'SECRETARY-001',
  accountCategory: 'PERMISSIONED_OPERATOR',
  officeRoles: ['Secretary'],
  grants: [{ permission: 'ledger.reversal.approve', resourceScope: 'org:ljm' }]
}

const original = {
  id: 'ENTRY-001',
  type: 'CONTRIBUTION' as const,
  amountPaise: 10_000,
  occurredAt: '2026-12-01T10:00:00.000Z',
  recordedBy: 'TREASURER-001',
  memoCode: 'SYNTHETIC-CONTRIBUTION'
}

describe('append-only ledger and reversal controls', () => {
  it('appends a new immutable entry without changing the original array', () => {
    const before = Object.freeze([original])
    const after = appendLedgerEntry(before, {
      id: 'ENTRY-002',
      type: 'REVERSAL',
      amountPaise: 5_000,
      occurredAt: '2026-12-02T10:00:00.000Z',
      recordedBy: 'TREASURER-001',
      relatedEntryId: 'ENTRY-001',
      memoCode: 'SYNTHETIC-REVERSAL'
    })
    expect(before).toHaveLength(1)
    expect(after).toHaveLength(2)
    expect(Object.isFrozen(after)).toBe(true)
    expect(Object.isFrozen(after[1])).toBe(true)
  })

  it('requires President OR Secretary approval by a different person from maker/requester', () => {
    const result = createApprovedReversal({
      id: 'REVERSAL-001',
      original,
      amountPaise: 5_000,
      requesterId: 'ADMIN-001',
      recorder,
      approver,
      resourceScope: 'org:ljm',
      occurredAt: '2026-12-02T10:00:00.000Z',
      memoCode: 'SYNTHETIC-REVERSAL'
    })
    expect(result.success).toBe(true)
    expect(result.entry?.relatedEntryId).toBe('ENTRY-001')
  })

  it('rejects self-approval', () => {
    const result = createApprovedReversal({
      id: 'REVERSAL-002',
      original,
      amountPaise: 5_000,
      requesterId: 'SECRETARY-001',
      recorder,
      approver,
      resourceScope: 'org:ljm',
      occurredAt: '2026-12-02T10:00:00.000Z',
      memoCode: 'SYNTHETIC-REVERSAL'
    })
    expect(result.success).toBe(false)
    expect(result.reason).toBe('SELF_APPROVAL_PROHIBITED')
  })

  it('rejects a reversal above the original amount', () => {
    const result = createApprovedReversal({
      id: 'REVERSAL-003',
      original,
      amountPaise: 10_001,
      requesterId: 'ADMIN-001',
      recorder,
      approver,
      resourceScope: 'org:ljm',
      occurredAt: '2026-12-02T10:00:00.000Z',
      memoCode: 'SYNTHETIC-REVERSAL'
    })
    expect(result.success).toBe(false)
    expect(result.reason).toBe('REVERSAL_EXCEEDS_REMAINING_BALANCE')
  })
  it('rejects cumulative reversals that exceed the remaining original balance', () => {
    const result = createApprovedReversal({
      id: 'REVERSAL-004',
      original,
      amountPaise: 5_001,
      alreadyReversedPaise: 5_000,
      requesterId: 'ADMIN-001',
      recorder,
      approver,
      resourceScope: 'org:ljm',
      occurredAt: '2026-12-02T10:00:00.000Z',
      memoCode: 'SYNTHETIC-REVERSAL'
    })
    expect(result.success).toBe(false)
    expect(result.reason).toBe('REVERSAL_EXCEEDS_REMAINING_BALANCE')
  })

})
