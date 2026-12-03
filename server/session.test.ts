// @vitest-environment node

import { afterEach, describe, expect, it, vi } from 'vitest'
import { allowN11DeviceList, n11BuildOrigin, n11PreviewOrigin } from '../config/n11-preview.ts'
import api from '../api/session.ts'
import { createSessionHandler } from './session.ts'
import { configureSessionStore } from './supabase.ts'

afterEach(() => vi.unstubAllEnvs())

describe('temporary acceptance isolation', () => {
  const preview = {
    VERCEL_ENV: 'preview',
    VERCEL_GIT_COMMIT_REF: 'feature/phase-01-foundation',
    VERCEL_BRANCH_URL: new URL(n11PreviewOrigin).host,
    APP_ORIGIN: n11PreviewOrigin,
    SUPABASE_URL: 'https://cpwnbzumbysoaxvcbcoo.supabase.co',
  }
  it('includes the UI only in the designated test build', () => {
    expect(n11BuildOrigin(preview, 'test')).toBe(n11PreviewOrigin)
    expect(n11BuildOrigin(preview, 'production')).toBe('')
    expect(n11BuildOrigin({ ...preview, VERCEL_ENV: 'production' }, 'test')).toBe('')
    expect(n11BuildOrigin({ ...preview, VERCEL_GIT_COMMIT_REF: 'different-branch' }, 'test')).toBe('')
    expect(n11BuildOrigin({ ...preview, VERCEL_BRANCH_URL: 'other.example.test' }, 'test')).toBe('')
    expect(n11BuildOrigin({}, 'test')).toBe('')
  })
  it('enables the list only on the protected preview and its test database', () => {
    expect(allowN11DeviceList(preview)).toBe(true)
    expect(allowN11DeviceList({ ...preview, VERCEL_ENV: 'production' })).toBe(false)
    expect(allowN11DeviceList({ ...preview, APP_ORIGIN: 'https://other.example.test' })).toBe(false)
    expect(allowN11DeviceList({ ...preview, SUPABASE_URL: 'https://other.example.test' })).toBe(false)
  })
})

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

describe('failed renewal', () => {
  it('returns 503 without clearing either cookie on database failure', async () => {
    const origin = 'https://app.example.test'
    const handle = createSessionHandler({
      authorize: async () => null,
      read: async () => null,
      listDevices: async () => null,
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
