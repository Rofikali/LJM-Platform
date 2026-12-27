import { describe, expect, it } from 'vitest'
import { resolvePrivateRoutePolicy } from '../../server/utils/private-route-policy'

describe('private server route policy map', () => {
  it('requires a read grant for the audit endpoint', () => {
    expect(resolvePrivateRoutePolicy('/api/private/audit', 'GET')).toMatchObject({
      permission: 'audit.read',
      operation: 'read'
    })
  })

  it('requires a write grant for ledger entry recording', () => {
    expect(resolvePrivateRoutePolicy('/api/private/ledger', 'POST')).toMatchObject({
      permission: 'ledger.entry.record',
      operation: 'write'
    })
  })

  it('does not define DELETE or unknown private routes', () => {
    expect(resolvePrivateRoutePolicy('/api/private/hof', 'DELETE')).toBeNull()
    expect(resolvePrivateRoutePolicy('/api/private/unknown', 'GET')).toBeNull()
  })
})
