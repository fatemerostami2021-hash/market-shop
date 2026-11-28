// فوتر — درباره، راهنما، خدمات، امنیت و تماس
import { IoCallOutline, IoLocationOutline, IoMailOutline, IoShieldCheckmarkOutline } from 'react-icons/io5'
import SocialLinks from './SocialLinks'
import { SITE } from '../../../src/data/site'
import { getT } from '../../../src/i18n/server'

const GROUPS = [
  { key: 'about', links: ['about', 'partnership', 'careers', 'contact'] },
  { key: 'guide', links: ['how-to-order', 'payment', 'shipping', 'privacy'] },
  { key: 'service', links: ['tracking', 'returns', 'faq', 'report'] },
] as const

export default async function Footer() {
  const { t, locale } = await getT()
  return (
    <footer className="bg-hyper-dark-bg dark:bg-black text-white mt-10">
      <div className="container mx-auto px-6 py-14 grid grid-cols-2 md:grid-cols-5 gap-10 text-sm">
        <div className="col-span-2">
          <p className="text-2xl font-black mb-4">
            <span className="text-hyper-dark-accent">{t.brand.logo1}</span> {t.brand.logo2}
          </p>
          <p className="text-gray-300 text-xs leading-6 mb-5">{t.footer.tagline}</p>
          <a href={SITE.phoneHref} className="flex items-center gap-2 text-gray-300 text-xs mb-2 hover:text-white"><IoCallOutline className="text-hyper-dark-accent" aria-hidden="true" /> <span dir="ltr">{SITE.phoneDisplay[locale]}</span></a>
          <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 text-gray-300 text-xs mb-2 hover:text-white"><IoMailOutline className="text-hyper-dark-accent" aria-hidden="true" /> <span dir="ltr">{SITE.email}</span></a>
          <p className="flex items-center gap-2 text-gray-300 text-xs"><IoLocationOutline className="text-hyper-dark-accent" aria-hidden="true" /> {SITE.address[locale]}</p>
        </div>
        {GROUPS.map((g) => (
          <nav key={g.key} aria-label={t.footer[g.key]}>
            <h2 className="font-bold text-hyper-dark-accent mb-4">{t.footer[g.key]}</h2>
            <ul className="space-y-2.5 text-gray-300 text-xs">
              {g.links.map((l) => (
                <li key={l}><a href={`/info/${l}`} className="hover:text-white transition-colors">{t.footer.links[l]}</a></li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <div className="text-center md:text-start">
            <p>{t.footer.rights}</p>
            <p className="mt-1">{t.footer.designedBy} <a href={SITE.designer.url} target="_blank" rel="noopener noreferrer" className="text-hyper-dark-accent hover:underline">{SITE.designer.name[locale]}</a></p>
          </div>
          <SocialLinks className="flex items-center gap-4 text-lg" />
          <div className="flex items-center gap-2">
            <IoShieldCheckmarkOutline className="text-hyper-dark-accent" aria-hidden="true" /> {t.footer.trust}
          </div>
        </div>
      </div>
    </footer>
  )
}
