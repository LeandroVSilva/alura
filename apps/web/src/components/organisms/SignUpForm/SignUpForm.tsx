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
}

export function SignUpForm({ onSubmit }: SignUpFormProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSubmit({ name, email, password, remember })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <FormField
        label="Nome"
        name="name"
        autoComplete="name"
        placeholder="Nome completo"
        required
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
      <Button type="submit" fullWidth icon={<Icon name="arrow-right" />} className="mt-4">
        Cadastrar
      </Button>
    </form>
  )
}
