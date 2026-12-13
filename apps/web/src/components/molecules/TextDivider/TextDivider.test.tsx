import { render, screen } from '@testing-library/react'
import { expectNoA11yViolations } from '../../../test/a11y'
import { TextDivider } from './TextDivider'

describe('TextDivider', () => {
  it('renders its text between two lines', () => {
    const { container } = render(<TextDivider>ou entre com outras contas</TextDivider>)

    expect(screen.getByText('ou entre com outras contas')).toBeInTheDocument()
    expect(container.querySelectorAll('[aria-hidden="true"]')).toHaveLength(2)
  })

  it('has no WCAG A/AA violations', async () => {
    const { container } = render(<TextDivider>ou entre com outras contas</TextDivider>)

    await expectNoA11yViolations(container)
  })
})
