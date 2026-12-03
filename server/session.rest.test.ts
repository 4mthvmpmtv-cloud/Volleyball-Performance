// @vitest-environment node

import { describe, expect, it } from 'vitest'
import { createSessionHandler } from './session.ts'
import { createSupabaseSessionStore } from './supabase.ts'
import { fixtureJwt, localPostgrestClient, organizations } from '../tests/support/localPostgrest.ts'

const appOrigin = 'https://app.example.test'
const apiUrl = process.env.TEST_POSTGREST_URL
const signingKey = process.env.TEST_POSTGREST_JWT_SECRET
const testCase = describe.skipIf(!apiUrl || !signingKey)
const proofCookie = '__Host-vp_device='
const sessionCookie = '__Host-vp_session='

function readCookie(response: Response, prefix: string) {
  return response.headers.getSetCookie().find((line) => line.startsWith(prefix))?.split(';')[0]
}

function sessionRequest(method: 'POST' | 'GET' | 'DELETE', options: {
  origin?: string | null
  cookie?: string
  deviceId?: string
  body?: unknown
  renew?: boolean
  list?: boolean
} = {}) {
  const url = new URL('/api/session', appOrigin)
  if (options.deviceId) url.searchParams.set('deviceId', options.deviceId)
  if (options.renew) url.searchParams.set('renew', '1')
  if (options.list) url.searchParams.set('devices', '1')
  const headers = new Headers()
  if (options.origin !== null) headers.set('origin', options.origin ?? appOrigin)
  if (options.cookie) headers.set('cookie', options.cookie)
  if (options.body !== undefined) headers.set('content-type', 'application/json')
  return new Request(url, { method, headers, body: JSON.stringify(options.body) })
}

