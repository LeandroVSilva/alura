import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expectNoA11yViolations } from '../../../test/a11y'
import { Input } from './Input'

describe('Input', () => {
  it('renders a text input that accepts typing', async () => {
    render(<Input aria-label="Email" placeholder="usuario123" />)

    const input = screen.getByRole('textbox', { name: 'Email' })
    await userEvent.type(input, 'ana')

    expect(input).toHaveAttribute('type', 'text')
    expect(input).toHaveAttribute('placeholder', 'usuario123')
    expect(input).toHaveValue('ana')
  })

  it('has no WCAG A/AA violations', async () => {
    const { container } = render(<Input aria-label="Email" placeholder="usuario123" />)

    await expectNoA11yViolations(container)
  })
})
