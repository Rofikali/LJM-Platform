import { readdir, readFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { SAFETY_FLAGS, assertSafetyFlagsLocked } from '../../server/config/safety'

async function walk(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true })
  const nested = await Promise.all(entries.map(async (entry) => {
    const path = join(directory, entry.name)
    return entry.isDirectory() ? walk(path) : [path]
  }))
  return nested.flat()
}

describe('M1 safety invariants', () => {
  it('keeps all production and disposition flags hard-locked false', () => {
    expect(Object.values(SAFETY_FLAGS).every(value => value === false)).toBe(true)
    expect(() => assertSafetyFlagsLocked(SAFETY_FLAGS)).not.toThrow()
    expect(() => assertSafetyFlagsLocked({ ...SAFETY_FLAGS, ENABLE_LIVE_PAYMENTS: true })).toThrow()
  })

  it('contains no DELETE route files or destructive SQL in server code', async () => {
    const apiRoot = resolve(process.cwd(), 'server/api')
    const files = await walk(apiRoot)
    expect(files.some(file => /(?:^|[/.])delete(?:\.|$)/i.test(file))).toBe(false)

    const source = await Promise.all(files.map(file => readFile(file, 'utf8')))
    expect(source.some(content => /\bDELETE\s+FROM\b/i.test(content))).toBe(false)
  })
})
