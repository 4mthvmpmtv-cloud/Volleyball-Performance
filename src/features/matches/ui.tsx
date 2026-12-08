import type { ReactNode } from 'react'
import { AlertTriangle, Check, CloudOff, RefreshCw } from 'lucide-react'
import { disciplines, disciplineLabels } from './model'
import { formatPercent, sampleLabel, type Summary } from './stats'
import { syncNow, useRecords } from './store'

export const go = (path: string) => { window.location.hash = 'app/' + path }
export const dateText = (date: string) => date.split('-').reverse().join('.')
export const today = () => {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

export function SyncBadge({ compact }: { compact?: boolean }) {
  const { sync, pending, conflicts, localError } = useRecords()
  const text = localError ? 'Speichern auf dem Gerät fehlgeschlagen'
    : conflicts.length ? `${conflicts.length} Konflikt(e)`
    : sync === 'offline' ? `Offline · lokal gespeichert${pending ? ` (${pending})` : ''}`
    : sync === 'syncing' ? 'Synchronisiert …'
    : sync === 'error' ? 'Cloud nicht erreichbar · lokal gespeichert'
    : sync === 'unauthorized' ? 'Freigabe prüfen · lokal gespeichert'
    : pending ? 'Gespeichert · Übertragung folgt' : 'In der Cloud gespeichert'
  const bad = localError || conflicts.length > 0 || sync === 'error' || sync === 'unauthorized'
  const Icon = bad ? AlertTriangle : sync === 'offline' ? CloudOff : sync === 'synced' ? Check : RefreshCw
  // Im Live-Spiel nur Symbol und Kurzwort; der volle Wortlaut bleibt für Vorleser und als Hinweis erhalten.
  const short = localError ? 'Fehler' : conflicts.length ? 'Konflikt' : sync === 'offline' ? 'Offline' : sync === 'syncing' || pending ? 'Sync' : bad ? 'Lokal' : 'Cloud'
  return <button type="button" className={(compact ? 'vp-round vp-sync-compact' : 'vp-sync') + (bad ? ' vp-sync-bad' : '')} onClick={() => void syncNow()} aria-live="polite"
    aria-label={compact ? text : undefined} title={compact ? text : 'Jetzt synchronisieren'}><Icon aria-hidden="true" />{compact ? <small>{short}</small> : text}</button>
}

export function Segments<T extends string | number>({ label, value, options, onChange }: {
  label: string; value: T; options: { value: T; label: ReactNode }[]; onChange: (value: NoInfer<T>) => void
}) {
  return <div className="vp-segments" role="group" aria-label={label}>{options.map(option =>
    <button type="button" key={option.value} aria-pressed={value === option.value} onClick={() => onChange(option.value)}>{option.label}</button>)}</div>
}

export function Kpi({ label, value, hint }: { label: string; value: string; hint?: string }) {
  // Lange Komposita an der Wortfuge umbrechen statt mitten im Wort.
  const [head, tail] = label.split(/(?<=.)(?=performance$)/)
  return <section className="vp-card vp-kpi"><h2>{tail ? <span>{head}<wbr />{tail}</span> : label}</h2><strong>{value}</strong>{hint && <small>{hint}</small>}</section>
}

const short = ['Aufschlag', 'Block', 'Annahme', 'Zuspiel', 'Angriff']

export function Radar({ series, title }: { series: { name: string; summary: Summary }[]; title: string }) {
  const at = (index: number, value: number) => {
    const angle = -Math.PI / 2 + index * 2 * Math.PI / 5
    return [160 + Math.cos(angle) * 90 * value / 100, 125 + Math.sin(angle) * 90 * value / 100]
  }
  const path = (values: number[][]) => values.map(point => point.map(v => v.toFixed(1)).join(',')).join(' ')
  const main = series[0].summary
  return <figure className="vp-radar">
    <svg viewBox="0 0 320 235" role="img" aria-label={`${title}: ${disciplines.map(key => `${disciplineLabels[key]} ${formatPercent(main.byDiscipline[key].performance)}`).join(', ')}`}>
      {[25, 50, 75, 100].map(ring => <polygon key={ring} className="vp-grid" points={path(disciplines.map((_, i) => at(i, ring)))} />)}
      {series.map((entry, index) => {
        // Fehlende Disziplinen werden ausgelassen, nicht als 0 gezeichnet.
        const known = disciplines.flatMap((key, i) => {
          const value = entry.summary.byDiscipline[key].performance
          return value === null ? [] : [at(i, value)]
        })
        return <g key={entry.name} className={'vp-series-' + index}>
          {known.length > 2 && <polygon points={path(known)} />}
          {known.map(([x, y]) => <circle key={x + ':' + y} cx={x} cy={y} r="3" />)}
        </g>
      })}
      {disciplines.map((key, i) => {
        const [x, y] = at(i, 126)
        return <text key={key} x={x} y={y} textAnchor="middle"><tspan x={x}>{short[i]}</tspan><tspan x={x} dy="12" className="vp-radar-value">{formatPercent(main.byDiscipline[key].performance)}</tspan></text>
      })}
    </svg>
    {series.length > 1 && <figcaption>{series.map((entry, i) => <span key={entry.name} className={'vp-key-' + i}>{entry.name}</span>)}</figcaption>}
  </figure>
}

const lineColors = ['var(--accent)', '#5aa9e6', '#e6b45a', '#c58be0', '#e07a6e', '#9fb0ab']

export function Lines({ labels, series, title }: { labels: string[]; series: { name: string; values: (number | null)[] }[]; title: string }) {
  const width = 640
  const x = (i: number) => labels.length === 1 ? width / 2 : 34 + i * (width - 50) / (labels.length - 1)
  const y = (value: number) => 12 + (100 - value) * 1.5
  if (!labels.length) return <p>Noch keine Daten.</p>
  return <figure className="vp-lines">
    <svg viewBox={`0 0 ${width} 190`} role="img" aria-label={title}>
      {[0, 25, 50, 75, 100].map(value => <g key={value}><line className="vp-grid" x1="30" x2={width} y1={y(value)} y2={y(value)} /><text x="0" y={y(value) + 4}>{value}</text></g>)}
      {series.map((entry, s) => <g key={entry.name} stroke={lineColors[s]} fill={lineColors[s]}>
        <polyline fill="none" strokeWidth={s ? 1.5 : 3} points={entry.values.flatMap((value, i) => value === null ? [] : [`${x(i)},${y(value)}`]).join(' ')} />
        {entry.values.map((value, i) => value === null ? null : <circle key={i} cx={x(i)} cy={y(value)} r={s ? 2.5 : 4}><title>{`${labels[i]} · ${entry.name}: ${formatPercent(value)}`}</title></circle>)}
      </g>)}
      {labels.map((label, i) => (labels.length <= 8 || i % Math.ceil(labels.length / 8) === 0) &&
        <text key={i} x={x(i)} y="184" textAnchor={labels.length === 1 ? 'middle' : i === 0 ? 'start' : i === labels.length - 1 ? 'end' : 'middle'}>{label.length > 14 ? label.slice(0, 13) + '…' : label}</text>)}
    </svg>
    {series.length > 1 && <figcaption>{series.map((entry, i) => <span key={entry.name}><i style={{ background: lineColors[i] }} />{entry.name}</span>)}</figcaption>}
  </figure>
}

export const Sample = ({ n }: { n: number }) => <small className={n < 10 ? 'vp-sample vp-sample-low' : 'vp-sample'}>{n} · {sampleLabel(n)}</small>
