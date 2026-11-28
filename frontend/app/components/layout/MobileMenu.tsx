'use client'
// منوی همبرگری (موبایل و تبلت): دکمه + کشوی کناری با دسته‌بندی‌ها و لینک‌ها
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { IoCallOutline, IoChevronDown, IoClose, IoMenuOutline, IoPersonOutline } from 'react-icons/io5'
import { CATEGORIES } from '../../../src/lib/categories'
import { SITE } from '../../../src/data/site'
import { useLocale } from '../LocaleProvider'

export default function MobileMenu() {
  const { t, locale } = useLocale()
  const [open, setOpen] = useState(false)

  // بستن با Escape و قفل کردن اسکرول صفحهٔ پشت منو
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [open])

  const link = 'block px-5 py-3.5 font-bold border-b border-hyper-light-border dark:border-hyper-dark-border hover:text-hyper-dark-sale dark:hover:text-hyper-dark-accent transition-colors'

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label={t.header.openMenu} aria-expanded={open} aria-haspopup="dialog"
        className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full border border-hyper-light-border dark:border-hyper-dark-border text-2xl hover:border-hyper-light-accent transition-colors">
        <IoMenuOutline aria-hidden="true" />
      </button>

      {open && (
        <div className="fixed inset-0 z-[80] lg:hidden" role="dialog" aria-modal="true" aria-label={t.header.menu}>
          <button type="button" tabIndex={-1} aria-label={t.common.close} onClick={() => setOpen(false)} className="absolute inset-0 bg-black/60 cursor-default" />
          <div
            onClick={(e) => { if ((e.target as HTMLElement).closest('a')) setOpen(false) }}
            className="absolute inset-y-0 start-0 w-[85vw] max-w-sm flex flex-col overflow-y-auto bg-white dark:bg-hyper-dark-bg text-hyper-light-text dark:text-hyper-dark-text shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-hyper-light-border dark:border-hyper-dark-border">
              <span className="text-xl font-black">
                <span className="text-hyper-dark-bg dark:text-hyper-dark-accent">{t.brand.logo1}</span>{' '}
                <span className="text-hyper-light-accent dark:text-white">{t.brand.logo2}</span>
              </span>
              <button type="button" onClick={() => setOpen(false)} aria-label={t.common.close} className="w-10 h-10 flex items-center justify-center rounded-full border border-hyper-light-border dark:border-hyper-dark-border text-2xl">
                <IoClose aria-hidden="true" />
              </button>
            </div>

            <p className="px-5 py-3 text-xs font-semibold text-hyper-dark-sale dark:text-hyper-dark-accent bg-hyper-light-card dark:bg-hyper-dark-card">{t.header.freeShipping}</p>

            <nav aria-label={t.header.mainNav} className="flex-1">
              <Link href="/" className={link}>{t.common.home}</Link>

              <details className="group border-b border-hyper-light-border dark:border-hyper-dark-border">
                <summary className="flex items-center justify-between px-5 py-3.5 font-bold cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  {t.nav.categories}
                  <IoChevronDown className="transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <ul className="px-5 pb-4 space-y-4">
                  {CATEGORIES.map((c) => (
                    <li key={c.slug}>
                      <Link href={`/products?category=${c.slug}`} className="text-sm font-bold hover:text-hyper-dark-accent">{c[locale]}</Link>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {c.sub.map((s) => (
                          <Link key={s.slug} href={`/products?category=${c.slug}&sub=${s.slug}`}
                            className="text-xs rounded-full border border-hyper-light-border dark:border-hyper-dark-border px-3 py-1 hover:border-hyper-dark-accent">{s[locale]}</Link>
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
              </details>

              <Link href="/products?section=best" className={link}>{t.nav.best}</Link>
              <Link href="/products?section=new" className={link}>{t.nav.new}</Link>
              <Link href="/products?discounted=1&section=discounts" className={link}>{t.common.discounts}</Link>
              <Link href="/club" className={link}>{t.header.club}</Link>
              <Link href="/branches" className={link}>{t.header.branches}</Link>
            </nav>

            <div className="p-5 space-y-3 border-t border-hyper-light-border dark:border-hyper-dark-border">
              <button type="button" className="w-full flex items-center justify-center gap-2 text-sm font-bold border border-hyper-light-border dark:border-hyper-dark-border rounded-xl px-4 py-3">
                <IoPersonOutline aria-hidden="true" /> {t.header.login}
              </button>
              <a href={SITE.phoneHref} className="flex items-center justify-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                <IoCallOutline aria-hidden="true" /> {t.header.support}: <span dir="ltr">{SITE.phoneDisplay[locale]}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
