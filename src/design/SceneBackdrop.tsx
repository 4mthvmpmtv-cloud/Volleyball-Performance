import type { CSSProperties } from 'react'
import type { Backdrop, Scene } from './preferences'
import floor from './scenes/volleyball-am-hallenboden.webp'
import hall from './scenes/beleuchtete-halle.webp'
import attack from './scenes/angriff-am-netz.webp'
import national from './scenes/nationalmannschaft.webp'
import arena from './scenes/volleyballhalle.webp'
import training from './scenes/volleyballtraining.webp'

export const photography: Record<Exclude<Scene, 'neutral'>, string> = { floor, hall, attack, national, arena, training }

export const photoStyle = (value: Backdrop) => ({
  '--photo-blur': value.blur + 'px', '--photo-dim': value.dim / 100,
  '--photo-x': value.x + '%', '--photo-y': value.y + '%', '--photo-zoom': value.zoom / 100,
}) as CSSProperties

export function SceneBackdrop({ backdrop }: { backdrop: Backdrop }) {
  const { scene } = backdrop
  if (scene === 'neutral') return null

  return <div className="vp-backdrop" data-scene={scene} aria-hidden="true" style={photoStyle(backdrop)}>
    <img src={photography[scene]} alt="" decoding="async" />
  </div>
}
