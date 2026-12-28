import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import process from 'node:process'
import type { DatabaseSync as DatabaseSyncInstance } from 'node:sqlite'
import { validateAuditEvent } from '../../domain/audit/events.ts'
import { validateContributionPolicy, validateMonthlyObligation } from '../../domain/contributions/model.ts'
import { validateFamilyRecord } from '../../domain/family/family.ts'
import { validatePaymentRecord } from '../../domain/payments/model.ts'
import { validateReceiptRecord } from '../../domain/receipts/model.ts'
import { RepositoryConflictError } from '../../application/ports/repository-errors.ts'
import type {
  AuditEventRepository,
  ContributionPolicyRepository,
  FamilyRepository,
  ObligationRepository,
  PaymentRepository,
  ReceiptRepository,
  TransactionManager,
  TransactionRepositories
} from '../../application/ports/repositories'

const sqliteBuiltin = process.getBuiltinModule('node:sqlite')
if (!sqliteBuiltin) throw new Error('NODE_SQLITE_BUILTIN_UNAVAILABLE')
const { DatabaseSync, backup } = sqliteBuiltin as typeof import('node:sqlite')

type SqlParameter = string | number | null
type Validation<T> =
  | { readonly success: true, readonly data: T }
  | { readonly success: false, readonly errors: readonly string[] }

const SCHEMA_V1 = `
CREATE TABLE IF NOT EXISTS families (
  family_id TEXT PRIMARY KEY,
  resource_scope TEXT NOT NULL,
  payload TEXT NOT NULL CHECK (json_valid(payload))
) STRICT;

CREATE INDEX IF NOT EXISTS families_scope_cursor
  ON families(resource_scope, family_id);

CREATE TABLE IF NOT EXISTS contribution_policies (
  policy_id TEXT PRIMARY KEY,
  effective_from TEXT NOT NULL UNIQUE,
  payload TEXT NOT NULL CHECK (json_valid(payload))
) STRICT;

CREATE TABLE IF NOT EXISTS obligations (
  obligation_id TEXT PRIMARY KEY,
  resource_scope TEXT NOT NULL,
  family_id TEXT NOT NULL,
  year INTEGER NOT NULL,
  month INTEGER NOT NULL CHECK (month BETWEEN 1 AND 12),
  policy_id TEXT NOT NULL,
  expected_amount_paise INTEGER NOT NULL CHECK (expected_amount_paise > 0),
  payload TEXT NOT NULL CHECK (json_valid(payload)),
  UNIQUE(resource_scope, family_id, year, month),
  FOREIGN KEY (family_id) REFERENCES families(family_id),
  FOREIGN KEY (policy_id) REFERENCES contribution_policies(policy_id)
) STRICT;

CREATE TABLE IF NOT EXISTS payments (
  payment_id TEXT PRIMARY KEY,
  resource_scope TEXT NOT NULL,
  family_id TEXT NOT NULL,
  recorded_by TEXT NOT NULL,
  idempotency_key TEXT NOT NULL,
  request_hash TEXT NOT NULL,
  amount_paise INTEGER NOT NULL CHECK (amount_paise > 0),
  payload TEXT NOT NULL CHECK (json_valid(payload)),
  UNIQUE(resource_scope, recorded_by, idempotency_key),
  FOREIGN KEY (family_id) REFERENCES families(family_id)
) STRICT;

CREATE TABLE IF NOT EXISTS payment_allocations (
  payment_id TEXT NOT NULL,
  obligation_id TEXT NOT NULL,
  amount_paise INTEGER NOT NULL CHECK (amount_paise > 0),
  PRIMARY KEY(payment_id, obligation_id),
  FOREIGN KEY (payment_id) REFERENCES payments(payment_id),
  FOREIGN KEY (obligation_id) REFERENCES obligations(obligation_id)
) STRICT;

CREATE TABLE IF NOT EXISTS receipts (
  receipt_id TEXT PRIMARY KEY,
  receipt_number TEXT NOT NULL UNIQUE,
  payment_id TEXT NOT NULL,
  resource_scope TEXT NOT NULL,
  payload TEXT NOT NULL CHECK (json_valid(payload)),
  FOREIGN KEY (payment_id) REFERENCES payments(payment_id)
) STRICT;

CREATE TABLE IF NOT EXISTS audit_events (
  event_id TEXT PRIMARY KEY,
  resource_scope TEXT NOT NULL,
  target_type TEXT NOT NULL,
  target_id TEXT NOT NULL,
  occurred_at TEXT NOT NULL,
  payload TEXT NOT NULL CHECK (json_valid(payload))
) STRICT;

CREATE TRIGGER IF NOT EXISTS families_no_update
  BEFORE UPDATE ON families BEGIN SELECT RAISE(ABORT, 'FAMILY_RECORDS_IMMUTABLE_IN_M3'); END;
CREATE TRIGGER IF NOT EXISTS families_no_delete
  BEFORE DELETE ON families BEGIN SELECT RAISE(ABORT, 'FAMILY_RECORDS_NON_DELETABLE'); END;
CREATE TRIGGER IF NOT EXISTS policies_no_update
  BEFORE UPDATE ON contribution_policies BEGIN SELECT RAISE(ABORT, 'POLICIES_APPEND_ONLY'); END;
CREATE TRIGGER IF NOT EXISTS policies_no_delete
  BEFORE DELETE ON contribution_policies BEGIN SELECT RAISE(ABORT, 'POLICIES_APPEND_ONLY'); END;
CREATE TRIGGER IF NOT EXISTS obligations_no_update
  BEFORE UPDATE ON obligations BEGIN SELECT RAISE(ABORT, 'OBLIGATIONS_APPEND_ONLY'); END;
CREATE TRIGGER IF NOT EXISTS obligations_no_delete
  BEFORE DELETE ON obligations BEGIN SELECT RAISE(ABORT, 'OBLIGATIONS_APPEND_ONLY'); END;
CREATE TRIGGER IF NOT EXISTS payments_no_update
  BEFORE UPDATE ON payments BEGIN SELECT RAISE(ABORT, 'PAYMENTS_APPEND_ONLY'); END;
CREATE TRIGGER IF NOT EXISTS payments_no_delete
  BEFORE DELETE ON payments BEGIN SELECT RAISE(ABORT, 'PAYMENTS_APPEND_ONLY'); END;
CREATE TRIGGER IF NOT EXISTS allocations_no_update
  BEFORE UPDATE ON payment_allocations BEGIN SELECT RAISE(ABORT, 'ALLOCATIONS_APPEND_ONLY'); END;
CREATE TRIGGER IF NOT EXISTS allocations_no_delete
  BEFORE DELETE ON payment_allocations BEGIN SELECT RAISE(ABORT, 'ALLOCATIONS_APPEND_ONLY'); END;
CREATE TRIGGER IF NOT EXISTS receipts_no_update
  BEFORE UPDATE ON receipts BEGIN SELECT RAISE(ABORT, 'RECEIPTS_APPEND_ONLY'); END;
CREATE TRIGGER IF NOT EXISTS receipts_no_delete
  BEFORE DELETE ON receipts BEGIN SELECT RAISE(ABORT, 'RECEIPTS_NON_REUSABLE'); END;
CREATE TRIGGER IF NOT EXISTS audit_events_no_update
  BEFORE UPDATE ON audit_events BEGIN SELECT RAISE(ABORT, 'AUDIT_EVENTS_APPEND_ONLY'); END;
CREATE TRIGGER IF NOT EXISTS audit_events_no_delete
  BEFORE DELETE ON audit_events BEGIN SELECT RAISE(ABORT, 'AUDIT_EVENTS_APPEND_ONLY'); END;

PRAGMA user_version = 1;
`

