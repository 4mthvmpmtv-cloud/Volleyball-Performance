import { lazy, Suspense, useEffect, useState } from 'react'
import { Bento, Card, Status } from './design/components'
import { AppearanceDialog } from './design/AppearanceDialog'
import { backgroundAreaOf, useLocation } from './design/useLocation'
import { resolveBackdrop } from './design/preferences'
import { onOpenSettings, openSettings } from './design/settingsBus'
import { Navigation } from './design/navigation'
import { SceneBackdrop } from './design/SceneBackdrop'
import { useAppearance } from './design/useAppearance'
import { de } from './design/strings'
import { Activity, CloudOff, Database, Layers, ShieldCheck } from 'lucide-react'

import { cancelSessionCheck, readSessionStatus } from './core/session/sessionStatus'

const Preview = __APP_ENV__ === 'test' ? lazy(() => import('./design/DesignPreview')) : null
const TeamManagement = lazy(() => import('./features/teams/TeamManagement'))
const ClubAccess = lazy(() => import('./features/teams/ClubAccess'))
const MatchArea = lazy(() => import('./features/matches/MatchArea'))
const TestData = __APP_ENV__ === 'test' ? lazy(() => import('./features/matches/TestData')) : null

function App() {
  const { area, preview, focus, material, page, param, live } = useLocation()
  const { appearance, change, saved } = useAppearance()
  const [settings, setSettings] = useState(false)
  // Jeder Bereich hat sein eigenes Motiv. Das Live-Spiel bleibt neutral, bis dort ausdrücklich ein Bild gewählt wird.
  const backdrop = material || (preview && focus) ? null : resolveBackdrop(appearance, settings ? 'settings' : backgroundAreaOf(area, page, live))
  const showBackdrop = backdrop !== null
  useEffect(() => onOpenSettings(() => setSettings(true)), [])
  const [isOnline, setIsOnline] = useState(navigator.onLine)

  const [sessionStatus, setSessionStatus] = useState<Awaited<ReturnType<typeof readSessionStatus>>>('unavailable')

  useEffect(() => {
    let check: AbortController | undefined
    let signedOut = false

    function online() {
      setIsOnline(true)
      check?.abort()
      const current = new AbortController()
      check = current
      void readSessionStatus().then((status) => {
        if (current.signal.aborted) return
        signedOut = status === 'signedOut'
        setSessionStatus(status)
      })
    }

    function offline() {
      cancelSessionCheck()
      check?.abort()
      setSessionStatus('unavailable')
      setIsOnline(false)
    }

    function focus() {
      if (navigator.onLine) online()
    }

    function visible() {
      if (document.visibilityState === 'visible') focus()
    }

    // Nach der Gerätefreigabe in einem anderen Bereich den Status neu lesen.
    function navigated() { if (signedOut) focus() }

    focus()
    window.addEventListener('hashchange', navigated)
    document.addEventListener('visibilitychange', visible)
    window.addEventListener('focus', focus)
    window.addEventListener('online', online)
    window.addEventListener('offline', offline)
    return () => {
      check?.abort()
      window.removeEventListener('hashchange', navigated)
      document.removeEventListener('visibilitychange', visible)
      window.removeEventListener('focus', focus)
      window.removeEventListener('online', online)
      window.removeEventListener('offline', offline)
    }
  }, [])

  return <div className={'vp-app' + (focus ? ' vp-is-focus' : '') + (live ? ' vp-is-live' : '') + (showBackdrop ? ' vp-has-scene' : '')}>
    {showBackdrop && <SceneBackdrop backdrop={backdrop} />}
    {!focus && <Navigation area={area} preview={preview} settings={() => setSettings(true)} />}
    <main className="vp-main">
      {!focus && <header className="vp-header">
        <div><p className="vp-eyebrow">{preview ? de.preview + ' · Beispieldaten' : (__APP_ENV__ === 'production' ? de.production : de.development)}</p>
        <h1>{__APP_ENV__ === 'test' && material ? 'Liquid Glass im Vergleich' : area === 'dashboard' && !preview ? de.dashboard : de.nav[area]}</h1></div>
        <Status icon={isOnline ? <Activity /> : <CloudOff />}>{isOnline ? de.online : de.offline}</Status>
      </header>}
      {preview && Preview
        ? <Suspense fallback={<p role="status">Lädt …</p>}><Preview area={area} focus={focus} material={material} /></Suspense>
        : area === 'team'
          ? <Suspense fallback={<p role="status">Lädt …</p>}><TeamManagement /></Suspense>
        : area === 'matches' || area === 'analysis'
          ? <Suspense fallback={<p role="status">Lädt …</p>}><MatchArea area={area} page={page} param={param} /></Suspense>
          : <>
              <Suspense fallback={<p role="status">Lädt …</p>}><MatchArea area="dashboard" /></Suspense>
              <h2 className="vp-section-title">{de.status}</h2><Bento>
                <Card title={de.session} className="vp-wide" icon={<ShieldCheck />}><p role="status">{de.grants[sessionStatus]}</p>{sessionStatus === 'signedOut' && <button type="button" className="vp-action" onClick={openSettings}>Vereinszugang öffnen</button>}</Card>
                <Card title={de.local} className="vp-wide" icon={<Database />}><p>{de.offlineStore}</p></Card>
              </Bento>
            </>}
      {!focus && <footer className="vp-footer"><span>Volleyball Performance · v{__APP_VERSION__}</span>
        {preview && <a className="vp-action" href="#app/dashboard"><Layers />{de.exitPreview}</a>}</footer>}
    </main>
    {settings && <AppearanceDialog value={appearance} change={change} saved={saved} onClose={()=>setSettings(false)}>
      <Suspense fallback={null}><ClubAccess /></Suspense>
      {TestData && <Suspense fallback={null}><TestData /></Suspense>}
    </AppearanceDialog>}
  </div>
}
export default App
