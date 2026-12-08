import { useSyncExternalStore } from 'react'
import { VolleyballDatabase } from '../../core/database/localDatabase'
import { validMatch, validTournament, type MatchDoc, type RecordKind, type TournamentDoc } from './model'

// Jede Änderung wird zuerst verschlüsselt auf dem Gerät gespeichert und danach übertragen.
// Die Oberfläche wartet nie auf das Netz.

export type SealedRecord = { id: string; organizationId: string; key: CryptoKey; iv: Uint8Array<ArrayBuffer>; ciphertext: ArrayBuffer }

type Entry = {
  id: string
  kind: RecordKind
  doc: MatchDoc | TournamentDoc
  /** zuletzt bestätigte Serverrevision, 0 = noch nie übertragen */
  revision: number
  /** gesetzt, solange lokale Änderungen ausstehen */
  mutationId: string | null
  sent: string | null
  conflict: boolean
}

export type SyncState = 'synced' | 'pending' | 'syncing' | 'offline' | 'error' | 'unauthorized'
export type Records = {
  loaded: boolean
  matches: MatchDoc[]
  tournaments: TournamentDoc[]
  sync: SyncState
  pending: number
  conflicts: string[]
  /** letzter Fehler beim Sichern auf dem Gerät */
  localError: boolean
}

const database = new VolleyballDatabase()
const empty: Records = { loaded: false, matches: [], tournaments: [], sync: 'synced', pending: 0, conflicts: [], localError: false }
let snapshot = empty
let club: { organizationId: string; deviceId: string } | null = null
const entries = new Map<string, Entry>()
const listeners = new Set<() => void>()
let key: CryptoKey | undefined
let writes = Promise.resolve()
let syncing = false
let again = false
let remote: SyncState = 'synced'
let localError = false
let timer: ReturnType<typeof setTimeout> | undefined
let loaded = false

function publish() {
  const list = [...entries.values()]
  const pending = list.filter(entry => entry.mutationId).length
  snapshot = {
    loaded,
    matches: list.filter(entry => entry.kind === 'match').map(entry => entry.doc as MatchDoc),
    tournaments: list.filter(entry => entry.kind === 'tournament').map(entry => entry.doc as TournamentDoc),
    pending, localError,
    conflicts: list.filter(entry => entry.conflict).map(entry => entry.id),
    sync: syncing ? 'syncing' : !navigator.onLine ? 'offline' : remote !== 'synced' ? remote : pending ? 'pending' : 'synced',
  }
  for (const listener of listeners) listener()
}

const binding = (organizationId: string, id: string) => new TextEncoder().encode(`volleyball-performance/record-v1/${organizationId}/${id}`)

function persist(entry: Entry, organizationId: string) {
  const copy = { ...entry }
  writes = writes.then(async () => {
    key ??= await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt'])
    const iv = crypto.getRandomValues(new Uint8Array(12))
    const ciphertext = await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: binding(organizationId, copy.id) }, key, new TextEncoder().encode(JSON.stringify(copy)))
    await database.records.put({ id: copy.id, organizationId, key, iv, ciphertext })
    if (localError) { localError = false; publish() }
  }).catch(() => { localError = true; publish() })
  return writes
}

async function load(organizationId: string) {
  const rows = await database.records.where('organizationId').equals(organizationId).toArray()
  for (const row of rows) {
    try {
      const clear = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: row.iv, additionalData: binding(organizationId, row.id) }, row.key, row.ciphertext)
      if (club?.organizationId !== organizationId) return
      const entry = JSON.parse(new TextDecoder().decode(clear)) as Entry
      key ??= row.key
      if (!entries.has(entry.id)) entries.set(entry.id, entry)
    } catch { localError = true }
  }
}

export async function openClub(organizationId: string, deviceId: string) {
  if (club?.organizationId === organizationId) {
    club.deviceId = deviceId
    schedule(0)
    return
  }
  club = { organizationId, deviceId }
  entries.clear()
  loaded = false
  publish()
  await writes
  await load(organizationId).catch(() => { localError = true })
  loaded = true
  publish()
  schedule(0)
}

/** Nach Abmeldung: übertragene Daten vom Gerät entfernen, ausstehende Änderungen verschlüsselt behalten. */
export async function closeClub() {
  if (!club) return
  const clean = [...entries.values()].filter(entry => !entry.mutationId).map(entry => entry.id)
  club = null
  entries.clear()
  loaded = false
  publish()
  await writes
  await database.records.bulkDelete(clean)
}

function save(kind: RecordKind, doc: MatchDoc | TournamentDoc) {
  if (!club) throw new Error('Gerät ist nicht freigegeben.')
  const previous = entries.get(doc.id)
  const entry: Entry = { id: doc.id, kind, doc, revision: previous?.revision ?? 0, sent: previous?.sent ?? null, conflict: previous?.conflict ?? false, mutationId: crypto.randomUUID() }
  entries.set(doc.id, entry)
  const stored = persist(entry, club.organizationId)
  publish()
  schedule(1200)
  return stored
}