const SCHEMA_VERSION = 2

const MIGRATION_1_TO_2 = `
CREATE TABLE IF NOT EXISTS schema_migrations (
  version INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  applied_at TEXT NOT NULL
) STRICT;

CREATE TRIGGER IF NOT EXISTS schema_migrations_no_update
  BEFORE UPDATE ON schema_migrations BEGIN SELECT RAISE(ABORT, 'SCHEMA_MIGRATIONS_APPEND_ONLY'); END;
CREATE TRIGGER IF NOT EXISTS schema_migrations_no_delete
  BEFORE DELETE ON schema_migrations BEGIN SELECT RAISE(ABORT, 'SCHEMA_MIGRATIONS_APPEND_ONLY'); END;

CREATE TRIGGER IF NOT EXISTS obligations_scope_guard
  BEFORE INSERT ON obligations
  WHEN NOT EXISTS (
    SELECT 1 FROM families f
    WHERE f.family_id = NEW.family_id AND f.resource_scope = NEW.resource_scope
  )
  BEGIN SELECT RAISE(ABORT, 'OBLIGATION_FAMILY_SCOPE_MISMATCH'); END;

CREATE TRIGGER IF NOT EXISTS payments_scope_guard
  BEFORE INSERT ON payments
  WHEN NOT EXISTS (
    SELECT 1 FROM families f
    WHERE f.family_id = NEW.family_id AND f.resource_scope = NEW.resource_scope
  )
  BEGIN SELECT RAISE(ABORT, 'PAYMENT_FAMILY_SCOPE_MISMATCH'); END;

CREATE TRIGGER IF NOT EXISTS allocations_scope_guard
  BEFORE INSERT ON payment_allocations
  WHEN NOT EXISTS (
    SELECT 1
    FROM payments p
    JOIN obligations o ON o.obligation_id = NEW.obligation_id
    WHERE p.payment_id = NEW.payment_id AND p.resource_scope = o.resource_scope
  )
  BEGIN SELECT RAISE(ABORT, 'PAYMENT_ALLOCATION_SCOPE_MISMATCH'); END;

CREATE TRIGGER IF NOT EXISTS receipts_scope_guard
  BEFORE INSERT ON receipts
  WHEN NOT EXISTS (
    SELECT 1 FROM payments p
    WHERE p.payment_id = NEW.payment_id AND p.resource_scope = NEW.resource_scope
  )
  BEGIN SELECT RAISE(ABORT, 'RECEIPT_PAYMENT_SCOPE_MISMATCH'); END;
`


