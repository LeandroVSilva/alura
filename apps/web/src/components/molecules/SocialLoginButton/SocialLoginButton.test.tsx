import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expectNoA11yViolations } from '../../../test/a11y'
import { SocialLoginButton } from './SocialLoginButton'

describe('SocialLoginButton', () => {
  it('renders the icon and label and handles clicks', async () => {
    const onClick = vi.fn()
    const { container } = render(<SocialLoginButton iconSrc="/github.png" label="Github" onClick={onClick} />)

    const button = screen.getByRole('button', { name: 'Github' })
    await userEvent.click(button)

    expect(container.querySelector('img')).toHaveAttribute('src', '/github.png')
    expect(button).toHaveAttribute('type', 'button')
    expect(onClick).toHaveBeenCalledOnce()
  })

  it('has no WCAG A/AA violations', async () => {
    const { container } = render(<SocialLoginButton iconSrc="/github.png" label="Github" />)

    await expectNoA11yViolations(container)
  })
})
