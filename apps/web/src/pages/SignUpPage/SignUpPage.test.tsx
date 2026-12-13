import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithRouter } from '../../test/utils'
import { SignUpPage } from './SignUpPage'

describe('SignUpPage', () => {
  it('renders the sign-up form, social login and a link to the login page', () => {
    renderWithRouter(<SignUpPage />)

    expect(screen.getByRole('heading', { level: 1, name: 'Cadastro' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Cadastrar' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Github' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Faça seu login!' })).toHaveAttribute('href', '/login')
  })

  it('describes the page for search engines', () => {
    renderWithRouter(<SignUpPage />)

    // <meta> has no accessible role, so a direct DOM query is the only way to reach it
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute('content', expect.stringContaining('Code Connect'))
  })

  it('does not log personal data on submit', async () => {
    const info = vi.spyOn(console, 'info').mockImplementation(() => {})
    renderWithRouter(<SignUpPage />)

    await userEvent.type(screen.getByLabelText('Nome'), 'Ana Silva')
    await userEvent.type(screen.getByLabelText('Email'), 'ana@exemplo.com')
    await userEvent.type(screen.getByLabelText('Senha'), 'segredo')
    await userEvent.click(screen.getByRole('button', { name: 'Cadastrar' }))

    expect(info).toHaveBeenCalled()
    expect(JSON.stringify(info.mock.calls)).not.toMatch(/Ana Silva|ana@exemplo\.com|segredo/)
    info.mockRestore()
  })
})
