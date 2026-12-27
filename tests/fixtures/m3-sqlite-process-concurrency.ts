import process from 'node:process'
import { SqliteTransactionalStore } from '../../infrastructure/testing/sqlite-transactional-store.ts'
import { syntheticPayment } from './m3-synthetic.ts'

type Mode = 'hold' | 'compete'

const mode = process.argv[2] as Mode | undefined
const databasePath = process.argv[3]
if (mode !== 'hold' && mode !== 'compete') throw new Error('SQLITE_PROCESS_MODE_INVALID')
if (!databasePath) throw new Error('SQLITE_PROCESS_DATABASE_PATH_REQUIRED')

function waitForParentMessage(): Promise<void> {
  return new Promise((resolve) => {
    process.once('message', () => resolve())
  })
}

async function run(): Promise<void> {
  const store = new SqliteTransactionalStore(databasePath, 10_000)
  try {
    process.send?.({ type: 'ready' })
    await waitForParentMessage()

    if (mode === 'hold') {
      await store.runInTransaction(async (repositories) => {
        await repositories.payments.createOrReplay(syntheticPayment)
        const commitSignal = waitForParentMessage()
        process.send?.({ type: 'transaction-held' })
        await commitSignal
      })
      process.send?.({ type: 'committed' })
      return
    }

    const competingPayment = {
      ...syntheticPayment,
      id: 'PAYMENT_SYNTH_PROCESS_002',
      idempotencyKey: 'IDEMPOTENCY-SYNTH-PROCESS-002',
      requestHash: 'sha256:synth-payment-process-002'
    }
    process.send?.({ type: 'attempting' })
    try {
      const result = await store.runInTransaction(repositories =>
        repositories.payments.createOrReplay(competingPayment)
      )
      process.send?.({ type: 'result', outcome: result.outcome })
    } catch (error) {
      process.send?.({
        type: 'result',
        error: error instanceof Error ? error.message : String(error)
      })
    }
  } finally {
    store.close()
  }
}

void run().catch((error: unknown) => {
  process.send?.({
    type: 'fatal',
    error: error instanceof Error ? error.message : String(error)
  })
  process.exitCode = 1
})
