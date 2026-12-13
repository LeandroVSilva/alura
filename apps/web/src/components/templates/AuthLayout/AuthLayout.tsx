import type { ReactNode } from 'react'
import { Heading } from '../../atoms/Heading'

type AuthLayoutProps = {
  bannerSrc: string
  bannerAlt: string
  title: string
  subtitle: string
  children: ReactNode
  footer?: ReactNode
}

/** Shared layout for the authentication pages (login, cadastro). */
export function AuthLayout({ bannerSrc, bannerAlt, title, subtitle, children, footer }: AuthLayoutProps) {
  return (
    <main className="flex min-h-screen items-center justify-center p-4 md:p-8">
      <div className="flex w-full max-w-[1000px] gap-16 rounded-4xl bg-surface px-6 py-10 md:px-20 md:py-14">
        <img
          src={bannerSrc}
          alt={bannerAlt}
          className="hidden w-[407px] shrink-0 self-start object-cover lg:block"
        />
        <div className="flex w-full flex-col gap-10">
          <header className="flex flex-col gap-6">
            <Heading level={1}>{title}</Heading>
            <p className="text-2xl text-text">{subtitle}</p>
          </header>
          {children}
          {footer}
        </div>
      </div>
    </main>
  )
}
