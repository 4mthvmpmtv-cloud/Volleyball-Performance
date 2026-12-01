import { afterEach, describe, expect, it, vi } from 'vitest'
import { databaseName, recordLocalCommand, VolleyballDatabase } from './localDatabase'

const databases: VolleyballDatabase[] = []

afterEach(async () => {
  await Promise.all(databases.splice(0).map((database) => database.delete()))
})

describe('local event persistence', () => {
  it('stores a command and its sync state in one IndexedDB transaction', async () => {
    const database = new VolleyballDatabase(`vp-test-${crypto.randomUUID()}`)
    databases.push(database)

    const command = await recordLocalCommand(database, {
      kind: 'foundation.check',
      payload: { source: 'unit-test' },
    })

    expect(command.id).toBeTruthy()
    expect(command.syncState).toBe('pending')
    expect(await database.outbox.get(command.id)).toEqual(command)
    expect(await database.appMeta.get('lastLocalWriteAt')).toMatchObject({
      key: 'lastLocalWriteAt',
      value: command.createdAt,
    })
  })

  it('recovers the complete pending command and metadata after reopening the database', async () => {
    const name = `vp-test-${crypto.randomUUID()}`
    const original = new VolleyballDatabase(name)
    const reopened = new VolleyballDatabase(name)
    databases.push(reopened)

    const command = await recordLocalCommand(original, {
      kind: 'foundation.check',
      payload: { sequence: 1 },
    })
    original.close()

    expect(await reopened.outbox.where('syncState').equals('pending').toArray()).toEqual([command])
    expect(await reopened.appMeta.get('lastLocalWriteAt')).toEqual({
      key: 'lastLocalWriteAt',
      value: command.createdAt,
      updatedAt: command.createdAt,
    })
  })

  it('isolates the test outbox and metadata from production on the same IndexedDB origin', async () => {
    const testDatabase = new VolleyballDatabase(databaseName('test'))
    const productionDatabase = new VolleyballDatabase(databaseName('production'))
    databases.push(testDatabase, productionDatabase)

    const command = await recordLocalCommand(testDatabase, {
      kind: 'foundation.check',
      payload: { sequence: 1 },
    })

    expect(await testDatabase.outbox.get(command.id)).toEqual(command)
    expect(await productionDatabase.outbox.count()).toBe(0)
    expect(await productionDatabase.appMeta.count()).toBe(0)
  })

  it('rolls back the queued command when the paired metadata write fails', async () => {
    const database = new VolleyballDatabase(`vp-test-${crypto.randomUUID()}`)
    databases.push(database)
    vi.spyOn(database.appMeta, 'put').mockRejectedValueOnce(new Error('simulated metadata failure'))

    await expect(recordLocalCommand(database, {
      kind: 'foundation.check',
      payload: { source: 'unit-test' },
    })).rejects.toThrow('simulated metadata failure')

    expect(await database.outbox.count()).toBe(0)
  })
})
