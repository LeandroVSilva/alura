const STORAGE_KEY = 'code-connect.session'

type StoredSession = {
  accessToken: string
  /** Epoch milliseconds after which the token is no longer accepted. */
  expiresAt: number
}

/**
 * "Lembrar-me" keeps the token in localStorage, so it survives closing the
 * browser; otherwise it lives in sessionStorage and dies with the tab.
 */
export function saveAccessToken(accessToken: string, expiresInSeconds: number, remember: boolean) {
  clearAccessToken()
  const session: StoredSession = { accessToken, expiresAt: Date.now() + expiresInSeconds * 1000 }
  const storage = remember ? localStorage : sessionStorage
  storage.setItem(STORAGE_KEY, JSON.stringify(session))
}

/** The stored token, or `null` when there is none or it has expired. */
export function getAccessToken(): string | null {
  const raw = sessionStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(STORAGE_KEY)
  if (!raw) return null

  try {
    const session = JSON.parse(raw) as StoredSession
    if (typeof session.accessToken === 'string' && session.expiresAt > Date.now()) {
      return session.accessToken
    }
  } catch {
    // Corrupted entry: fall through and drop it.
  }
  clearAccessToken()
  return null
}

export function clearAccessToken() {
  sessionStorage.removeItem(STORAGE_KEY)
  localStorage.removeItem(STORAGE_KEY)
}
