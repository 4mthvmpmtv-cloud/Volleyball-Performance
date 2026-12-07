import type { SupabaseClient } from '@supabase/supabase-js'
import { z } from 'zod'
import { allowsOrigin, readSessionTokenHash, sessionResponse } from './session.js'
import { emptyRoster, preservesHistory, rosterSchema, type Roster, type RosterEnvelope } from '../src/features/teams/model.js'

const mutationSchema = z.strictObject({
  organizationId: z.uuid(), deviceId: z.uuid(), revision: z.number().int().min(0).max(2147483646),
  mutationId: z.uuid(), document: rosterSchema,
})
type Mutation = z.infer<typeof mutationSchema>
type StoreResult = { status: 'ok'; value: RosterEnvelope; mutationId: string | null } | { status: 'scope' | 'conflict' } | null

export function createSupabaseRosterStore(client: SupabaseClient) {
  return async (tokenHash: string, mutation?: Mutation): Promise<StoreResult> => {
    const { data, error } = await client.rpc('club_roster', mutation ? {
      p_token_hash: tokenHash, p_org: mutation.organizationId, p_device: mutation.deviceId,
      p_revision: mutation.revision, p_mutation: mutation.mutationId, p_document: mutation.document,
    } : { p_token_hash: tokenHash }).maybeSingle<{
      result: 'ok' | 'scope' | 'conflict'
      organization_id: string
      device_id: string
      organization_name: string
      revision: number
      document: Roster | null
      mutation_id: string | null
    }>()
    if (error) throw error
    if (!data) return null
    if (data.result !== 'ok') return { status: data.result }
    return {
      status: 'ok', mutationId: data.mutation_id,
      value: {
        organizationId: data.organization_id, deviceId: data.device_id,
        organizationName: data.organization_name, revision: data.revision,
        document: data.document ?? emptyRoster,
      },
    }
  }
}

async function parseBody(request: Request) {
  const reader = request.body?.getReader()
  if (!reader) return { status: 400 } as const
  const decoder = new TextDecoder()
  let size = 0
  let body = ''
  try {
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      size += value.byteLength
      if (size > 2_000_000) {
        await reader.cancel()
        return { status: 413 } as const
      }
      body += decoder.decode(value, { stream: true })
    }
    const parsed = mutationSchema.safeParse(JSON.parse(body + decoder.decode()))
    return parsed.success ? { status: 200, value: parsed.data } as const : { status: 422 } as const
  } catch {
    return { status: 400 } as const
  }
}

export function createRosterHandler(store: ReturnType<typeof createSupabaseRosterStore>, appOrigin: string) {
  return async (request: Request): Promise<Response> => {
    if (request.method !== 'GET' && request.method !== 'PUT') {
      const response = sessionResponse(405)
      response.headers.set('Allow', 'GET, PUT')
      return response
    }
    if (!allowsOrigin(request, appOrigin)) return sessionResponse(403)
    if (new URL(request.url).search) return sessionResponse(400)
    const tokenHash = readSessionTokenHash(request)
    if (!tokenHash) return sessionResponse(401)
    try {
      const current = await store(tokenHash)
      if (!current || current.status !== 'ok') return sessionResponse(401)
      if (request.method === 'GET') return sessionResponse(200, current.value)
      if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
        return sessionResponse(415)
      }

      const parsed = await parseBody(request)
      if (parsed.status !== 200) return sessionResponse(parsed.status)
      const mutation = parsed.value
      if (mutation.organizationId !== current.value.organizationId || mutation.deviceId !== current.value.deviceId) {
        return sessionResponse(403)
      }
      if (current.mutationId === mutation.mutationId) {
        if (mutation.revision + 1 !== current.value.revision) return sessionResponse(409)
      } else {
        if (mutation.revision !== current.value.revision) return sessionResponse(409)
        if (!preservesHistory(current.value.document, mutation.document)) return sessionResponse(422)
      }

      const written = await store(tokenHash, mutation)
      if (!written) return sessionResponse(401)
      if (written.status === 'scope') return sessionResponse(403)
      if (written.status === 'conflict') return sessionResponse(409)
      return written.status === 'ok' ? sessionResponse(200, written.value) : sessionResponse(503)
    } catch {
      return sessionResponse(503)
    }
  }
}
