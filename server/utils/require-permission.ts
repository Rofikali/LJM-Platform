import type { H3Event } from 'h3'
import { authorize, type Operation } from '../../domain/identity/access'

export function requirePermission(
  event: H3Event,
  permission: string,
  resourceScope: string,
  operation: Operation
): void {
  const principal = event.context.principal
  const result = authorize(principal, permission, resourceScope, operation)
  if (!result.allowed) {
    throw createError({
      statusCode: result.reason === 'UNAUTHENTICATED' ? 401 : 403,
      statusMessage: 'Forbidden'
    })
  }
}
