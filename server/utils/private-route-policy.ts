import type { Operation } from '../../domain/identity/access'

export interface PrivateRoutePolicy {
  readonly permission: string
  readonly resourceScope: string
  readonly operation: Operation
}

const PRIVATE_ROUTE_POLICIES: Readonly<Record<string, PrivateRoutePolicy>> = Object.freeze({
  'GET /api/private/hof': { permission: 'hof.registry.read', resourceScope: 'org:ljm', operation: 'read' },
  'POST /api/private/hof': { permission: 'hof.registry.write', resourceScope: 'org:ljm', operation: 'write' },
  'PATCH /api/private/hof': { permission: 'hof.registry.write', resourceScope: 'org:ljm', operation: 'write' },
  'GET /api/private/ledger': { permission: 'ledger.read', resourceScope: 'org:ljm', operation: 'read' },
  'POST /api/private/ledger': { permission: 'ledger.entry.record', resourceScope: 'org:ljm', operation: 'write' },
  'POST /api/private/ledger/reversals': { permission: 'ledger.reversal.record', resourceScope: 'org:ljm', operation: 'write' },
  'GET /api/private/audit': { permission: 'audit.read', resourceScope: 'org:ljm', operation: 'read' }
})

export function resolvePrivateRoutePolicy(path: string, method: string): PrivateRoutePolicy | null {
  return PRIVATE_ROUTE_POLICIES[`${method.toUpperCase()} ${path}`] ?? null
}
