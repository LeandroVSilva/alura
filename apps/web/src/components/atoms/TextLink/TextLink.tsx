import { Link, type LinkProps } from 'react-router'

type TextLinkProps = LinkProps & {
  variant?: 'underline' | 'primary'
}

const variants = {
  underline: 'text-body-sm text-text underline underline-offset-4 hover:text-primary',
  primary: 'text-body text-primary hover:underline underline-offset-4',
} as const

export function TextLink({ variant = 'underline', className = '', ...props }: TextLinkProps) {
  return (
    <Link
      className={`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${variants[variant]} ${className}`}
      {...props}
    />
  )
}
