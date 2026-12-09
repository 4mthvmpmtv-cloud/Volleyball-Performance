import { memo, type ReactNode } from 'react'
import { formatPercent, toneOf } from './stats'
import './ring.css'

const radius = 44
const stroke = 9
const circumference = 2 * Math.PI * radius

/** Länge des gezeichneten Bogens: die runden Enden mitgerechnet entspricht er genau dem Wert. */
export function ringArc(value: number | null) {
  const share = value === null ? 0 : Math.min(100, Math.max(0, value)) / 100
  const length = share * circumference
  return share === 0 || share === 1
    ? { length, offset: 0 }
    : { length: Math.max(0.01, length - stroke), offset: -Math.min(stroke, length) / 2 }
}

/** Einziger Leistungsring der App: Team, Einzelspieler im Live-Spiel und Spielerprofil. */
export const PerformanceRing = memo(function PerformanceRing({ value, label, children, testId }: {
  value: number | null; label: string; children?: ReactNode; testId?: string
}) {
  const arc = ringArc(value)
  return <span className={'vp-gauge' + (value === null ? '' : ' vp-tone-' + toneOf(value))} data-testid={testId}
    role="img" aria-label={`${label}: ${value === null ? 'keine Daten' : formatPercent(value)}`}>
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <circle className="vp-gauge-track" cx="50" cy="50" r={radius} />
      <circle className="vp-gauge-value" cx="50" cy="50" r={radius} strokeDasharray={`${arc.length} ${circumference}`} strokeDashoffset={arc.offset} opacity={arc.length ? 1 : 0} />
    </svg>
    <span aria-hidden="true">{children}<strong>{formatPercent(value)}</strong></span>
  </span>
})