function queryOne<T>(database: DatabaseSyncInstance, sql: string, params: SqlParameter[] = []): T | undefined {
  const statement = database.prepare(sql)
  try {
    return statement.get(...params) as unknown as T | undefined
  } finally {
    statement.close()
  }
}

function queryAll<T>(database: DatabaseSyncInstance, sql: string, params: SqlParameter[] = []): T[] {
  const statement = database.prepare(sql)
  try {
    return statement.all(...params) as unknown as T[]
  } finally {
    statement.close()
  }
}

function execute(database: DatabaseSyncInstance, sql: string, params: SqlParameter[] = []): void {
  const statement = database.prepare(sql)
  try {
    statement.run(...params)
  } finally {
    statement.close()
  }
}

function initializeSchemaV1(database: DatabaseSyncInstance): void {
  database.exec('BEGIN IMMEDIATE')
  try {
    // Another process may have initialized or even migrated the file while
    // this connection waited for the write lock. Never replay v1 DDL over v2.
    const currentVersion = queryOne<{ user_version: number }>(database, 'PRAGMA user_version')?.user_version ?? 0
    if (currentVersion === 0) database.exec(SCHEMA_V1)
    else if (currentVersion !== 1 && currentVersion !== SCHEMA_VERSION) {
      throw new Error('DATABASE_SCHEMA_VERSION_CHANGED_DURING_INITIALIZATION')
    }
    database.exec('COMMIT')
  } catch (error) {
    if (database.isTransaction) database.exec('ROLLBACK')
    throw error
  }
}

function countScopeViolations(database: DatabaseSyncInstance): number {
  const queries = [
    [
      'SELECT COUNT(*) AS total FROM obligations o ',
      'LEFT JOIN families f ON f.family_id = o.family_id ',
      'AND f.resource_scope = o.resource_scope WHERE f.family_id IS NULL'
    ].join(''),
    [
      'SELECT COUNT(*) AS total FROM payments p ',
      'LEFT JOIN families f ON f.family_id = p.family_id ',
      'AND f.resource_scope = p.resource_scope WHERE f.family_id IS NULL'
    ].join(''),
    [
      'SELECT COUNT(*) AS total FROM payment_allocations a ',
      'JOIN payments p ON p.payment_id = a.payment_id ',
      'JOIN obligations o ON o.obligation_id = a.obligation_id ',
      'WHERE p.resource_scope <> o.resource_scope'
    ].join(''),
    [
      'SELECT COUNT(*) AS total FROM receipts r ',
      'JOIN payments p ON p.payment_id = r.payment_id ',
      'WHERE p.resource_scope <> r.resource_scope'
    ].join('')
  ]
  return queries.reduce((total, sql) => {
    return total + (queryOne<{ total: number }>(database, sql)?.total ?? 0)
  }, 0)
}

function migrateV1ToV2(database: DatabaseSyncInstance): void {
  database.exec('BEGIN IMMEDIATE')
  try {
    // Re-read after acquiring the write lock: another process may have
    // completed this migration while this connection was waiting.
    const currentVersion = queryOne<{ user_version: number }>(database, 'PRAGMA user_version')?.user_version ?? 0
    if (currentVersion === SCHEMA_VERSION) {
      database.exec('COMMIT')
      return
    }
    if (currentVersion !== 1) {
      throw new Error('DATABASE_SCHEMA_VERSION_CHANGED_DURING_MIGRATION')
    }
    if (countScopeViolations(database) > 0) {
      throw new Error('DATABASE_SCOPE_INTEGRITY_MIGRATION_FAILED')
    }
    database.exec(MIGRATION_1_TO_2)
    execute(database, 'INSERT INTO schema_migrations (version, name, applied_at) VALUES (?, ?, ?)', [
      SCHEMA_VERSION,
      'resource_scope_guards',
      new Date().toISOString()
    ])
    database.exec('PRAGMA user_version = 2')
    database.exec('COMMIT')
  } catch (error) {
    if (database.isTransaction) database.exec('ROLLBACK')
    throw error
  }
}
function decodePayload<T>(
  payload: string,
  validate: (input: unknown) => Validation<T>,
  errorCode: string
): T {
  let parsed: unknown
  try {
    parsed = JSON.parse(payload)
  } catch {
    throw new Error(errorCode)
  }
  const result = validate(parsed)
  if (!result.success) throw new Error(errorCode)
  return result.data
}

function isConstraintError(error: unknown): boolean {
  return error instanceof Error && /constraint|unique|foreign key/i.test(error.message)
}

