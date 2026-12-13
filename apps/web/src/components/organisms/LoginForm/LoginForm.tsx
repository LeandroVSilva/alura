import { useState, type FormEvent } from 'react'
import { Button } from '../../atoms/Button'
import { Icon } from '../../atoms/Icon'
import { TextLink } from '../../atoms/TextLink'
import { CheckboxField } from '../../molecules/CheckboxField'
import { FormField } from '../../molecules/FormField'

export type LoginFormData = {
  email: string
  password: string
  remember: boolean
}

type LoginFormProps = {
  onSubmit: (data: LoginFormData) => void
  forgotPasswordPath?: string
}

export function LoginForm({ onSubmit, forgotPasswordPath = '/esqueci-a-senha' }: LoginFormProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSubmit({ email, password, remember })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <FormField
        label="Email ou usuário"
        name="email"
        autoComplete="username"
        placeholder="usuario123"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <FormField
        label="Senha"
        type="password"
        name="password"
        autoComplete="current-password"
        placeholder="******"
        required
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <CheckboxField
          label="Lembrar-me"
          name="remember"
          checked={remember}
          onChange={(event) => setRemember(event.target.checked)}
        />
        <TextLink to={forgotPasswordPath}>Esqueci a senha</TextLink>
      </div>
      <Button type="submit" fullWidth icon={<Icon name="arrow-right" />} className="mt-6">
        Login
      </Button>
    </form>
  )
}
