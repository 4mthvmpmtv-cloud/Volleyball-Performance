import { useEffect, useId, useRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { de } from './strings'

export function Card({ title, children, className = '', icon }: { title: ReactNode; children: ReactNode; className?: string; icon?: ReactNode }) {
  return <section className={'vp-card ' + className}><h2>{icon}{title}</h2>{children}</section>
}
export function Bento({ children }: { children: ReactNode }) {
  return <div className="vp-bento">{children}</div>
}
export function Action({ children, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" {...props} className={'vp-action ' + (props.className ?? '')}>{children}</button>
}
export function Choice<T extends string>({ label, value, options, onChange }: {
  label: string; value: T; options: Record<T, string>; onChange: (v: T) => void
}) {
  const id = useId()
  return <fieldset className="vp-choice"><legend>{label}</legend><div>{(Object.keys(options) as T[]).map(k =>
    <label key={k}><input type="radio" name={id} checked={value === k} onChange={() => onChange(k)} /><span>{options[k]}</span></label>)}</div></fieldset>
}
export function GlassDialog({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  const id = useId()
  useEffect(() => {
    const dialog = ref.current
    const opener = document.activeElement
    const root = document.documentElement
    const overflow = root.style.overflow
    const position = [window.scrollX, window.scrollY] as const
    dialog?.showModal()
    root.style.overflow = 'hidden'
    // iOS scrollt die Seite hinter dem Fenster sonst mit: Wischen nur im scrollbaren Inhalt zulassen.
    const hold = (event: TouchEvent) => {
      const target = event.target as Element
      if (target.matches('input[type=range]')) return
      const body = target.closest('.vp-dialog-body, textarea')
      if (!body || body.scrollHeight <= body.clientHeight) event.preventDefault()
    }
    dialog?.addEventListener('touchmove', hold, { passive: false })
    return () => {
      dialog?.removeEventListener('touchmove', hold)
      dialog?.close()
      root.style.overflow = overflow
      window.scrollTo(...position)
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true })
    }
  }, [])
  return <dialog ref={ref} className="vp-dialog" aria-labelledby={id} onCancel={onClose}>
    <header><h2 id={id}>{title}</h2><button type="button" className="vp-icon" onClick={onClose} aria-label={de.done}><X /></button></header>
    <div className="vp-dialog-body">{children}</div>
  </dialog>
}
export function Status({ children, icon }: { children: ReactNode; icon: ReactNode }) {
  return <span className="vp-status" role="status">{icon}{children}</span>
}
export function DataTable({ caption, headings, rows }: { caption: string; headings: string[]; rows: { key: string; cells: ReactNode[] }[] }) {
  return <div className="vp-table-wrap"><table><caption>{caption}</caption><thead><tr>{headings.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
    <tbody>{rows.map(row => <tr key={row.key}>{row.cells.map((v,i) => i === 0 ? <th key={headings[i]} scope="row">{v}</th> : <td key={headings[i]}>{v}</td>)}</tr>)}</tbody></table></div>
}
