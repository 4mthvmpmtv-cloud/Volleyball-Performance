import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import type { ClubDeviceList, ClubSession, OpenSession, SessionStore } from './session.ts'

function httpsOrigin(value: string | undefined) {
  if (!value) return null
  const url = URL.parse(value)
  if (!url || url.protocol !== 'https:' || value !== url.origin) return null
  return url.origin
}

export function configureSessionStore(environment: NodeJS.ProcessEnv) {
  const appOrigin = httpsOrigin(environment.APP_ORIGIN)
  const supabaseUrl = httpsOrigin(environment.SUPABASE_URL)
  const key = environment.SUPABASE_SECRET_KEY
  if (!appOrigin || !supabaseUrl || !key?.startsWith('sb_secret_')) return null

  const client = createClient(supabaseUrl, key, {
    auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
    global: {
      fetch: (input, init) => fetch(input, { ...init, signal: AbortSignal.timeout(5000) }),
    },
  })

  return { appOrigin, store: createSupabaseSessionStore(client) }
}

export function createSupabaseSessionStore(client: SupabaseClient): SessionStore {
  return {
    async authorize(organizationId, keyHash, proofHash, tokenHash, previousTokenHash) {
      const { data, error } = await client.rpc('authorize_club_device', {
        p_org: organizationId,
        p_key_hash: keyHash,
        p_proof_hash: proofHash,
        p_token_hash: tokenHash,
        p_previous_token_hash: previousTokenHash,
      }).maybeSingle().overrideTypes<OpenSession | null, { merge: false }>()
      if (error) throw error
      return data
    },
    async renew(proofHash, tokenHash) {
      const { data, error } = await client.rpc('renew_club_session', {
        p_proof_hash: proofHash,
        p_token_hash: tokenHash,
      }).maybeSingle().overrideTypes<ClubSession | null, { merge: false }>()
      if (error) throw error
      return data
    },
    async read(tokenHash) {
      const { data, error } = await client.rpc('read_club_session', { p_token_hash: tokenHash }).maybeSingle().overrideTypes<ClubSession | null, { merge: false }>()
      if (error) throw error
      return data
    },
    async listDevices(tokenHash) {
      const { data, error } = await client.rpc('list_club_devices', {
        p_token_hash: tokenHash,
      }).maybeSingle().overrideTypes<ClubDeviceList | null, { merge: false }>()
      if (error) throw error
      return data
    },
    async revoke(tokenHash, deviceId) {
      const { data, error } = await client.rpc('revoke_club_device', {
        p_token_hash: tokenHash,
        p_device: deviceId,
      })
      if (error) throw error
      return data === true
    },
  }
}
