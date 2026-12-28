import { Buffer } from 'node:buffer'
import { execFileSync } from 'node:child_process'
import {
  closeSync,
  existsSync,
  fsyncSync,
  lstatSync,
  openSync,
  readFileSync,
  realpathSync,
  unlinkSync,
  writeFileSync,
  writeSync
} from 'node:fs'
import { join, resolve } from 'node:path'
import process from 'node:process'

import { SqliteTransactionalStore } from '../infrastructure/testing/sqlite-transactional-store.ts'
import {
  syntheticAuditEvent,
  syntheticFamily,
  syntheticObligation,
  syntheticPayment,
  syntheticPolicy,
  syntheticReceipt
} from '../tests/fixtures/m3-synthetic.ts'

const campaignId = process.env.LJM_M3_CAMPAIGN_ID
const configuredRoot = process.env.LJM_M3_CAMPAIGN_ROOT
const scenario = process.argv[2]

if (!campaignId || !/^[a-z0-9-]{1,64}$/i.test(campaignId)) {
  throw new Error('M3_CAMPAIGN_ID_INVALID')
}
if (!configuredRoot) throw new Error('M3_CAMPAIGN_ROOT_REQUIRED')
const resolvedRoot = resolve(configuredRoot)
const campaignDirectory = resolve(resolvedRoot, '..')
if (resolvedRoot !== join(campaignDirectory, 'mount')
  || resolve(campaignDirectory, '..') !== '/tmp'
  || !/^ljm-m3-fs\.[a-z0-9]+$/i.test(campaignDirectory.split('/').at(-1) ?? '')) {
  throw new Error('M3_CAMPAIGN_ROOT_MUST_BE_THE_EXACT_DISPOSABLE_TMP_MOUNT')
}
if (process.getuid?.() === 0) throw new Error('M3_HARNESS_MUST_RUN_AS_NON_ROOT')

const root = realpathSync(configuredRoot)
if (root !== resolve(configuredRoot)) throw new Error('M3_CAMPAIGN_ROOT_MUST_NOT_BE_A_SYMLINK')

const mountTarget = execFileSync('findmnt', [
  '--noheadings',
  '--output',
  'TARGET',
  '--mountpoint',
  root
], { encoding: 'utf8' }).trim()
const filesystem = execFileSync('findmnt', [
  '--noheadings',
  '--output',
  'FSTYPE',
  '--mountpoint',
  root
], { encoding: 'utf8' }).trim()
const mountOptions = execFileSync('findmnt', [
  '--noheadings',
  '--output',
  'OPTIONS',
  '--mountpoint',
  root
], { encoding: 'utf8' }).trim().split(',')

if (mountTarget !== root || filesystem !== 'ext4') {
  throw new Error('M3_CAMPAIGN_MUST_BE_AN_EXACT_EXT4_LOOPBACK_MOUNT')
}

const markerPath = join(root, '.ljm-m3-campaign.json')
if (lstatSync(markerPath).isSymbolicLink()) throw new Error('M3_CAMPAIGN_MARKER_MUST_NOT_BE_A_SYMLINK')
const marker = JSON.parse(readFileSync(markerPath, 'utf8')) as { campaignId?: string }
if (marker.campaignId !== campaignId) throw new Error('M3_CAMPAIGN_MARKER_MISMATCH')

const databasePath = join(root, `ljm-${campaignId}.sqlite`)
const baselinePath = join(root, `ljm-${campaignId}.baseline.json`)
const fillerPath = join(root, `ljm-${campaignId}.enospc-filler`)

function requireMountMode(mode: 'rw' | 'ro'): void {
  const isReadOnly = mountOptions.includes('ro')
  if (mode === 'ro' && !isReadOnly) throw new Error('M3_MOUNT_IS_NOT_READ_ONLY')
  if (mode === 'rw' && isReadOnly) throw new Error('M3_MOUNT_IS_READ_ONLY')
}

function seedBase(store: SqliteTransactionalStore): Promise<void> {
  return store.runInTransaction(async (repositories) => {
    await repositories.families.create(syntheticFamily)
    await repositories.contributionPolicies.create(syntheticPolicy)
    await repositories.obligations.create(syntheticObligation)
  })
}

function captureBaseline(store: SqliteTransactionalStore) {
  return {
    counts: store.countsForTests(),
    totals: store.financialControlTotalsForTests('org:ljm')
  }
}

