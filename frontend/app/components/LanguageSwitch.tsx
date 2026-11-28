'use client'
import { useRouter } from 'next/navigation'
import { IoLanguageOutline } from 'react-icons/io5'
import { useLocale } from './LocaleProvider'

export default function LanguageSwitch() {
  const { locale, setLocale, t } = useLocale()
  const router = useRouter()
  const next = locale === 'fa' ? 'en' : 'fa'
  return (
    <button
      type="button"
      onClick={() => { setLocale(next); router.refresh() }}
      aria-label={t.header.language}
      lang={next}
      className="flex items-center gap-1 text-sm border border-hyper-light-border dark:border-hyper-dark-border rounded-full px-3 py-1.5 hover:border-hyper-light-accent transition-colors"
    >
      <IoLanguageOutline aria-hidden="true" /> {next === 'en' ? 'EN' : 'فا'}
    </button>
  )
}
