import { AxiosError } from 'axios'
import { httpError } from '../test/httpError'
import { getErrorMessage, hasStatus } from './errors'

describe('getErrorMessage', () => {
  it('uses the message given for the response status', () => {
    expect(getErrorMessage(httpError(401), { 401: 'Email ou senha inválidos.' })).toBe('Email ou senha inválidos.')
  })

  it('falls back to a generic message for unexpected statuses', () => {
    expect(getErrorMessage(httpError(500), { 401: 'x' })).toMatch(/Algo deu errado/)
  })

  it('explains when the server could not be reached', () => {
    expect(getErrorMessage(new AxiosError('Network Error', 'ERR_NETWORK'))).toMatch(/conectar ao servidor/)
  })

  it('handles errors that are not from axios', () => {
    expect(getErrorMessage(new Error('boom'))).toMatch(/Algo deu errado/)
  })
})

describe('hasStatus', () => {
  it('matches the response status', () => {
    expect(hasStatus(httpError(401), 401)).toBe(true)
    expect(hasStatus(httpError(500), 401)).toBe(false)
    expect(hasStatus(new Error('boom'), 401)).toBe(false)
  })
})
