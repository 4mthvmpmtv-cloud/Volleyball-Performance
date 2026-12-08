export type Theme = 'dark' | 'light' | 'system'
export type Glass = 'subtle' | 'standard' | 'strong'
export const scenes = ['floor', 'hall', 'attack', 'national', 'arena', 'training', 'neutral'] as const
export type Scene = (typeof scenes)[number]
export const maximumBlur = 16
export const maximumDim = 60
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
  scene: 'floor', backgroundBlur: 2, backgroundDim: 8, backgroundX: 58, backgroundY: 50, backgroundZoom: 100,
}
export const storageKey = 'vp.' + __APP_ENV__ + '.appearance.v1'
export const isColor = (value: unknown): value is string =>
  typeof value === 'string' && /^#[\da-f]{6}$/i.test(value)

function boundedPreference(value: unknown, fallback: number, maximum: number) {
  return typeof value === 'number' && Number.isFinite(value)
    ? Math.min(maximum, Math.max(0, Math.round(value)))
    : fallback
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
  }
}

export function readAppearance(): Appearance {
  try { return decodeAppearance(localStorage.getItem(storageKey)) } catch { return { ...defaults } }
}
