// چرا هایپرینو؟ — ۴ کارت مزیت
import { IoTimeOutline, IoShieldCheckmarkOutline, IoRefreshOutline, IoHeadsetOutline } from 'react-icons/io5'
import { getT } from '../../../src/i18n/server'

const ICONS = [IoTimeOutline, IoRefreshOutline, IoShieldCheckmarkOutline, IoHeadsetOutline]

export default async function WhyUs() {
  const { t } = await getT()
  return (
    <section className="container mx-auto px-6 py-10">
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-xs text-hyper-light-accent dark:text-hyper-dark-accent mb-1">{t.why.kicker}</p>
          <h2 className="text-xl font-black">{t.why.title}</h2>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {t.why.items.map(({ title, desc }, i) => {
          const Icon = ICONS[i]
          return (
            <div key={title} className="flex items-center gap-4 bg-hyper-light-card dark:bg-hyper-dark-card border border-hyper-light-border dark:border-hyper-dark-border rounded-2xl p-5 hover:border-hyper-dark-accent transition-colors">
              <div className="w-12 h-12 shrink-0 rounded-full bg-hyper-dark-accent/10 flex items-center justify-center text-hyper-dark-accent">
                <Icon size={24} aria-hidden="true" />
              </div>
              <div>
                <p className="font-bold text-sm">{title}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{desc}</p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
