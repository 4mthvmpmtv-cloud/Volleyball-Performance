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

type Cached = NonNullable<Awaited<ReturnType<typeof readRosterVault>>>

async function sendDraft(cached: Cached) {
  const { organizationId, deviceId, revision, document, mutationId } = cached.value
  const response = await request('/api/roster', 'PUT', { organizationId, deviceId, revision, document, mutationId })
  if (response.status === 401 || response.status === 403) {
    await clearRosterVault(cached.record)
    update({ kind: 'unavailable', message: 'Der Vereinszugang hat sich geändert. Bitte erneut prüfen.' }, true)
    return
  }
  if (response.status === 409) {
    update({ kind: 'ready', value: cached.value, message: 'Ein anderes Gerät hat den Vereinsbestand geändert. Der lokale Entwurf bleibt erhalten.' })
    return
  }
  if (!response.ok) {
    update({ kind: 'ready', value: cached.value, message: 'Übernahme fehlgeschlagen. Der lokale Entwurf bleibt erhalten.' })
    return
  }
  const value: RosterEnvelope = await response.json()
  await writeRosterVault(value, cached.record)
  update({ kind: 'ready', value }, true)
}

async function refresh(discardDraft = false) {
  const cached = await readRosterVault()
  if (!navigator.onLine) {
    update(cached ? { kind: 'ready', value: cached.value } : {
      kind: 'unavailable', message: 'Für die erstmalige Vereinsfreigabe wird eine Verbindung benötigt.',
    })
    return
  }
  const status = await readSessionStatus()
  if (status === 'unavailable') throw new Error('Die Vereinsfreigabe konnte derzeit nicht geprüft werden.')
  const server = status === 'signedIn' ? await authorizedRoster() : null
  if (!server) {
    if (cached) await clearRosterVault(cached.record)
    update({ kind: 'unauthorized' }, Boolean(cached))
    return
  }
  const sameDevice = cached?.value.deviceId === server.deviceId && cached.value.organizationId === server.organizationId
  if (cached && sameDevice && cached.value.mutationId && !discardDraft) {
    await sendDraft(cached)
    return
  }
  if (!sameDevice || !cached || cached.value.revision !== server.revision || discardDraft) {
    await writeRosterVault(server, cached?.record, !sameDevice)
  }
  update({ kind: 'ready', value: server })
}

function failed(error: unknown) {
  update({ kind: 'unavailable', message: error instanceof Error ? error.message : 'Vereinsbestand nicht erreichbar.' })
}

export function refreshRoster(discardDraft = false, lock = true) {
  // Hide cached data while verifying a device after coming back online.
  if (navigator.onLine && lock) update({ kind: 'checking' })
  return enqueue(() => refresh(discardDraft)).catch(failed)
}

export function authorizeRoster(organizationId: string, accessKey: string) {
  return enqueue(async () => {
    const cached = await readRosterVault()
    if (cached?.value.mutationId) throw new Error('Zuerst den lokalen Entwurf übertragen oder verwerfen.')
    const response = await request('/api/session', 'POST', { organizationId, accessKey })
    if (!response.ok) throw new Error(response.status === 401 ? 'Vereins-ID oder Verwaltungsschlüssel ist ungültig.' : 'Gerät konnte nicht freigegeben werden.')
    await clearRosterVault(cached?.record)
    channel?.postMessage('changed')
    await refresh()
  })
}

export function signOutRoster() {
  return enqueue(async () => {
    const cached = await readRosterVault()
    if (cached?.value.mutationId) throw new Error('Zuerst den lokalen Entwurf übertragen oder verwerfen.')
    if (await readSessionStatus() !== 'signedIn' || !(await request('/api/session', 'DELETE')).ok) {
      throw new Error('Abmeldung konnte nicht bestätigt werden. Verbindung und Freigabe prüfen.')
    }
    await clearRosterVault(cached?.record)
    update({ kind: 'unauthorized' }, true)
  })
}

export function changeRoster(expected: RosterDraft, edit: (draft: Roster) => void) {
  return enqueue(async () => {
    const cached = await readRosterVault()
    if (!cached || cached.value.organizationId !== expected.organizationId || cached.value.deviceId !== expected.deviceId ||
        cached.value.revision !== expected.revision || cached.value.mutationId !== expected.mutationId) {
      throw new Error('Der sichtbare Bestand ist nicht mehr aktuell. Bitte erneut öffnen und prüfen.')
    }
    if (navigator.onLine) {
      const current = await readSessionStatus() === 'signedIn' ? await authorizedRoster() : null
      if (!current || current.organizationId !== expected.organizationId || current.deviceId !== expected.deviceId) {
        await refresh()
        throw new Error('Vereinsfreigabe nicht bestätigt.')
      }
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
    if (navigator.onLine) {
      try { await sendDraft(stored) }
      catch { update({ kind: 'ready', value: stored.value, message: 'Übertragung ausstehend. Die Änderung ist lokal gespeichert.' }) }
    }
  })
}

export function useRoster() {
  const result = useSyncExternalStore(subscribe, () => state)
  useEffect(() => {
    const check = () => { void refreshRoster() }
    const focus = () => { void refreshRoster(false, false) }
    const visible = () => { if (document.visibilityState === 'visible') focus() }
    check()
    window.addEventListener('online', check)
    window.addEventListener('offline', check)
    window.addEventListener('focus', focus)
    document.addEventListener('visibilitychange', visible)
    channel?.addEventListener('message', check)
    return () => {
      window.removeEventListener('online', check)
      window.removeEventListener('offline', check)
      window.removeEventListener('focus', focus)
      document.removeEventListener('visibilitychange', visible)
      channel?.removeEventListener('message', check)
    }
  }, [])
  return result
}
