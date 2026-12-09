import { maximumBlur, maximumDim, maximumZoom, scenes, type Backdrop } from './preferences'
import { photography, photoStyle } from './SceneBackdrop'
import { de } from './strings'

/**
 * Wählt Motiv, Abdunklung, Unschärfe und Ausschnitt eines Hintergrunds samt Live-Vorschau.
 * Dieselbe Bedienung gilt für den globalen Standard und für jeden einzelnen Bereich.
 */
export function BackgroundEditor({ value, onChange, pick, suffix = '' }: {
  value: Backdrop
  onChange: (next: Backdrop) => void
  pick: (scene: Backdrop['scene']) => Backdrop
  suffix?: string
}) {
  const slider = (label: string, key: 'blur' | 'dim' | 'x' | 'y' | 'zoom', min: number, max: number, unit: string) => {
    const name = label + suffix
    return <label>
      <span>{label}</span><output>{value[key]} {unit}</output>
      <input type="range" min={min} max={max} value={value[key]} aria-label={name} aria-valuetext={`${value[key]} ${unit === 'px' ? 'Pixel' : 'Prozent'}`}
        onChange={event => onChange({ ...value, [key]: event.currentTarget.valueAsNumber })} />
    </label>
  }
  return <>
    <div className="vp-scenes" role="group" aria-label={de.backdropScene + suffix}>
      {scenes.map(scene => <button key={scene} type="button" aria-pressed={value.scene === scene} onClick={() => onChange(pick(scene))}>
        {scene === 'neutral' ? <i /> : <img src={photography[scene]} alt="" loading="lazy" decoding="async" />}{de.scenes[scene]}
      </button>)}
    </div>
    {value.scene !== 'neutral' && <>
      <div className="vp-photo-preview" style={photoStyle(value)}><img src={photography[value.scene]} alt={'Vorschau ' + de.scenes[value.scene] + suffix} /><span>{de.scenes[value.scene]}</span></div>
      {slider(de.backdropBlur, 'blur', 0, maximumBlur, 'px')}
      {slider(de.backdropDim, 'dim', 0, maximumDim, '%')}
      {slider(de.backdropX, 'x', 0, 100, '%')}
      {slider(de.backdropY, 'y', 0, 100, '%')}
      {slider(de.backdropZoom, 'zoom', 100, maximumZoom, '%')}
    </>}
  </>
}
