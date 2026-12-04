import { createHmac } from 'node:crypto'
import { createClient } from '@supabase/supabase-js'

export const organizations = {
  a: '10000000-0000-4000-8000-000000000001',
  b: '20000000-0000-4000-8000-000000000002',
}

export function fixtureJwt(role: 'authenticated' | 'service_role') {
  const key = process.env.TEST_POSTGREST_JWT_SECRET
  if (!key) throw new Error('Missing local PostgREST signing fixture')
  const encode = (value: object) => Buffer.from(JSON.stringify(value)).toString('base64url')
  const token = [encode({ alg: 'HS256', typ: 'JWT' }), encode({ role })].join('.')
  return token + '.' + createHmac('sha256', key).update(token).digest('base64url')
}

export function localPostgrestClient() {
  const url = process.env.TEST_POSTGREST_URL
  if (!url || new URL(url).hostname !== '127.0.0.1') throw new Error('PostgREST test server must use loopback')
  return createClient(url, fixtureJwt('service_role'), {
    auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
    global: {
      fetch: (input, init) => fetch(String(input).replace('/rest/v1/', '/'), init),
    },
  })
}
