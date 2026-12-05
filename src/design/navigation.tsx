import type { Area } from './useLocation'
import { ChartNoAxesCombined, Ellipsis, LayoutDashboard, SlidersHorizontal, Trophy, Users, Volleyball } from 'lucide-react'
import { de } from './strings'

const icons = { dashboard: LayoutDashboard, matches: Trophy, analysis: ChartNoAxesCombined, team: Users, more: Ellipsis }
export function Navigation({ area, preview, settings }: { area: Area; preview: boolean; settings: () => void }) {
  return <nav className="vp-rail" aria-label={de.navLabel}>
    <span className="vp-brand" aria-hidden="true"><Volleyball /></span>
    <div className="vp-destinations">{(Object.keys(icons) as Area[]).map(key => {
      const Icon = icons[key]
      const content = <><Icon aria-hidden="true" /><span>{de.nav[key]}</span></>
      return preview || key === 'dashboard' || key === 'more' || key === 'team'
        ? <a key={key} href={'#' + (preview ? 'design' : 'app') + '/' + key} aria-label={de.nav[key]} className={area === key ? 'vp-lens' : undefined}
            aria-current={area === key ? 'page' : undefined} title={de.nav[key]}>{content}</a>
        : <span key={key} className="vp-unavailable" title={de.nav[key] + ' · In Vorbereitung'} aria-disabled="true" aria-label={de.nav[key] + ' · In Vorbereitung'}>{content}</span>
    })}</div>
    <button type="button" className="vp-profile vp-icon" aria-label={de.appearance} onClick={settings}><SlidersHorizontal /></button>
  </nav>
}
