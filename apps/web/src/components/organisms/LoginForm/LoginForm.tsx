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
  /** Disables the submit button while the request is in flight. */
  submitting?: boolean
  /** Message shown when the last submission failed. */
  error?: string
}

export function LoginForm({
  onSubmit,
  forgotPasswordPath = '/esqueci-a-senha',
  submitting = false,
  error,
}: LoginFormProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return
    onSubmit({ email, password, remember })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" aria-busy={submitting}>
      <FormField
        label="Email"
        type="email"
        name="email"
        autoComplete="username"
        placeholder="Digite seu email"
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
      {error && (
        <p role="alert" className="text-base text-offwhite">
          {error}
        </p>
      )}
      <Button type="submit" fullWidth icon={<Icon name="arrow-right" />} className="mt-4" disabled={submitting}>
        {submitting ? 'Entrando…' : 'Login'}
      </Button>
    </form>
  )
}
