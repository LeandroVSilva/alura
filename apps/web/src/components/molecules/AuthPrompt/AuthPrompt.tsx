import type { ReactNode } from 'react'
import { TextLink } from '../../atoms/TextLink'

type AuthPromptProps = {
  question: string
  linkText: string
  to: string
  icon?: ReactNode
}

export function AuthPrompt({ question, linkText, to, icon }: AuthPromptProps) {
  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-lg text-text">{question}</p>
      <TextLink to={to} variant="primary" className="inline-flex items-center gap-3">
        {linkText}
        {icon}
      </TextLink>
    </div>
  )
}
