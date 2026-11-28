// هدر اصلی — نوار بالا + لوگو + جستجو + آیکون‌ها + ناوبری با مگامنو (دسکتاپ) یا منوی همبرگری (موبایل/تبلت)
'use client'
import Link from 'next/link'
import { IoSearchOutline, IoHeartOutline, IoPersonOutline, IoCallOutline } from 'react-icons/io5'
import ThemeSwitch from '../ThemeSwitch'
import LanguageSwitch from '../LanguageSwitch'
import MegaNav from './MegaNav'
import MobileMenu from './MobileMenu'
import CartLink from './CartLink'
import SocialLinks from './SocialLinks'
import { SITE } from '../../../src/data/site'
import { useLocale } from '../LocaleProvider'

const searchBox = 'items-center gap-2 bg-hyper-light-card dark:bg-hyper-dark-card rounded-full px-4 py-2.5 border border-hyper-light-border dark:border-hyper-dark-border'

export default function Header() {
  const { t, locale } = useLocale()
  return (
    <header className="sticky top-0 z-50">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-[60] focus:bg-hyper-dark-accent focus:text-black focus:px-4 focus:py-2 focus:rounded-b-xl">{t.common.skip}</a>

      {/* نوار بالای مشکی/طلایی — در موبایل فقط متن ارسال رایگان، تلفن از sm و شبکه‌ها از md */}
      <div className="bg-hyper-dark-bg dark:bg-black text-white text-xs">
        <div className="container mx-auto px-4 sm:px-6 py-2 flex items-center justify-center sm:justify-between gap-4">
          <div className="hidden sm:flex items-center gap-4 shrink-0">
            <a href={SITE.phoneHref} className="flex items-center gap-1 whitespace-nowrap hover:text-hyper-dark-accent transition-colors"><IoCallOutline aria-hidden="true" /> {t.header.support}: <span dir="ltr">{SITE.phoneDisplay[locale]}</span></a>
            <SocialLinks className="hidden md:flex items-center gap-3 text-gray-400" />
          </div>
          <span className="text-hyper-dark-accent font-semibold text-center sm:text-end">{t.header.freeShipping}</span>
        </div>
      </div>

      {/* بدنه هدر — بدون backdrop-blur تا مگامنو بتواند پشتش را بلور کند */}
      <div className="relative bg-white dark:bg-hyper-dark-bg border-b border-hyper-light-border dark:border-hyper-dark-border">
        <div className="container mx-auto px-4 sm:px-6 py-3 lg:py-4 flex items-center justify-between gap-3 lg:gap-6">
          <div className="flex items-center gap-3 shrink-0">
            <MobileMenu />
            <Link href="/" aria-label={t.brand.name} className="text-xl sm:text-2xl font-black whitespace-nowrap">
              <span className="text-hyper-dark-bg dark:text-hyper-dark-accent">{t.brand.logo1}</span>{' '}
              <span className="text-hyper-light-accent dark:text-white">{t.brand.logo2}</span>
            </Link>
          </div>

          <form action="/products" method="get" role="search" className={`hidden lg:flex flex-1 max-w-xl ${searchBox}`}>
            <IoSearchOutline size={18} className="opacity-50 shrink-0" aria-hidden="true" />
            <input type="search" name="q" aria-label={t.header.searchLabel} placeholder={t.header.search}
              className="bg-transparent outline-none w-full text-sm placeholder:text-gray-500" />
          </form>

          <div className="flex items-center gap-2 sm:gap-3">
            <button type="button" className="hidden lg:flex items-center gap-2 text-sm border border-hyper-light-border dark:border-hyper-dark-border rounded-full px-4 py-2 hover:border-hyper-light-accent transition-colors">
              <IoPersonOutline aria-hidden="true" /> {t.header.login}
            </button>
            <button type="button" aria-label={t.header.wishlist} className="hidden sm:block relative text-xl hover:text-hyper-dark-sale dark:hover:text-hyper-light-accent transition-colors">
              <IoHeartOutline aria-hidden="true" />
            </button>
            <CartLink />
            <LanguageSwitch />
            <ThemeSwitch />
          </div>
        </div>

        {/* جستجو در موبایل و تبلت */}
        <form action="/products" method="get" role="search" className="lg:hidden px-4 sm:px-6 pb-3">
          <div className={`flex ${searchBox}`}>
            <IoSearchOutline size={18} className="opacity-50 shrink-0" aria-hidden="true" />
            <input type="search" name="q" aria-label={t.header.searchLabel} placeholder={t.header.search}
              className="bg-transparent outline-none w-full text-sm placeholder:text-gray-500" />
          </div>
        </form>

        {/* ناوبری دسکتاپ */}
        <nav aria-label={t.header.mainNav} className="hidden lg:block border-t border-hyper-light-border dark:border-hyper-dark-border">
          <div className="container mx-auto px-6 py-2.5 flex items-center gap-8 text-sm">
            <Link href="/" className="font-bold text-hyper-dark-sale dark:text-hyper-dark-accent">{t.common.home}</Link>
            <MegaNav />
            <Link href="/products?discounted=1&section=discounts" className="hover:text-hyper-light-accent dark:hover:text-hyper-dark-accent transition-colors">{t.common.discounts}</Link>
            <a href="/club" className="ms-auto text-gray-500 dark:text-gray-400 hover:text-hyper-dark-accent transition-colors">{t.header.club}</a>
            <a href="/branches" className="text-gray-500 dark:text-gray-400 hover:text-hyper-dark-accent transition-colors">{t.header.branches}</a>
          </div>
        </nav>
      </div>
    </header>
  )
}
