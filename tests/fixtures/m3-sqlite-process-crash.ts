import process from 'node:process'
import { SqliteTransactionalStore } from '../../infrastructure/testing/sqlite-transactional-store.ts'
import { syntheticPayment } from './m3-synthetic.ts'

const databasePath = process.argv[2]
if (!databasePath) throw new Error('SQLITE_CHILD_DATABASE_PATH_REQUIRED')

async function run(): Promise<void> {
  const store = new SqliteTransactionalStore(databasePath, 10_000)
  try {
    process.send?.({ type: 'ready' })
    await store.runInTransaction(async (repositories) => {
      await repositories.payments.createOrReplay(syntheticPayment)
      process.send?.({ type: 'transaction-held' })
      await new Promise<void>(() => undefined)
    })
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
