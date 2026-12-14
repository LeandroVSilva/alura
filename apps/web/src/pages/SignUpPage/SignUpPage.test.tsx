import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { signIn, signUp } from '../../services/auth'
import { httpError } from '../../test/httpError'
import { SignUpPage } from './SignUpPage'

vi.mock('../../services/auth')

function renderPage() {
  return render(
    <MemoryRouter initialEntries={['/cadastro']}>
      <Routes>
        <Route path="/cadastro" element={<SignUpPage />} />
        <Route path="/login" element={<p>Página de login</p>} />
        <Route path="/" element={<p>Página inicial</p>} />
      </Routes>
    </MemoryRouter>,
  )
}

async function submit() {
  await userEvent.type(screen.getByLabelText('Nome'), 'Ana Silva')
  await userEvent.type(screen.getByLabelText('Email'), 'ana@exemplo.com')
  await userEvent.type(screen.getByLabelText('Senha'), 'segredo123')
  await userEvent.click(screen.getByRole('button', { name: 'Cadastrar' }))
}

describe('SignUpPage', () => {
  afterEach(() => vi.resetAllMocks())

  it('renders the sign-up form, social login and a link to the login page', () => {
    renderPage()

    expect(screen.getByRole('heading', { level: 1, name: 'Cadastro' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Cadastrar' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Github' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Faça seu login!' })).toHaveAttribute('href', '/login')
  })

  it('describes the page for search engines', () => {
    renderPage()

    // <meta> has no accessible role, so a direct DOM query is the only way to reach it
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute('content', expect.stringContaining('Code Connect'))
  })

  it('creates the account, signs in and goes to the home page', async () => {
    renderPage()

    await submit()

    expect(signUp).toHaveBeenCalledWith({ name: 'Ana Silva', email: 'ana@exemplo.com', password: 'segredo123' })
    expect(signIn).toHaveBeenCalledWith({ email: 'ana@exemplo.com', password: 'segredo123' }, false)
    expect(await screen.findByText('Página inicial')).toBeInTheDocument()
  })

  it('tells the user when the email is already registered', async () => {
    vi.mocked(signUp).mockRejectedValue(httpError(409))
    renderPage()

    await submit()

    expect(await screen.findByRole('alert')).toHaveTextContent('Este email já está cadastrado.')
    expect(signIn).not.toHaveBeenCalled()
  })

  it('sends the user to the login page if signing in after sign-up fails', async () => {
    vi.mocked(signIn).mockRejectedValue(httpError(500))
    renderPage()

    await submit()

    expect(await screen.findByText('Página de login')).toBeInTheDocument()
  })
})
