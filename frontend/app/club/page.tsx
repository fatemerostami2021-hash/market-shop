import type { Metadata } from 'next'
import Link from 'next/link'
import { IoGiftOutline, IoPricetagOutline, IoRibbonOutline, IoStarOutline } from 'react-icons/io5'
import PageShell from '../components/layout/PageShell'
import { getT } from '../../src/i18n/server'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return { title: t.club.metaTitle, alternates: { canonical: '/club' } }
}

const ICONS = [IoStarOutline, IoPricetagOutline, IoGiftOutline, IoRibbonOutline]

export default async function ClubPage() {
  const { t } = await getT()
  return (
    <PageShell title={t.club.title} subtitle={t.club.subtitle}>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {t.club.benefits.map(({ title, text }, i) => {
          const Icon = ICONS[i]
          return (
            <div key={title} className="rounded-3xl border border-hyper-light-border dark:border-hyper-dark-border bg-hyper-light-card dark:bg-hyper-dark-card p-6">
              <Icon size={32} className="text-hyper-dark-sale dark:text-hyper-dark-accent mb-4" aria-hidden="true" />
              <h2 className="font-black mb-2">{title}</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-7">{text}</p>
            </div>
          )
        })}
      </div>
      <div className="rounded-3xl bg-black text-white p-10 text-center">
        <h2 className="text-2xl font-black mb-3">{t.club.joinTitle}</h2>
        <p className="text-gray-300 text-sm mb-6">{t.club.joinText}</p>
        <Link href="/products" className="inline-block bg-hyper-dark-accent text-black font-black rounded-xl px-8 py-3 hover:scale-105 transition-transform">{t.common.startShopping}</Link>
      </div>
    </PageShell>
  )
}
