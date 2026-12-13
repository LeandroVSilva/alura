import { Icon } from '../../components/atoms/Icon'
import { AuthPrompt } from '../../components/molecules/AuthPrompt'
import { LoginForm, type LoginFormData } from '../../components/organisms/LoginForm'
import { SocialLogin, type SocialProvider } from '../../components/organisms/SocialLogin'
import { AuthLayout } from '../../components/templates/AuthLayout'

export function LoginPage() {
  // TODO: integrar com a API de autenticação
  // Logs no personal data (email, password) until the API exists.
  function handleLogin(data: LoginFormData) {
    console.info('login', { remember: data.remember })
  }

  // TODO: integrar com o OAuth do provedor
  function handleSocialLogin(provider: SocialProvider) {
    console.info('social login', provider)
  }

  return (
    <>
      <title>Login | Code Connect</title>
      <AuthLayout
        bannerSrc="/banner-login.png"
        bannerAlt="Pessoa desenvolvedora sorrindo em frente ao computador"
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
        <LoginForm onSubmit={handleLogin} />
        <SocialLogin onProviderClick={handleSocialLogin} />
      </AuthLayout>
    </>
  )
}
