// بنر تخفیف بزرگ — بنر قرمز/طلایی
import Link from 'next/link'
import { IoArrowBack } from 'react-icons/io5'
import { getT } from '../../../src/i18n/server'

export default async function DiscountBanner() {
  const { t } = await getT()
  const b = t.banner
  return (
    <section className="container mx-auto px-6 py-10">
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-l ltr:bg-gradient-to-r from-[#7a1010] to-[#3a0a0a] border border-red-900/50">
        <div className="p-10 md:p-14 text-center">
          <p className="text-xs text-hyper-dark-accent mb-2">{b.kicker}</p>
          <h2 className="text-2xl md:text-4xl font-black text-white mb-3">
            {b.pre} <span className="text-hyper-dark-accent">{b.percent}</span> {b.post}
          </h2>
          <p className="text-gray-200 text-sm mb-8">{b.text}</p>
          <Link href="/products?discounted=1&section=discounts" className="inline-flex items-center gap-2 bg-hyper-dark-accent hover:bg-yellow-500 text-black font-black py-3 px-10 rounded-xl transition-all hover:scale-105">
            {b.cta} <IoArrowBack className="ltr:rotate-180" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
