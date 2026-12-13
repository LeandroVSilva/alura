import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expectNoA11yViolations } from '../../../test/a11y'
import { SocialLogin } from './SocialLogin'

describe('SocialLogin', () => {
  it('reports which provider was chosen', async () => {
    const onProviderClick = vi.fn()
    render(<SocialLogin onProviderClick={onProviderClick} />)

    await userEvent.click(screen.getByRole('button', { name: 'Github' }))
    await userEvent.click(screen.getByRole('button', { name: 'Gmail' }))

    expect(onProviderClick).toHaveBeenNthCalledWith(1, 'github')
    expect(onProviderClick).toHaveBeenNthCalledWith(2, 'gmail')
  })

  it('has no WCAG A/AA violations', async () => {
    const { container } = render(<SocialLogin onProviderClick={vi.fn()} />)

    await expectNoA11yViolations(container)
  })
})
