'use client'
// اطلاعیهٔ کوکی/حافظهٔ مرورگر — یک‌بار نمایش داده می‌شود
import { useState } from 'react'
import { useLocale } from './LocaleProvider'
import { useMounted } from '../../src/lib/useMounted'

export default function CookieNotice() {
  const { t } = useLocale()
  const mounted = useMounted()
  const [hidden, setHidden] = useState(false)
  let seen = true
  if (mounted) { try { seen = !!localStorage.getItem('cookie-ok') } catch { seen = false } }
  if (!mounted || seen || hidden) return null
  return (
    <div role="region" aria-label={t.cookie.label} className="fixed bottom-4 inset-x-4 md:inset-x-auto md:start-6 md:max-w-md z-[90] bg-hyper-dark-card text-white border border-hyper-dark-border rounded-2xl p-4 shadow-2xl flex items-center gap-4">
      <p className="text-xs leading-6 text-gray-200">{t.cookie.text}</p>
      <button type="button" onClick={() => { try { localStorage.setItem('cookie-ok', '1') } catch { /* ignore */ } setHidden(true) }}
        className="shrink-0 bg-hyper-dark-accent text-black text-xs font-black rounded-xl px-4 py-2">{t.cookie.ok}</button>
    </div>
  )
}
