import { lazy, Suspense, useEffect, useState } from 'react'
import { Action, Bento, Card, Status } from './design/components'
import { AppearanceDialog } from './design/AppearanceDialog'
import { useLocation } from './design/useLocation'
import { Navigation } from './design/navigation'
import { SceneBackdrop } from './design/SceneBackdrop'
import { useAppearance } from './design/useAppearance'
import { de } from './design/strings'
import { Activity, ArrowUpRight, CloudOff, Database, Layers, ShieldCheck, SlidersHorizontal } from 'lucide-react'

import { cancelSessionCheck, readSessionStatus } from './core/session/sessionStatus'

const Preview = __APP_ENV__ === 'test' ? lazy(() => import('./design/DesignPreview')) : null
const TeamManagement = lazy(() => import('./features/teams/TeamManagement'))
const MatchArea = lazy(() => import('./features/matches/MatchArea'))
const TestData = __APP_ENV__ === 'test' ? lazy(() => import('./features/matches/TestData')) : null

function App() {
  const { area, preview, focus, material, page, param, live } = useLocation()
  const { appearance, change, saved } = useAppearance()
  const showBackdrop = !focus && !material && (area === 'dashboard' || area === 'analysis') && appearance.scene !== 'neutral'
  const [settings, setSettings] = useState(false)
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
    {showBackdrop && <SceneBackdrop scene={appearance.scene} blur={appearance.backgroundBlur} dim={appearance.backgroundDim} />}
    {!focus && <Navigation area={area} preview={preview} settings={() => setSettings(true)} />}
    <main className="vp-main">
      {!focus && <header className="vp-header">
        <div><p className="vp-eyebrow">{preview ? de.preview + ' · Beispieldaten' : (__APP_ENV__ === 'production' ? de.production : de.development)}</p>
        <h1>{__APP_ENV__ === 'test' && material ? 'Liquid Glass im Vergleich' : area === 'dashboard' && !preview ? de.dashboard : de.nav[area]}</h1></div>
        <Status icon={isOnline ? <Activity /> : <CloudOff />}>{isOnline ? de.online : de.offline}</Status>
      </header>}
      {preview && Preview
        ? <Suspense fallback={<p role="status">Lädt …</p>}><Preview area={area} focus={focus} material={material} settings={()=>setSettings(true)} /></Suspense>
        : area === 'team'
          ? <Suspense fallback={<p role="status">Lädt …</p>}><TeamManagement /></Suspense>
        : area === 'matches' || area === 'analysis'
          ? <Suspense fallback={<p role="status">Lädt …</p>}><MatchArea area={area} page={page} param={param} /></Suspense>
        : area === 'more'
          ? <Bento><Card title={de.settings} className="vp-wide" icon={<SlidersHorizontal />}><Action onClick={()=>setSettings(true)}>{de.appearance}</Action></Card>
              <Card title="Installation auf iPad und iPhone" className="vp-wide"><p>In Safari öffnen, „Teilen“ antippen und „Zum Home-Bildschirm“ wählen. Die App einmal online öffnen und das Gerät unter „Mannschaft“ freigeben.</p></Card>
              {TestData && <Suspense fallback={null}><TestData /></Suspense>}
            </Bento>
          : <>
              <Suspense fallback={<p role="status">Lädt …</p>}><MatchArea area="dashboard" /></Suspense>
              <h2 className="vp-section-title">{de.status}</h2><Bento>
                <Card title={de.session} className="vp-wide" icon={<ShieldCheck />}><p role="status">{de.grants[sessionStatus]}</p>{sessionStatus === 'signedOut' && <a className="vp-action" href="#app/team">Gerät freigeben</a>}</Card>
                <Card title={de.local} icon={<Database />}><p>{de.offlineStore}</p></Card>
                <Card title={de.settings} icon={<SlidersHorizontal />}><Action onClick={()=>setSettings(true)}>{de.appearance}</Action></Card>
              </Bento>
            </>}
      {!focus && <footer className="vp-footer"><span>Volleyball Performance · v{__APP_VERSION__}</span>
        {__APP_ENV__ === 'test' && <a className="vp-action" href={preview ? '#app/dashboard' : '#design/dashboard'}>{preview ? <Layers /> : <ArrowUpRight />}{preview ? de.exitPreview : de.preview}</a>}</footer>}
    </main>
    {settings && <AppearanceDialog value={appearance} change={change} saved={saved} onClose={()=>setSettings(false)} />}
  </div>
}
export default App
