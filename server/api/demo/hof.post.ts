import { validateHofRecord } from '../../../domain/hof/schema'
import { assertNonProductionDemo } from '../../utils/demo-guard'

export default defineEventHandler(async (event) => {
  assertNonProductionDemo()
  const body: unknown = await readBody(event)
  const result = validateHofRecord(body)

  if (!result.success || !result.data) {
    throw createError({
      statusCode: 400,
      statusMessage: 'HOF schema validation failed',
      data: { errors: result.errors }
    })
  }

  return {
    valid: true,
    persisted: false,
    familyId: result.data.family_id,
    acceptedFields: Object.keys(result.data)
  }
})
