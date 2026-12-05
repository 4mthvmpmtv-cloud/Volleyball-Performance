import { Activity, ArrowLeft, ArrowUpRight, CircleDot, Expand, Trophy, Users } from 'lucide-react'
import { useEffect, useRef, type CSSProperties } from 'react'
import { Action, Bento, Card, DataTable } from './components'
import { MaterialComparison } from './MaterialComparison'
import { de } from './strings'
import type { Area } from './useLocation'

const sample = {
  team: 'Testmannschaft', performance: 72, wins: '64 %', matches: '14', contacts: '1.248',
  athletes: [
    {key:'7', cells:['07', 'Außenangriff']},
    {key:'12', cells:['12', 'Mittelblock']},
    {key:'17', cells:['17', 'Zuspiel']},
  ],
}

function Trend() {
  const values = [48, 55, 52, 66, 62, 69, 72]
  const points = values.map((v,i) => [i * 60 + 8, 115 - v])
  return <Card title="Leistungsentwicklung" className="vp-trend-card" icon={<Activity />}>
    <p>Teamperformance · sieben Beispielspiele</p>
    <svg className="vp-trend" viewBox="0 0 380 100" role="img" aria-label={'Beispielverlauf in Prozent: ' + values.join(', ')}>
      {[20,45,70,95].map(y=><line key={y} x1="0" x2="380" y1={y} y2={y} />)}
      <polyline points={points.map(p=>p.join(',')).join(' ')} />
      {points.map(([x,y])=><circle key={x} cx={x} cy={y} r="3" />)}
    </svg>
  </Card>
}

export default function DesignPreview({ area, focus, material, settings }: { area: Area; focus: boolean; material: boolean; settings: () => void }) {
  const focusLink = useRef<HTMLAnchorElement>(null)
  useEffect(() => { if (focus) focusLink.current?.focus() }, [focus])
  if (focus) return <section className="vp-focus"><a className="vp-action" href="#design/matches" ref={focusLink}><ArrowLeft /> Spielbetrieb</a>
    <h1>Live-Fokusansicht</h1><p>Layoutvorschau ohne Spielsteuerung</p></section>
  if (material) return <MaterialComparison />
  if (area === 'dashboard') return <Bento>
    <Card title={<>Team<wbr />performance</>} className="vp-performance"><div className="vp-ring" style={{'--ring-progress': sample.performance + '%'} as CSSProperties}><strong>{sample.performance}<small>%</small></strong></div></Card>
    <Card title="Siegquote" icon={<Trophy />}><strong className="vp-value">{sample.wins}</strong></Card>
    <Card title="Spiele" icon={<CircleDot />}><strong className="vp-value">{sample.matches}</strong></Card>
    <Card title="Ballkontakte" icon={<Activity />}><strong className="vp-value">{sample.contacts}</strong></Card>
    <Trend /><Card title="Mannschaft" icon={<Users />}><p>{sample.team}</p><a className="vp-action" href="#design/team">Kaderansicht <ArrowUpRight /></a></Card>
  </Bento>
  if (area === 'matches') return <Bento><Card title="Live-Layout" className="vp-wide"><p>Neutrale Spielfläche ohne Hauptnavigation.</p><a className="vp-action" href="#design/focus"><Expand /> Fokusansicht öffnen</a></Card></Bento>
  if (area === 'analysis') return <Bento><Trend /></Bento>
  if (area === 'team') return <Bento><Card title={sample.team} className="vp-wide"><DataTable caption="Beispielkader" headings={['Trikot','Position']} rows={sample.athletes} /></Card></Bento>
  return <Bento><Card title={de.settings} className="vp-wide"><Action onClick={settings}>{de.appearance}</Action></Card></Bento>
}
