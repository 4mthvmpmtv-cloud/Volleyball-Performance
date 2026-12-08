import { useState, type ReactNode } from 'react'
import { Action, Choice, GlassDialog } from './components'
import { defaults, isColor, maximumBlur, maximumDim, maximumZoom, palettes, sceneFocus, scenes, type Appearance } from './preferences'
import { photography, photoStyle } from './SceneBackdrop'
import { de } from './strings'

export function AppearanceDialog({ value, change, saved, onClose, children }: { value: Appearance; change: (v: Appearance) => void; saved: boolean; onClose: () => void; children?: ReactNode }) {
  const [hex, setHex] = useState(value.accent)
  const [invalid, setInvalid] = useState(false)
  const [previous, setPrevious] = useState<Appearance>()
  function apply(next: Appearance) {
    setPrevious(value); setHex(next.accent); setInvalid(false); change(next)
  }
  const slider = (label: string, key: 'backgroundBlur' | 'backgroundDim' | 'backgroundX' | 'backgroundY' | 'backgroundZoom', min: number, max: number, unit: string) =>
    <label>
      <span>{label}</span><output>{value[key]} {unit}</output>
      <input type="range" min={min} max={max} value={value[key]} aria-label={label} aria-valuetext={`${value[key]} ${unit === 'px' ? 'Pixel' : 'Prozent'}`}
        onChange={event => apply({ ...value, [key]: event.currentTarget.valueAsNumber })} />
    </label>
  return <GlassDialog title={de.settings} onClose={onClose}>
    <Choice label={de.theme} value={value.theme} options={de.themes} onChange={theme => apply({ ...value, theme })} />
    <Choice label={de.glass} value={value.glass} options={de.glasses} onChange={glass => apply({ ...value, glass })} />
    <fieldset className="vp-backdrop-options">
      <legend>{de.backdrop}</legend>
      <div className="vp-scenes" role="group" aria-label={de.backdropScene}>
        {scenes.map(scene => <button key={scene} type="button" aria-pressed={value.scene === scene}
          onClick={() => apply({ ...value, scene, backgroundX: sceneFocus[scene], backgroundY: 50, backgroundZoom: 100 })}>
          {scene === 'neutral' ? <i /> : <img src={photography[scene]} alt="" loading="lazy" decoding="async" />}{de.scenes[scene]}
        </button>)}
      </div>
      {value.scene !== 'neutral' && <>
        <div className="vp-photo-preview" style={photoStyle(value)}><img src={photography[value.scene]} alt={'Vorschau ' + de.scenes[value.scene]} /><span>{de.scenes[value.scene]}</span></div>
        {slider(de.backdropBlur, 'backgroundBlur', 0, maximumBlur, 'px')}
        {slider(de.backdropDim, 'backgroundDim', 0, maximumDim, '%')}
        {slider(de.backdropX, 'backgroundX', 0, 100, '%')}
        {slider(de.backdropY, 'backgroundY', 0, 100, '%')}
        {slider(de.backdropZoom, 'backgroundZoom', 100, maximumZoom, '%')}
      </>}
    </fieldset>
    <fieldset className="vp-palettes"><legend>{de.accent}</legend><div>{Object.entries(palettes).map(([name,color]) =>
      <button key={name} type="button" aria-pressed={value.accent === color} onClick={() => apply({...value, accent:color})}><i style={{background:color}}/>{name}</button>)}</div></fieldset>
    <form onSubmit={e => { e.preventDefault(); if (isColor(hex)) apply({...value, accent:hex.toUpperCase()}); else setInvalid(true) }}>
      <label htmlFor="vp-hex">{de.hex}</label><div className="vp-form-row"><input id="vp-hex" autoComplete="off" spellCheck={false} value={hex} onChange={e=>{setHex(e.target.value);setInvalid(false)}} aria-invalid={invalid} aria-describedby={invalid?'vp-hex-error':undefined}/>
      <Action type="submit">{de.apply}</Action></div>{invalid && <p id="vp-hex-error" role="alert">{de.invalid}</p>}</form>
    <label className="vp-check"><input type="checkbox" checked={value.reduceMotion} onChange={e=>apply({...value,reduceMotion:e.target.checked})}/>{de.reduced}</label>
    {!saved && <p role="status">{de.unsaved}</p>}
    <footer><Action onClick={()=>apply({...defaults})}>{de.restore}</Action>{previous && <Action onClick={()=>{change(previous);setHex(previous.accent);setPrevious(undefined);setInvalid(false)}}>{de.undo}</Action>}</footer>
    <section className="vp-settings-section"><h3>Installation auf iPad und iPhone</h3>
      <p>In Safari öffnen, „Teilen“ antippen und „Zum Home-Bildschirm“ wählen. Die App einmal online öffnen und das Gerät unter „Teams &amp; Spieler“ freigeben.</p></section>
    {children && <div className="vp-settings-section">{children}</div>}
  </GlassDialog>
}