function throwConflictOnConstraint(error: unknown, code: string): never {
  if (isConstraintError(error)) throw new RepositoryConflictError(code)
  throw error
}

function validatePageSize(pageSize: number): void {
  if (!Number.isInteger(pageSize) || pageSize < 1 || pageSize > 100) {
    throw new RangeError('pageSize must be an integer from 1 to 100')
  }
}

function createRepositories(database: DatabaseSyncInstance, assertActive: () => void): TransactionRepositories {
  const families: FamilyRepository = {
    async create(record) {
      assertActive()
      const result = validateFamilyRecord(record)
      if (!result.success) throw new TypeError('INVALID_FAMILY_RECORD')
      try {
        execute(database, 'INSERT INTO families (family_id, resource_scope, payload) VALUES (?, ?, ?)', [
          result.data.hof.family_id,
          result.data.resourceScope,
          JSON.stringify(result.data)
        ])
      } catch (error) {
        throwConflictOnConstraint(error, 'FAMILY_ID_ALREADY_EXISTS')
      }
    },
    async getById(id, resourceScope) {
      assertActive()
      const row = queryOne<{ payload: string }>(
        database,
        'SELECT payload FROM families WHERE family_id = ? AND resource_scope = ?',
        [id, resourceScope]
      )
      return row
        ? decodePayload(row.payload, validateFamilyRecord, 'CORRUPT_FAMILY_RECORD')
        : null
    },
    async listByScope(resourceScope, pageSize, afterId) {
      assertActive()
      validatePageSize(pageSize)
      const rows = queryAll<{ family_id: string, payload: string }>(
        database,
        'SELECT family_id, payload FROM families WHERE resource_scope = ? AND family_id > ? ORDER BY family_id LIMIT ?',
        [resourceScope, afterId ?? '', pageSize + 1]
      )
      const hasMore = rows.length > pageSize
      const selected = rows.slice(0, pageSize)
      const items = selected.map(row =>
        decodePayload(row.payload, validateFamilyRecord, 'CORRUPT_FAMILY_RECORD')
      )
      const last = selected[selected.length - 1]
      return hasMore && last
        ? { items, nextCursor: last.family_id }
        : { items }
    }
  }

  const contributionPolicies: ContributionPolicyRepository = {
    async create(record) {
      assertActive()
      const result = validateContributionPolicy(record)
      if (!result.success) throw new TypeError('INVALID_CONTRIBUTION_POLICY')
      const existing = queryOne<{ policy_id: string }>(
        database,
        'SELECT policy_id FROM contribution_policies WHERE policy_id = ? OR effective_from = ?',
        [result.data.id, result.data.effectiveFrom]
      )
      if (existing) throw new RepositoryConflictError('POLICY_ID_OR_EFFECTIVE_MONTH_ALREADY_EXISTS')
      try {
        execute(database, 'INSERT INTO contribution_policies (policy_id, effective_from, payload) VALUES (?, ?, ?)', [
          result.data.id,
          result.data.effectiveFrom,
          JSON.stringify(result.data)
        ])
      } catch (error) {
        throwConflictOnConstraint(error, 'POLICY_ID_OR_EFFECTIVE_MONTH_ALREADY_EXISTS')
      }
    },
    async listAll() {
      assertActive()
      return queryAll<{ payload: string }>(
        database,
        'SELECT payload FROM contribution_policies ORDER BY effective_from'
      ).map(row => decodePayload(row.payload, validateContributionPolicy, 'CORRUPT_CONTRIBUTION_POLICY'))
    }
  }

  const obligations: ObligationRepository = {
    async create(record) {
      assertActive()
      const result = validateMonthlyObligation(record)
      if (!result.success) throw new TypeError('INVALID_MONTHLY_OBLIGATION')
      const family = queryOne<{ resource_scope: string }>(
        database,
        'SELECT resource_scope FROM families WHERE family_id = ?',
        [result.data.familyId]
      )
      if (!family || family.resource_scope !== result.data.resourceScope) {
        throw new RepositoryConflictError('FAMILY_NOT_FOUND_OR_OUT_OF_SCOPE')
      }
      const policy = queryOne<{ policy_id: string }>(
        database,
        'SELECT policy_id FROM contribution_policies WHERE policy_id = ?',
        [result.data.policyId]
      )
      if (!policy) throw new RepositoryConflictError('CONTRIBUTION_POLICY_NOT_FOUND')
      try {
        execute(database, `INSERT INTO obligations (
          obligation_id, resource_scope, family_id, year, month, policy_id, expected_amount_paise, payload
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`, [
          result.data.id,
          result.data.resourceScope,
          result.data.familyId,
          result.data.year,
          result.data.month,
          result.data.policyId,
          result.data.expectedAmountPaise,
          JSON.stringify(result.data)
        ])
      } catch (error) {
        throwConflictOnConstraint(error, 'OBLIGATION_ID_OR_FAMILY_PERIOD_ALREADY_EXISTS')
      }
    },
    async getById(id, resourceScope) {
      assertActive()
      const row = queryOne<{ payload: string }>(
        database,
        'SELECT payload FROM obligations WHERE obligation_id = ? AND resource_scope = ?',
        [id, resourceScope]
      )
      return row
        ? decodePayload(row.payload, validateMonthlyObligation, 'CORRUPT_MONTHLY_OBLIGATION')
        : null
    },
    async getByFamilyPeriod(familyId, year, month, resourceScope) {
      assertActive()
      const row = queryOne<{ payload: string }>(
        database,
        'SELECT payload FROM obligations WHERE family_id = ? AND year = ? AND month = ? AND resource_scope = ?',
        [familyId, year, month, resourceScope]
      )
      return row
        ? decodePayload(row.payload, validateMonthlyObligation, 'CORRUPT_MONTHLY_OBLIGATION')
        : null
    }
  }

  const payments: PaymentRepository = {
    async createOrReplay(record) {
      assertActive()
      const result = validatePaymentRecord(record)
      if (!result.success) throw new TypeError('INVALID_PAYMENT_RECORD')
      const existing = queryOne<{ request_hash: string, payload: string }>(
        database,
        'SELECT request_hash, payload FROM payments WHERE resource_scope = ? AND recorded_by = ? AND idempotency_key = ?',
        [result.data.resourceScope, result.data.recordedBy, result.data.idempotencyKey]
      )
      if (existing) {
        if (existing.request_hash !== result.data.requestHash) {
          throw new RepositoryConflictError('IDEMPOTENCY_KEY_REUSED_WITH_DIFFERENT_REQUEST')
        }
        return {
          outcome: 'REPLAYED',
          payment: decodePayload(existing.payload, validatePaymentRecord, 'CORRUPT_PAYMENT_RECORD')
        }
      }

      const family = queryOne<{ resource_scope: string }>(
        database,
        'SELECT resource_scope FROM families WHERE family_id = ?',
        [result.data.familyId]
      )
      if (!family || family.resource_scope !== result.data.resourceScope) {
        throw new RepositoryConflictError('FAMILY_NOT_FOUND_OR_OUT_OF_SCOPE')
      }

      for (const allocation of result.data.allocations) {
        const obligation = queryOne<{
          family_id: string
          resource_scope: string
          expected_amount_paise: number
        }>(
          database,
          'SELECT family_id, resource_scope, expected_amount_paise FROM obligations WHERE obligation_id = ?',
          [allocation.obligationId]
        )
        if (!obligation
          || obligation.family_id !== result.data.familyId
          || obligation.resource_scope !== result.data.resourceScope) {
          throw new RepositoryConflictError('OBLIGATION_NOT_FOUND_OR_OUT_OF_SCOPE')
        }
        const aggregate = queryOne<{ allocated_paise: number }>(
          database,
          `SELECT COALESCE(SUM(pa.amount_paise), 0) AS allocated_paise
           FROM payment_allocations pa
           INNER JOIN payments p ON p.payment_id = pa.payment_id
           WHERE pa.obligation_id = ? AND p.resource_scope = ?`,
          [allocation.obligationId, result.data.resourceScope]
        )
        const alreadyAllocated = aggregate?.allocated_paise ?? 0
        if (!Number.isSafeInteger(alreadyAllocated)
          || allocation.amountPaise > obligation.expected_amount_paise - alreadyAllocated) {
          throw new RepositoryConflictError('OBLIGATION_ALLOCATION_EXCEEDS_REMAINING_DUE')
        }
      }

      database.exec('SAVEPOINT ljm_payment_record')
      try {
        execute(database, `INSERT INTO payments (
          payment_id, resource_scope, family_id, recorded_by, idempotency_key, request_hash, amount_paise, payload
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`, [
          result.data.id,
          result.data.resourceScope,
          result.data.familyId,
          result.data.recordedBy,
          result.data.idempotencyKey,
          result.data.requestHash,
          result.data.amountPaise,
          JSON.stringify(result.data)
        ])
        for (const allocation of result.data.allocations) {
          execute(database, 'INSERT INTO payment_allocations (payment_id, obligation_id, amount_paise) VALUES (?, ?, ?)', [
            result.data.id,
            allocation.obligationId,
            allocation.amountPaise
          ])
        }
        database.exec('RELEASE SAVEPOINT ljm_payment_record')
      } catch (error) {
        database.exec('ROLLBACK TO SAVEPOINT ljm_payment_record')
        database.exec('RELEASE SAVEPOINT ljm_payment_record')
        throwConflictOnConstraint(error, 'PAYMENT_OR_ALLOCATION_CONSTRAINT_FAILED')
      }
      return { outcome: 'CREATED', payment: result.data }
    },
    async getById(id, resourceScope) {
      assertActive()
      const row = queryOne<{ payload: string }>(
        database,
        'SELECT payload FROM payments WHERE payment_id = ? AND resource_scope = ?',
        [id, resourceScope]
      )
      return row
        ? decodePayload(row.payload, validatePaymentRecord, 'CORRUPT_PAYMENT_RECORD')
        : null
    }
  }

  const receipts: ReceiptRepository = {
    async create(record) {
      assertActive()
      const result = validateReceiptRecord(record)
      if (!result.success) throw new TypeError('INVALID_RECEIPT_RECORD')
      const payment = queryOne<{ resource_scope: string }>(
        database,
        'SELECT resource_scope FROM payments WHERE payment_id = ?',
        [result.data.paymentId]
      )
      if (!payment || payment.resource_scope !== result.data.resourceScope) {
        throw new RepositoryConflictError('PAYMENT_NOT_FOUND_OR_OUT_OF_SCOPE')
      }
      try {
        execute(database, 'INSERT INTO receipts (receipt_id, receipt_number, payment_id, resource_scope, payload) VALUES (?, ?, ?, ?, ?)', [
          result.data.id,
          result.data.receiptNumber,
          result.data.paymentId,
          result.data.resourceScope,
          JSON.stringify(result.data)
        ])
      } catch (error) {
        throwConflictOnConstraint(error, 'RECEIPT_ID_OR_NUMBER_ALREADY_USED')
      }
    },
    async getByNumber(receiptNumber, resourceScope) {
      assertActive()
      const row = queryOne<{ payload: string }>(
        database,
        'SELECT payload FROM receipts WHERE receipt_number = ? AND resource_scope = ?',
        [receiptNumber, resourceScope]
      )
      return row
        ? decodePayload(row.payload, validateReceiptRecord, 'CORRUPT_RECEIPT_RECORD')
        : null
    }
  }

  const auditEvents: AuditEventRepository = {
    async append(event) {
      assertActive()
      const result = validateAuditEvent(event)
      if (!result.success) throw new TypeError('INVALID_AUDIT_EVENT')
      try {
        execute(database, `INSERT INTO audit_events (
          event_id, resource_scope, target_type, target_id, occurred_at, payload
        ) VALUES (?, ?, ?, ?, ?, ?)`, [
          result.data.id,
          result.data.resourceScope,
          result.data.targetType,
          result.data.targetId,
          result.data.occurredAt,
          JSON.stringify(result.data)
        ])
      } catch (error) {
        throwConflictOnConstraint(error, 'AUDIT_EVENT_ID_ALREADY_EXISTS')
      }
    },
    async listForTarget(targetType, targetId, resourceScope) {
      assertActive()
      return queryAll<{ payload: string }>(
        database,
        `SELECT payload FROM audit_events
         WHERE target_type = ? AND target_id = ? AND resource_scope = ?
         ORDER BY occurred_at, event_id`,
        [targetType, targetId, resourceScope]
      ).map(row => decodePayload(row.payload, validateAuditEvent, 'CORRUPT_AUDIT_EVENT'))
    }
  }

  return { families, contributionPolicies, obligations, payments, receipts, auditEvents }
}

