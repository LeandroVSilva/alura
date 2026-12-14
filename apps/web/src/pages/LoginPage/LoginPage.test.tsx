import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { signIn } from '../../services/auth'
import { httpError } from '../../test/httpError'
import { LoginPage } from './LoginPage'

vi.mock('../../services/auth')

function renderPage() {
  return render(
    <MemoryRouter initialEntries={['/login']}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<p>Página inicial</p>} />
      </Routes>
    </MemoryRouter>,
  )
}

async function submit(email = 'ana@exemplo.com', password = 'segredo') {
  await userEvent.type(screen.getByLabelText('Email'), email)
  await userEvent.type(screen.getByLabelText('Senha'), password)
  await userEvent.click(screen.getByRole('button', { name: 'Login' }))
}

describe('LoginPage', () => {
  afterEach(() => vi.resetAllMocks())

  it('renders the login form, social login and a link to the sign-up page', () => {
    renderPage()

    expect(screen.getByRole('heading', { level: 1, name: 'Login' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Login' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Github' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Crie seu cadastro!' })).toHaveAttribute('href', '/cadastro')
  })

  it('describes the page for search engines', () => {
    renderPage()

    // <meta> has no accessible role, so a direct DOM query is the only way to reach it
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute('content', expect.stringContaining('Code Connect'))
  })

  it('signs in and goes to the home page', async () => {
    vi.mocked(signIn).mockResolvedValue({
      accessToken: 'jwt',
      tokenType: 'Bearer',
      expiresIn: 900,
      _links: { me: { href: '/users/me' } },
    })
    renderPage()

    await submit()

    expect(signIn).toHaveBeenCalledWith({ email: 'ana@exemplo.com', password: 'segredo' }, false)
    expect(await screen.findByText('Página inicial')).toBeInTheDocument()
  })

  it('tells the user when the credentials are wrong', async () => {
    vi.mocked(signIn).mockRejectedValue(httpError(401))
    renderPage()

    await submit()

    expect(await screen.findByRole('alert')).toHaveTextContent('Email ou senha inválidos.')
    expect(screen.getByRole('button', { name: 'Login' })).toBeEnabled()
  })
})
