// دسته‌بندی‌ها — نمایش دایره‌ای
import Link from 'next/link'
import { CATEGORIES } from '../../../src/lib/categories'
import { IMAGES } from '../../../src/data/images'
import { getT } from '../../../src/i18n/server'
import { fmt } from '../../../src/i18n/config'
import ImageSlot from '../ui/ImageSlot'

export default async function CategoryCircles() {
  const { t, locale } = await getT()
  return (
    <section className="container mx-auto px-6 py-10">
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-xs text-hyper-light-accent dark:text-hyper-dark-accent mb-1">{t.categoriesSection.kicker}</p>
          <h2 className="text-xl font-black">{t.categoriesSection.title}</h2>
        </div>
        <Link href="/categories" className="text-sm text-hyper-dark-sale flex items-center gap-1 hover:underline">{t.categoriesSection.all}</Link>
      </div>
      <div className="grid grid-cols-4 md:grid-cols-8 gap-x-2 gap-y-6 sm:gap-4">
        {CATEGORIES.filter((c) => c.home).map((c) => (
          <Link key={c.slug} href={`/products?category=${c.slug}`} className="group text-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-full overflow-hidden border-2 border-transparent group-hover:border-hyper-dark-accent transition-all bg-hyper-light-card dark:bg-hyper-dark-card">
              <ImageSlot src={IMAGES.categories[c.slug]} alt={c[locale]} icon={c.icon} iconSize={32} sizes="80px" imgClassName="group-hover:scale-110 transition-transform duration-500" />
            </div>
            <p className="text-xs font-bold mt-3">{c[locale]}</p>
            <p className="text-[10px] text-gray-500 dark:text-gray-400">{fmt(c.count, locale)} {t.itemsUnit}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
