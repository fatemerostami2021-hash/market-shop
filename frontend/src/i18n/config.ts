// تنظیمات زبان — منبع واحد برای کل سایت
export type Locale = 'fa' | 'en'
export const LOCALES: Locale[] = ['fa', 'en']
export const DEFAULT_LOCALE: Locale = 'fa'
export const LOCALE_COOKIE = 'locale'
export const isLocale = (v: unknown): v is Locale => v === 'fa' || v === 'en'
export const dirOf = (l: Locale) => (l === 'fa' ? 'rtl' : 'ltr')
export const intlLocale = (l: Locale) => (l === 'fa' ? 'fa-IR' : 'en-US')

// فرمت عدد بر اساس زبان (ارقام فارسی یا انگلیسی)
export const fmt = (n: number, l: Locale) => Number(n).toLocaleString(intlLocale(l))
