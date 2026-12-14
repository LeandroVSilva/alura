import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Icon } from '../../components/atoms/Icon'
import { AuthPrompt } from '../../components/molecules/AuthPrompt'
import { SignUpForm, type SignUpFormData } from '../../components/organisms/SignUpForm'
import { SocialLogin, type SocialProvider } from '../../components/organisms/SocialLogin'
import { AuthLayout } from '../../components/templates/AuthLayout'
import { signIn, signUp } from '../../services/auth'
import { getErrorMessage } from '../../services/errors'

export function SignUpPage() {
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string>()

  async function handleSignUp({ name, email, password, remember }: SignUpFormData) {
    setSubmitting(true)
    setError(undefined)
    try {
      await signUp({ name, email, password })
    } catch (err) {
      setError(
        getErrorMessage(err, {
          400: 'Confira os dados: informe nome, um email válido e uma senha com pelo menos 8 caracteres.',
          409: 'Este email já está cadastrado. Faça login ou use outro email.',
        }),
      )
      setSubmitting(false)
      return
    }

    // The account exists now: sign in right away so the user lands logged in.
    try {
      await signIn({ email, password }, remember)
      navigate('/', { replace: true })
    } catch {
      navigate('/login', { replace: true })
    }
  }

  // TODO: integrar com o OAuth do provedor
  function handleSocialLogin(provider: SocialProvider) {
    console.info('social login', provider)
  }

  return (
    <>
      <title>Cadastro | Code Connect</title>
      <meta
        name="description"
        content="Crie sua conta na Code Connect e comece a compartilhar seus projetos com a comunidade dev."
      />
      <AuthLayout
        bannerSrc="/banner-cadastro.webp"
        bannerAlt="Pessoa desenvolvedora de perfil olhando para o computador, cercada por telas holográficas"
        bannerWidth={407}
        bannerHeight={675}
        title="Cadastro"
        subtitle="Olá! Preencha seus dados."
        footer={
          <AuthPrompt
            layout="inline"
            question="Já tem conta?"
            linkText="Faça seu login!"
            to="/login"
            icon={<Icon name="login" />}
          />
        }
      >
        <SignUpForm onSubmit={handleSignUp} submitting={submitting} error={error} />
        <SocialLogin onProviderClick={handleSocialLogin} />
      </AuthLayout>
    </>
  )
}
