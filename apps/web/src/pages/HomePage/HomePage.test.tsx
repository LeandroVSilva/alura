import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { getCurrentUser } from '../../services/auth'
import { clearAccessToken, getAccessToken, saveAccessToken } from '../../services/tokenStorage'
import { httpError } from '../../test/httpError'
import { HomePage } from './HomePage'

vi.mock('../../services/auth', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../services/auth')>()),
  getCurrentUser: vi.fn(),
}))

function renderPage() {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<p>Página de login</p>} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('HomePage', () => {
  afterEach(() => {
    vi.resetAllMocks()
    clearAccessToken()
  })

  it('sends visitors without a token to the login page', () => {
    renderPage()

    expect(screen.getByText('Página de login')).toBeInTheDocument()
    expect(getCurrentUser).not.toHaveBeenCalled()
  })

  it('greets the signed-in user', async () => {
    saveAccessToken('jwt', 900, false)
    vi.mocked(getCurrentUser).mockResolvedValue({
      id: '1',
      name: 'Ana Souza',
      email: 'ana@codeconnect.dev',
      _links: { self: { href: '/users/1' }, token: { href: '/auth/tokens' } },
    })
    renderPage()

    expect(await screen.findByRole('heading', { level: 1, name: 'Olá, Ana Souza!' })).toBeInTheDocument()
    expect(screen.getByText('ana@codeconnect.dev')).toBeInTheDocument()
  })

  it('goes to the login page when the API rejects the token', async () => {
    saveAccessToken('jwt', 900, false)
    vi.mocked(getCurrentUser).mockRejectedValue(httpError(401))
    renderPage()

    expect(await screen.findByText('Página de login')).toBeInTheDocument()
  })

  it('signs out', async () => {
    saveAccessToken('jwt', 900, false)
    vi.mocked(getCurrentUser).mockReturnValue(new Promise(() => {}))
    renderPage()

    await userEvent.click(screen.getByRole('button', { name: 'Sair' }))

    expect(getAccessToken()).toBeNull()
    expect(screen.getByText('Página de login')).toBeInTheDocument()
  })
})
