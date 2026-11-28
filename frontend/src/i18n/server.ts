// خواندن زبان در کامپوننت‌های سروری (از کوکی)
import { cookies } from 'next/headers'
import { DEFAULT_LOCALE, LOCALE_COOKIE, isLocale, type Locale } from './config'
import { DICT } from './dict'

export async function getLocale(): Promise<Locale> {
  const v = (await cookies()).get(LOCALE_COOKIE)?.value
  return isLocale(v) ? v : DEFAULT_LOCALE
}

export async function getT() {
  const locale = await getLocale()
  return { locale, t: DICT[locale] }
}
