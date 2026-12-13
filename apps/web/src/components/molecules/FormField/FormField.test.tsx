import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expectNoA11yViolations } from '../../../test/a11y'
import { FormField } from './FormField'

describe('FormField', () => {
  it('associates the label with the input', async () => {
    render(<FormField label="Senha" type="password" />)

    const input = screen.getByLabelText('Senha')
    await userEvent.type(input, 'segredo')

    expect(input).toHaveAttribute('type', 'password')
    expect(input).toHaveValue('segredo')
  })

  it('has no WCAG A/AA violations', async () => {
    const { container } = render(<FormField label="Senha" type="password" />)

    await expectNoA11yViolations(container)
  })
})
