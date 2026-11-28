'use client'
import { useState } from 'react'
import { IoCartOutline, IoCheckmark } from 'react-icons/io5'
import { useCart } from '../../../src/store/cart'
import { Product, effectivePrice, faName } from '../../../src/lib/products'
import { productImage } from '../../../src/data/images'
import { useLocale } from '../LocaleProvider'

export default function AddToCart({ product, full = false }: { product: Product; full?: boolean }) {
  const add = useCart((s) => s.add)
  const { t } = useLocale()
  const [done, setDone] = useState(false)
  const onClick = () => {
    add({ id: product.id, name: faName(product.name), nameEn: product.name, price: effectivePrice(product), image: productImage(product) })
    setDone(true)
    setTimeout(() => setDone(false), 1200)
  }
  if (full) {
    return (
      <button type="button" onClick={onClick} className="flex items-center justify-center gap-2 w-full bg-hyper-dark-sale hover:bg-red-700 text-white font-black rounded-xl py-3.5 transition-colors">
        {done ? <><IoCheckmark size={20} aria-hidden="true" /> {t.product.added}</> : <><IoCartOutline size={20} aria-hidden="true" /> {t.product.add}</>}
      </button>
    )
  }
  return (
    <button type="button" onClick={onClick} aria-label={t.product.addAria}
      className="bg-hyper-dark-bg dark:bg-white text-white dark:text-hyper-dark-bg p-3 rounded-xl hover:bg-hyper-dark-sale dark:hover:bg-hyper-light-accent transition-colors">
      {done ? <IoCheckmark size={20} aria-hidden="true" /> : <IoCartOutline size={20} aria-hidden="true" />}
    </button>
  )
}
