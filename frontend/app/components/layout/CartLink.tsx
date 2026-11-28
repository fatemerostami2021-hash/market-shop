'use client'
import { IoCartOutline } from 'react-icons/io5'
import { useCart } from '../../../src/store/cart'
import { useLocale } from '../LocaleProvider'
import { useMounted } from '../../../src/lib/useMounted'

export default function CartLink() {
  const count = useCart((s) => s.items.reduce((n, i) => n + i.qty, 0))
  const { t, n } = useLocale()
  const mounted = useMounted()
  return (
    <a href="/cart" aria-label={t.header.cart} className="relative text-xl hover:text-hyper-dark-sale dark:hover:text-hyper-light-accent transition-colors">
      <IoCartOutline aria-hidden="true" />
      {mounted && count > 0 && (
        <span className="absolute -top-1 -end-1 bg-hyper-dark-sale text-white text-[10px] min-w-4 h-4 px-1 flex items-center justify-center rounded-full">
          {n(count)}
        </span>
      )}
    </a>
  )
}
