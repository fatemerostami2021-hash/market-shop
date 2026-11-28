// بسته‌های خوشمزه امروز — سه بسته پیشنهادی
import Link from 'next/link'
import { IoCafeOutline, IoCartOutline, IoFilmOutline, IoRestaurantOutline } from 'react-icons/io5'
import ImageSlot from '../ui/ImageSlot'
import { IMAGES } from '../../../src/data/images'
import { getT } from '../../../src/i18n/server'

const BUNDLE_ICONS = [IoCafeOutline, IoRestaurantOutline, IoFilmOutline]
const BUNDLE_LINKS = ['/products?category=breakfast', '/products?category=protein', '/products?category=snacks']

export default async function Bundles() {
  const { t } = await getT()
  return (
    <section className="bg-[#FDF6E3] dark:bg-[#141210] py-14 my-6">
      <div className="container mx-auto px-6">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs text-hyper-light-accent dark:text-hyper-dark-accent mb-1">{t.bundles.kicker}</p>
            <h2 className="text-xl font-black flex items-center gap-2">
              <span className="w-1 h-6 bg-hyper-dark-sale rounded-full inline-block" aria-hidden="true"></span>
              {t.bundles.title}
            </h2>
          </div>
          <Link href="/products?section=new" className="text-sm text-hyper-dark-sale hover:underline">{t.bundles.tomorrow}</Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {t.bundles.items.map((b, i) => (
            <div key={b.title} className="bg-white dark:bg-hyper-dark-card rounded-3xl overflow-hidden border border-hyper-light-border dark:border-hyper-dark-border shadow-sm hover:shadow-2xl transition-all group">
              <div className="relative h-52">
                <ImageSlot src={IMAGES.bundles[i]} alt={b.title} icon={BUNDLE_ICONS[i]} iconSize={64} sizes="(min-width: 768px) 33vw, 100vw" imgClassName="group-hover:scale-105 transition-transform duration-700" />
                <span className="absolute top-4 end-4 bg-black/80 text-hyper-dark-accent text-xs font-bold px-3 py-1.5 rounded-full">{b.tag}</span>
              </div>
              <div className="p-6">
                <h3 className="font-black text-lg mb-2">{b.title}</h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-6 mb-5">{b.desc}</p>
                <div className="flex items-center justify-between">
                  <p className="text-xl font-black text-hyper-dark-sale dark:text-hyper-dark-accent">{b.price} {t.currency}</p>
                  <Link href={BUNDLE_LINKS[i]} aria-label={`${t.bundles.shop}: ${b.title}`} className="bg-hyper-dark-sale hover:bg-red-700 text-white p-3 rounded-xl transition-colors">
                    <IoCartOutline size={20} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
