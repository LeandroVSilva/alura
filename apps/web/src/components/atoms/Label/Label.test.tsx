import { render, screen } from '@testing-library/react'
import { expectNoA11yViolations } from '../../../test/a11y'
import { Label } from './Label'

describe('Label', () => {
  it('labels the associated control', () => {
    render(
      <>
        <Label htmlFor="email">Email</Label>
        <input id="email" />
      </>,
    )

    expect(screen.getByLabelText('Email')).toHaveAttribute('id', 'email')
  })

  it('has no WCAG A/AA violations', async () => {
    const { container } = render(<>
        <Label htmlFor="email">Email</Label>
        <input id="email" />
      </>)

    await expectNoA11yViolations(container)
  })
})
