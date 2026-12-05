import { useSyncExternalStore } from 'react'
import { de } from './strings'
export type Area = keyof typeof de.nav
function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}
export function useLocation() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash)
  const [scope, target] = hash.slice(1).split('/')
  const preview = __APP_ENV__ === 'test' && scope === 'design'
  const area: Area = Object.hasOwn(de.nav, target) && (preview || target === 'more' || target === 'team') ? target as Area : 'dashboard'
  return { preview, area, focus: preview && target === 'focus', material: preview && target === 'material' }
}
