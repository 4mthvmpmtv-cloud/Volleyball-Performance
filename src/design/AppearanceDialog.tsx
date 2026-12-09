import { useState, type ReactNode } from 'react'
import { Action, Choice, GlassDialog } from './components'
import { AreaBackgrounds } from './AreaBackgrounds'
import { BackgroundEditor } from './BackgroundEditor'
import { defaults, globalBackdrop, isColor, palettes, sceneBackdrop, type Appearance } from './preferences'
import { de } from './strings'

export function AppearanceDialog({ value, change, saved, onClose, children }: { value: Appearance; change: (v: Appearance) => void; saved: boolean; onClose: () => void; children?: ReactNode }) {
  const [hex, setHex] = useState(value.accent)
  const [invalid, setInvalid] = useState(false)
  const [previous, setPrevious] = useState<Appearance>()
  function apply(next: Appearance) {
    setPrevious(value); setHex(next.accent); setInvalid(false); change(next)
  }
  return <GlassDialog title={de.settings} onClose={onClose}>
    <Choice label={de.theme} value={value.theme} options={de.themes} onChange={theme => apply({ ...value, theme })} />
    <Choice label={de.glass} value={value.glass} options={de.glasses} onChange={glass => apply({ ...value, glass })} />
    <fieldset className="vp-backdrop-options">
      <legend>{de.backdrop}</legend>
      <BackgroundEditor value={globalBackdrop(value)} pick={sceneBackdrop}
        onChange={next => apply({ ...value, scene: next.scene, backgroundBlur: next.blur, backgroundDim: next.dim, backgroundX: next.x, backgroundY: next.y, backgroundZoom: next.zoom })} />
    </fieldset>
    <AreaBackgrounds value={value} apply={apply} />
    <fieldset className="vp-palettes"><legend>{de.accent}</legend><div>{Object.entries(palettes).map(([name,color]) =>
      <button key={name} type="button" aria-pressed={value.accent === color} onClick={() => apply({...value, accent:color})}><i style={{background:color}}/>{name}</button>)}</div></fieldset>
    <form onSubmit={e => { e.preventDefault(); if (isColor(hex)) apply({...value, accent:hex.toUpperCase()}); else setInvalid(true) }}>
      <label htmlFor="vp-hex">{de.hex}</label><div className="vp-form-row"><input id="vp-hex" autoComplete="off" spellCheck={false} value={hex} onChange={e=>{setHex(e.target.value);setInvalid(false)}} aria-invalid={invalid} aria-describedby={invalid?'vp-hex-error':undefined}/>
      <Action type="submit">{de.apply}</Action></div>{invalid && <p id="vp-hex-error" role="alert">{de.invalid}</p>}</form>
    <label className="vp-check"><input type="checkbox" checked={value.reduceMotion} onChange={e=>apply({...value,reduceMotion:e.target.checked})}/>{de.reduced}</label>
    {!saved && <p role="status">{de.unsaved}</p>}
    <footer><Action onClick={()=>apply({...defaults})}>{de.restore}</Action>{previous && <Action onClick={()=>{change(previous);setHex(previous.accent);setPrevious(undefined);setInvalid(false)}}>{de.undo}</Action>}</footer>
    {children}
    <section className="vp-settings-section"><h3>Installation auf iPad und iPhone</h3>
      <p>In Safari öffnen, „Teilen“ antippen und „Zum Home-Bildschirm“ wählen. Die App einmal online öffnen und das Gerät oben unter „Vereinszugang“ freigeben.</p></section>
  </GlassDialog>
}
