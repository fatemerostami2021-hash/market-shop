// کارت محصول
import Link from 'next/link'
import { IoStar, IoImageOutline } from 'react-icons/io5'
import { categoryBySlug } from '../../../src/lib/categories'
import ImageSlot from '../ui/ImageSlot'
import { Product, discountPercent, effectivePrice, pName, toman } from '../../../src/lib/products'
import { productImage } from '../../../src/data/images'
import { getT } from '../../../src/i18n/server'
import { fmt } from '../../../src/i18n/config'
import AddToCart from './AddToCart'

export type { Product }

export default async function ProductCard({ product }: { product: Product }) {
  const { t, locale } = await getT()
  const off = discountPercent(product)
  const name = pName(product.name, locale)
  return (
    <div className="group relative bg-hyper-light-card dark:bg-hyper-dark-card rounded-2xl border border-hyper-light-border dark:border-hyper-dark-border overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
      {off > 0 && (
        <div className="absolute top-3 end-3 z-10 bg-red-700 text-white text-xs px-2.5 py-1 rounded-full font-bold shadow-md">
          {t.off(fmt(off, locale))}
        </div>
      )}
      <Link href={`/products/${product.id}`} aria-label={name} className="block overflow-hidden h-52 bg-gray-100 dark:bg-black">
        <ImageSlot src={productImage(product)} alt={name} icon={categoryBySlug(product.category)?.icon ?? IoImageOutline} iconSize={56} imgClassName="group-hover:scale-110 transition-transform duration-700" />
      </Link>
      <div className="p-5">
        <span className="text-xs text-hyper-light-accent dark:text-hyper-dark-accent font-semibold">{t.product.brand}</span>
        <Link href={`/products/${product.id}`}><h3 className="font-bold text-base mt-1 mb-1 hover:text-hyper-dark-accent transition-colors">{name}</h3></Link>
        <div className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400 mb-3" role="img" aria-label={t.product.ratingAria}>
          <IoStar className="text-yellow-400" aria-hidden="true" /> <span>{t.product.rating}</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            {off > 0 && <span className="text-xs text-gray-500 line-through block">{toman(product.price, locale)}</span>}
            <p className="text-lg font-extrabold text-red-700 dark:text-hyper-dark-accent">{toman(effectivePrice(product), locale)} {t.currency}</p>
          </div>
          <AddToCart product={product} />
        </div>
      </div>
    </div>
  )
}
