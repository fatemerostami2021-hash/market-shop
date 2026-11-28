'use client'
// خبرنامه — نوار طلایی دریافت تخفیف
import { useState } from 'react'
import { useLocale } from '../LocaleProvider'

export default function Newsletter() {
  const { t } = useLocale()
  const [done, setDone] = useState(false)
  const n = t.newsletter
  return (
    <section className="container mx-auto px-6 py-10">
      <div className="bg-hyper-dark-accent rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-black">{n.title}</h2>
          <p className="text-black/80 text-sm mt-2">{n.text}</p>
        </div>
        {done ? (
          <p role="status" className="font-bold text-black">{n.thanks}</p>
        ) : (
          <form className="flex w-full md:w-auto bg-white rounded-2xl p-1.5" onSubmit={(e) => { e.preventDefault(); setDone(true) }}>
            <input type="text" required aria-label={n.label} placeholder={n.placeholder}
              className="flex-1 md:w-72 px-4 outline-none text-sm text-black placeholder:text-gray-600" />
            <button type="submit" className="bg-black text-white text-sm font-bold px-6 py-3 rounded-xl hover:bg-gray-800 transition-colors">{n.join}</button>
          </form>
        )}
      </div>
    </section>
  )
}
