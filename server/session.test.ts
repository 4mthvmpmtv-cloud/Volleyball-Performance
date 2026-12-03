// @vitest-environment node

import { afterEach, describe, expect, it, vi } from 'vitest'
import api from '../api/session.ts'
import { createSessionHandler } from './session.ts'
import { configureSessionStore } from './supabase.ts'

afterEach(() => vi.unstubAllEnvs())

describe('server-only session configuration', () => {
  it('fails closed without credentials and prevents caching the result', async () => {
    vi.stubEnv('SUPABASE_SECRET_KEY', undefined)
    const response = await api.fetch(new Request('https://app.example.test/api/session'))
    expect(response.status).toBe(503)
    expect(response.headers.get('cache-control')).toBe('private, no-store')
    expect(response.headers.has('set-cookie')).toBe(false)
  })

  it('rejects a public API key, an insecure origin and URLs with paths', () => {
    const configuration = {
      APP_ORIGIN: 'https://app.example.test',
      SUPABASE_URL: 'https://database.example.test',
      SUPABASE_SECRET_KEY: 'sb_secret_synthetic_test_only',
    }
    expect(configureSessionStore({ ...configuration, SUPABASE_SECRET_KEY: 'sb_publishable_test' })).toBe(null)
    expect(configureSessionStore({ ...configuration, APP_ORIGIN: 'http://app.example.test' })).toBe(null)
    expect(configureSessionStore({ ...configuration, SUPABASE_URL: 'https://database.example.test/rest/v1' })).toBe(null)
    expect(configureSessionStore(configuration)?.appOrigin).toBe(configuration.APP_ORIGIN)
  })
})

it('returns 404 for the retired device list without reading session data', async () => {
  const origin = 'https://app.example.test'
  const read = vi.fn(async () => null)
  const handle = createSessionHandler({
    authorize: async () => null,
    renew: async () => null,
    read,
    revoke: async () => false,
  }, origin)
  const result = await handle(new Request(origin + '/api/session?devices=1', {
    headers: { cookie: '__Host-vp_session=' + 'A'.repeat(43) },
  }))
  expect(result.status).toBe(404)
  expect(await result.text()).toBe('')
  expect(read).not.toHaveBeenCalled()
})

describe('failed renewal', () => {
  it('returns 503 without clearing either cookie on database failure', async () => {
    const origin = 'https://app.example.test'
    const handle = createSessionHandler({
      authorize: async () => null,
      read: async () => null,
      renew: async () => { throw new Error('test database unavailable') },
      revoke: async () => false,
    }, origin)
    const result = await handle(new Request(origin + '/api/session?renew=1', {
      method: 'POST',
      headers: { origin, cookie: '__Host-vp_device=' + 'P'.repeat(43) },
    }))
    expect(result.status).toBe(503)
    expect(result.headers.getSetCookie()).toEqual([])
  })
})
