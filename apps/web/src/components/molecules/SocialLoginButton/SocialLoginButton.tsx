import type { ButtonHTMLAttributes } from 'react'

type SocialLoginButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  iconSrc: string
  label: string
}

/**
 * The icon is rendered in a square cropped from the top, so images that
 * carry their own caption (e.g. gmail.png) show only the logo; the label
 * always comes from the `label` prop.
 */
export function SocialLoginButton({ iconSrc, label, className = '', type = 'button', ...props }: SocialLoginButtonProps) {
  return (
    <button
      type={type}
      className={`flex cursor-pointer flex-col items-center gap-1 rounded p-1 text-xs text-offwhite hover:text-verde-destaque focus-visible:outline-2 focus-visible:outline-verde-destaque ${className}`}
      {...props}
    >
      <img src={iconSrc} alt="" width={32} height={32} className="size-8 object-cover object-top" />
      {label}
    </button>
  )
}
