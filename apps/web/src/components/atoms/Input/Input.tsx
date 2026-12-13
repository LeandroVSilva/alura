import type { InputHTMLAttributes } from 'react'

type InputProps = InputHTMLAttributes<HTMLInputElement>

export function Input({ className = '', type = 'text', ...props }: InputProps) {
  return (
    <input
      type={type}
      className={`w-full rounded bg-cinza-medio px-4 py-2 text-base text-cinza-escuro placeholder:text-cinza-escuro/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verde-destaque ${className}`}
      {...props}
    />
  )
}
