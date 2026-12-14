import { AxiosError, AxiosHeaders } from 'axios'

/** An axios error as the API answers it with `status`. */
export function httpError(status: number) {
  const config = { headers: new AxiosHeaders() }
  return new AxiosError('failed', String(status), config, null, {
    data: { statusCode: status },
    status,
    statusText: '',
    headers: {},
    config,
  })
}
