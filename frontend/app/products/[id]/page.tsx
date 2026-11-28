import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { IoImageOutline } from 'react-icons/io5'
import PageShell from '../../components/layout/PageShell'
import AddToCart from '../../components/product/AddToCart'
import ImageSlot from '../../components/ui/ImageSlot'
import { categoryBySlug } from '../../../src/lib/categories'
import { discountPercent, effectivePrice, fetchProduct, pDesc, pName, toman } from '../../../src/lib/products'
import { productImage } from '../../../src/data/images'
import { SITE } from '../../../src/data/site'
import { getT } from '../../../src/i18n/server'
import { fmt } from '../../../src/i18n/config'

type P = { params: Promise<{ id: string }> }

async function load(id: string) {
  const n = Number(id)
  if (!Number.isInteger(n) || n < 1) return null
  return fetchProduct(n)
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { id } = await params
  const p = await load(id)
  if (!p) return {}
  const { t, locale } = await getT()
  const name = pName(p.name, locale)
  const img = productImage(p)
  return {
    title: `${name} | ${t.brand.name}`,
    description: pDesc(p.description, locale) || t.meta.description,
    alternates: { canonical: `/products/${p.id}` },
    openGraph: { title: name, images: img ? [img] : undefined },
  }
}

export default async function ProductPage({ params }: P) {
  const { id } = await params
  const p = await load(id)
  if (!p) notFound()
  const { t, locale } = await getT()
  const cat = categoryBySlug(p.category)
  const off = discountPercent(p)
  const name = pName(p.name, locale)
  const desc = pDesc(p.description, locale)
  const img = productImage(p)

  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'Product', name, description: desc || undefined,
    image: img ? `${SITE.url}${img}` : undefined, category: cat?.[locale],
    offers: {
      '@type': 'Offer', priceCurrency: 'IRT', price: effectivePrice(p),
      availability: p.stock === undefined || p.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      url: `${SITE.url}/products/${p.id}`,
    },
  }

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <nav aria-label="breadcrumb" className="text-xs text-gray-600 dark:text-gray-400 mb-6 flex gap-2">
        <Link href="/" className="hover:underline">{t.common.home}</Link>/
        <Link href="/products" className="hover:underline">{t.common.products}</Link>
        {cat && <>/<Link href={`/products?category=${cat.slug}`} className="hover:underline">{cat[locale]}</Link></>}
      </nav>
      <div className="grid md:grid-cols-2 gap-10">
        <div className="rounded-3xl overflow-hidden border border-hyper-light-border dark:border-hyper-dark-border bg-black">
          <div className="aspect-square"><ImageSlot src={img} alt={name} priority sizes="(min-width: 768px) 50vw, 100vw" icon={cat?.icon ?? IoImageOutline} iconSize={96} /></div>
        </div>
        <div>
          {cat && <span className="text-xs text-hyper-light-accent dark:text-hyper-dark-accent font-semibold">{cat[locale]}</span>}
          <h1 className="text-3xl font-black mt-1 mb-4">{name}</h1>
          {desc && <p className="text-sm text-gray-600 dark:text-gray-400 leading-7 mb-6">{desc}</p>}
          <div className="mb-6">
            {off > 0 && (
              <div className="flex items-center gap-3 mb-1">
                <span className="text-gray-500 line-through">{toman(p.price, locale)}</span>
                <span className="bg-red-700 text-white text-xs px-2.5 py-1 rounded-full font-bold">{t.off(fmt(off, locale))}</span>
              </div>
            )}
            <p className="text-3xl font-black text-red-700 dark:text-hyper-dark-accent">{toman(effectivePrice(p), locale)} {t.currency}</p>
          </div>
          {p.stock !== undefined && (
            <p className={`text-sm mb-6 ${p.stock > 0 ? 'text-green-700 dark:text-green-400' : 'text-red-600'}`}>
              {p.stock > 0 ? t.product.inStock : t.product.outOfStock}
            </p>
          )}
          {(p.stock === undefined || p.stock > 0) && <AddToCart product={p} full />}
        </div>
      </div>
    </PageShell>
  )
}
