'use client'
// زبان فعلی را به کامپوننت‌های کلاینتی می‌رساند. زبان اولیه از سرور (کوکی) می‌آید تا صفحه بدون پرش درست رندر شود.
import { createContext, useContext, useMemo, useState } from 'react'
import { LOCALE_COOKIE, dirOf, fmt, type Locale } from '../../src/i18n/config'
import { DICT, type Messages } from '../../src/i18n/dict'

interface Ctx { locale: Locale; setLocale: (l: Locale) => void; t: Messages; n: (v: number) => string }
const LocaleCtx = createContext<Ctx>({ locale: 'fa', setLocale: () => {}, t: DICT.fa, n: (v) => fmt(v, 'fa') })

export default function LocaleProvider({ initial, children }: { initial: Locale; children: React.ReactNode }) {
  const [locale, setLoc] = useState<Locale>(initial)

  const value = useMemo<Ctx>(() => ({
    locale,
    t: DICT[locale],
    n: (v: number) => fmt(v, locale),
    setLocale: (l: Locale) => {
      setLoc(l)
      document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`
      document.documentElement.lang = l
      document.documentElement.dir = dirOf(l)
    },
  }), [locale])

  return <LocaleCtx.Provider value={value}>{children}</LocaleCtx.Provider>
}

export const useLocale = () => useContext(LocaleCtx)
