export default defineEventHandler((event) => {
  const path = getRequestURL(event).pathname
  if (!path.startsWith('/api/private/')) return

  // The M1 foundation intentionally has no production identity provider.
  // Until a later approved authentication milestone supplies a verified principal,
  // every private API request fails closed.
  if (!event.context.principal) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Authentication required'
    })
  }
})
