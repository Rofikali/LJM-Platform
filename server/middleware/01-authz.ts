import { authorize } from '../../domain/identity/access'
import { resolvePrivateRoutePolicy } from '../utils/private-route-policy'

export default defineEventHandler((event) => {
  const path = getRequestURL(event).pathname
  if (!path.startsWith('/api/private/')) return

  const policy = resolvePrivateRoutePolicy(path, getMethod(event))
  if (!policy) {
    throw createError({ statusCode: 403, statusMessage: 'No private route policy is defined' })
  }

  // M1 has no production identity provider. Until an approved authentication
  // milestone supplies a verified principal, private requests fail closed.
  const result = authorize(
    event.context.principal,
    policy.permission,
    policy.resourceScope,
    policy.operation
  )
  if (!result.allowed) {
    throw createError({
      statusCode: result.reason === 'UNAUTHENTICATED' ? 401 : 403,
      statusMessage: 'Forbidden'
    })
  }
})
