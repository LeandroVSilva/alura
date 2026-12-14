import { AxiosError, AxiosHeaders, type AxiosAdapter, type InternalAxiosRequestConfig } from 'axios'
import { api } from './api'
import { clearAccessToken, getAccessToken, saveAccessToken } from './tokenStorage'

/** Answers every request with `status`, echoing the request headers. */
function respondWith(status: number): AxiosAdapter {
  return async (config: InternalAxiosRequestConfig) => {
    const response = { data: null, status, statusText: '', headers: {}, config }
    if (status >= 400) {
      throw new AxiosError('failed', String(status), config, null, response)
    }
    return { ...response, data: AxiosHeaders.from(config.headers).toJSON() }
  }
}

describe('api', () => {
  afterEach(() => clearAccessToken())

  it('sends the stored token as a bearer token', async () => {
    saveAccessToken('jwt', 900, false)

    const { data } = await api.get('/users/me', { adapter: respondWith(200) })

    expect(data).toMatchObject({ Authorization: 'Bearer jwt' })
  })

  it('sends no Authorization header without a token', async () => {
    const { data } = await api.get('/users/me', { adapter: respondWith(200) })

    expect(data).not.toHaveProperty('Authorization')
  })

  it('drops the token when the API rejects it', async () => {
    saveAccessToken('jwt', 900, false)

    await expect(api.get('/users/me', { adapter: respondWith(401) })).rejects.toThrow()

    expect(getAccessToken()).toBeNull()
  })
})
