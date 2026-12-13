import { render, screen } from '@testing-library/react'
import { AuthLayout } from './AuthLayout'

describe('AuthLayout', () => {
  it('renders banner, texts, content and footer', () => {
    render(
      <AuthLayout
        bannerSrc="/banner.png"
        bannerAlt="Banner"
        title="Cadastro"
        subtitle="Olá! Preencha seus dados."
        footer={<p>rodapé</p>}
      >
        <p>formulário</p>
      </AuthLayout>,
    )

    expect(screen.getByRole('img', { name: 'Banner' })).toHaveAttribute('src', '/banner.png')
    expect(screen.getByRole('heading', { level: 1, name: 'Cadastro' })).toBeInTheDocument()
    expect(screen.getByText('Olá! Preencha seus dados.')).toBeInTheDocument()
    expect(screen.getByText('formulário')).toBeInTheDocument()
    expect(screen.getByText('rodapé')).toBeInTheDocument()
  })
})
