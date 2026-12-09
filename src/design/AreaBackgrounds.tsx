import { useState } from 'react'
import { Action } from './components'
import { BackgroundEditor } from './BackgroundEditor'
import { areaMode, backgroundAreas, globalBackdrop, resolveBackdrop, sceneBackdrop, type Appearance, type AreaBackground, type BackgroundArea, type BackgroundMode } from './preferences'
import { photography } from './SceneBackdrop'
import { de } from './strings'

/** Liste der App-Bereiche mit Vorschaubild, Modus und Bearbeitung. Nutzt dieselbe Motivbibliothek wie der globale Standard. */
export function AreaBackgrounds({ value, apply }: { value: Appearance; apply: (next: Appearance) => void }) {
  const [editing, setEditing] = useState<BackgroundArea>()
  const set = (area: BackgroundArea, entry: AreaBackground | undefined) => {
    const areas = { ...value.areas }
    if (entry) areas[area] = entry
    else delete areas[area]
    apply({ ...value, areas })
  }
  return <fieldset className="vp-area-backgrounds">
    <legend>{de.areaBackgrounds}</legend>
    <p className="vp-hint">{de.areaHint}</p>
    <ul>{backgroundAreas.map(area => {
      const mode = areaMode(value, area)
      const effective = resolveBackdrop(value, area)
      const open = editing === area
      const entry = value.areas[area]
      const current: AreaBackground = entry ?? { mode, ...(effective ?? sceneBackdrop('neutral')) }
      const name = de.areas[area]
      const choose = (next: BackgroundMode) => set(area, {
        ...(next === 'image' && current.scene === 'neutral' ? sceneBackdrop(globalBackdrop(value).scene === 'neutral' ? 'floor' : globalBackdrop(value).scene) : current),
        mode: next,
      })
      return <li key={area} data-area={area}>
        <div className="vp-area-row">
          {effective ? <img src={photography[effective.scene]} alt="" loading="lazy" decoding="async" /> : <i aria-hidden="true" />}
          <span><strong>{name}</strong><small>{de.modes[mode]}{effective ? ' · ' + de.scenes[effective.scene] : ' · ' + de.scenes.neutral}</small></span>
          <Action aria-expanded={open} aria-label={`${name} bearbeiten`} onClick={() => setEditing(open ? undefined : area)}>{open ? 'Schließen' : 'Bearbeiten'}</Action>
        </div>
        {open && <div className="vp-area-editor">
          <div className="vp-area-modes" role="radiogroup" aria-label={`Hintergrundmodus ${name}`}>
            {(Object.keys(de.modeChoices) as BackgroundMode[]).map(next => <label key={next}>
              <input type="radio" name={'mode-' + area} checked={mode === next} onChange={() => choose(next)} />
              <span>{de.modeChoices[next]}</span>
            </label>)}
          </div>
          {mode === 'image' && <BackgroundEditor suffix={' ' + name} value={current}
            pick={sceneBackdrop} onChange={next => set(area, { ...next, mode: 'image' })} />}
          {mode === 'default' && <p className="vp-hint">{effective ? de.areaFollowsDefault : de.areaDefaultNeutral}</p>}
          <Action aria-label={`${name} zurücksetzen`} onClick={() => set(area, undefined)}>{de.areaReset}{area === 'live' ? ' (neutral)' : ''}</Action>
        </div>}
      </li>
    })}</ul>
  </fieldset>
}
