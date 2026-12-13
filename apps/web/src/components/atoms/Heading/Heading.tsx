import type { HTMLAttributes } from 'react'

type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  level?: 1 | 2
}

const styles = {
  1: 'text-title font-semibold',
  2: 'text-2xl font-semibold',
} as const

export function Heading({ level = 1, className = '', ...props }: HeadingProps) {
  const Tag = level === 1 ? 'h1' : 'h2'
  return <Tag className={`text-text ${styles[level]} ${className}`} {...props} />
}