/**
 * Non-production SQLite reference adapter. Uses Node's built-in SQLite API,
 * one synchronous connection and serialized transactions. It is test-only.
 */
export class SqliteTransactionalStore implements TransactionManager {
  readonly path: string
  private readonly database: DatabaseSyncInstance
  private queue: Promise<void> = Promise.resolve()
  private pendingTransactions = 0
  private closed = false

  constructor(path: string, busyTimeoutMs = 5_000) {
    if (!path.trim()) throw new TypeError('DATABASE_PATH_REQUIRED')
    this.path = path
    if (!Number.isInteger(busyTimeoutMs) || busyTimeoutMs < 0 || busyTimeoutMs > 30_000) {
      throw new RangeError('BUSY_TIMEOUT_OUT_OF_RANGE')
    }

    const database = new DatabaseSync(path, {
      enableForeignKeyConstraints: true,
      defensive: true,
      timeout: busyTimeoutMs
    })
    try {
      // Reject a future schema before changing journal mode or creating schema objects.
      const version = queryOne<{ user_version: number }>(database, 'PRAGMA user_version')?.user_version ?? 0
      if (version > SCHEMA_VERSION) throw new Error('DATABASE_SCHEMA_VERSION_NEWER_THAN_ADAPTER')

      if (path !== ':memory:') database.exec('PRAGMA journal_mode = WAL')
      database.exec('PRAGMA synchronous = FULL')
      database.exec('PRAGMA foreign_keys = ON')
      database.exec('PRAGMA secure_delete = ON')

      if (version === 0) initializeSchemaV1(database)
      const currentVersion = queryOne<{ user_version: number }>(database, 'PRAGMA user_version')?.user_version ?? 0
      if (currentVersion === 1) migrateV1ToV2(database)
      else if (currentVersion !== SCHEMA_VERSION) throw new Error('DATABASE_SCHEMA_VERSION_UNSUPPORTED')

      const historyTable = queryOne<{ name: string }>(
        database,
        'SELECT name FROM sqlite_master WHERE type = \'table\' AND name = \'schema_migrations\''
      )
      const migration = historyTable
        ? queryOne<{ version: number }>(database, 'SELECT version FROM schema_migrations WHERE version = ?', [SCHEMA_VERSION])
        : undefined
      if (!migration) throw new Error('DATABASE_MIGRATION_HISTORY_MISSING')
    } catch (error) {
      database.close()
      throw error
    }
    this.database = database
  }

