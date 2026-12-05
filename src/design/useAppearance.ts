import { useEffect, useLayoutEffect, useState } from 'react'
import { decodeAppearance, readAppearance, storageKey, type Appearance } from './preferences'

export function useAppearance() {
  const [appearance, set] = useState(readAppearance)
  const [saved, setSaved] = useState(true)
  useLayoutEffect(() => {
    const media = matchMedia('(prefers-color-scheme: dark)')
    function apply() {
      const root = document.documentElement
      const theme = appearance.theme === 'system' ? (media.matches ? 'dark' : 'light') : appearance.theme
      root.dataset.theme = theme
      root.dataset.glass = appearance.glass
      root.dataset.reduceMotion = String(appearance.reduceMotion)
      root.style.setProperty('--club', appearance.accent)
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#13181b' : '#edf1ef')
    }
    apply()
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [appearance])
  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key === storageKey || event.key === null) set(decodeAppearance(event.newValue))
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])
  function change(value: Appearance) {
    set(value)
    try { localStorage.setItem(storageKey, JSON.stringify(value)); setSaved(true) }
    catch { setSaved(false) }
  }
  return { appearance, change, saved }
}
