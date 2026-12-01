// @vitest-environment node

import { createHmac } from 'node:crypto'
import { createClient } from '@supabase/supabase-js'
import { describe, expect, it } from 'vitest'
import { createSessionHandler } from './session.ts'
import { createSupabaseSessionStore } from './supabase.ts'

const appOrigin = 'https://app.example.test'
const apiUrl = process.env.TEST_POSTGREST_URL
const signingKey = process.env.TEST_POSTGREST_JWT_SECRET
const testCase = describe.skipIf(!apiUrl || !signingKey)
const organizations = {
  a: '10000000-0000-4000-8000-000000000001',
  b: '20000000-0000-4000-8000-000000000002',
}

function fixtureJwt(role: 'authenticated' | 'service_role') {
  const encode = (value: object) => Buffer.from(JSON.stringify(value)).toString('base64url')
  const token = [encode({ alg: 'HS256', typ: 'JWT' }), encode({ role })].join('.')
  return token + '.' + createHmac('sha256', signingKey!).update(token).digest('base64url')
}

testCase('club access over PostgREST with PostgreSQL migrations', () => {
  it.each(['anon', 'authenticated'] as const)('rejects direct table access and RPCs for %s', async (role) => {
    const headers = role === 'authenticated' ? { Authorization: 'Bearer ' + fixtureJwt(role) } : undefined
    const deniedStatus = role === 'authenticated' ? 403 : 401
    for (const table of ['organizations', 'organization_access', 'device_sessions']) {
      const read = await fetch(`${apiUrl}/${table}`, { headers })
      expect(read.status).toBe(deniedStatus)
    }

    const write = await fetch(`${apiUrl}/organizations?id=eq.${organizations.a}`, {
      method: 'PATCH',
      headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Änderung ohne Berechtigung' }),
    })
    expect(write.status).toBe(deniedStatus)

    const rpc = await fetch(`${apiUrl}/rpc/read_club_session`, {
      method: 'POST',
      headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_token_hash: 'a'.repeat(64) }),
    })
    // PostgREST's privilege-filtered schema may hide the RPC altogether.
    expect([deniedStatus, 404]).toContain(rpc.status)
  })

  it('grants, resumes and revokes devices while rejecting cross-tenant and invalid requests', async () => {
    const client = createClient(apiUrl!, fixtureJwt('service_role'), {
      auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
      global: {
        fetch: (input, init) => fetch(String(input).replace('/rest/v1/', '/'), init),
      },
    })
    const handle = createSessionHandler(createSupabaseSessionStore(client), appOrigin)
    function request(method: 'POST' | 'GET' | 'DELETE', options: {
      origin?: string | null
      cookie?: string
      deviceId?: string
      body?: unknown
    } = {}) {
      const url = new URL('/api/session', appOrigin)
      if (options.deviceId) url.searchParams.set('deviceId', options.deviceId)
      const headers = new Headers()
      if (options.origin !== null) headers.set('origin', options.origin ?? appOrigin)
      if (options.cookie) headers.set('cookie', options.cookie)
      if (options.body !== undefined) headers.set('content-type', 'application/json')
      return handle(new Request(url, { method, headers, body: JSON.stringify(options.body) }))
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
      const setCookie = reply.headers.get('Set-Cookie')!
      expect(setCookie).toMatch(/^__Host-vp_session=[\w-]{43}; Path=\/; Secure; HttpOnly; SameSite=Strict; Expires=/)
      const cookie = setCookie.split(';')[0]
      const payload = await reply.json() as { deviceId: string; expiresAt: string }
      expect(payload).toEqual({ deviceId: expect.any(String), expiresAt: expect.any(String) })
      expect(Date.parse(payload.expiresAt)).toBeGreaterThan(Date.now())
      return { cookie, deviceId: payload.deviceId }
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
    expect(logout.headers.get('Set-Cookie')).toContain('Max-Age=0')
    expect((await request('GET', { cookie: deviceA.cookie })).status).toBe(401)

    expect((await request('POST', { body: a, cookie: deviceB.cookie, origin: null })).status).toBe(403)
    expect((await request('POST', { body: { ...a, accessKey: 'X'.repeat(43) }, cookie: deviceB.cookie })).status).toBe(401)
    expect((await request('GET', { cookie: deviceB.cookie })).status).toBe(200)
    const replacement = await grant(a, deviceB.cookie)
    expect((await request('GET', { cookie: deviceB.cookie })).status).toBe(401)
    expect((await request('GET', { cookie: replacement.cookie })).status).toBe(200)
  })
})
