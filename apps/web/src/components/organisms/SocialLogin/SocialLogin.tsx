import { SocialLoginButton } from '../../molecules/SocialLoginButton'
import { TextDivider } from '../../molecules/TextDivider'

export type SocialProvider = 'github' | 'gmail'

const providers: { id: SocialProvider; label: string; iconSrc: string }[] = [
  { id: 'github', label: 'Github', iconSrc: '/github.png' },
  { id: 'gmail', label: 'Gmail', iconSrc: '/gmail.png' },
]

type SocialLoginProps = {
  onProviderClick: (provider: SocialProvider) => void
  title?: string
}

export function SocialLogin({ onProviderClick, title = 'ou entre com outras contas' }: SocialLoginProps) {
  return (
    <section aria-label={title} className="flex flex-col gap-2">
      <TextDivider>{title}</TextDivider>
      <div className="flex justify-center gap-6">
        {providers.map((provider) => (
          <SocialLoginButton
            key={provider.id}
            iconSrc={provider.iconSrc}
            label={provider.label}
            onClick={() => onProviderClick(provider.id)}
          />
        ))}
      </div>
    </section>
  )
}
