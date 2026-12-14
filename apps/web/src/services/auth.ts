import { api } from './api'
import { clearAccessToken, saveAccessToken } from './tokenStorage'

type Link = { href: string }

/** `User` in the API's OpenAPI document (`GET /docs`). */
export type User = {
  id: string
  name: string
  email: string
  _links: { self: Link; token: Link }
}

/** `Token` in the API's OpenAPI document. */
export type TokenResponse = {
  accessToken: string
  tokenType: 'Bearer'
  expiresIn: number
  _links: { me: Link }
}

export type SignInInput = { email: string; password: string }
export type SignUpInput = { name: string; email: string; password: string }

/** `POST /users`: 201 with the new user, 409 when the email is taken. */
export async function signUp(input: SignUpInput): Promise<User> {
  const { data } = await api.post<User>('/users', input)
  return data
}

/**
 * `POST /auth/tokens`: 200 with an access token, 401 for wrong credentials.
 * Stores the token so later requests are authenticated.
 */
export async function signIn(credentials: SignInInput, remember = false): Promise<TokenResponse> {
  const { data } = await api.post<TokenResponse>('/auth/tokens', credentials)
  saveAccessToken(data.accessToken, data.expiresIn, remember)
  return data
}

/** `GET /users/me`: the authenticated user, 401 without a valid token. */
export async function getCurrentUser(): Promise<User> {
  const { data } = await api.get<User>('/users/me')
  return data
}

/** The API is stateless (JWT only), so signing out is forgetting the token. */
export function signOut() {
  clearAccessToken()
}
