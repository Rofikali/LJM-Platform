import {
  authorize,
  hasOfficeRole,
  type OfficeRole,
  type Principal
} from '../identity/access'
import type { ApprovalAction, ExpenseApprovalEvent } from './expense-approval'

export function createAuthorizedExpenseApproval(
  principal: Principal,
  action: ApprovalAction,
  resourceScope: string
): ExpenseApprovalEvent {
  let officeRole: OfficeRole
  let permission: string

  if (action === 'APPROVE' && hasOfficeRole(principal, 'Treasurer')) {
    officeRole = 'Treasurer'
    permission = 'ledger.expense.approve.category_a'
  } else if (action === 'APPROVE' && hasOfficeRole(principal, 'President')) {
    officeRole = 'President'
    permission = 'ledger.expense.approve.senior'
  } else if (action === 'APPROVE' && hasOfficeRole(principal, 'Secretary')) {
    officeRole = 'Secretary'
    permission = 'ledger.expense.approve.senior'
  } else if (action === 'COUNTERSIGN' && hasOfficeRole(principal, 'Treasurer')) {
    officeRole = 'Treasurer'
    permission = 'ledger.expense.countersign'
  } else if (action === 'VERIFY' && hasOfficeRole(principal, 'Treasurer')) {
    officeRole = 'Treasurer'
    permission = 'ledger.expense.verify'
  } else {
    throw new Error('Office role is not authorized for this approval action')
  }

  if (officeRole === 'Treasurer' && principal.accountCategory !== 'TREASURER' && principal.accountCategory !== 'PERMISSIONED_OPERATOR') {
    throw new Error('Treasurer authority requires a Treasurer or explicitly permissioned Operator account')
  }
  if ((officeRole === 'President' || officeRole === 'Secretary') && principal.accountCategory !== 'PERMISSIONED_OPERATOR') {
    throw new Error('President/Secretary authority requires an explicitly permissioned Operator account')
  }

  const result = authorize(principal, permission, resourceScope, 'write')
  if (!result.allowed) throw new Error(`Approval denied: ${result.reason}`)

  return Object.freeze({
    actorId: principal.accountId,
    officeRole,
    action,
    resourceScope
  })
}

export function authorizeEmergencyApproval(principal: Principal, resourceScope: string): OfficeRole {
  const role = principal.officeRoles.find(item => item === 'President' || item === 'Secretary')
  if (!role) throw new Error('Emergency approval requires President or Secretary authority')
  if (principal.accountCategory !== 'PERMISSIONED_OPERATOR') {
    throw new Error('President/Secretary authority requires an explicitly permissioned Operator account')
  }
  const result = authorize(principal, 'ledger.expense.emergency.approve', resourceScope, 'write')
  if (!result.allowed) throw new Error(`Emergency approval denied: ${result.reason}`)
  return role
}

export function createAuthorizedReversalApproval(principal: Principal, resourceScope: string): void {
  if (!hasOfficeRole(principal, 'President') && !hasOfficeRole(principal, 'Secretary')) {
    throw new Error('Reversal approval requires President OR Secretary')
  }
  if (principal.accountCategory !== 'PERMISSIONED_OPERATOR') {
    throw new Error('President/Secretary reversal authority requires an explicitly permissioned Operator account')
  }
  const result = authorize(principal, 'ledger.reversal.approve', resourceScope, 'write')
  if (!result.allowed) throw new Error(`Reversal approval denied: ${result.reason}`)
}

export function createAuthorizedReversalRecorder(principal: Principal, resourceScope: string): void {
  if (!hasOfficeRole(principal, 'Treasurer')) {
    throw new Error('Reversal recording requires Treasurer authority')
  }
  if (principal.accountCategory !== 'TREASURER' && principal.accountCategory !== 'PERMISSIONED_OPERATOR') {
    throw new Error('Treasurer authority requires a Treasurer or explicitly permissioned Operator account')
  }
  const result = authorize(principal, 'ledger.reversal.record', resourceScope, 'write')
  if (!result.allowed) throw new Error(`Reversal recording denied: ${result.reason}`)
}