function assertRegularCampaignFile(path: string, errorCode: string): void {
  const metadata = lstatSync(path)
  if (metadata.isSymbolicLink() || !metadata.isFile()) throw new Error(errorCode)
}

function loadBaseline(): ReturnType<typeof captureBaseline> {
  assertRegularCampaignFile(baselinePath, 'M3_BASELINE_MUST_BE_A_REGULAR_CAMPAIGN_FILE')
  assertRegularCampaignFile(databasePath, 'M3_DATABASE_MUST_BE_A_REGULAR_CAMPAIGN_FILE')
  const parsed = JSON.parse(readFileSync(baselinePath, 'utf8')) as {
    campaignId?: string
    counts?: ReturnType<SqliteTransactionalStore['countsForTests']>
    totals?: ReturnType<SqliteTransactionalStore['financialControlTotalsForTests']>
  }
  if (parsed.campaignId !== campaignId || !parsed.counts || !parsed.totals) {
    throw new Error('M3_BASELINE_EVIDENCE_INVALID')
  }
  return { counts: parsed.counts, totals: parsed.totals }
}

function verifyDatabase(): void {
  const expected = loadBaseline()
  const store = new SqliteTransactionalStore(databasePath, 1_000)
  try {
    const actual = captureBaseline(store)
    if (JSON.stringify(actual.counts) !== JSON.stringify(expected.counts)) {
      throw new Error('M3_ROW_COUNTS_CHANGED_AFTER_FILESYSTEM_FAULT')
    }
    if (JSON.stringify(actual.totals) !== JSON.stringify(expected.totals)) {
      throw new Error('M3_FINANCIAL_CONTROL_TOTALS_CHANGED_AFTER_FILESYSTEM_FAULT')
    }
  } finally {
    store.close()
  }

  const sqlite = process.getBuiltinModule('node:sqlite')
  if (!sqlite) throw new Error('NODE_SQLITE_BUILTIN_UNAVAILABLE')
  const { DatabaseSync } = sqlite as typeof import('node:sqlite')
  const database = new DatabaseSync(databasePath, {
    enableForeignKeyConstraints: true,
    defensive: true
  })
  try {
    const integrity = database.prepare('PRAGMA integrity_check').get() as { integrity_check?: string }
    const foreignKeys = database.prepare('PRAGMA foreign_key_check').all()
    if (integrity.integrity_check !== 'ok') throw new Error('M3_SQLITE_INTEGRITY_CHECK_FAILED')
    if (foreignKeys.length !== 0) throw new Error('M3_SQLITE_FOREIGN_KEY_CHECK_FAILED')
  } finally {
    database.close()
  }
}

async function baseline(): Promise<void> {
  requireMountMode('rw')
  if (existsSync(databasePath) || existsSync(baselinePath)) {
    throw new Error('M3_BASELINE_TARGET_ALREADY_EXISTS')
  }
  const store = new SqliteTransactionalStore(databasePath)
  try {
    await seedBase(store)
    const baselineEvidence = captureBaseline(store)
    writeFileSync(baselinePath, JSON.stringify({ campaignId, ...baselineEvidence }, null, 2), {
      flag: 'wx',
      mode: 0o600
    })
  } finally {
    store.close()
  }
  verifyDatabase()
  process.stdout.write(`${JSON.stringify({ scenario: 'baseline', campaignId, result: 'passed' })}\n`)
}

function exhaustAvailableSpace(): number {
  if (existsSync(fillerPath)) throw new Error('M3_ENOSPC_FILLER_ALREADY_EXISTS')
  const descriptor = openSync(fillerPath, 'wx', 0o600)
  const chunk = Buffer.alloc(1024 * 1024, 0x5A)
  let bytesWritten = 0
  let observedEnospc = false
  try {
    while (bytesWritten < 512 * 1024 * 1024) {
      let offset = 0
      try {
        while (offset < chunk.length) {
          const written = writeSync(descriptor, chunk, offset, chunk.length - offset)
          if (written <= 0) throw new Error('M3_ENOSPC_FILLER_SHORT_WRITE')
          offset += written
        }
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== 'ENOSPC') throw error
        bytesWritten += offset
        observedEnospc = true
        break
      }

      bytesWritten += offset
      // Force delayed-allocation and metadata errors to surface before declaring
      // that the disposable filesystem has physically reached ENOSPC.
      try {
        fsyncSync(descriptor)
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== 'ENOSPC') throw error
        observedEnospc = true
        break
      }
    }
  } finally {
    closeSync(descriptor)
  }
  if (!observedEnospc) throw new Error('M3_ENOSPC_FILLER_BOUND_REACHED_WITHOUT_ENOSPC')
  return bytesWritten
}

