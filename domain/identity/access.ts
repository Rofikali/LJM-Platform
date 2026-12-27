export const ACCOUNT_CATEGORIES = [
  'SUPERUSER',
  'ADMIN',
  'TREASURER',
  'PERMISSIONED_OPERATOR'
] as const

export type AccountCategory = typeof ACCOUNT_CATEGORIES[number]

export const OFFICE_ROLES = [
  'President',
  'Secretary',
  'Treasurer',
  'Data_Tech_Steward',
  'Audit_SubCommittee'
] as const

export type OfficeRole = typeof OFFICE_ROLES[number]
export type Operation = 'read' | 'write'

export interface PermissionGrant {
  readonly permission: string
  readonly resourceScope: string
}

export interface Principal {
  readonly accountId: string
  readonly accountCategory: AccountCategory
  readonly officeRoles: readonly OfficeRole[]
  readonly grants: readonly PermissionGrant[]
  readonly conflictedResourceIds?: readonly string[]
}

export interface AuthorizationResult {
  readonly allowed: boolean
  readonly reason: 'ALLOW' | 'UNAUTHENTICATED' | 'INELIGIBLE_ACCOUNT' | 'MISSING_GRANT' | 'READ_ONLY_ROLE' | 'TECHNICAL_ROLE_BOUNDARY' | 'CONFLICT'
}

const FINANCIAL_PERMISSION_PREFIXES = ['ledger.', 'expense.', 'contribution.', 'payment.', 'receipt.']
const AUDIT_READ_PERMISSIONS = ['audit.read', 'ledger.read', 'governance.read']

export function authorize(
  principal: Principal | null | undefined,
  permission: string,
  resourceScope: string,
  operation: Operation
): AuthorizationResult {
  if (!principal) return { allowed: false, reason: 'UNAUTHENTICATED' }
  if (!ACCOUNT_CATEGORIES.includes(principal.accountCategory)) {
    return { allowed: false, reason: 'INELIGIBLE_ACCOUNT' }
  }

  if (principal.officeRoles.includes('Audit_SubCommittee')) {
    if (operation !== 'read' || !AUDIT_READ_PERMISSIONS.includes(permission)) {
      return { allowed: false, reason: 'READ_ONLY_ROLE' }
    }
  }

  if (
    principal.officeRoles.includes('Data_Tech_Steward')
    && FINANCIAL_PERMISSION_PREFIXES.some(prefix => permission.startsWith(prefix))
  ) {
    return { allowed: false, reason: 'TECHNICAL_ROLE_BOUNDARY' }
  }

  if (principal.conflictedResourceIds?.includes(resourceScope)) {
    return { allowed: false, reason: 'CONFLICT' }
  }

  const hasExactGrant = principal.grants.some(
    grant => grant.permission === permission && grant.resourceScope === resourceScope
  )
  if (!hasExactGrant) return { allowed: false, reason: 'MISSING_GRANT' }

  return { allowed: true, reason: 'ALLOW' }
}

export function hasOfficeRole(principal: Principal, role: OfficeRole): boolean {
  return principal.officeRoles.includes(role)
}

export function assertNotSelfApproval(requesterId: string, approverId: string): boolean {
  return requesterId.length > 0 && approverId.length > 0 && requesterId !== approverId
}

export function assertDistinctActors(actorIds: readonly string[]): boolean {
  return actorIds.every((id, index) => id.length > 0 && actorIds.indexOf(id) === index)
}