  async runInTransaction<T>(work: (repositories: TransactionRepositories) => Promise<T>): Promise<T> {
    if (this.closed) throw new Error('DATABASE_CLOSED')
    this.pendingTransactions += 1
    let release: () => void = () => undefined
    const previous = this.queue
    this.queue = new Promise<void>((resolve) => {
      release = resolve
    })
    await previous

    let active = false
    try {
      if (this.closed) throw new Error('DATABASE_CLOSED')
      this.database.exec('BEGIN IMMEDIATE')
      active = true
      const assertActive = () => {
        if (!active || this.closed) throw new Error('TRANSACTION_CLOSED')
      }
      const result = await work(createRepositories(this.database, assertActive))
      this.database.exec('COMMIT')
      return result
    } catch (error) {
      if (this.database.isTransaction) this.database.exec('ROLLBACK')
      throw error
    } finally {
      active = false
      this.pendingTransactions -= 1
      release()
    }
  }

  countsForTests(): Readonly<Record<string, number>> {
    if (this.closed) throw new Error('DATABASE_CLOSED')
    if (this.pendingTransactions > 0) throw new Error('DATABASE_TRANSACTION_IN_PROGRESS')
    const count = (table: string) =>
      queryOne<{ total: number }>(this.database, `SELECT COUNT(*) AS total FROM ${table}`)?.total ?? 0
    return {
      families: count('families'),
      policies: count('contribution_policies'),
      obligations: count('obligations'),
      payments: count('payments'),
      receipts: count('receipts'),
      auditEvents: count('audit_events')
    }
  }

