import axios from 'axios'
import { clearAccessToken, getAccessToken } from './tokenStorage'

/**
 * HTTP client for the Code Connect API. In development, `/api` is proxied by
 * Vite to the Nest app (see `vite.config.ts`); set `VITE_API_URL` to call the
 * API on another origin.
 */
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? '/api',
  headers: { Accept: 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = getAccessToken()
  if (token && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(undefined, (error: unknown) => {
  // A 401 on a request that carried our token means the token is no longer
  // valid (expired, or the API restarted with a new secret): drop it.
  if (axios.isAxiosError(error) && error.response?.status === 401 && error.config?.headers.Authorization) {
    clearAccessToken()
  }
  return Promise.reject(error)
})
