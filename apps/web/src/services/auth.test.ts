import { api } from './api'
import { getCurrentUser, signIn, signOut, signUp, type TokenResponse, type User } from './auth'
import { clearAccessToken, getAccessToken } from './tokenStorage'

const user: User = {
  id: '6f1c1a3e-0c1e-4c55-9b7a-1d0b7f8a2c11',
  name: 'Ana Souza',
  email: 'ana@codeconnect.dev',
  _links: { self: { href: '/users/6f1c1a3e-0c1e-4c55-9b7a-1d0b7f8a2c11' }, token: { href: '/auth/tokens' } },
}

const token: TokenResponse = {
  accessToken: 'jwt',
  tokenType: 'Bearer',
  expiresIn: 900,
  _links: { me: { href: '/users/me' } },
}

describe('auth service', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    clearAccessToken()
  })

  it('signs up with POST /users', async () => {
    const post = vi.spyOn(api, 'post').mockResolvedValue({ data: user })
    const input = { name: 'Ana Souza', email: 'ana@codeconnect.dev', password: 's3nh@forte' }

    await expect(signUp(input)).resolves.toEqual(user)
    expect(post).toHaveBeenCalledWith('/users', input)
  })

  it('signs in with POST /auth/tokens and stores the token', async () => {
    const post = vi.spyOn(api, 'post').mockResolvedValue({ data: token })
    const credentials = { email: 'ana@codeconnect.dev', password: 's3nh@forte' }

    await expect(signIn(credentials, true)).resolves.toEqual(token)
    expect(post).toHaveBeenCalledWith('/auth/tokens', credentials)
    expect(getAccessToken()).toBe('jwt')
    expect(localStorage.length).toBe(1)
  })

  it('does not store anything when sign-in fails', async () => {
    vi.spyOn(api, 'post').mockRejectedValue(new Error('401'))

    await expect(signIn({ email: 'ana@codeconnect.dev', password: 'errada' })).rejects.toThrow()
    expect(getAccessToken()).toBeNull()
  })

  it('reads the current user with GET /users/me', async () => {
    const get = vi.spyOn(api, 'get').mockResolvedValue({ data: user })

    await expect(getCurrentUser()).resolves.toEqual(user)
    expect(get).toHaveBeenCalledWith('/users/me')
  })

  it('signs out by forgetting the token', async () => {
    vi.spyOn(api, 'post').mockResolvedValue({ data: token })
    await signIn({ email: 'ana@codeconnect.dev', password: 's3nh@forte' })

    signOut()

    expect(getAccessToken()).toBeNull()
  })
})
