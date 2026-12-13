import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expectNoA11yViolations } from '../../../test/a11y'
import { CheckboxField } from './CheckboxField'

describe('CheckboxField', () => {
  it('toggles when the label is clicked', async () => {
    render(<CheckboxField label="Lembrar-me" />)

    await userEvent.click(screen.getByText('Lembrar-me'))

    expect(screen.getByRole('checkbox', { name: 'Lembrar-me' })).toBeChecked()
  })

  it('has no WCAG A/AA violations', async () => {
    const { container } = render(<CheckboxField label="Lembrar-me" />)

    await expectNoA11yViolations(container)
  })
})
