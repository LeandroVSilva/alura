import { Link, type LinkProps } from 'react-router'

type TextLinkProps = LinkProps & {
  variant?: 'underline' | 'primary'
}

const variants = {
  underline: 'text-base text-offwhite underline underline-offset-4 hover:text-verde-destaque',
  primary: 'text-lg text-verde-destaque hover:underline underline-offset-4',
} as const

export function TextLink({ variant = 'underline', className = '', ...props }: TextLinkProps) {
  return (
    <Link
      className={`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verde-destaque ${variants[variant]} ${className}`}
      {...props}
    />
  )
}
