import { SAFETY_FLAGS, assertSafetyFlagsLocked } from '../config/safety'

export default defineNitroPlugin(() => {
  const runtime = useRuntimeConfig()
  const flags = runtime.safety as Record<string, unknown>
  assertSafetyFlagsLocked(flags)
})
