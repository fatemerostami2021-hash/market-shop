'use client'
import { useTheme } from 'next-themes'
import { IoSunnyOutline, IoMoonOutline } from 'react-icons/io5'
import { useLocale } from './LocaleProvider'
import { useMounted } from '../../src/lib/useMounted'

export default function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme()
  const { t } = useLocale()
  const mounted = useMounted()

  if (!mounted) return <span className="w-9 h-9" />
  const dark = resolvedTheme === 'dark'

  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      aria-label={t.header.theme}
      className="w-9 h-9 flex items-center justify-center rounded-full border border-hyper-light-border dark:border-hyper-dark-border hover:border-hyper-light-accent transition-colors text-lg"
    >
      {dark ? <IoSunnyOutline aria-hidden="true" /> : <IoMoonOutline aria-hidden="true" />}
    </button>
  )
}
