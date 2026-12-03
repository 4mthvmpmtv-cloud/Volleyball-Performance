import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { registerSW } from 'virtual:pwa-register'
import './index.css'
import App from './App'

registerSW({ immediate: true })

const AcceptancePanel = __N11_ENABLED__ && location.origin === __N11_ORIGIN__ &&
  new URLSearchParams(location.search).get('n11') === '1'
  ? lazy(() => import('./n11/N11Acceptance'))
  : null

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {__N11_ENABLED__ && AcceptancePanel
      ? <Suspense fallback={<p role="status">Prüfbereich wird geladen …</p>}><AcceptancePanel /></Suspense>
      : <App />}
  </StrictMode>,
)
