import { afterEach, describe, expect, it, vi } from 'vitest'
import { recordLocalCommand, VolleyballDatabase } from './localDatabase'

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
