import type { CSSProperties } from 'react'
import type { Appearance, Scene } from './preferences'
import floor from './scenes/volleyball-am-hallenboden.webp'
import hall from './scenes/beleuchtete-halle.webp'
import attack from './scenes/angriff-am-netz.webp'
import national from './scenes/nationalmannschaft.webp'
import arena from './scenes/volleyballhalle.webp'
import training from './scenes/volleyballtraining.webp'

export const photography: Record<Exclude<Scene, 'neutral'>, string> = { floor, hall, attack, national, arena, training }

export const photoStyle = (value: Appearance) => ({
  '--photo-blur': value.backgroundBlur + 'px', '--photo-dim': value.backgroundDim / 100,
  '--photo-x': value.backgroundX + '%', '--photo-y': value.backgroundY + '%', '--photo-zoom': value.backgroundZoom / 100,
}) as CSSProperties

export function SceneBackdrop({ appearance }: { appearance: Appearance }) {
  const { scene } = appearance
  if (scene === 'neutral') return null

  return <div className="vp-backdrop" data-scene={scene} aria-hidden="true" style={photoStyle(appearance)}>
    <img src={photography[scene]} alt="" decoding="async" />
  </div>
}
