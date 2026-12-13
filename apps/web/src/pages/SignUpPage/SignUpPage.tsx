import { Icon } from '../../components/atoms/Icon'
import { AuthPrompt } from '../../components/molecules/AuthPrompt'
import { SignUpForm, type SignUpFormData } from '../../components/organisms/SignUpForm'
import { SocialLogin, type SocialProvider } from '../../components/organisms/SocialLogin'
import { AuthLayout } from '../../components/templates/AuthLayout'

export function SignUpPage() {
  // TODO: integrar com a API de cadastro
  // Logs no personal data (name, email, password) until the API exists.
  function handleSignUp(data: SignUpFormData) {
    console.info('sign up', { remember: data.remember })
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
        <SignUpForm onSubmit={handleSignUp} />
        <SocialLogin onProviderClick={handleSocialLogin} />
      </AuthLayout>
    </>
  )
}
