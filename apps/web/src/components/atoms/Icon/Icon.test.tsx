import { render } from '@testing-library/react'
import { expectNoA11yViolations } from '../../../test/a11y'
import { Icon } from './Icon'

describe('Icon', () => {
  it('renders a decorative svg hidden from assistive technology', () => {
    const { container } = render(<Icon name="arrow-right" />)

    const svg = container.querySelector('svg')
    expect(svg).toBeInTheDocument()
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg?.querySelector('path')).toHaveAttribute('d', 'M5 12h14M13 6l6 6-6 6')
  })

  it('renders filled icons with currentColor', () => {
    const { container } = render(<Icon name="login" />)

    expect(container.querySelector('svg')).toHaveAttribute('fill', 'currentColor')
  })

  it('has no WCAG A/AA violations', async () => {
    const { container } = render(<Icon name="arrow-right" />)

    await expectNoA11yViolations(container)
  })
})
