import { screen } from '@testing-library/react'
import { renderWithRouter } from '../../../test/utils'
import { expectNoA11yViolations } from '../../../test/a11y'
import { AuthPrompt } from './AuthPrompt'

describe('AuthPrompt', () => {
  it('renders the question and a link to the target path', () => {
    renderWithRouter(<AuthPrompt question="Ainda não tem conta?" linkText="Crie seu cadastro!" to="/cadastro" />)

    expect(screen.getByText('Ainda não tem conta?')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Crie seu cadastro!' })).toHaveAttribute('href', '/cadastro')
  })

  it('renders the inline layout with the question beside the link', () => {
    renderWithRouter(<AuthPrompt layout="inline" question="Já tem conta?" linkText="Faça seu login!" to="/login" />)

    const question = screen.getByText('Já tem conta?')
    expect(question.parentElement).toHaveClass('sm:flex-row')
    expect(screen.getByRole('link', { name: 'Faça seu login!' })).toHaveAttribute('href', '/login')
  })

  it('has no WCAG A/AA violations', async () => {
    const { container } = renderWithRouter(<AuthPrompt question="Ainda não tem conta?" linkText="Crie seu cadastro!" to="/cadastro" />)

    await expectNoA11yViolations(container)
  })
})
