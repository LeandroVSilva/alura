import { useState, type FormEvent } from 'react'
import { Button } from '../../atoms/Button'
import { Icon } from '../../atoms/Icon'
import { CheckboxField } from '../../molecules/CheckboxField'
import { FormField } from '../../molecules/FormField'

export type SignUpFormData = {
  name: string
  email: string
  password: string
  remember: boolean
}

type SignUpFormProps = {
  onSubmit: (data: SignUpFormData) => void
  /** Disables the submit button while the request is in flight. */
  submitting?: boolean
  /** Message shown when the last submission failed. */
  error?: string
}

/** Mirrors the API's rule for `CreateUser.password`. */
const PASSWORD_MIN_LENGTH = 8

export function SignUpForm({ onSubmit, submitting = false, error }: SignUpFormProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return
    onSubmit({ name, email, password, remember })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" aria-busy={submitting}>
      <FormField
        label="Nome"
        name="name"
        autoComplete="name"
        placeholder="Nome completo"
        required
        maxLength={100}
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <FormField
        label="Email"
        type="email"
        name="email"
        autoComplete="email"
        placeholder="Digite seu email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <div className="flex flex-col gap-2">
        <FormField
          label="Senha"
          type="password"
          name="password"
          autoComplete="new-password"
          placeholder="******"
          required
          minLength={PASSWORD_MIN_LENGTH}
          maxLength={128}
          title={`A senha precisa ter pelo menos ${PASSWORD_MIN_LENGTH} caracteres.`}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        <CheckboxField
          label="Lembrar-me"
          name="remember"
          checked={remember}
          onChange={(event) => setRemember(event.target.checked)}
        />
      </div>
      {error && (
        <p role="alert" className="text-base text-offwhite">
          {error}
        </p>
      )}
      <Button type="submit" fullWidth icon={<Icon name="arrow-right" />} className="mt-4" disabled={submitting}>
        {submitting ? 'Cadastrando…' : 'Cadastrar'}
      </Button>
    </form>
  )
}
