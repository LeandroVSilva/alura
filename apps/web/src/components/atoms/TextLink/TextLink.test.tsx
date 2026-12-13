import { screen } from '@testing-library/react'
import { renderWithRouter } from '../../../test/utils'
import { TextLink } from './TextLink'

describe('TextLink', () => {
  it('renders a router link to the given path', () => {
    renderWithRouter(<TextLink to="/cadastro">Crie seu cadastro!</TextLink>)

    expect(screen.getByRole('link', { name: 'Crie seu cadastro!' })).toHaveAttribute('href', '/cadastro')
  })
})
