// سکشن هیرو — تبلیغ اصلی صفحه اول
import Link from 'next/link'
import { IoArrowBack, IoBasketOutline } from 'react-icons/io5'
import ImageSlot from '../ui/ImageSlot'
import { IMAGES } from '../../../src/data/images'
import { getT } from '../../../src/i18n/server'

export default async function Hero() {
  const { t } = await getT()
  const h = t.hero
  return (
    <section className="container mx-auto px-6 py-10">
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#1a0f0f] to-black border border-hyper-dark-border">
        <div className="grid md:grid-cols-2 items-center">
          <div className="p-8 md:p-14 order-2 md:order-none">
            <span className="inline-block text-xs border border-hyper-dark-accent text-hyper-dark-accent rounded-full px-4 py-1.5 mb-6">{h.badge}</span>
            <h1 className="text-3xl md:text-5xl font-black text-white leading-snug mb-4">
              {h.title1}<br />{h.title2}
            </h1>
            <p className="text-gray-300 mb-8 leading-7">{h.text}</p>
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <Link href="/products" className="bg-hyper-dark-sale hover:bg-red-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg hover:scale-105 transition-all">{h.cta}</Link>
              <Link href="/products?discounted=1&section=discounts" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold py-3 px-6 rounded-xl transition-colors">
                {h.offers} <IoArrowBack className="ltr:rotate-180" aria-hidden="true" />
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 sm:gap-10 text-white">
              <div className="text-center"><p className="text-2xl font-black text-hyper-dark-accent">{h.stat1v}</p><p className="text-xs text-gray-300 mt-1">{h.stat1}</p></div>
              <div className="text-center"><p className="text-2xl font-black text-hyper-dark-accent">{h.stat2v}</p><p className="text-xs text-gray-300 mt-1">{h.stat2}</p></div>
              <div className="text-center"><p className="text-2xl font-black text-hyper-dark-accent">{h.stat3v}</p><p className="text-xs text-gray-300 mt-1">{h.stat3}</p></div>
            </div>
          </div>
          <div className="h-56 md:h-[420px] order-1 md:order-none">
            <ImageSlot tone="dark" priority sizes="(min-width: 768px) 50vw, 100vw" src={IMAGES.hero} alt={h.imgAlt} icon={IoBasketOutline} iconSize={140} />
          </div>
        </div>
      </div>
    </section>
  )
}
