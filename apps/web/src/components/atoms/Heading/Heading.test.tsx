import { render, screen } from '@testing-library/react'
import { expectNoA11yViolations } from '../../../test/a11y'
import { Heading } from './Heading'

describe('Heading', () => {
  it('renders the requested heading level', () => {
    render(
      <>
        <Heading>Login</Heading>
        <Heading level={2}>Seção</Heading>
      </>,
    )

    expect(screen.getByRole('heading', { level: 1, name: 'Login' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Seção' })).toBeInTheDocument()
  })

  it('has no WCAG A/AA violations', async () => {
    const { container } = render(<>
        <Heading>Login</Heading>
        <Heading level={2}>Seção</Heading>
      </>)

    await expectNoA11yViolations(container)
  })
})
