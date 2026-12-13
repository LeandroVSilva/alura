import { render, screen } from '@testing-library/react'
import { expectNoA11yViolations } from '../../../test/a11y'
import { AuthLayout } from './AuthLayout'

describe('AuthLayout', () => {
  it('renders banner, texts, content and footer', () => {
    render(
      <AuthLayout
        bannerSrc="/banner.png"
        bannerAlt="Banner"
        bannerWidth={407}
        bannerHeight={636}
        title="Cadastro"
        subtitle="Olá! Preencha seus dados."
        footer={<p>rodapé</p>}
      >
        <p>formulário</p>
      </AuthLayout>,
    )

    expect(screen.getByRole('img', { name: 'Banner' })).toHaveAttribute('src', '/banner.png')
    expect(screen.getByRole('img', { name: 'Banner' })).toHaveAttribute('width', '407')
    expect(screen.getByRole('img', { name: 'Banner' })).toHaveAttribute('height', '636')
    expect(screen.getByRole('heading', { level: 1, name: 'Cadastro' })).toBeInTheDocument()
    expect(screen.getByText('Olá! Preencha seus dados.')).toBeInTheDocument()
    expect(screen.getByText('formulário')).toBeInTheDocument()
    expect(screen.getByText('rodapé')).toBeInTheDocument()
  })

  it('has no WCAG A/AA violations', async () => {
    const { container } = render(<AuthLayout bannerSrc="/banner.png" bannerAlt="Banner" bannerWidth={407} bannerHeight={636} title="Cadastro" subtitle="Olá! Preencha seus dados.">
        <p>formulário</p>
      </AuthLayout>)

    await expectNoA11yViolations(container)
  })
})
