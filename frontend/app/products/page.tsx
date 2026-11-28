// لیست محصولات با فیلتر — پرفروش‌ها، تازه‌ها، تخفیف‌ها و دسته‌بندی‌ها همه از همین صفحه می‌آیند
import type { Metadata } from 'next'
import Link from 'next/link'
import PageShell from '../components/layout/PageShell'
import ProductCard from '../components/product/ProductCard'
import { CATEGORIES, categoryBySlug } from '../../src/lib/categories'
import { effectivePrice, fetchProducts, pName } from '../../src/lib/products'
import { getT } from '../../src/i18n/server'
import { fmt } from '../../src/i18n/config'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return { title: t.list.metaTitle, alternates: { canonical: '/products' } }
}

type SP = Promise<Record<string, string | string[] | undefined>>

export default async function ProductsPage({ searchParams }: { searchParams: SP }) {
  const { t, locale } = await getT()
  const sp = await searchParams
  const one = (k: string) => { const v = sp[k]; return (Array.isArray(v) ? v[0] : v) || '' }
  const category = one('category'), section = one('section'), q = one('q').trim()
  const discounted = one('discounted') === '1'
  const min = Number(one('min')) || 0, max = Number(one('max')) || 0
  const sort = one('sort') || (section === 'best' ? 'best' : 'newest')

  let items = await fetchProducts()
  if (category) items = items.filter((p) => p.category === category)
  if (discounted) items = items.filter((p) => p.discount_price && p.discount_price > 0)
  if (min) items = items.filter((p) => effectivePrice(p) >= min)
  if (max) items = items.filter((p) => effectivePrice(p) <= max)
  if (q) items = items.filter((p) => (p.name + ' ' + pName(p.name, 'fa')).toLowerCase().includes(q.toLowerCase()))
  if (sort === 'cheap') items = [...items].sort((a, b) => effectivePrice(a) - effectivePrice(b))
  else if (sort === 'expensive') items = [...items].sort((a, b) => effectivePrice(b) - effectivePrice(a))
  else if (sort === 'best') items = [...items].sort((a, b) => (b.sold ?? 0) - (a.sold ?? 0))

  const title = q ? t.list.searchFor(q) : categoryBySlug(category)?.[locale] || t.list.sections[section] || (discounted ? t.common.discounts : t.list.all)
  const field = 'w-full rounded-xl bg-hyper-light-card dark:bg-hyper-dark-card px-3 py-2 text-sm outline-none border border-hyper-light-border dark:border-hyper-dark-border'

  return (
    <PageShell title={title} subtitle={`${fmt(items.length, locale)} ${t.itemsUnit}`}>
      <div className="grid md:grid-cols-4 gap-8">
        <aside className="md:col-span-1">
          <form method="get" className="space-y-4 rounded-2xl border border-hyper-light-border dark:border-hyper-dark-border p-5 md:sticky md:top-40">
            <h2 className="font-bold">{t.list.filters}</h2>
            {section && <input type="hidden" name="section" value={section} />}
            {q && <input type="hidden" name="q" value={q} />}
            <div>
              <label htmlFor="f-category" className="block text-xs opacity-80 mb-2">{t.list.category}</label>
              <select id="f-category" name="category" defaultValue={category} className={field}>
                <option value="">{t.list.allCats}</option>
                {CATEGORIES.map((c) => <option key={c.slug} value={c.slug}>{c[locale]}</option>)}
              </select>
            </div>
            <div>
              <p className="text-xs opacity-80 mb-2">{t.list.price}</p>
              <div className="flex gap-2">
                <input name="min" defaultValue={min || ''} placeholder={t.list.from} aria-label={t.list.from} inputMode="numeric" className={field} />
                <input name="max" defaultValue={max || ''} placeholder={t.list.to} aria-label={t.list.to} inputMode="numeric" className={field} />
              </div>
            </div>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" name="discounted" value="1" defaultChecked={discounted} /> {t.list.onlyDiscounted}
            </label>
            <div>
              <label htmlFor="f-sort" className="block text-xs opacity-80 mb-2">{t.list.sort}</label>
              <select id="f-sort" name="sort" defaultValue={sort} className={field}>
                <option value="newest">{t.list.sorts.newest}</option>
                <option value="best">{t.list.sorts.best}</option>
                <option value="cheap">{t.list.sorts.cheap}</option>
                <option value="expensive">{t.list.sorts.expensive}</option>
              </select>
            </div>
            <div className="flex gap-2 pt-2">
              <button type="submit" className="flex-1 rounded-xl bg-red-700 text-white py-2 text-sm font-bold">{t.list.apply}</button>
              <Link href="/products" className="rounded-xl border border-hyper-light-border dark:border-hyper-dark-border px-4 py-2 text-sm">{t.list.clear}</Link>
            </div>
          </form>
        </aside>
        <section className="md:col-span-3">
          {items.length === 0 ? (
            <p className="text-center text-gray-600 dark:text-gray-400 py-20">{t.list.none}</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </section>
      </div>
    </PageShell>
  )
}
