import Dexie, { type EntityTable } from 'dexie'
import type { RosterVaultRecord } from '../../features/teams/vault'
import type { SealedRecord } from '../../features/matches/store'

export type LocalCommand = {
  id: string
  kind: string
  payload: unknown
  createdAt: string
  syncState: 'pending' | 'synced' | 'conflict'
}

export type LocalMeta = { key: string; value: unknown; updatedAt: string }

export class VolleyballDatabase extends Dexie {
  outbox!: EntityTable<LocalCommand, 'id'>
  appMeta!: EntityTable<LocalMeta, 'key'>
  rosterVault!: EntityTable<RosterVaultRecord, 'id'>
  records!: EntityTable<SealedRecord, 'id'>

  constructor(name = databaseName()) {
    super(name)
    this.version(1).stores({
      outbox: 'id, kind, createdAt, syncState',
      appMeta: 'key, updatedAt',
    })
    this.version(2).stores({ rosterVault: 'id' })
    this.version(3).stores({ records: 'id, organizationId' })
  }
}

export function databaseName(environment = __APP_ENV__) {
  return `volleyball-performance-${environment}`
}

export async function recordLocalCommand(
  db: VolleyballDatabase,
  command: Omit<LocalCommand, 'id' | 'createdAt' | 'syncState'>,
): Promise<LocalCommand> {
  const stored: LocalCommand = {
    ...command,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    syncState: 'pending',
  }

  await db.transaction('rw', db.outbox, db.appMeta, async () => {
    await db.outbox.add(stored)
    await db.appMeta.put({
      key: 'lastLocalWriteAt',
      value: stored.createdAt,
      updatedAt: stored.createdAt,
    })
  })

  return stored
}
