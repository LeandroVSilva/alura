import { screen } from '@testing-library/react'
import { renderWithRouter } from '../../../test/utils'
import { AuthPrompt } from './AuthPrompt'

describe('AuthPrompt', () => {
  it('renders the question and a link to the target path', () => {
    renderWithRouter(<AuthPrompt question="Ainda não tem conta?" linkText="Crie seu cadastro!" to="/cadastro" />)

    expect(screen.getByText('Ainda não tem conta?')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Crie seu cadastro!' })).toHaveAttribute('href', '/cadastro')
  })
})
