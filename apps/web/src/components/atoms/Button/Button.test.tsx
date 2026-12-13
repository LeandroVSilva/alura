import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expectNoA11yViolations } from '../../../test/a11y'
import { Button } from './Button'

describe('Button', () => {
  it('renders its label and handles clicks', async () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Publicar</Button>)

    await userEvent.click(screen.getByRole('button', { name: 'Publicar' }))

    expect(onClick).toHaveBeenCalledOnce()
  })

  it('renders an optional icon after the label', () => {
    render(<Button icon={<span data-testid="icon" />}>Login</Button>)

    expect(screen.getByRole('button', { name: 'Login' })).toContainElement(screen.getByTestId('icon'))
  })

  it('has no WCAG A/AA violations', async () => {
    const { container } = render(<Button icon={<span aria-hidden="true">→</span>}>Publicar</Button>)

    await expectNoA11yViolations(container)
  })
})
