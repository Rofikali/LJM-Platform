import { parentPort, workerData } from 'node:worker_threads'
import { SqliteTransactionalStore } from '../../infrastructure/testing/sqlite-transactional-store.ts'
import { syntheticPayment } from './m3-synthetic.ts'

interface WorkerInput {
  readonly mode: 'hold' | 'compete' | 'crash'
  readonly path: string
  readonly signalBuffer: SharedArrayBuffer
}

const port = parentPort
if (!port) throw new Error('SQLITE_WORKER_PARENT_PORT_REQUIRED')

const input = workerData as WorkerInput
const signal = new Int32Array(input.signalBuffer)

function waitForSignal(index: number): void {
  const deadline = Date.now() + 15_000
  while (Atomics.load(signal, index) !== 1) {
    const remainingMs = deadline - Date.now()
    if (remainingMs <= 0) throw new Error(`SQLITE_WORKER_SIGNAL_TIMEOUT:${index}`)
    // Short waits let the worker respond promptly to an external termination request.
    Atomics.wait(signal, index, 0, Math.min(remainingMs, 100))
  }
}

async function run(): Promise<void> {
  const store = new SqliteTransactionalStore(input.path, 10_000)
  try {
    port.postMessage({ type: 'ready' })
    if (input.mode === 'hold' || input.mode === 'crash') {
      waitForSignal(0)
      await store.runInTransaction(async (repositories) => {
        await repositories.payments.createOrReplay(syntheticPayment)
        port.postMessage({ type: 'transaction-held' })
        waitForSignal(1)
      })
      port.postMessage({ type: 'committed' })
      return
    }

    waitForSignal(2)
    const competingPayment = {
      ...syntheticPayment,
      id: 'PAYMENT_SYNTH_WORKER_002',
      idempotencyKey: 'IDEMPOTENCY-SYNTH-WORKER-002',
      requestHash: 'sha256:synth-payment-worker-002'
    }
    port.postMessage({ type: 'attempting' })
    try {
      const result = await store.runInTransaction(repositories =>
        repositories.payments.createOrReplay(competingPayment)
      )
      port.postMessage({ type: 'result', outcome: result.outcome })
    } catch (error) {
      port.postMessage({
        type: 'result',
        error: error instanceof Error ? error.message : String(error)
      })
    }
  } finally {
    store.close()
  }
}

void run().catch((error: unknown) => {
  port.postMessage({
    type: 'fatal',
    error: error instanceof Error ? error.message : String(error)
  })
})
