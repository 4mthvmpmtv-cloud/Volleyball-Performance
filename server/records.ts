import type { SupabaseClient } from '@supabase/supabase-js'
import { allowsOrigin, readSessionTokenHash, sessionResponse, type ClubSession } from './session.js'
import { isUuid, validMatch, validTournament, type RecordKind } from '../src/features/matches/model.js'

const maximumBytes = 1_500_000

export type StoredRecord = { id: string; kind: RecordKind; revision: number; mutationId: string | null; document: unknown }
export type RecordMutation = { organizationId: string; deviceId: string; id: string; kind: RecordKind; revision: number; mutationId: string; document: unknown }
export interface RecordStore {
  session(tokenHash: string): Promise<ClubSession | null>
  list(tokenHash: string): Promise<{ id: string; kind: RecordKind; revision: number }[]>
  read(tokenHash: string, id: string): Promise<StoredRecord | null>
  write(tokenHash: string, mutation: RecordMutation): Promise<{ result: 'ok' | 'scope' | 'conflict' | 'unauthorized'; revision: number | null }>
}

export function createSupabaseRecordStore(client: SupabaseClient): RecordStore {
  async function call(name: string, parameters: Record<string, unknown>) {
    const { data, error } = await client.rpc(name, parameters)
    if (error) throw error
    return (data ?? []) as Record<string, unknown>[]
  }
  return {
    async session(tokenHash) {
      const [row] = await call('read_club_session', { p_token_hash: tokenHash })
      return (row as ClubSession | undefined) ?? null
    },
    async list(tokenHash) {
      return await call('club_record_index', { p_token_hash: tokenHash }) as { id: string; kind: RecordKind; revision: number }[]
    },
    async read(tokenHash, id) {
      const [row] = await call('club_record_read', { p_token_hash: tokenHash, p_id: id })
      return row ? { id, kind: row.kind as RecordKind, revision: row.revision as number, mutationId: row.mutation_id as string, document: row.document } : null
    },
    async write(tokenHash, mutation) {
      const [row] = await call('club_record_write', {
        p_token_hash: tokenHash, p_org: mutation.organizationId, p_device: mutation.deviceId, p_id: mutation.id, p_kind: mutation.kind,
        p_revision: mutation.revision, p_mutation: mutation.mutationId, p_document: mutation.document,
      })
      return row ? { result: row.result as 'ok', revision: row.revision as number } : { result: 'unauthorized', revision: null }
    },
  }
}

async function parseBody(request: Request): Promise<{ status: 200; value: RecordMutation } | { status: 400 | 413 | 422 }> {
  const reader = request.body?.getReader()
  if (!reader) return { status: 400 }
  const decoder = new TextDecoder()
  let size = 0
  let body = ''
  try {
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      size += value.byteLength
      if (size > maximumBytes) {
        await reader.cancel()
        return { status: 413 }
      }
      body += decoder.decode(value, { stream: true })
    }
    const input = JSON.parse(body + decoder.decode()) as RecordMutation | null
    if (!input || typeof input !== 'object' || !isUuid(input.organizationId) || !isUuid(input.deviceId) || !isUuid(input.id) ||
        !isUuid(input.mutationId) || !Number.isInteger(input.revision) || input.revision < 0 || input.revision > 2147483646 ||
        Object.keys(input).length !== 7) return { status: 422 }
    const valid = input.kind === 'match' ? validMatch(input.document) : input.kind === 'tournament' ? validTournament(input.document) : false
    return valid && (input.document as { id: string }).id === input.id ? { status: 200, value: input } : { status: 422 }
  } catch {
    return { status: 400 }
  }
}

export function createRecordHandler(store: RecordStore, appOrigin: string) {
  return async (request: Request): Promise<Response> => {
    if (request.method !== 'GET' && request.method !== 'PUT') {
      const response = sessionResponse(405)
      response.headers.set('Allow', 'GET, PUT')
      return response
    }
    if (!allowsOrigin(request, appOrigin)) return sessionResponse(403)
    const url = new URL(request.url)
    const id = url.searchParams.get('id')
    if (url.search && (request.method !== 'GET' || !isUuid(id) || url.search !== '?id=' + id)) return sessionResponse(400)
    const tokenHash = readSessionTokenHash(request)
    if (!tokenHash) return sessionResponse(401)
    try {
      const session = await store.session(tokenHash)
      if (!session) return sessionResponse(401)
      if (request.method === 'GET') {
        if (id) {
          const record = await store.read(tokenHash, id)
          return record ? sessionResponse(200, record) : sessionResponse(404)
        }
        return sessionResponse(200, { organizationId: session.organization_id, deviceId: session.device_id, records: await store.list(tokenHash) })
      }
      if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') return sessionResponse(415)
      const parsed = await parseBody(request)
      if (parsed.status !== 200) return sessionResponse(parsed.status)
      if (parsed.value.organizationId !== session.organization_id || parsed.value.deviceId !== session.device_id) return sessionResponse(403)
      const written = await store.write(tokenHash, parsed.value)
      if (written.result === 'unauthorized') return sessionResponse(401)
      if (written.result === 'scope') return sessionResponse(403)
      if (written.result === 'conflict') return sessionResponse(409)
      return sessionResponse(200, { id: parsed.value.id, revision: written.revision })
    } catch {
      return sessionResponse(503)
    }
  }
}
