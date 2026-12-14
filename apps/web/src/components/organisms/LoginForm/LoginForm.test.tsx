import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithRouter } from '../../../test/utils'
import { expectNoA11yViolations } from '../../../test/a11y'
import { LoginForm } from './LoginForm'

describe('LoginForm', () => {
  it('submits the typed credentials and the remember flag', async () => {
    const onSubmit = vi.fn()
    renderWithRouter(<LoginForm onSubmit={onSubmit} />)

    await userEvent.type(screen.getByLabelText('Email'), 'ana@exemplo.com')
    await userEvent.type(screen.getByLabelText('Senha'), 'segredo')
    await userEvent.click(screen.getByRole('checkbox', { name: 'Lembrar-me' }))
    await userEvent.click(screen.getByRole('button', { name: 'Login' }))

    expect(onSubmit).toHaveBeenCalledWith({ email: 'ana@exemplo.com', password: 'segredo', remember: true })
  })

  it('links to the forgot password page', () => {
    renderWithRouter(<LoginForm onSubmit={vi.fn()} />)

    expect(screen.getByRole('link', { name: 'Esqueci a senha' })).toHaveAttribute('href', '/esqueci-a-senha')
  })

  it('disables the button while submitting', () => {
    renderWithRouter(<LoginForm onSubmit={vi.fn()} submitting />)

    expect(screen.getByRole('button', { name: 'Entrando…' })).toBeDisabled()
  })

  it('shows the error message', () => {
    renderWithRouter(<LoginForm onSubmit={vi.fn()} error="Email ou senha inválidos." />)

    expect(screen.getByRole('alert')).toHaveTextContent('Email ou senha inválidos.')
  })

  it('has no WCAG A/AA violations', async () => {
    const { container } = renderWithRouter(<LoginForm onSubmit={vi.fn()} error="Email ou senha inválidos." />)

    await expectNoA11yViolations(container)
  })
})