export function saveMatch(doc: MatchDoc) {
  if (!validMatch(doc)) throw new Error('Das Spiel enthält ungültige Daten und wurde nicht gespeichert.')
  return save('match', doc)
}
export function saveTournament(doc: TournamentDoc) {
  if (!validTournament(doc)) throw new Error('Bitte die Turnierangaben prüfen.')
  return save('tournament', doc)
}
export const currentMatch = (id: string) => entries.get(id)?.doc as MatchDoc | undefined

function schedule(delay: number) {
  clearTimeout(timer)
  timer = setTimeout(() => { void syncNow() }, delay)
}

class Unauthorized extends Error {}

async function api(path: string, body?: unknown) {
  const response = await fetch('/api/records' + path, {
    method: body === undefined ? 'GET' : 'PUT', cache: 'no-store', credentials: 'same-origin', signal: AbortSignal.timeout(12000),
    ...(body === undefined ? {} : { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
  })
  if (response.status === 401 || response.status === 403) throw new Unauthorized()
  if (response.status !== 409 && (!response.ok || !response.headers.get('content-type')?.startsWith('application/json'))) throw new Error('Server nicht erreichbar')
  return { status: response.status, data: response.status === 409 ? null : await response.json() }
}

type Remote = { id: string; kind: RecordKind; revision: number; mutationId: string | null; document: MatchDoc | TournamentDoc }

async function adopt(row: Remote, organizationId: string) {
  const entry: Entry = { id: row.id, kind: row.kind, doc: row.document, revision: row.revision, mutationId: null, sent: null, conflict: false }
  entries.set(row.id, entry)
  await persist(entry, organizationId)
}

async function push(id: string, session: { organizationId: string; deviceId: string }) {
  const entry = entries.get(id)
  if (!entry?.mutationId || entry.conflict) return
  const mutationId = entry.mutationId
  // Die gesendete Mutation merken, damit eine verlorene Antwort später erkannt wird.
  entry.sent ??= mutationId
  const { status, data } = await api('', { ...session, id, kind: entry.kind, revision: entry.revision, mutationId, document: entry.doc })
  const current = entries.get(id)
  if (!current || club?.organizationId !== session.organizationId) return
  if (status === 409) {
    const server = (await api('?id=' + id)).data as Remote
    if (server.mutationId && (server.mutationId === current.sent || server.mutationId === mutationId)) {
      current.revision = server.revision
      current.sent = null
      again = true
    } else current.conflict = true
  } else {
    current.revision = (data as Remote).revision
    current.sent = null
    if (current.mutationId === mutationId) current.mutationId = null
    else again = true
  }
  await persist(current, session.organizationId)
}

export async function syncNow() {
  if (!club || !loaded) return
  if (syncing) { again = true; return }
  if (!navigator.onLine) { publish(); return }
  syncing = true
  publish()
  const session = { ...club }
  try {
    for (const entry of [...entries.values()]) await push(entry.id, session)
    const index = (await api('')).data as { organizationId: string; deviceId: string; records: { id: string; kind: RecordKind; revision: number }[] }
    if (index.organizationId !== session.organizationId) throw new Unauthorized()
    const outdated = index.records.filter(row => {
      const local = entries.get(row.id)
      return !local || (!local.mutationId && local.revision < row.revision)
    })
    // Mehrere Einträge gleichzeitig laden, damit ein neues Gerät nicht Spiel für Spiel wartet.
    for (let start = 0; start < outdated.length; start += 6) {
      const batch = await Promise.all(outdated.slice(start, start + 6).map(async row => (await api('?id=' + row.id)).data as Remote))
      if (club?.organizationId !== session.organizationId) return
      for (const full of batch) {
        // Während des Abrufs entstandene lokale Änderungen behalten Vorrang.
        if (!entries.get(full.id)?.mutationId) await adopt(full, session.organizationId)
      }
      publish()
    }
    remote = 'synced'
  } catch (error) {
    remote = error instanceof Unauthorized ? 'unauthorized' : 'error'
  } finally {
    syncing = false
    publish()
    if (again) { again = false; schedule(600) }
    else if (remote === 'error') schedule(30000)
  }
}

export async function resolveConflict(id: string, keep: 'local' | 'server') {
  const entry = entries.get(id)
  if (!club || !entry) return
  const server = (await api('?id=' + id)).data as Remote
  if (keep === 'server') await adopt(server, club.organizationId)
  else {
    entry.revision = server.revision
    entry.conflict = false
    entry.sent = null
    entry.mutationId = crypto.randomUUID()
    await persist(entry, club.organizationId)
  }
  publish()
  schedule(0)
}

if (typeof window !== 'undefined') {
  window.addEventListener('online', () => { remote = 'synced'; schedule(0) })
  window.addEventListener('offline', () => publish())
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') schedule(0) })
}

export function useRecords() {
  return useSyncExternalStore(listener => { listeners.add(listener); return () => { listeners.delete(listener) } }, () => snapshot)
}
