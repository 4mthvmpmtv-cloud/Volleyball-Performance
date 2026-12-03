import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { cancelSessionCheck, readSessionStatus } from '../core/session/sessionStatus'
import './n11.css'

type DeviceSnapshot = { deviceId: string; organizationId: string; expiresAt: string; devices: string[] }
type Status = { kind: 'active'; session: DeviceSnapshot } | { kind: 'checking' | 'inactive' | 'unavailable' }
type Notice = { text: string; error?: boolean }

const authorizationLabels = {
  active: 'Autorisiert',
  checking: 'Wird geprüft',
  inactive: 'Keine gültige Freigabe',
  unavailable: 'Derzeit nicht prüfbar',
}
const sessionLabels = {
  active: 'Aktiv',
  checking: 'Wird geprüft',
  inactive: 'Keine gültige Sitzung',
  unavailable: 'Derzeit nicht prüfbar',
}
const dateTime = new Intl.DateTimeFormat('de-DE', { dateStyle: 'medium', timeStyle: 'short' })

function hasDeviceSnapshot(value: unknown): value is DeviceSnapshot {
  if (!value || typeof value !== 'object') return false
  const snapshot = value as Partial<DeviceSnapshot>
  return typeof snapshot.deviceId === 'string' && typeof snapshot.organizationId === 'string' &&
    typeof snapshot.expiresAt === 'string' && Number.isFinite(Date.parse(snapshot.expiresAt)) &&
    Array.isArray(snapshot.devices) && snapshot.devices.every((deviceId) => typeof deviceId === 'string')
}

