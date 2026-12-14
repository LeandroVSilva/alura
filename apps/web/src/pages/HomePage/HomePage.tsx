import { useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { Button } from '../../components/atoms/Button'
import { Heading } from '../../components/atoms/Heading'
import { getCurrentUser, signOut, type User } from '../../services/auth'
import { getErrorMessage, hasStatus } from '../../services/errors'
import { getAccessToken } from '../../services/tokenStorage'

type State = { status: 'loading' } | { status: 'ready'; user: User } | { status: 'error'; message: string }

export function HomePage() {
  const navigate = useNavigate()
  const [hasToken] = useState(() => getAccessToken() !== null)
  const [state, setState] = useState<State>({ status: 'loading' })

  useEffect(() => {
    if (!hasToken) return
    let active = true

    getCurrentUser()
      .then((user) => {
        if (active) setState({ status: 'ready', user })
      })
      .catch((error: unknown) => {
        if (!active) return
        if (hasStatus(error, 401)) {
          navigate('/login', { replace: true })
        } else {
          setState({ status: 'error', message: getErrorMessage(error) })
        }
      })

    return () => {
      active = false
    }
  }, [hasToken, navigate])

  if (!hasToken) return <Navigate to="/login" replace />

  function handleSignOut() {
    signOut()
    navigate('/login', { replace: true })
  }

  return (
    <>
      <title>Início | Code Connect</title>
      <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-grafite p-6 text-offwhite">
        {state.status === 'loading' && <p role="status">Carregando…</p>}
        {state.status === 'error' && <p role="alert">{state.message}</p>}
        {state.status === 'ready' && (
          <>
            <Heading>Olá, {state.user.name}!</Heading>
            <p className="text-lg text-cinza-claro">{state.user.email}</p>
          </>
        )}
        <Button onClick={handleSignOut}>Sair</Button>
      </main>
    </>
  )
}
