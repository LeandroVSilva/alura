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
    await userEvent.type(screen.getByLabelText('Senha'), 'segredo123')
    await userEvent.click(screen.getByRole('checkbox', { name: 'Lembrar-me' }))
    await userEvent.click(screen.getByRole('button', { name: 'Cadastrar' }))

    expect(onSubmit).toHaveBeenCalledWith({
      name: 'Ana Silva',
      email: 'ana@exemplo.com',
      password: 'segredo123',
      remember: true,
    })
  })

  it('asks for a password of at least 8 characters, as the API does', () => {
    render(<SignUpForm onSubmit={vi.fn()} />)

    expect(screen.getByLabelText('Senha')).toHaveAttribute('minlength', '8')
  })

  it('disables the button while submitting', () => {
    render(<SignUpForm onSubmit={vi.fn()} submitting />)

    expect(screen.getByRole('button', { name: 'Cadastrando…' })).toBeDisabled()
  })

  it('shows the error message', () => {
    render(<SignUpForm onSubmit={vi.fn()} error="Este email já está cadastrado." />)

    expect(screen.getByRole('alert')).toHaveTextContent('Este email já está cadastrado.')
  })

  it('has no WCAG A/AA violations', async () => {
    const { container } = render(<SignUpForm onSubmit={vi.fn()} error="Este email já está cadastrado." />)

    await expectNoA11yViolations(container)
  })
})