export default function N11Acceptance() {
  const [status, setStatus] = useState<Status>({ kind: 'checking' })
  const [notice, setNotice] = useState<Notice | null>(null)
  const [busy, setBusy] = useState(false)
  const [confirmDevice, setConfirmDevice] = useState<string | null>(null)
  const check = useRef<AbortController | null>(null)
  const acting = useRef(false)
  const session = status.kind === 'active' ? status.session : null

  const refresh = useCallback(async () => {
    check.current?.abort()
    const current = new AbortController()
    check.current = current
    const timeout = setTimeout(() => current.abort(), 12_000)
    try {
      const sessionStatus = await readSessionStatus()
      if (current.signal.aborted) return
      if (sessionStatus !== 'signedIn') {
        setStatus({ kind: sessionStatus === 'signedOut' ? 'inactive' : 'unavailable' })
        return
      }

      const response = await fetch('/api/session?devices=1', {
        cache: 'no-store', credentials: 'same-origin', signal: current.signal,
      })
      const data: unknown = response.ok ? await response.json() : null
      if (current.signal.aborted) return
      if (hasDeviceSnapshot(data)) setStatus({ kind: 'active', session: data })
      else setStatus({ kind: response.status === 401 ? 'inactive' : 'unavailable' })
    } catch {
      if (check.current === current) setStatus({ kind: 'unavailable' })
    } finally {
      clearTimeout(timeout)
      if (check.current === current) check.current = null
    }
  }, [])

  useEffect(() => {
    function checkOnline() {
      if (!acting.current) void refresh()
    }

    function checkVisible() {
      if (document.visibilityState === 'visible') checkOnline()
    }

    function offline() {
      cancelSessionCheck()
      const current = check.current
      check.current = null
      current?.abort()
      setStatus({ kind: 'unavailable' })
      setConfirmDevice(null)
    }

    checkOnline()
    window.addEventListener('focus', checkOnline)
    window.addEventListener('online', checkOnline)
    window.addEventListener('offline', offline)
    document.addEventListener('visibilitychange', checkVisible)
    return () => {
      const current = check.current
      check.current = null
      current?.abort()
      window.removeEventListener('focus', checkOnline)
      window.removeEventListener('online', checkOnline)
      window.removeEventListener('offline', offline)
      document.removeEventListener('visibilitychange', checkVisible)
    }
  }, [refresh])

  async function act(path: string, method: 'POST' | 'DELETE', success: string, denied: string, body?: string) {
    if (acting.current) return
    if (!navigator.onLine) {
      setNotice({ text: 'Für diesen Vorgang wird eine Verbindung benötigt.', error: true })
      return
    }

    acting.current = true
    cancelSessionCheck()
    setBusy(true)
    setNotice(null)
    const current = check.current
    check.current = null
    current?.abort()
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 8000)
    try {
      const response = await fetch(path, {
        method, body, cache: 'no-store', credentials: 'same-origin', signal: controller.signal,
        headers: body ? { 'Content-Type': 'application/json' } : undefined,
      })
      if (response.ok) setNotice({ text: success })
      else if ([400, 401, 403].includes(response.status)) setNotice({ text: denied, error: true })
      else setNotice({ text: 'Der Prüfdienst ist derzeit nicht verfügbar.', error: true })
    } catch {
      setNotice({ text: 'Das Ergebnis ist unklar. Prüfe den aktuellen Status.', error: true })
    } finally {
      clearTimeout(timeout)
      setConfirmDevice(null)
      await refresh()
      acting.current = false
      setBusy(false)
    }
  }

  function authorize(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const values = new FormData(form)
    const organizationId = String(values.get('organizationId') ?? '').trim()
    const accessKey = String(values.get('accessKey') ?? '').trim()
    const keyInput = form.elements.namedItem('accessKey')
    if (keyInput instanceof HTMLInputElement) keyInput.value = ''
    void act('/api/session', 'POST', 'Gerät wurde autorisiert.',
      'Testvereins-ID oder Verwaltungsschlüssel wurde abgewiesen.', JSON.stringify({ organizationId, accessKey }))
  }

  return (
    <main className="n11">
      <header className="n11-heading">
        <a href="/">← Zur Test-App</a>
        <h1>N11-Prüfbereich</h1>
      </header>

      {notice && <p className="n11-notice" role={notice.error ? 'alert' : 'status'}>{notice.text}</p>}

      <div className="n11-grid">
        <section className="n11-card" aria-labelledby="n11-authorization">
          <h2 id="n11-authorization">Gerät autorisieren</h2>
          <form onSubmit={authorize} autoComplete="off">
            <label htmlFor="n11-club">Testvereins-ID</label>
            <input id="n11-club" name="organizationId" required maxLength={36} autoCapitalize="none" spellCheck={false} />
            <label htmlFor="n11-key">Verwaltungsschlüssel</label>
            <input id="n11-key" name="accessKey" type="password" autoComplete="off" maxLength={43} required />
            <button type="submit" className="n11-primary" disabled={busy}>Gerät autorisieren</button>
          </form>
        </section>

        <section className="n11-card" aria-labelledby="n11-status">
          <h2 id="n11-status">Dieses Gerät</h2>
          <dl aria-live="polite">
            <dt>Gerätefreigabe</dt>
            <dd>{authorizationLabels[status.kind]}</dd>
            <dt>Eigene Geräte-ID</dt>
            <dd><code>{session?.deviceId ?? '—'}</code></dd>
            <dt>Testverein</dt>
            <dd><code>{session?.organizationId ?? '—'}</code></dd>
            <dt>Sitzung</dt>
            <dd>{sessionLabels[status.kind]}{session && (
              <> bis <time dateTime={session.expiresAt}>{dateTime.format(new Date(session.expiresAt))}</time></>
            )}</dd>
          </dl>
          <div className="n11-actions">
            <button type="button" disabled={busy} onClick={() => void refresh()}>Status prüfen</button>
            {session && (
              <>
                <button type="button" disabled={busy} onClick={() => void act('/api/session?renew=1', 'POST',
                  'Sitzung wurde erneuert.', 'Die Gerätefreigabe konnte nicht bestätigt werden.')}>Sitzung erneuern</button>
                <button type="button" className="n11-danger" disabled={busy} onClick={() => void act('/api/session', 'DELETE',
                  'Eigenes Gerät wurde abgemeldet.', 'Die Abmeldung wurde abgewiesen.')}>Eigenes Gerät abmelden</button>
              </>
            )}
          </div>
        </section>
      </div>

      {session && (
        <section className="n11-card" aria-labelledby="n11-devices">
          <h2 id="n11-devices">Autorisierte Geräte des Testvereins</h2>
          {session.devices.length === 0 && <p>Keine aktiven Gerätefreigaben.</p>}
          <ul className="n11-device-list">
            {session.devices.map((deviceId) => (
              <li key={deviceId}>
                <span><code>{deviceId}</code>{deviceId === session.deviceId && <small>Dieses Gerät</small>}</span>
                {deviceId !== session.deviceId && (
                  <div className="n11-actions">
                    {confirmDevice === deviceId ? (
                      <>
                        <button className="n11-danger" type="button" disabled={busy} onClick={() => void act(
                          '/api/session?deviceId=' + encodeURIComponent(deviceId), 'DELETE',
                          'Gerätefreigabe wurde widerrufen.', 'Der Widerruf wurde abgewiesen.',
                        )}>Widerruf bestätigen</button>
                        <button type="button" disabled={busy} onClick={() => setConfirmDevice(null)}>Abbrechen</button>
                      </>
                    ) : (
                      <button type="button" className="n11-danger" disabled={busy}
                        aria-label={`Gerät ${deviceId} widerrufen`}
                        onClick={() => setConfirmDevice(deviceId)}>Widerrufen</button>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  )
}
