import { clearAccessToken, getAccessToken, saveAccessToken } from './tokenStorage'

describe('tokenStorage', () => {
  afterEach(() => {
    clearAccessToken()
    vi.useRealTimers()
  })

  it('keeps the token for the tab only when "remember" is off', () => {
    saveAccessToken('jwt', 900, false)

    expect(getAccessToken()).toBe('jwt')
    expect(sessionStorage.length).toBe(1)
    expect(localStorage.length).toBe(0)
  })

  it('keeps the token across sessions when "remember" is on', () => {
    saveAccessToken('jwt', 900, true)

    expect(getAccessToken()).toBe('jwt')
    expect(localStorage.length).toBe(1)
    expect(sessionStorage.length).toBe(0)
  })

  it('forgets the token once it expires', () => {
    vi.useFakeTimers()
    saveAccessToken('jwt', 900, true)

    vi.advanceTimersByTime(900_000)

    expect(getAccessToken()).toBeNull()
    expect(localStorage.length).toBe(0)
  })

  it('clears the token', () => {
    saveAccessToken('jwt', 900, true)
    clearAccessToken()

    expect(getAccessToken()).toBeNull()
  })
})
