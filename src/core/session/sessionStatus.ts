export async function readSessionStatus(signal: AbortSignal) {
  try {
    const response = await fetch('/api/session', {
      cache: 'no-store',
      credentials: 'same-origin',
      signal,
    })

    if (response.status === 401) return 'signedOut'
    if (!response.ok || !response.headers.get('content-type')?.startsWith('application/json')) {
      return 'unavailable'
    }

    const session = await response.json()
    return typeof session?.deviceId === 'string' && typeof session?.organizationId === 'string' &&
      typeof session?.expiresAt === 'string' && Date.parse(session.expiresAt) > Date.now()
      ? 'signedIn' : 'unavailable'
  } catch {
    return 'unavailable'
  }
}
