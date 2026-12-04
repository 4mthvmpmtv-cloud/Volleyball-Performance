export type Theme = 'dark' | 'light' | 'system'
export type Glass = 'subtle' | 'standard' | 'strong'
export interface Appearance {
  theme: Theme
  glass: Glass
  accent: string
  reduceMotion: boolean
}

export const palettes = {
  'Sport Green': '#41965F',
  Ozean: '#4486AF',
  Beere: '#AE5481',
}
export const defaults: Appearance = {
  theme: 'dark', glass: 'standard', accent: palettes['Sport Green'], reduceMotion: false,
}
export const storageKey = 'vp.' + __APP_ENV__ + '.appearance.v1'
export const isColor = (value: unknown): value is string =>
  typeof value === 'string' && /^#[\da-f]{6}$/i.test(value)

export function decodeAppearance(raw: string | null): Appearance {
  let input: Partial<Appearance> | null
  try { input = JSON.parse(raw ?? 'null') } catch { return { ...defaults } }
  return {
    theme: input?.theme === 'system' || input?.theme === 'light' ? input.theme : defaults.theme,
    glass: input?.glass === 'strong' || input?.glass === 'subtle' ? input.glass : defaults.glass,
    accent: isColor(input?.accent) ? input.accent.toUpperCase() : defaults.accent,
    reduceMotion: input?.reduceMotion === true,
  }
}

export function readAppearance(): Appearance {
  try { return decodeAppearance(localStorage.getItem(storageKey)) } catch { return { ...defaults } }
}
