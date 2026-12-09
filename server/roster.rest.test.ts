// @vitest-environment node

import { randomUUID } from 'node:crypto'
import { describe, expect, it } from 'vitest'
import { emptyRoster, mergePlayers, type Player, type RosterEnvelope } from '../src/features/teams/model.ts'
import { fixtureJwt, localPostgrestClient, organizations } from '../tests/support/localPostgrest.ts'
import { createRosterHandler, createSupabaseRosterStore } from './roster.ts'
import { createSessionHandler, readSessionTokenHash } from './session.ts'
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

  it('isolates new profiles and merges, rejects stale writes and prevents mutation replay from bypassing history', async () => {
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
    const first: Player = { id: randomUUID(), firstName: 'Tia', lastName: surname, displayName: '', gender: '', primary: 'AA',
      secondary: '', status: 'active', photo: '', mergedInto: null, jersey: '07' }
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
    // Doppelte Mannschaftszuordnung wird serverseitig abgewiesen.
    const team = { id: randomUUID(), name: 'Doppel', system: '', goal: '', archived: false }
    const member = () => ({ id: randomUUID(), teamId: team.id, seasonId: '', playerId: first.id, jersey: '', active: true })
    const season = { id: randomUUID(), name: 'Alt', starts: '', ends: '', archived: false }
    const doubled = { ...after.document, teams: [...after.document.teams, team], seasons: [...after.document.seasons, season],
      memberships: [...after.document.memberships, member(), { ...member(), seasonId: season.id }] }
    expect((await write(a, { ...merge, mutationId: randomUUID(), revision: after.revision, document: doubled })).status).toBe(422)
    const direct = await createSupabaseRosterStore(client)(readSessionTokenHash(request('/', 'GET', a))!,
      { organizationId: after.organizationId, deviceId: after.deviceId, revision: after.revision, mutationId: randomUUID(), document: doubled })
      .then(() => 'accepted', (error: { code?: string }) => error.code)
    expect(direct).toBe('23505')
    expect((await write(a, { ...merge, revision: after.revision, document: emptyRoster })).status).not.toBe(200)
    expect((await write(a, { ...merge, mutationId: randomUUID(), revision: after.revision, document: emptyRoster })).status).toBe(422)
    expect((await grant(request('/api/session', 'DELETE', a))).status).toBe(204)
    expect((await roster(request('/api/roster', 'GET', a))).status).toBe(401)
  })
})
