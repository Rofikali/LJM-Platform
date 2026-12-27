import { SAFETY_FLAGS } from '../../config/safety'

export default defineEventHandler(() => ({
  status: 'ok',
  environment: 'non-production',
  persisted: false,
  safetyFlags: SAFETY_FLAGS
}))
