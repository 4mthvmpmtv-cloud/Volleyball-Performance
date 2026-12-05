// @vitest-environment node

import { randomUUID } from 'node:crypto'
import { describe, expect, it } from 'vitest'
import { emptyRoster, mergePlayers, type RosterEnvelope } from '../src/features/teams/model.ts'
import { previewRosterCsv } from '../src/features/teams/csv.ts'
import { fixtureJwt, localPostgrestClient, organizations } from '../tests/support/localPostgrest.ts'
import { createRosterHandler, createSupabaseRosterStore } from './roster.ts'
import { createSessionHandler } from './session.ts'
import { createSupabaseSessionStore } from './supabase.ts'

const endpoint = process.env.TEST_POSTGREST_URL
const origin = 'https://app.example.test'

describe.skipIf(!endpoint || !process.env.TEST_POSTGREST_JWT_SECRET)('P03 club isolation through PostgREST', () => {
  it('denies table access and RPC use to browser roles', async () => {
    for (const role of ['anon', 'authenticated'] as const) {
      const headers = role === 'anon' ? {} : { Authorization: 'Bearer ' + fixtureJwt(role) }
      const table = await fetch(endpoint + '/club_rosters', { headers })
      expect(table.status).toBe(role === 'anon' ? 401 : 403)
      const rpc = await fetch(endpoint + '/rpc/club_roster', {
        headers: { ...headers, 'Content-Type': 'application/json' },
        method: 'POST', body: JSON.stringify({ p_token_hash: 'a'.repeat(64) }),
      })
      expect([role === 'anon' ? 401 : 403, 404]).toContain(rpc.status)
    }
    const directServerRead = await fetch(endpoint + '/club_rosters', {
      headers: { Authorization: 'Bearer ' + fixtureJwt('service_role') },
    })
    expect(directServerRead.status).toBe(403)
  })

  it('isolates imports and merges, rejects stale writes and prevents mutation replay from bypassing history', async () => {
    const client = localPostgrestClient()
    const grant = createSessionHandler(createSupabaseSessionStore(client), origin)
    const roster = createRosterHandler(createSupabaseRosterStore(client), origin)
    const request = (path: string, method: string, cookie = '', body?: unknown, requestOrigin = origin) =>
      new Request(origin + path, { method, headers: { origin: requestOrigin, cookie, 'content-type': 'application/json' },
        body: JSON.stringify(body) })
    async function authorize(org: 'a' | 'b') {
      const reply = await grant(request('/api/session', 'POST', '', { organizationId: organizations[org], accessKey: org.toUpperCase().repeat(43) }))
      expect(reply.status).toBe(201)
      return reply.headers.getSetCookie()[0].split(';')[0]
    }
    const a = await authorize('a')
    const b = await authorize('b')
    const read = async (cookie: string) => {
      const response = await roster(request('/api/roster', 'GET', cookie))
      expect(response.status).toBe(200)
      expect(response.headers.get('cache-control')).toBe('private, no-store')
      return await response.json() as RosterEnvelope
    }
    const initial = await read(a)
    const inB = await read(b)
    const { organizationName: ignoredName, ...input } = initial
    expect(ignoredName).toBe('Testverein A')
    const surname = 'Probe ' + randomUUID()
    const csv = 'Vorname;Nachname;Anzeigename;Geschlechtskategorie;Hauptposition;Nebenposition;Trikotnummer\nTia;' + surname + ';;;AA;;07'
    const imported = previewRosterCsv(csv, initial.document.players)
    expect(imported.errors).toEqual([])
    const first = imported.valid[0].player
    const second = { ...first, id: randomUUID() }
    const document = { ...initial.document, players: [...initial.document.players, first, second] }
    const body = { ...input, mutationId: randomUUID(), document }
    const write = (cookie: string, data: unknown, from = origin) => roster(request('/api/roster', 'PUT', cookie, data, from))
    expect((await roster(request('/api/roster', 'GET'))).status).toBe(401)
    expect((await write(a, body, 'https://other.example.test')).status).toBe(403)
    expect((await write(b, body)).status).toBe(403)
    expect((await write(a, body)).status).toBe(200)
    expect((await write(a, body)).status).toBe(200)
    expect(await read(b)).toEqual(inB)

    const current = await read(a)
    mergePlayers(document, second.id, first.id)
    const merge = { ...body, revision: current.revision, mutationId: randomUUID(), document }
    expect((await write(b, merge)).status).toBe(403)
    const attempts = await Promise.all([
      write(a, merge), write(a, { ...merge, mutationId: randomUUID() }),
    ])
    expect(attempts.map(reply => reply.status).sort()).toEqual([200, 409])
    const after = await read(a)
    expect(after.document.players.find(player => player.id === second.id)?.mergedInto).toBe(first.id)
    expect(await read(b)).toEqual(inB)
    expect((await write(a, { ...merge, revision: after.revision, document: emptyRoster })).status).not.toBe(200)
    expect((await write(a, { ...merge, mutationId: randomUUID(), revision: after.revision, document: emptyRoster })).status).toBe(422)
    expect((await grant(request('/api/session', 'DELETE', a))).status).toBe(204)
    expect((await roster(request('/api/roster', 'GET', a))).status).toBe(401)
  })
})
