import type { ReactNode } from 'react'
import { TextLink } from '../../atoms/TextLink'

type AuthPromptProps = {
  question: string
  linkText: string
  to: string
  icon?: ReactNode
  /** `stacked`: centered question above the link (login). `inline`: question and link side by side (cadastro). */
  layout?: 'stacked' | 'inline'
}

const layouts = {
  stacked: { wrapper: 'flex flex-col items-center gap-2', question: 'text-body-sm' },
  inline: { wrapper: 'flex flex-col items-start gap-2 sm:flex-row sm:items-center', question: 'text-body' },
} as const

export function AuthPrompt({ question, linkText, to, icon, layout = 'stacked' }: AuthPromptProps) {
  const styles = layouts[layout]
  return (
    <div className={styles.wrapper}>
      <p className={`${styles.question} text-text`}>{question}</p>
      <TextLink to={to} variant="primary" className="inline-flex items-center gap-3">
        {linkText}
        {icon}
      </TextLink>
    </div>
  )
}
