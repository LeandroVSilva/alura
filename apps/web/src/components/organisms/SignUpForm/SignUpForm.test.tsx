import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expectNoA11yViolations } from '../../../test/a11y'
import { SignUpForm } from './SignUpForm'

describe('SignUpForm', () => {
  it('submits the typed data and the remember flag', async () => {
    const onSubmit = vi.fn()
    render(<SignUpForm onSubmit={onSubmit} />)

    await userEvent.type(screen.getByLabelText('Nome'), 'Ana Silva')
    await userEvent.type(screen.getByLabelText('Email'), 'ana@exemplo.com')
    await userEvent.type(screen.getByLabelText('Senha'), 'segredo')
    await userEvent.click(screen.getByRole('checkbox', { name: 'Lembrar-me' }))
    await userEvent.click(screen.getByRole('button', { name: 'Cadastrar' }))

    expect(onSubmit).toHaveBeenCalledWith({
      name: 'Ana Silva',
      email: 'ana@exemplo.com',
      password: 'segredo',
      remember: true,
    })
  })

  it('has no WCAG A/AA violations', async () => {
    const { container } = render(<SignUpForm onSubmit={vi.fn()} />)

    await expectNoA11yViolations(container)
  })
})
