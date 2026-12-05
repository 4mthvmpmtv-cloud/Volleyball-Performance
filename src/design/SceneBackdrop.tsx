import type { CSSProperties } from 'react'
import type { Scene } from './preferences'
import floor from './scenes/volleyball-am-hallenboden.webp'
import hall from './scenes/beleuchtete-halle.webp'
import attack from './scenes/angriff-am-netz.webp'

const photography = { floor, hall, attack }

export function SceneBackdrop({ scene, blur, dim }: { scene: Scene; blur: number; dim: number }) {
  if (scene === 'neutral') return null

  return <div className="vp-backdrop" data-scene={scene} aria-hidden="true"
    style={{ '--photo-blur': blur + 'px', '--photo-dim': dim / 100 } as CSSProperties}>
    <img src={photography[scene]} alt="" decoding="async" />
  </div>
}
