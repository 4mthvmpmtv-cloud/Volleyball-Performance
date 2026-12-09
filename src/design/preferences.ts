export type Theme = 'dark' | 'light' | 'system'
export type Glass = 'subtle' | 'standard' | 'strong'
export const scenes = ['floor', 'hall', 'attack', 'national', 'arena', 'training', 'neutral'] as const
export type Scene = (typeof scenes)[number]
export const maximumBlur = 16
export const maximumDim = 60
/** Bereiche der App, für die ein eigener Hintergrund gewählt werden kann. */
export const backgroundAreas = ['dashboard', 'matches', 'setup', 'live', 'tournament', 'archive', 'analysis', 'team', 'settings'] as const
export type BackgroundArea = (typeof backgroundAreas)[number]
/** default = globalen Standard übernehmen, image = eigenes Bild, off = ohne Hintergrund */
export const backgroundModes = ['default', 'image', 'off'] as const
export type BackgroundMode = (typeof backgroundModes)[number]
/** Bild samt Abdunklung, Unschärfe und Ausschnitt. */
export interface Backdrop {
  scene: Scene
  blur: number
  dim: number
  x: number
  y: number
  zoom: number
}
export interface AreaBackground extends Backdrop { mode: BackgroundMode }
export interface Appearance {
  theme: Theme
  glass: Glass
  accent: string
  reduceMotion: boolean
  scene: Scene
  backgroundBlur: number
  backgroundDim: number
  /** Bildausschnitt in Prozent und Vergrößerung ab 100 % */
  backgroundX: number
  backgroundY: number
  backgroundZoom: number
  /** Eigene Einstellungen je Bereich; fehlt ein Bereich, gilt der globale Standard (Live-Spiel: neutral). */
  areas: Partial<Record<BackgroundArea, AreaBackground>>
}
export const maximumZoom = 160
/** Freigegebener Bildausschnitt je Motiv (waagerecht, Prozent). */
export const sceneFocus: Record<Scene, number> = { floor: 58, hall: 50, attack: 48, national: 50, arena: 76, training: 24, neutral: 50 }

export const palettes = {
  'Sport Green': '#41965F',
  Ozean: '#4486AF',
  Beere: '#AE5481',
}
export const defaults: Appearance = {
  theme: 'dark', glass: 'standard', accent: palettes['Sport Green'], reduceMotion: false,
  scene: 'floor', backgroundBlur: 2, backgroundDim: 8, backgroundX: 58, backgroundY: 50, backgroundZoom: 100, areas: {},
}
export const storageKey = 'vp.' + __APP_ENV__ + '.appearance.v1'
export const isColor = (value: unknown): value is string =>
  typeof value === 'string' && /^#[\da-f]{6}$/i.test(value)

function boundedPreference(value: unknown, fallback: number, maximum: number) {
  return typeof value === 'number' && Number.isFinite(value)
    ? Math.min(maximum, Math.max(0, Math.round(value)))
    : fallback
}

export const globalBackdrop = (a: Appearance): Backdrop =>
  ({ scene: a.scene, blur: a.backgroundBlur, dim: a.backgroundDim, x: a.backgroundX, y: a.backgroundY, zoom: a.backgroundZoom })

/** Ausgangswerte für ein neu gewähltes Motiv eines Bereichs. */
export const sceneBackdrop = (scene: Scene): Backdrop => ({ scene, blur: defaults.backgroundBlur, dim: defaults.backgroundDim, x: sceneFocus[scene], y: 50, zoom: 100 })

export function areaMode(a: Appearance, area: BackgroundArea): BackgroundMode {
  return a.areas[area]?.mode ?? (area === 'live' ? 'off' : 'default')
}

/** Wirksamer Hintergrund eines Bereichs; null = neutraler Grund. Das Live-Spiel bleibt neutral, bis ein Bild gewählt wird. */
export function resolveBackdrop(a: Appearance, area: BackgroundArea): Backdrop | null {
  const mode = areaMode(a, area)
  if (mode === 'off') return null
  const entry = a.areas[area]
  const backdrop = mode === 'image' && entry ? entry : globalBackdrop(a)
  return backdrop.scene === 'neutral' ? null : backdrop
}

function decodeAreas(input: unknown): Appearance['areas'] {
  const result: Appearance['areas'] = {}
  if (!input || typeof input !== 'object') return result
  for (const area of backgroundAreas) {
    const raw = (input as Record<string, unknown>)[area] as Partial<AreaBackground> | undefined
    if (!raw || typeof raw !== 'object') continue
    const scene = raw.scene && scenes.includes(raw.scene) ? raw.scene : 'neutral'
    const mode = raw.mode && backgroundModes.includes(raw.mode) ? raw.mode : 'default'
    result[area] = {
      mode, scene,
      blur: boundedPreference(raw.blur, defaults.backgroundBlur, maximumBlur),
      dim: boundedPreference(raw.dim, defaults.backgroundDim, maximumDim),
      x: boundedPreference(raw.x, sceneFocus[scene], 100),
      y: boundedPreference(raw.y, 50, 100),
      zoom: Math.max(100, boundedPreference(raw.zoom, 100, maximumZoom)),
    }
  }
  return result
}

export function decodeAppearance(raw: string | null): Appearance {
  let input: Partial<Appearance> | null
  try { input = JSON.parse(raw ?? 'null') } catch { return { ...defaults } }
  const scene = input?.scene && scenes.includes(input.scene) ? input.scene : defaults.scene
  return {
    theme: input?.theme === 'system' || input?.theme === 'light' ? input.theme : defaults.theme,
    glass: input?.glass === 'strong' || input?.glass === 'subtle' ? input.glass : defaults.glass,
    accent: isColor(input?.accent) ? input.accent.toUpperCase() : defaults.accent,
    reduceMotion: input?.reduceMotion === true,
    scene,
    backgroundBlur: boundedPreference(input?.backgroundBlur, defaults.backgroundBlur, maximumBlur),
    backgroundDim: boundedPreference(input?.backgroundDim, defaults.backgroundDim, maximumDim),
    backgroundX: boundedPreference(input?.backgroundX, sceneFocus[scene], 100),
    backgroundY: boundedPreference(input?.backgroundY, defaults.backgroundY, 100),
    backgroundZoom: Math.max(100, boundedPreference(input?.backgroundZoom, defaults.backgroundZoom, maximumZoom)),
    areas: decodeAreas(input?.areas),
  }
}

export function readAppearance(): Appearance {
  try { return decodeAppearance(localStorage.getItem(storageKey)) } catch { return { ...defaults } }
}
