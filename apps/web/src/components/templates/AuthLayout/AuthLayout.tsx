import type { ReactNode } from 'react'
import { Heading } from '../../atoms/Heading'

type AuthLayoutProps = {
  bannerSrc: string
  bannerAlt: string
  /** Intrinsic size of the banner image, to reserve its space before it loads. */
  bannerWidth: number
  bannerHeight: number
  title: string
  subtitle: string
  children: ReactNode
  footer?: ReactNode
}

/** Shared layout for the authentication pages (login, cadastro). */
export function AuthLayout({
  bannerSrc,
  bannerAlt,
  bannerWidth,
  bannerHeight,
  title,
  subtitle,
  children,
  footer,
}: AuthLayoutProps) {
  return (
    <main className="relative flex min-h-screen items-center justify-center p-4 md:p-8">
      {/*
        Decorative Code Connect symbols (opacity is baked into the SVG). Only this
        wrapper clips, so overflowing page content still scrolls instead of being cut.
      */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden select-none">
        <img
          src="/symbol.svg"
          alt=""
          width={407}
          height={486}
          className="absolute -top-2 left-[7%] h-auto w-48 md:w-[407px]"
        />
        <img
          src="/symbol.svg"
          alt=""
          width={407}
          height={486}
          className="absolute right-[7%] bottom-0 h-auto w-48 md:w-[407px]"
        />
      </div>

      <div className="relative flex w-full max-w-[996px] flex-col gap-8 rounded-4xl border border-grafite bg-cinza-escuro px-6 py-6 sm:px-16 sm:py-10 lg:flex-row lg:justify-between lg:gap-16 lg:px-[78px] lg:py-14">
        <img
          src={bannerSrc}
          alt={bannerAlt}
          width={bannerWidth}
          height={bannerHeight}
          fetchPriority="high"
          className="aspect-[5/6] h-auto w-full object-cover object-bottom sm:aspect-[7/6] lg:aspect-auto lg:w-[407px] lg:shrink-0 lg:self-start"
        />
        <div className="flex w-full flex-col gap-6 lg:max-w-[346px]">
          <div className="flex flex-col gap-8">
            <header className="flex flex-col gap-6">
              <Heading level={1}>{title}</Heading>
              <p className="text-2xl text-offwhite">{subtitle}</p>
            </header>
            {children}
          </div>
          {footer}
        </div>
      </div>
    </main>
  )
}
