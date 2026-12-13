import type { InputHTMLAttributes } from 'react'

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>

export function Checkbox({ className = '', ...props }: CheckboxProps) {
  return (
    <span className={`relative inline-flex size-6 shrink-0 ${className}`}>
      <input
        type="checkbox"
        className="peer size-6 cursor-pointer appearance-none rounded border-2 border-cinza-medio bg-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verde-destaque"
        {...props}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="pointer-events-none absolute inset-0 m-auto hidden size-4 text-verde-destaque peer-checked:block"
        fill="none"
        stroke="currentColor"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 12.5l5 5L20 6.5" />
      </svg>
    </span>
  )
}
