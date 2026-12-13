import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithRouter } from '../../test/utils'
import { LoginPage } from './LoginPage'

describe('LoginPage', () => {
  it('renders the login form, social login and a link to the sign-up page', () => {
    renderWithRouter(<LoginPage />)

    expect(screen.getByRole('heading', { level: 1, name: 'Login' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Login' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Github' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Crie seu cadastro!' })).toHaveAttribute('href', '/cadastro')
  })

  it('describes the page for search engines', () => {
    renderWithRouter(<LoginPage />)

    // <meta> has no accessible role, so a direct DOM query is the only way to reach it
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute('content', expect.stringContaining('Code Connect'))
  })

  it('does not log personal data on submit', async () => {
    const info = vi.spyOn(console, 'info').mockImplementation(() => {})
    renderWithRouter(<LoginPage />)

    await userEvent.type(screen.getByLabelText('Email ou usuário'), 'usuario123')
    await userEvent.type(screen.getByLabelText('Senha'), 'segredo')
    await userEvent.click(screen.getByRole('button', { name: 'Login' }))

    expect(info).toHaveBeenCalled()
    expect(JSON.stringify(info.mock.calls)).not.toMatch(/usuario123|segredo/)
    info.mockRestore()
  })
})
