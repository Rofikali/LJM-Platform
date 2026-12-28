import process from 'node:process'
import { SqliteTransactionalStore } from '../../infrastructure/testing/sqlite-transactional-store.ts'

const databasePath = process.argv[2]
if (!databasePath) throw new Error('SQLITE_STARTUP_DATABASE_PATH_REQUIRED')

process.send?.({ type: 'ready' })
process.once('message', () => {
  try {
    const store = new SqliteTransactionalStore(databasePath, 10_000)
    store.close()
    process.send?.({ type: 'opened' })
  } catch (error) {
    process.send?.({
      type: 'fatal',
      error: error instanceof Error ? error.message : String(error)
    })
    process.exitCode = 1
  }
})
