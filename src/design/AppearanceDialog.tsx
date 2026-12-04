import { useState } from 'react'
import { Action, Choice, GlassDialog } from './components'
import { defaults, isColor, maximumBlur, maximumDim, palettes, scenes, type Appearance, type Scene } from './preferences'
import { de } from './strings'

export function AppearanceDialog({ value, change, saved, onClose }: { value: Appearance; change: (v: Appearance) => void; saved: boolean; onClose: () => void }) {
  const [hex, setHex] = useState(value.accent)
  const [invalid, setInvalid] = useState(false)
  const [previous, setPrevious] = useState<Appearance>()
  function apply(next: Appearance) {
    setPrevious(value); setHex(next.accent); setInvalid(false); change(next)
  }
  return <GlassDialog title={de.appearance} onClose={onClose}>
    <Choice label={de.theme} value={value.theme} options={de.themes} onChange={theme => apply({ ...value, theme })} />
    <Choice label={de.glass} value={value.glass} options={de.glasses} onChange={glass => apply({ ...value, glass })} />
    <fieldset className="vp-backdrop-options">
      <legend>{de.backdrop}</legend>
      <label>{de.backdropScene}
        <select value={value.scene} onChange={event => apply({ ...value, scene: event.currentTarget.value as Scene })}>
          {scenes.map(scene => <option key={scene} value={scene}>{de.scenes[scene]}</option>)}
        </select>
      </label>
      <label>
        <span>{de.backdropBlur}</span><output>{value.backgroundBlur} px</output>
        <input type="range" min={0} max={maximumBlur} value={value.backgroundBlur}
          aria-label={de.backdropBlur} aria-valuetext={`${value.backgroundBlur} Pixel`}
          onChange={event => apply({ ...value, backgroundBlur: event.currentTarget.valueAsNumber })} />
      </label>
      <label>
        <span>{de.backdropDim}</span><output>{value.backgroundDim} %</output>
        <input type="range" min={0} max={maximumDim} value={value.backgroundDim}
          aria-label={de.backdropDim} aria-valuetext={`${value.backgroundDim} Prozent`}
          onChange={event => apply({ ...value, backgroundDim: event.currentTarget.valueAsNumber })} />
      </label>
    </fieldset>
    <fieldset className="vp-palettes"><legend>{de.accent}</legend><div>{Object.entries(palettes).map(([name,color]) =>
      <button key={name} type="button" aria-pressed={value.accent === color} onClick={() => apply({...value, accent:color})}><i style={{background:color}}/>{name}</button>)}</div></fieldset>
    <form onSubmit={e => { e.preventDefault(); if (isColor(hex)) apply({...value, accent:hex.toUpperCase()}); else setInvalid(true) }}>
      <label htmlFor="vp-hex">{de.hex}</label><div className="vp-form-row"><input id="vp-hex" autoComplete="off" spellCheck={false} value={hex} onChange={e=>{setHex(e.target.value);setInvalid(false)}} aria-invalid={invalid} aria-describedby={invalid?'vp-hex-error':undefined}/>
      <Action type="submit">{de.apply}</Action></div>{invalid && <p id="vp-hex-error" role="alert">{de.invalid}</p>}</form>
    <label className="vp-check"><input type="checkbox" checked={value.reduceMotion} onChange={e=>apply({...value,reduceMotion:e.target.checked})}/>{de.reduced}</label>
    {!saved && <p role="status">{de.unsaved}</p>}
    <footer><Action onClick={()=>apply({...defaults})}>{de.restore}</Action>{previous && <Action onClick={()=>{change(previous);setHex(previous.accent);setPrevious(undefined);setInvalid(false)}}>{de.undo}</Action>}</footer>
  </GlassDialog>
}
