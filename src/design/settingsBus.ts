/** Öffnet die Einstellungen aus jedem Bereich (z. B. vom Hinweis auf den Vereinszugang). */
const event = 'vp:open-settings'
export function openSettings() { window.dispatchEvent(new Event(event)) }
export function onOpenSettings(listener: () => void) {
  window.addEventListener(event, listener)
  return () => window.removeEventListener(event, listener)
}
