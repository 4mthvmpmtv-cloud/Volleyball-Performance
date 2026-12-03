import { useEffect, useState, type ReactNode } from 'react'
import { Activity, CloudOff, Database, ShieldCheck, Volleyball } from 'lucide-react'

import { cancelSessionCheck, readSessionStatus } from './core/session/sessionStatus'

function App() {
  const [isOnline, setIsOnline] = useState(navigator.onLine)

  const [sessionStatus, setSessionStatus] = useState<Awaited<ReturnType<typeof readSessionStatus>>>('unavailable')

  useEffect(() => {
    let check: AbortController | undefined

    function online() {
      setIsOnline(true)
      check?.abort()
      const current = new AbortController()
      check = current
      void readSessionStatus().then((status) => {
        if (!current.signal.aborted) setSessionStatus(status)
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

    focus()
    document.addEventListener('visibilitychange', visible)
    window.addEventListener('focus', focus)
    window.addEventListener('online', online)
    window.addEventListener('offline', offline)
    return () => {
      check?.abort()
      document.removeEventListener('visibilitychange', visible)
      window.removeEventListener('focus', focus)
      window.removeEventListener('online', online)
      window.removeEventListener('offline', offline)
    }
  }, [])

  return (
    <main className="min-h-dvh px-5 py-8 text-white sm:px-10 lg:px-16">
      <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3">
        <a className="flex items-center gap-3" href="/" aria-label="Volleyball Performance Startseite">
          <span className="grid size-11 place-items-center rounded-2xl border border-white/10 bg-white/[0.07] text-emerald-300">
            <Volleyball aria-hidden="true" size={24} />
          </span>
          <span className="font-medium tracking-tight">Volleyball Performance</span>
        </a>
        <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 text-sm text-slate-300" aria-live="polite">
          {isOnline ? <Activity size={16} className="text-emerald-300" /> : <CloudOff size={16} className="text-amber-300" />}
          {isOnline ? 'Verbindung vorhanden' : 'Offline'}
        </span>
      </header>

      {__N11_ENABLED__ && location.origin === __N11_ORIGIN__ && (
        <div className="mx-auto mt-4 flex max-w-6xl">
          <a className="inline-flex min-h-11 items-center rounded-xl bg-emerald-300 px-4 font-medium text-slate-950" href="/?n11=1">
            N11-Prüfbereich öffnen
          </a>
        </div>
      )}

      <section className="mx-auto grid min-h-[calc(100dvh-7rem)] w-full max-w-6xl content-center gap-12 py-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1.5 text-xs font-medium tracking-wide text-emerald-200">
            <span className="size-1.5 rounded-full bg-emerald-300" />
            {__APP_ENV__ === 'production' ? 'PRODUKTIV' : 'ENTWICKLUNGSUMGEBUNG'} · v{__APP_VERSION__}
          </p>
          <h1 className="max-w-2xl text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-6xl">
            Volleyball-Performance.
            <span className="mt-2 block text-slate-400">Erfasst. Verständlich. Offline verfügbar.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-400 sm:text-lg">
            Das technische Fundament steht. Die Spiel- und Analysefunktionen werden schrittweise nach der freigegebenen Spezifikation ergänzt.
          </p>
        </div>

        <div className="grid gap-3">
          <StatusCard icon={<Database size={19} />} title="Lokale Datengrundlage" detail="IndexedDB-Grundlage mit transaktionalem Ereignis- und Outbox-Speicher" />
          <StatusCard icon={<CloudOff size={19} />} title="Offline-first" detail="App-Shell wird für den Offline-Start lokal bereitgestellt" />
          <StatusCard icon={<ShieldCheck size={19} />} title="Geschützter Vereinszugang" detail={{ signedIn: 'Gerät online freigegeben', signedOut: 'Gerät ohne gültige Freigabe', unavailable: 'Gerätefreigabe derzeit nicht prüfbar' }[sessionStatus]} />
        </div>
      </section>
      <footer className="mx-auto flex w-full max-w-6xl items-center justify-between border-t border-white/10 pt-5 text-xs text-slate-500">
        <span>Phase 01 · Technisches Fundament</span>
        <span>Kein Spielerkonto erforderlich</span>
      </footer>
    </main>
  )
}

function StatusCard({ icon, title, detail }: { icon: ReactNode; title: string; detail: string }) {
  return (
    <div className="flex min-h-[92px] items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.045] p-5 shadow-xl shadow-black/10 backdrop-blur-xl">
      <span className="mt-0.5 text-emerald-300">{icon}</span>
      <div>
        <h2 className="text-sm font-medium text-white">{title}</h2>
        <p className="mt-1 text-sm leading-5 text-slate-400">{detail}</p>
      </div>
    </div>
  )
}

export default App
