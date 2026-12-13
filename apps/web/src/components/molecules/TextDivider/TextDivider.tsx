import type { ReactNode } from 'react'

type TextDividerProps = {
  children: ReactNode
  className?: string
}

export function TextDivider({ children, className = '' }: TextDividerProps) {
  return (
    <div className={`flex items-center gap-4 text-base text-offwhite ${className}`}>
      <span aria-hidden="true" className="h-px flex-1 bg-offwhite" />
      <span className="shrink-0">{children}</span>
      <span aria-hidden="true" className="h-px flex-1 bg-offwhite" />
    </div>
  )
}