async function enospcAttempt(): Promise<void> {
  requireMountMode('rw')
  const expected = loadBaseline()
  const store = new SqliteTransactionalStore(databasePath, 1_000)
  let callbackEntered = false
  let failure: unknown
  let fillerBytes = 0
  try {
    const before = captureBaseline(store)
    if (JSON.stringify(before) !== JSON.stringify(expected)) throw new Error('M3_BASELINE_CHANGED_BEFORE_ENOSPC')
    fillerBytes = exhaustAvailableSpace()
    try {
      await store.runInTransaction(async (repositories) => {
        callbackEntered = true
        await repositories.payments.createOrReplay(syntheticPayment)
        await repositories.receipts.create(syntheticReceipt)
        await repositories.auditEvents.append(syntheticAuditEvent)
      })
    } catch (error) {
      failure = error
    }
    if (!failure) throw new Error('M3_ENOSPC_WRITE_UNEXPECTEDLY_SUCCEEDED')
    const message = failure instanceof Error ? failure.message : String(failure)
    if (!/ENOSPC|SQLITE_FULL|database or disk is full|no space left/i.test(message)) {
      throw new Error(`M3_UNEXPECTED_ENOSPC_FAILURE_CLASS:${message}`)
    }
  } finally {
    if (existsSync(fillerPath)) unlinkSync(fillerPath)
    store.close()
  }
  verifyDatabase()
  process.stdout.write(`${JSON.stringify({
    scenario: 'physical-enospc',
    campaignId,
    result: 'passed',
    callbackEntered,
    failureClass: 'ENOSPC',
    fillerBytes
  })}\n`)
}

async function deniedWriteAttempt(mode: 'readonly' | 'permission'): Promise<void> {
  requireMountMode(mode === 'readonly' ? 'ro' : 'rw')
  const expected = loadBaseline()
  let store: SqliteTransactionalStore | undefined
  let callbackEntered = false
  let failure: unknown
  try {
    store = new SqliteTransactionalStore(databasePath, 1_000)
    const before = captureBaseline(store)
    if (JSON.stringify(before) !== JSON.stringify(expected)) throw new Error('M3_BASELINE_CHANGED_BEFORE_DENIED_WRITE')
    try {
      await store.runInTransaction(async (repositories) => {
        callbackEntered = true
        await repositories.payments.createOrReplay(syntheticPayment)
        await repositories.receipts.create(syntheticReceipt)
        await repositories.auditEvents.append(syntheticAuditEvent)
      })
    } catch (error) {
      failure = error
    }
  } catch (error) {
    failure = error
  } finally {
    store?.close()
  }
  if (!failure) throw new Error(`M3_${mode.toUpperCase()}_WRITE_UNEXPECTEDLY_SUCCEEDED`)
  const message = failure instanceof Error ? failure.message : String(failure)
  if (!/readonly|read-only|permission|unable to open database|disk i\/o|attempt to write a readonly database/i.test(message)) {
    throw new Error(`M3_UNEXPECTED_${mode.toUpperCase()}_FAILURE_CLASS:${message}`)
  }
  process.stdout.write(`${JSON.stringify({
    scenario: mode === 'readonly' ? 'read-only-mount' : 'directory-permission-denial',
    campaignId,
    result: 'write-rejected',
    callbackEntered,
    failureClass: mode
  })}\n`)
}

async function main(): Promise<void> {
  if (scenario === 'baseline') return baseline()
  if (scenario === 'enospc') return enospcAttempt()
  if (scenario === 'readonly-attempt') return deniedWriteAttempt('readonly')
  if (scenario === 'permission-attempt') return deniedWriteAttempt('permission')
  if (scenario === 'verify') {
    requireMountMode('rw')
    verifyDatabase()
    process.stdout.write(`${JSON.stringify({ scenario: 'post-fault-reopen', campaignId, result: 'passed' })}\n`)
    return
  }
  throw new Error('M3_HARNESS_SCENARIO_INVALID')
}

await main()
