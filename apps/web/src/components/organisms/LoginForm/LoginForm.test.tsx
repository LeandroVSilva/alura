import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithRouter } from '../../../test/utils'
import { expectNoA11yViolations } from '../../../test/a11y'
import { LoginForm } from './LoginForm'

describe('LoginForm', () => {
  it('submits the typed credentials and the remember flag', async () => {
    const onSubmit = vi.fn()
    renderWithRouter(<LoginForm onSubmit={onSubmit} />)

    await userEvent.type(screen.getByLabelText('Email ou usuário'), 'usuario123')
    await userEvent.type(screen.getByLabelText('Senha'), 'segredo')
    await userEvent.click(screen.getByRole('checkbox', { name: 'Lembrar-me' }))
    await userEvent.click(screen.getByRole('button', { name: 'Login' }))

    expect(onSubmit).toHaveBeenCalledWith({ email: 'usuario123', password: 'segredo', remember: true })
  })

  it('links to the forgot password page', () => {
    renderWithRouter(<LoginForm onSubmit={vi.fn()} />)

    expect(screen.getByRole('link', { name: 'Esqueci a senha' })).toHaveAttribute('href', '/esqueci-a-senha')
  })

  it('has no WCAG A/AA violations', async () => {
    const { container } = renderWithRouter(<LoginForm onSubmit={vi.fn()} />)

    await expectNoA11yViolations(container)
  })
})
