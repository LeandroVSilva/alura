import { screen } from '@testing-library/react'
import { renderWithRouter } from '../../../test/utils'
import { expectNoA11yViolations } from '../../../test/a11y'
import { TextLink } from './TextLink'

describe('TextLink', () => {
  it('renders a router link to the given path', () => {
    renderWithRouter(<TextLink to="/cadastro">Crie seu cadastro!</TextLink>)

    expect(screen.getByRole('link', { name: 'Crie seu cadastro!' })).toHaveAttribute('href', '/cadastro')
  })

  it('has no WCAG A/AA violations', async () => {
    const { container } = renderWithRouter(<TextLink to="/cadastro">Crie seu cadastro!</TextLink>)

    await expectNoA11yViolations(container)
  })
})
