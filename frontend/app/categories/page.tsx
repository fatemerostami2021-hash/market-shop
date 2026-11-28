import type { Metadata } from 'next'
import Link from 'next/link'
import PageShell from '../components/layout/PageShell'
import { CATEGORIES } from '../../src/lib/categories'
import { IMAGES } from '../../src/data/images'
import ImageSlot from '../components/ui/ImageSlot'
import { getT } from '../../src/i18n/server'
import { fmt } from '../../src/i18n/config'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return { title: t.categoriesPage.metaTitle, alternates: { canonical: '/categories' } }
}

export default async function CategoriesPage() {
  const { t, locale } = await getT()
  return (
    <PageShell title={t.categoriesPage.title} subtitle={t.categoriesPage.subtitle}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {CATEGORIES.map((c) => (
          <div key={c.slug} className="group rounded-3xl overflow-hidden border border-hyper-light-border dark:border-hyper-dark-border bg-hyper-light-card dark:bg-hyper-dark-card hover:shadow-2xl transition-all">
            <Link href={`/products?category=${c.slug}`} aria-label={c[locale]} className="block h-44 overflow-hidden bg-black">
              <ImageSlot src={IMAGES.categories[c.slug]} alt={c[locale]} icon={c.icon} iconSize={64} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" imgClassName="group-hover:scale-105 transition-transform duration-700" />
            </Link>
            <div className="p-5">
              <Link href={`/products?category=${c.slug}`} className="font-black text-lg hover:text-hyper-dark-accent transition-colors">{c[locale]}</Link>
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">{fmt(c.count, locale)} {t.itemsUnit}</p>
              <div className="flex flex-wrap gap-2">
                {c.sub.map((s) => (
                  <Link key={s.slug} href={`/products?category=${c.slug}&sub=${s.slug}`}
                    className="text-xs rounded-full border border-hyper-light-border dark:border-hyper-dark-border px-3 py-1 hover:border-hyper-dark-accent transition-colors">{s[locale]}</Link>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  )
}
