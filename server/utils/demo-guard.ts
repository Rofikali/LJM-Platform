export function assertNonProductionDemo(): void {
  if (!import.meta.dev) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Not found'
    })
  }
}