testCase('club access over PostgREST with PostgreSQL migrations', () => {
  it.each(['anon', 'authenticated'] as const)('rejects direct table access and RPCs for %s', async (role) => {
    const headers = role === 'authenticated' ? { Authorization: 'Bearer ' + fixtureJwt(role) } : undefined
    const deniedStatus = role === 'authenticated' ? 403 : 401
    for (const table of ['organizations', 'organization_access', 'device_sessions', 'club_devices']) {
      const read = await fetch(`${apiUrl}/${table}`, { headers })
      expect(read.status).toBe(deniedStatus)
    }

    const write = await fetch(`${apiUrl}/organizations?id=eq.${organizations.a}`, {
      method: 'PATCH',
      headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Änderung ohne Berechtigung' }),
    })
    expect(write.status).toBe(deniedStatus)

    for (const [name, body] of [
      ['read_club_session', { p_token_hash: 'a'.repeat(64) }],
      ['list_club_devices', { p_token_hash: 'a'.repeat(64) }],
      ['renew_club_session', { p_proof_hash: 'a'.repeat(64), p_token_hash: 'b'.repeat(64) }],
      ['authorize_club_device', {
        p_org: organizations.a, p_key_hash: 'a'.repeat(64), p_proof_hash: 'b'.repeat(64),
        p_token_hash: 'c'.repeat(64), p_previous_token_hash: null,
      }],
    ] as const) {
      const rpc = await fetch(`${apiUrl}/rpc/${name}`, {
        method: 'POST',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      // The privilege-filtered schema may hide the RPC altogether.
      expect([deniedStatus, 404]).toContain(rpc.status)
    }
  })

  it('grants, resumes and revokes devices while rejecting cross-tenant and invalid requests', async () => {
    const handle = createSessionHandler(createSupabaseSessionStore(localPostgrestClient()), appOrigin)
    function request(...args: Parameters<typeof sessionRequest>) {
      return handle(sessionRequest(...args))
    }
    const a = { organizationId: organizations.a, accessKey: 'A'.repeat(43) }
    const b = { organizationId: organizations.b, accessKey: 'B'.repeat(43) }

    expect((await request('GET')).status).toBe(401)
    expect((await request('POST', { body: a, origin: 'https://other.example.test' })).status).toBe(403)
    expect((await request('POST', { body: { ...a, oversized: 'x'.repeat(1024) } })).status).toBe(400)
    expect((await request('POST', { body: { ...a, organizationId: b.organizationId } })).status).toBe(401)

    async function grant(body: typeof a, previousCookie?: string) {
      const reply = await request('POST', { body, cookie: previousCookie })
      expect(reply.status).toBe(201)
      expect(reply.headers.get('Cache-Control')).toBe('private, no-store')
      const [setCookie, setProof] = reply.headers.getSetCookie()
      expect(setCookie).toMatch(/^__Host-vp_session=[\w-]{43}; Path=\/; Secure; HttpOnly; SameSite=Strict; Expires=/)
      expect(setProof).toMatch(/^__Host-vp_device=[\w-]{43}; Path=\/; Secure; HttpOnly; SameSite=Strict; Max-Age=/)
      const cookie = setCookie.split(';')[0]
      const proof = setProof.split(';')[0]
      const payload = await reply.json() as { deviceId: string; expiresAt: string }
      expect(payload).toEqual({ deviceId: expect.any(String), expiresAt: expect.any(String) })
      expect(Date.parse(payload.expiresAt)).toBeGreaterThan(Date.now())
      return { cookie, proof, deviceId: payload.deviceId }
    }

    const [deviceA, deviceA2, deviceB] = await Promise.all([grant(a), grant(a), grant(b)])
    expect(deviceA.deviceId).not.toBe(deviceA2.deviceId)
    const resumed = await request('GET', { cookie: deviceA.cookie })
    expect(resumed.status).toBe(200)
    expect(await resumed.json()).toMatchObject({ organizationId: organizations.a })
    expect((await request('GET', { cookie: deviceA.cookie + '; ' + deviceB.cookie })).status).toBe(401)
    expect((await request('GET', { cookie: '__Host-vp_session=' + 'X'.repeat(43) })).status).toBe(401)
    expect((await request('DELETE', { cookie: deviceA.cookie, origin: null })).status).toBe(403)
    expect((await request('DELETE', { cookie: deviceA.cookie, deviceId: deviceB.deviceId })).status).toBe(403)
    expect((await request('GET', { cookie: deviceB.cookie })).status).toBe(200)

    expect((await request('DELETE', { cookie: deviceA.cookie, deviceId: deviceA2.deviceId })).status).toBe(204)
    expect((await request('GET', { cookie: deviceA2.cookie })).status).toBe(401)
    expect((await request('DELETE', { cookie: deviceA2.cookie, deviceId: deviceA.deviceId })).status).toBe(403)
    const logout = await request('DELETE', { cookie: deviceA.cookie })
    expect(logout.status).toBe(204)
    expect(logout.headers.getSetCookie()).toEqual([expect.stringContaining('Max-Age=0'), expect.stringContaining('Max-Age=0')])
    expect((await request('POST', { cookie: deviceA.proof, renew: true })).status).toBe(401)
    expect((await request('POST', { cookie: deviceA2.proof, renew: true })).status).toBe(401)
    expect((await request('GET', { cookie: deviceA.cookie })).status).toBe(401)

    expect((await request('POST', { body: a, cookie: deviceB.cookie, origin: null })).status).toBe(403)
    expect((await request('POST', { body: { ...a, accessKey: 'X'.repeat(43) }, cookie: deviceB.cookie })).status).toBe(401)
    expect((await request('GET', { cookie: deviceB.cookie })).status).toBe(200)
    const replacement = await grant(a, deviceB.cookie)
    expect((await request('GET', { cookie: deviceB.cookie })).status).toBe(401)
    expect((await request('GET', { cookie: replacement.cookie })).status).toBe(200)
  })

  it('renews by proof only, preserves legacy sessions and rejects invalid or foreign-origin renewal', async () => {
    const handle = createSessionHandler(createSupabaseSessionStore(localPostgrestClient()), appOrigin)
    const legacy = sessionCookie + 'L'.repeat(43)
    expect((await handle(sessionRequest('GET', { cookie: legacy }))).status).toBe(200)
    expect((await handle(sessionRequest('POST', { cookie: legacy, renew: true }))).status).toBe(401)
    expect((await handle(sessionRequest('POST', { cookie: proofCookie + 'L'.repeat(43), renew: true }))).status).toBe(401)
    expect((await handle(sessionRequest('POST', { cookie: proofCookie + 'X'.repeat(43), renew: true }))).status).toBe(401)

    const grant = await handle(sessionRequest('POST', { body: { organizationId: organizations.a, accessKey: 'A'.repeat(43) } }))
    expect(grant.status).toBe(201)
    const proof = readCookie(grant, proofCookie)!
    const initialToken = readCookie(grant, sessionCookie)!
    expect(initialToken.slice(sessionCookie.length)).not.toBe(proof.slice(proofCookie.length))
    expect((await handle(sessionRequest('GET', { cookie: proof }))).status).toBe(401)
    expect((await handle(sessionRequest('DELETE', { cookie: proof }))).status).toBe(401)
    expect((await handle(sessionRequest('POST', { cookie: proof, renew: true, origin: 'https://other.example.test' }))).status).toBe(403)
    expect((await handle(sessionRequest('POST', { cookie: proof + '; ' + proof, renew: true }))).status).toBe(401)

    const [first, second] = await Promise.all([
      handle(sessionRequest('POST', { cookie: proof, renew: true })),
      handle(sessionRequest('POST', { cookie: proof, renew: true })),
    ])
    await expect(first.clone().json()).resolves.toMatchObject({ organizationId: organizations.a })
    const { deviceId } = await grant.json() as { deviceId: string }
    const tokens = [first, second].map((renewal) => {
      expect(renewal.status).toBe(200)
      expect(readCookie(renewal, proofCookie)).toBe(proof)
      return readCookie(renewal, sessionCookie)!
    })
    expect(new Set([initialToken, ...tokens]).size).toBe(3)
    for (const cookie of tokens) {
      const status = await handle(sessionRequest('GET', { cookie }))
      expect(status.status).toBe(200)
      await expect(status.json()).resolves.toMatchObject({ deviceId })
    }

    const [inFlight, revoke] = await Promise.all([
      handle(sessionRequest('POST', { cookie: proof, renew: true })),
      handle(sessionRequest('DELETE', { cookie: tokens[0] })),
    ])
    expect(revoke.status).toBe(204)
    expect([200, 401]).toContain(inFlight.status)
    const inFlightToken = readCookie(inFlight, sessionCookie)
    for (const cookie of [initialToken, ...tokens, inFlightToken].filter(Boolean)) {
      expect((await handle(sessionRequest('GET', { cookie }))).status).toBe(401)
    }
    expect((await handle(sessionRequest('POST', { cookie: proof, renew: true }))).status).toBe(401)
  })

  it('lists only active devices of the authenticated club in the acceptance preview', async () => {
    const store = createSupabaseSessionStore(localPostgrestClient())
    const handle = createSessionHandler(store, appOrigin, true)
    const disabled = createSessionHandler(store, appOrigin)
    async function grant(organizationId: string, accessKey: string) {
      const response = await handle(sessionRequest('POST', { body: { organizationId, accessKey } }))
      expect(response.status).toBe(201)
      const { deviceId } = await response.json() as { deviceId: string }
      return { deviceId, cookie: readCookie(response, sessionCookie), proof: readCookie(response, proofCookie) }
    }
    const a = await grant(organizations.a, 'A'.repeat(43))
    const b = await grant(organizations.b, 'B'.repeat(43))
    const otherA = await grant(organizations.a, 'A'.repeat(43))
    const listing = () => handle(sessionRequest('GET', { cookie: a.cookie, list: true }))

    expect((await disabled(sessionRequest('GET', { cookie: a.cookie, list: true }))).status).toBe(404)
    expect((await handle(sessionRequest('GET', { list: true }))).status).toBe(401)
    expect((await handle(sessionRequest('GET', { cookie: a.proof, list: true }))).status).toBe(401)
    const response = await listing()
    expect(response.status).toBe(200)
    expect(response.headers.get('Cache-Control')).toBe('private, no-store')
    expect(response.headers.getSetCookie()).toEqual([])
    const data = await response.json() as { devices: string[] }
    expect(data).toEqual({
      deviceId: a.deviceId, organizationId: organizations.a, expiresAt: expect.any(String),
      devices: expect.arrayContaining([a.deviceId, otherA.deviceId]),
    })
    expect(data.devices).not.toContain(b.deviceId)
    expect((await handle(sessionRequest('DELETE', { cookie: a.cookie, deviceId: otherA.deviceId }))).status).toBe(204)
    const updated = await (await listing()).json() as { devices: string[] }
    expect(updated.devices).not.toContain(otherA.deviceId)
    expect((await handle(sessionRequest('GET', { cookie: otherA.cookie, list: true }))).status).toBe(401)
  })

})
