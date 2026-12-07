import { useSyncExternalStore } from 'react'
import { de } from './strings'
export type Area = keyof typeof de.nav
function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}
export function useLocation() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash)
  const [scope, target, page, param] = hash.slice(1).split('/')
  const preview = __APP_ENV__ === 'test' && scope === 'design'
  const area: Area = Object.hasOwn(de.nav, target ?? '') ? target as Area : 'dashboard'
  const live = !preview && area === 'matches' && page === 'live' && Boolean(param)
  return { preview, area, page, param, live, focus: live || (preview && target === 'focus'), material: preview && target === 'material' }
}
