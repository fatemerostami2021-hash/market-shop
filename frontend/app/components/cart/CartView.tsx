'use client'
import Link from 'next/link'
import { IoAdd, IoImageOutline, IoRemove, IoTrashOutline } from 'react-icons/io5'
import ImageSlot from '../ui/ImageSlot'
import { useLocale } from '../LocaleProvider'
import { useCart } from '../../../src/store/cart'
import { toman } from '../../../src/lib/products'
import { useMounted } from '../../../src/lib/useMounted'

export default function CartView() {
  const { items, setQty, remove, clear } = useCart()
  const { t, locale, n } = useLocale()
  const mounted = useMounted()
  const total = items.reduce((s, i) => s + i.price * i.qty, 0)

  if (!mounted) return null
  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 dark:text-gray-400 mb-6">{t.cart.empty}</p>
        <Link href="/products" className="inline-block bg-red-700 text-white font-bold rounded-xl px-8 py-3">{t.cart.browse}</Link>
      </div>
    )
  }
  return (
    <div className="grid md:grid-cols-3 gap-8">
      <div className="md:col-span-2 space-y-4">
        {items.map((i) => {
          const name = locale === 'fa' ? i.name : i.nameEn || i.name
          return (
            <div key={i.id} className="flex flex-wrap items-center gap-4 rounded-2xl border border-hyper-light-border dark:border-hyper-dark-border bg-hyper-light-card dark:bg-hyper-dark-card p-4">
              <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0"><ImageSlot src={i.image} alt={name} icon={IoImageOutline} iconSize={28} sizes="80px" /></div>
              <div className="flex-1 min-w-[140px]">
                <Link href={`/products/${i.id}`} className="font-bold hover:text-hyper-dark-accent transition-colors">{name}</Link>
                <p className="text-sm text-red-700 dark:text-hyper-dark-accent font-bold mt-1">{toman(i.price, locale)} {t.currency}</p>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => setQty(i.id, i.qty + 1)} aria-label={t.cart.inc} className="p-2 rounded-lg border border-hyper-light-border dark:border-hyper-dark-border"><IoAdd aria-hidden="true" /></button>
                <span className="w-6 text-center font-bold">{n(i.qty)}</span>
                <button type="button" onClick={() => setQty(i.id, i.qty - 1)} aria-label={t.cart.dec} className="p-2 rounded-lg border border-hyper-light-border dark:border-hyper-dark-border"><IoRemove aria-hidden="true" /></button>
              </div>
              <button type="button" onClick={() => remove(i.id)} aria-label={t.cart.remove} className="p-2 text-gray-500 hover:text-hyper-dark-sale"><IoTrashOutline size={20} aria-hidden="true" /></button>
            </div>
          )
        })}
        <button type="button" onClick={clear} className="text-xs text-gray-600 dark:text-gray-400 hover:underline">{t.cart.clear}</button>
      </div>
      <aside className="rounded-2xl border border-hyper-light-border dark:border-hyper-dark-border p-6 h-fit">
        <h2 className="font-black mb-4">{t.cart.summary}</h2>
        <div className="flex justify-between text-sm mb-2"><span>{t.cart.subtotal}</span><span>{toman(total, locale)} {t.currency}</span></div>
        <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mb-6"><span>{t.cart.freeShip}</span></div>
        <button type="button" disabled className="w-full rounded-xl bg-gray-300 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-bold py-3 cursor-not-allowed">{t.cart.checkout}</button>
      </aside>
    </div>
  )
}
