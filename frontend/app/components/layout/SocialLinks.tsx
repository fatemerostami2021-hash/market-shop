'use client'
import { FaTelegramPlane } from 'react-icons/fa'
import { IoLogoInstagram, IoLogoLinkedin, IoLogoWhatsapp } from 'react-icons/io5'
import { SITE } from '../../../src/data/site'
import { useLocale } from '../LocaleProvider'

export default function SocialLinks({ className = '' }: { className?: string }) {
  const { t } = useLocale()
  const items = [
    { href: SITE.social.telegram, label: t.social.telegram, Icon: FaTelegramPlane },
    { href: SITE.social.instagram, label: t.social.instagram, Icon: IoLogoInstagram },
    { href: SITE.social.linkedin, label: t.social.linkedin, Icon: IoLogoLinkedin },
    { href: SITE.social.whatsapp, label: t.social.whatsapp, Icon: IoLogoWhatsapp },
  ]
  return (
    <div className={className}>
      {items.map(({ href, label, Icon }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="hover:text-hyper-dark-accent transition-colors">
          <Icon aria-hidden="true" />
        </a>
      ))}
    </div>
  )
}
