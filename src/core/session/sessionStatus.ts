type SessionStatus = 'signedIn' | 'signedOut' | 'unavailable'
type SessionCheck = SessionStatus | 'renew'

const renewalWindowMs = 5 * 60 * 1000
let pending: { controller: AbortController; result: Promise<SessionStatus> } | undefined

async function requestSession(
  method: 'GET' | 'POST',
  signal: AbortSignal,
  renewSoon = false,
): Promise<SessionCheck> {
  const response = await fetch(method === 'GET' ? '/api/session' : '/api/session?renew=1', {
    method,
    cache: 'no-store',
    credentials: 'same-origin',
    signal,
  })

  if (response.status === 401) return renewSoon ? 'renew' : 'signedOut'
  if (!response.ok || !response.headers.get('content-type')?.startsWith('application/json')) {
    return 'unavailable'
  }

  const session = await response.json()
  const expiry = typeof session?.expiresAt === 'string' ? Date.parse(session.expiresAt) : NaN
  if (typeof session?.deviceId !== 'string' || typeof session?.organizationId !== 'string' || !Number.isFinite(expiry)) {
    return 'unavailable'
  }

  if (renewSoon && expiry - Date.now() <= renewalWindowMs) return 'renew'
  return expiry > Date.now() ? 'signedIn' : 'unavailable'
}

async function checkSession(signal: AbortSignal): Promise<SessionStatus> {
  const status = await requestSession('GET', signal, true)
  if (status !== 'renew') return status

  const renewed = await requestSession('POST', signal)
  if (renewed === 'signedIn' || renewed === 'unavailable') return renewed

  // Another tab may already have renewed. A legacy session that is still
  // valid must also remain usable without a separate device proof.
  const current = await requestSession('GET', signal)
  return current === 'renew' ? 'unavailable' : current
}

async function coordinatedCheck(signal: AbortSignal): Promise<SessionStatus> {
  const check = () => checkSession(signal)
  // Browsers without Web Locks can still renew concurrently through the API.
  return navigator.locks
    ? await navigator.locks.request('volleyball-performance-session', { signal }, check)
    : check()
}

export function cancelSessionCheck() {
  pending?.controller.abort()
  pending = undefined
}

export function readSessionStatus(): Promise<SessionStatus> {
  if (!navigator.onLine) return Promise.resolve('unavailable')
  if (pending) return pending.result

  const controller = new AbortController()
  const { signal } = controller
  const timeout = setTimeout(() => controller.abort(), 8000)
  const result = coordinatedCheck(signal)
    .catch(() => 'unavailable' as const)
    .finally(() => {
      clearTimeout(timeout)
      if (pending?.controller === controller) pending = undefined
    })
  pending = { controller, result }
  return result
}
