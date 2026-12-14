import axios from 'axios'

const NETWORK_ERROR = 'Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.'
const UNEXPECTED_ERROR = 'Algo deu errado. Tente novamente em instantes.'

/**
 * Turns an API failure into a message for the user. `byStatus` gives the
 * message for the status codes the caller expects (e.g. 401 on login).
 */
export function getErrorMessage(error: unknown, byStatus: Partial<Record<number, string>> = {}): string {
  if (!axios.isAxiosError(error)) return UNEXPECTED_ERROR
  if (!error.response) return NETWORK_ERROR
  return byStatus[error.response.status] ?? UNEXPECTED_ERROR
}

export function hasStatus(error: unknown, status: number): boolean {
  return axios.isAxiosError(error) && error.response?.status === status
}
