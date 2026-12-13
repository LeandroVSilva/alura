import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expectNoA11yViolations } from '../../../test/a11y'
import { Checkbox } from './Checkbox'

describe('Checkbox', () => {
  it('renders a checkbox that toggles on click', async () => {
    const onChange = vi.fn()
    render(<Checkbox aria-label="Lembrar-me" onChange={onChange} />)

    const checkbox = screen.getByRole('checkbox', { name: 'Lembrar-me' })
    await userEvent.click(checkbox)

    expect(checkbox).toBeChecked()
    expect(onChange).toHaveBeenCalledOnce()
  })

  it('has no WCAG A/AA violations', async () => {
    const { container } = render(<Checkbox aria-label="Lembrar-me" />)

    await expectNoA11yViolations(container)
  })
})
