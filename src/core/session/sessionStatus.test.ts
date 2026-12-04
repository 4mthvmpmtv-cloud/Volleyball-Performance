import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cancelSessionCheck, readSessionStatus } from './sessionStatus'

const now = new Date('2026-12-03T08:00:00Z')
const day = 24 * 60 * 60 * 1000
const fetchSession = vi.fn<typeof fetch>()

function validSession(expiry: number) {
  return Response.json({ deviceId: 'device', organizationId: 'club', expiresAt: new Date(expiry).toISOString() })
}

beforeEach(() => {
  vi.setSystemTime(now)
  vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(true)
  vi.stubGlobal('fetch', fetchSession)
})

afterEach(() => {
  cancelSessionCheck()
  fetchSession.mockReset()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

describe('device status checks', () => {
  it('uses a current session without renewing it', async () => {
    fetchSession.mockResolvedValueOnce(validSession(+now + day))
    expect(await readSessionStatus()).toBe('signedIn')
    expect(fetchSession).toHaveBeenCalledTimes(1)
  })

  it('renews an expired session with a same-origin POST', async () => {
    fetchSession.mockResolvedValueOnce(validSession(+now - 1000)).mockResolvedValueOnce(validSession(+now + day))
    expect(await readSessionStatus()).toBe('signedIn')
    expect(fetchSession).toHaveBeenNthCalledWith(2, '/api/session?renew=1', expect.objectContaining({
      method: 'POST', credentials: 'same-origin', cache: 'no-store',
    }))
  })

  it('recovers after 31 days without asking for the administration key', async () => {
    vi.setSystemTime(+now + 31 * day)
    fetchSession.mockResolvedValueOnce(new Response(null, { status: 401 }))
      .mockResolvedValueOnce(validSession(Date.now() + day))
    expect(await readSessionStatus()).toBe('signedIn')
    expect(fetchSession.mock.calls[1][1]?.body).toBeUndefined()
  })

  it('preserves a near-expiry legacy session when the device proof is missing', async () => {
    fetchSession.mockResolvedValueOnce(validSession(+now + 60_000))
      .mockResolvedValueOnce(new Response(null, { status: 401 }))
      .mockResolvedValueOnce(validSession(+now + 60_000))
    expect(await readSessionStatus()).toBe('signedIn')
  })

  it('reports signed out only when renewal and the subsequent status check deny access', async () => {
    fetchSession.mockImplementation(async () => new Response(null, { status: 401 }))
    expect(await readSessionStatus()).toBe('signedOut')
    expect(fetchSession).toHaveBeenCalledTimes(3)
  })

  it('defers offline checks and retries on reconnect', async () => {
    const online = vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false)
    expect(await readSessionStatus()).toBe('unavailable')
    expect(fetchSession).not.toHaveBeenCalled()
    online.mockReturnValue(true)
    fetchSession.mockResolvedValueOnce(validSession(+now + day))
    expect(await readSessionStatus()).toBe('signedIn')
  })

  it('distinguishes browser failures and server errors from a denial', async () => {
    fetchSession.mockRejectedValueOnce(new Error('Network disconnected'))
      .mockResolvedValueOnce(new Response(null, { status: 401 }))
      .mockResolvedValueOnce(new Response(null, { status: 503 }))
      .mockResolvedValueOnce(validSession(+now + day))
    expect(await readSessionStatus()).toBe('unavailable')
    expect(await readSessionStatus()).toBe('unavailable')
    expect(await readSessionStatus()).toBe('signedIn')
  })

  it('coalesces overlapping checks and starts a fresh request after going offline', async () => {
    fetchSession.mockImplementationOnce(async (_url, options) => new Promise((_resolve, reject) => {
      options?.signal?.addEventListener('abort', () => reject(new Error('disconnected')), { once: true })
    })).mockResolvedValueOnce(validSession(+now + day))

    const first = readSessionStatus()
    expect(readSessionStatus()).toBe(first)
    cancelSessionCheck()
    expect(await readSessionStatus()).toBe('signedIn')
    expect(await first).toBe('unavailable')
    expect(fetchSession).toHaveBeenCalledTimes(2)
  })
})
