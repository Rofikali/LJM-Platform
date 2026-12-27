export const SAFETY_FLAGS = Object.freeze({
  ENABLE_PRODUCTION_DATA: false,
  ENABLE_LIVE_PAYMENTS: false,
  ENABLE_AUTO_DELETION: false,
  ENABLE_BACKUP_EXPIRY: false,
  ENABLE_CONTACT_MASKING: false
} as const)

export type SafetyFlagName = keyof typeof SAFETY_FLAGS

export function assertSafetyFlagsLocked(runtimeFlags: Readonly<Record<string, unknown>>): void {
  for (const name of Object.keys(SAFETY_FLAGS) as SafetyFlagName[]) {
    if (SAFETY_FLAGS[name] !== false || runtimeFlags[name] !== false) {
      throw new Error(`Safety flag ${name} must remain hard-locked false`)
    }
  }
}
