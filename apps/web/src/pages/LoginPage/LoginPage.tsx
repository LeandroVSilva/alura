import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Icon } from '../../components/atoms/Icon'
import { AuthPrompt } from '../../components/molecules/AuthPrompt'
import { LoginForm, type LoginFormData } from '../../components/organisms/LoginForm'
import { SocialLogin, type SocialProvider } from '../../components/organisms/SocialLogin'
import { AuthLayout } from '../../components/templates/AuthLayout'
import { signIn } from '../../services/auth'
import { getErrorMessage } from '../../services/errors'

export function LoginPage() {
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string>()

  async function handleLogin({ email, password, remember }: LoginFormData) {
    setSubmitting(true)
    setError(undefined)
    try {
      await signIn({ email, password }, remember)
      navigate('/', { replace: true })
    } catch (err) {
      setError(
        getErrorMessage(err, {
          400: 'Informe um email válido e a senha.',
          401: 'Email ou senha inválidos.',
        }),
      )
      setSubmitting(false)
    }
  }

  // TODO: integrar com o OAuth do provedor
  function handleSocialLogin(provider: SocialProvider) {
    console.info('social login', provider)
  }

  return (
    <>
      <title>Login | Code Connect</title>
      <meta
        name="description"
        content="Entre na Code Connect, a comunidade para pessoas desenvolvedoras compartilharem projetos e trocarem conhecimento."
      />
      <AuthLayout
        bannerSrc="/banner-login.webp"
        bannerAlt="Pessoa desenvolvedora sorrindo em frente ao computador"
        bannerWidth={407}
        bannerHeight={636}
        title="Login"
        subtitle="Boas-vindas! Faça seu login."
        footer={
          <AuthPrompt
            question="Ainda não tem conta?"
            linkText="Crie seu cadastro!"
            to="/cadastro"
            icon={<Icon name="clipboard" />}
          />
        }
      >
        <LoginForm onSubmit={handleLogin} submitting={submitting} error={error} />
        <SocialLogin onProviderClick={handleSocialLogin} />
      </AuthLayout>
    </>
  )
}