  /** SQLite connection-level read-only simulation for isolated tests only. */
  setQueryOnlyForTests(enabled: boolean): void {
    if (this.closed) throw new Error('DATABASE_CLOSED')
    if (this.pendingTransactions > 0) throw new Error('DATABASE_TRANSACTION_IN_PROGRESS')
    this.database.exec(`PRAGMA query_only = ${enabled ? 'ON' : 'OFF'}`)
  }

  /** Current SQLite page count, exposed only to construct bounded quota tests. */
  pageCountForTests(): number {
    if (this.closed) throw new Error('DATABASE_CLOSED')
    if (this.pendingTransactions > 0) throw new Error('DATABASE_TRANSACTION_IN_PROGRESS')
    return queryOne<{ page_count: number }>(this.database, 'PRAGMA page_count')?.page_count ?? 0
  }

  /** Apply a SQLite page quota to this test connection; this is not OS disk exhaustion. */
  setMaxPageCountForTests(maxPageCount: number): number {
    if (this.closed) throw new Error('DATABASE_CLOSED')
    if (this.pendingTransactions > 0) throw new Error('DATABASE_TRANSACTION_IN_PROGRESS')
    if (!Number.isSafeInteger(maxPageCount) || maxPageCount < 1) throw new RangeError('MAX_PAGE_COUNT_INVALID')
    this.database.exec(`PRAGMA max_page_count = ${maxPageCount}`)
    return queryOne<{ max_page_count: number }>(this.database, 'PRAGMA max_page_count')?.max_page_count ?? 0
  }

