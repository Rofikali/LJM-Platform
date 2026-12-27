import process from 'node:process'
import { SqliteTransactionalStore } from '../../infrastructure/testing/sqlite-transactional-store.ts'
import { syntheticPayment } from './m3-synthetic.ts'

const [databasePath, paymentId, idempotencyKey, requestHash, recordedBy] = process.argv.slice(2)
if (!databasePath || !paymentId || !idempotencyKey || !requestHash || !recordedBy) {
  throw new Error('SQLITE_RACE_WORKER_ARGUMENTS_REQUIRED')
}

async function run(): Promise<void> {
  const store = new SqliteTransactionalStore(databasePath, 10_000)
  try {
    process.send?.({ type: 'ready' })
    await new Promise<void>((resolve) => {
      process.once('message', (message) => {
        if (message === 'GO') resolve()
      })
    })

    try {
      const result = await store.runInTransaction(repositories =>
        repositories.payments.createOrReplay({
          ...syntheticPayment,
          id: paymentId,
          idempotencyKey,
          requestHash,
          recordedBy
        })
      )
      process.send?.({ type: 'result', outcome: result.outcome }, () => process.disconnect())
    } catch (error) {
      const code = error && typeof error === 'object' && 'code' in error
        ? String(error.code)
        : 'UNEXPECTED_ERROR'
      process.send?.({ type: 'result', code }, () => process.disconnect())
    }
  } finally {
    store.close()
  }
}

void run().catch((error: unknown) => {
  process.send?.({
    type: 'fatal',
    error: error instanceof Error ? error.message : String(error)
  }, () => process.disconnect())
  process.exitCode = 1
})
