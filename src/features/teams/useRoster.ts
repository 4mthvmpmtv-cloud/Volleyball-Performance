import { useEffect, useSyncExternalStore } from 'react'
import { readSessionStatus } from '../../core/session/sessionStatus'
import { preservesHistory, rosterSchema, type Roster, type RosterEnvelope } from './model'
import { clearRosterVault, readRosterVault, writeRosterVault, type RosterDraft } from './vault'

type State = { kind: 'checking' | 'unauthorized' | 'unavailable'; message?: string } |
  { kind: 'ready'; value: RosterDraft; message?: string }
let state: State = { kind: 'checking' }
const listeners = new Set<() => void>()
const channel = typeof BroadcastChannel === 'undefined' ? undefined : new BroadcastChannel('volleyball-performance-roster')
let operations = Promise.resolve()

function update(next: State, announce = false) {
  state = next
  for (const listener of listeners) listener()
  if (announce) channel?.postMessage('changed')
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

function enqueue(operation: () => Promise<void>) {
  const next = operations.then(async () => {
    if (navigator.locks) await navigator.locks.request('volleyball-performance-roster', operation)
    else await operation()
  })
  operations = next.catch(() => {})
  return next
}

function request(path: string, method = 'GET', body?: unknown) {
  return fetch(path, {
    method, cache: 'no-store', credentials: 'same-origin', signal: AbortSignal.timeout(8000),
    ...(body === undefined ? {} : { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
  })
}

async function authorizedRoster() {
  const response = await request('/api/roster')
  if (response.status === 401) return null
  if (!response.ok || !response.headers.get('content-type')?.startsWith('application/json')) {
    throw new Error('Der Vereinsbestand ist derzeit nicht erreichbar.')
  }
  return await response.json() as RosterEnvelope
}

// Netzzugriffe laufen außerhalb der Warteschlange. Sie schützt nur den lokalen Bestand,
// damit eine Eingabe nie auf eine Serverantwort wartet.
let transfers = Promise.resolve()
let refreshing: Promise<void> | null = null
type Payload = { organizationId: string; deviceId: string; revision: number; mutationId: string; document: Roster }
/** Gesendet, aber ohne Antwort: wird vor neueren Änderungen identisch wiederholt (der Server erkennt die Wiederholung). */
let unconfirmed: Payload | null = null

const pendingNote = 'Übertragung ausstehend. Die Änderung ist lokal gespeichert.'

async function transfer(retried = false): Promise<void> {
  if (!navigator.onLine) return
  const draft = (await readRosterVault())?.value
  if (!draft?.mutationId) return
  const { organizationId, deviceId, revision, document, mutationId } = draft
  const payload: Payload = unconfirmed?.deviceId === deviceId ? unconfirmed : { organizationId, deviceId, revision, document, mutationId }
  unconfirmed = payload
  const response = await request('/api/roster', 'PUT', payload)
  if (response.status === 401 || response.status === 403) {
    const status = await readSessionStatus()
    if (status === 'signedIn' && !retried) return transfer(true)
    if (status === 'unavailable') {
      update({ kind: 'ready', value: draft, message: pendingNote })
      return
    }
    unconfirmed = null
    await enqueue(async () => {
      await clearRosterVault((await readRosterVault())?.record)
      update({ kind: 'unavailable', message: 'Der Vereinszugang hat sich geändert. Bitte erneut prüfen.' }, true)
    })
    return
  }
  if (response.status >= 500) {
    update({ kind: 'ready', value: draft, message: 'Übernahme fehlgeschlagen. Der lokale Entwurf bleibt erhalten.' })
    return
  }
  unconfirmed = null
  if (!response.ok) {
    const current = (await readRosterVault())?.value ?? draft
    update({ kind: 'ready', value: current, message: response.status === 409
      ? 'Ein anderes Gerät hat den Vereinsbestand geändert. Der lokale Entwurf bleibt erhalten.'
      : 'Übernahme fehlgeschlagen. Der lokale Entwurf bleibt erhalten.' })
    return
  }
  const server: RosterEnvelope = await response.json()
  let more = false
  await enqueue(async () => {
    const cached = await readRosterVault()
    if (!cached || cached.value.deviceId !== deviceId) return
    more = cached.value.mutationId !== payload.mutationId
    const value: RosterDraft = more ? { ...cached.value, revision: server.revision } : server
    await writeRosterVault(value, cached.record)
    update({ kind: 'ready', value }, true)
  })
  if (more) await transfer()
}

/** Ausstehende Änderungen nacheinander übertragen. */
function send() {
  transfers = transfers.then(() => transfer()).catch(async () => {
    const cached = await readRosterVault().catch(() => undefined)
    if (cached?.value.mutationId) update({ kind: 'ready', value: cached.value, message: pendingNote })
  })
  return transfers
}

async function refresh(discardDraft = false) {
  if (!navigator.onLine) {
    const cached = await readRosterVault()
    update(cached ? { kind: 'ready', value: cached.value } : {
      kind: 'unavailable', message: 'Für die erstmalige Vereinsfreigabe wird eine Verbindung benötigt.',
    })
    return
  }
  // Im Normalfall genügt eine Anfrage; nur bei abgelaufener Sitzung wird sie erneuert.
  let server = await authorizedRoster()
  if (!server) {
    const status = await readSessionStatus()
    if (status === 'unavailable') throw new Error('Die Vereinsfreigabe konnte derzeit nicht geprüft werden.')
    if (status === 'signedIn') server = await authorizedRoster()
  }
  let draftPending = false
  await enqueue(async () => {
    const cached = await readRosterVault()
    if (!server) {
      if (cached) await clearRosterVault(cached.record)
      unconfirmed = null
      update({ kind: 'unauthorized' }, Boolean(cached))
      return
    }
    const sameDevice = cached?.value.deviceId === server.deviceId && cached.value.organizationId === server.organizationId
    if (cached && sameDevice && cached.value.mutationId && !discardDraft) {
      draftPending = true
      update({ kind: 'ready', value: cached.value })
      return
    }
    if (discardDraft) unconfirmed = null
    if (!sameDevice || !cached || cached.value.revision < server.revision || discardDraft) {
      await writeRosterVault(server, cached?.record, !sameDevice)
      update({ kind: 'ready', value: server })
    } else update({ kind: 'ready', value: cached.value })
  })
  if (draftPending) await send()
}

function failed(error: unknown) {
  update({ kind: 'unavailable', message: error instanceof Error ? error.message : 'Vereinsbestand nicht erreichbar.' })
}

export function refreshRoster(discardDraft = false, lock = true) {
  // Hide cached data while verifying a device after coming back online.
  if (navigator.onLine && lock) update({ kind: 'checking' })
  if (discardDraft) return transfers.then(() => refresh(true)).catch(failed)
  refreshing ??= refresh().catch(failed).finally(() => { refreshing = null })
  return refreshing
}

export async function authorizeRoster(organizationId: string, accessKey: string) {
  await transfers
  await enqueue(async () => {
    const cached = await readRosterVault()
    if (cached?.value.mutationId) throw new Error('Zuerst den lokalen Entwurf übertragen oder verwerfen.')
    const response = await request('/api/session', 'POST', { organizationId, accessKey })
    if (!response.ok) throw new Error(response.status === 401 ? 'Vereins-ID oder Verwaltungsschlüssel ist ungültig.' : 'Gerät konnte nicht freigegeben werden.')
    await clearRosterVault(cached?.record)
    channel?.postMessage('changed')
  })
  await refreshing
  await refresh()
}

export async function signOutRoster() {
  await transfers
  await enqueue(async () => {
    const cached = await readRosterVault()
    if (cached?.value.mutationId) throw new Error('Zuerst den lokalen Entwurf übertragen oder verwerfen.')
    if (await readSessionStatus() !== 'signedIn' || !(await request('/api/session', 'DELETE')).ok) {
      throw new Error('Abmeldung konnte nicht bestätigt werden. Verbindung und Freigabe prüfen.')
    }
    await clearRosterVault(cached?.record)
    update({ kind: 'unauthorized' }, true)
  })
}

/** Änderung sofort lokal übernehmen; die Übertragung folgt im Hintergrund. */
export function changeRoster(expected: RosterDraft, edit: (draft: Roster) => void) {
  return enqueue(async () => {
    const cached = await readRosterVault()
    if (!cached || cached.value.organizationId !== expected.organizationId || cached.value.deviceId !== expected.deviceId) {
      throw new Error('Der sichtbare Bestand ist nicht mehr aktuell. Bitte erneut öffnen und prüfen.')
    }
    const document = structuredClone(cached.value.document)
    edit(document)
    const result = rosterSchema.safeParse(document)
    if (!result.success) throw new Error(result.error.issues[0]?.message ?? 'Ungültige Eingaben.')
    if (!preservesHistory(cached.value.document, result.data)) throw new Error('Archivierte Zuordnungen oder Messhistorie müssen erhalten bleiben.')
    if (new TextEncoder().encode(JSON.stringify(result.data)).byteLength > 1_990_000) {
      throw new Error('Der Vereinsbestand ist zu groß. Bitte kleinere Bilder verwenden.')
    }
    const stored = await writeRosterVault({ ...cached.value, document: result.data, mutationId: crypto.randomUUID() }, cached.record)
    update({ kind: 'ready', value: stored.value }, true)
  }).then(() => { void send() })
}

export function useRoster() {
  const result = useSyncExternalStore(subscribe, () => state)
  useEffect(() => {
    const check = () => { void refreshRoster() }
    // Beim Bereichswechsel bleibt der bereits geladene Bestand sichtbar und wird im Hintergrund geprüft.
    // Ohne Freigabe gibt es keinen Bestand zu verbergen: Die Eingabemaske des Vereinszugangs darf dabei nicht neu aufgebaut werden.
    const mount = () => { void refreshRoster(false, state.kind !== 'ready' && state.kind !== 'unauthorized') }
    const focus = () => { void refreshRoster(false, false) }
    const visible = () => { if (document.visibilityState === 'visible') focus() }
    mount()
    window.addEventListener('online', check)
    window.addEventListener('offline', check)
    window.addEventListener('focus', focus)
    document.addEventListener('visibilitychange', visible)
    channel?.addEventListener('message', focus)
    return () => {
      window.removeEventListener('online', check)
      window.removeEventListener('offline', check)
      window.removeEventListener('focus', focus)
      document.removeEventListener('visibilitychange', visible)
      channel?.removeEventListener('message', focus)
    }
  }, [])
  return result
}