  /**
   * Test-only financial control totals. This is an independent SQL aggregate
   * over persisted synthetic rows, not an application reporting API.
   */
  financialControlTotalsForTests(resourceScope: string): Readonly<{
    paymentCount: number
    obligationCount: number
    allocationCount: number
    paymentAmountPaise: number
    cashReceivedPaise: number
    upiReceivedPaise: number
    allocatedPaise: number
    unallocatedCreditPaise: number
    expectedPaise: number
    outstandingPaise: number
    overAllocatedPaise: number
    overAllocatedObligationCount: number
  }> {
    if (this.closed) throw new Error('DATABASE_CLOSED')
    if (!resourceScope.trim()) throw new TypeError('RESOURCE_SCOPE_REQUIRED')
    if (this.pendingTransactions > 0) throw new Error('DATABASE_TRANSACTION_IN_PROGRESS')

    const payments = queryOne<{
      payment_count: number
      payment_amount_paise: number
      cash_received_paise: number
      upi_received_paise: number
      unallocated_credit_paise: number
    }>(this.database, `SELECT
      COUNT(*) AS payment_count,
      COALESCE(SUM(amount_paise), 0) AS payment_amount_paise,
      COALESCE(SUM(CASE WHEN json_extract(payload, '$.method') = 'CASH' THEN amount_paise ELSE 0 END), 0) AS cash_received_paise,
      COALESCE(SUM(CASE WHEN json_extract(payload, '$.method') = 'UPI' THEN amount_paise ELSE 0 END), 0) AS upi_received_paise,
      COALESCE(SUM(CAST(json_extract(payload, '$.unallocatedCreditPaise') AS INTEGER)), 0) AS unallocated_credit_paise
      FROM payments WHERE resource_scope = ?`, [resourceScope])

    const allocations = queryOne<{ allocation_count: number, allocated_paise: number }>(
      this.database,
      `SELECT COUNT(*) AS allocation_count, COALESCE(SUM(pa.amount_paise), 0) AS allocated_paise
       FROM payment_allocations pa
       INNER JOIN payments p ON p.payment_id = pa.payment_id
       WHERE p.resource_scope = ?`,
      [resourceScope]
    )

    const obligations = queryOne<{
      obligation_count: number
      expected_paise: number
      outstanding_paise: number
      over_allocated_paise: number
      over_allocated_obligation_count: number
    }>(this.database, `SELECT
      COUNT(*) AS obligation_count,
      COALESCE(SUM(o.expected_amount_paise), 0) AS expected_paise,
      COALESCE(SUM(MAX(o.expected_amount_paise - COALESCE(a.allocated_paise, 0), 0)), 0) AS outstanding_paise,
      COALESCE(SUM(MAX(COALESCE(a.allocated_paise, 0) - o.expected_amount_paise, 0)), 0) AS over_allocated_paise,
      COALESCE(SUM(CASE WHEN COALESCE(a.allocated_paise, 0) > o.expected_amount_paise THEN 1 ELSE 0 END), 0) AS over_allocated_obligation_count
      FROM obligations o
      LEFT JOIN (
        SELECT pa.obligation_id, SUM(pa.amount_paise) AS allocated_paise
        FROM payment_allocations pa
        INNER JOIN payments p ON p.payment_id = pa.payment_id
        WHERE p.resource_scope = ?
        GROUP BY pa.obligation_id
      ) a ON a.obligation_id = o.obligation_id
      WHERE o.resource_scope = ?`, [resourceScope, resourceScope])

    const result = {
      paymentCount: payments?.payment_count ?? 0,
      obligationCount: obligations?.obligation_count ?? 0,
      allocationCount: allocations?.allocation_count ?? 0,
      paymentAmountPaise: payments?.payment_amount_paise ?? 0,
      cashReceivedPaise: payments?.cash_received_paise ?? 0,
      upiReceivedPaise: payments?.upi_received_paise ?? 0,
      allocatedPaise: allocations?.allocated_paise ?? 0,
      unallocatedCreditPaise: payments?.unallocated_credit_paise ?? 0,
      expectedPaise: obligations?.expected_paise ?? 0,
      outstandingPaise: obligations?.outstanding_paise ?? 0,
      overAllocatedPaise: obligations?.over_allocated_paise ?? 0,
      overAllocatedObligationCount: obligations?.over_allocated_obligation_count ?? 0
    }
    if (Object.values(result).some(value => !Number.isSafeInteger(value) || value < 0)) {
      throw new RangeError('FINANCIAL_CONTROL_TOTAL_EXCEEDS_SAFE_INTEGER')
    }
    if (result.paymentAmountPaise !== result.allocatedPaise + result.unallocatedCreditPaise) {
      throw new Error('PAYMENT_CONTROL_TOTAL_MISMATCH')
    }
    return Object.freeze(result)
  }

  /**
   * Test-only snapshot operation. It shares the transaction queue so the
   * backup starts only after earlier writes commit and blocks later writes.
   */
  async backupTo(destinationPath: string): Promise<number> {
    if (this.closed) throw new Error('DATABASE_CLOSED')
    if (!destinationPath.trim()) throw new TypeError('BACKUP_DESTINATION_REQUIRED')
    const targetPath = resolve(destinationPath)
    if (this.path !== ':memory:' && targetPath === resolve(this.path)) {
      throw new Error('BACKUP_DESTINATION_MUST_DIFFER')
    }
    if (existsSync(targetPath)) throw new Error('BACKUP_DESTINATION_ALREADY_EXISTS')

    this.pendingTransactions += 1
    let release: () => void = () => undefined
    const previous = this.queue
    this.queue = new Promise<void>((resolveQueue) => {
      release = resolveQueue
    })
    await previous

    try {
      if (this.closed) throw new Error('DATABASE_CLOSED')
      if (this.database.isTransaction) throw new Error('DATABASE_TRANSACTION_IN_PROGRESS')
      if (existsSync(targetPath)) throw new Error('BACKUP_DESTINATION_ALREADY_EXISTS')
      return await backup(this.database, targetPath)
    } finally {
      this.pendingTransactions -= 1
      release()
    }
  }

  close(): void {
    if (this.closed) return
    if (this.pendingTransactions > 0 || this.database.isTransaction) {
      throw new Error('DATABASE_TRANSACTION_IN_PROGRESS')
    }
    this.database.close()
    this.closed = true
  }
}
