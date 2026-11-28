// نصب اپلیکیشن (PWA) — تصویر و دکمه هر دو قابل کلیک برای نصب هستند
'use client'
import { useEffect, useState } from 'react'
import { IoCheckmarkCircleOutline, IoClose, IoDownloadOutline, IoPhonePortraitOutline } from 'react-icons/io5'
import '../../../src/lib/pwa'
import { useLocale } from '../LocaleProvider'
import ImageSlot from '../ui/ImageSlot'
import { IMAGES } from '../../../src/data/images'

export default function AppDownload() {
  const { t } = useLocale()
  const a = t.app
  const [canInstall, setCanInstall] = useState(false)
  const [installed, setInstalled] = useState(false)
  const [help, setHelp] = useState(false)
  const [ios, setIos] = useState(false)

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const standalone = window.matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone
    setInstalled(!!standalone)
    setIos(/iphone|ipad|ipod/i.test(navigator.userAgent))
    setCanInstall(!!window.__deferredInstallPrompt)
    const onReady = () => setCanInstall(true)
    const onInstalled = () => { setInstalled(true); setCanInstall(false) }
    window.addEventListener('pwa-installable', onReady)
    window.addEventListener('appinstalled', onInstalled)
    return () => { window.removeEventListener('pwa-installable', onReady); window.removeEventListener('appinstalled', onInstalled) }
  }, [])
  /* eslint-enable react-hooks/set-state-in-effect */

  const install = async () => {
    const ev = window.__deferredInstallPrompt
    if (!ev) { setHelp(true); return }
    await ev.prompt()
    const { outcome } = await ev.userChoice
    window.__deferredInstallPrompt = undefined
    setCanInstall(false)
    if (outcome === 'accepted') setInstalled(true)
  }

  return (
    <section className="bg-black py-16 my-6">
      <div className="container mx-auto px-6 grid md:grid-cols-2 items-center gap-10">
        <div className="order-last md:order-none">
          <button onClick={install} aria-label={a.installAria} className="group relative block w-full rounded-3xl overflow-hidden border border-hyper-dark-border hover:border-hyper-dark-accent transition-colors">
            <div className="aspect-[7/5]"><ImageSlot tone="dark" src={IMAGES.app} alt={a.imgAlt} sizes="(min-width: 768px) 50vw, 100vw" icon={IoPhonePortraitOutline} iconSize={96} imgClassName="group-hover:scale-105 transition-transform duration-700" /></div>
            {!installed && (
              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-hyper-dark-accent text-black text-xs font-black px-4 py-2 rounded-full">
                {a.clickHint}
              </span>
            )}
          </button>
        </div>
        <div>
          <span className="inline-block text-xs border border-hyper-dark-accent text-hyper-dark-accent rounded-full px-4 py-1.5 mb-5">{a.badge}</span>
          <h2 className="text-3xl font-black text-white leading-snug mb-4">{a.title1}<br />{a.title2}</h2>
          <p className="text-gray-300 text-sm leading-7 mb-6">
            {a.text}
          </p>
          <div className="flex flex-wrap gap-4 mb-8 text-gray-300 text-sm">
            <span className="flex items-center gap-1"><IoCheckmarkCircleOutline className="text-hyper-dark-accent" aria-hidden="true" /> {a.f1}</span>
            <span className="flex items-center gap-1"><IoCheckmarkCircleOutline className="text-hyper-dark-accent" aria-hidden="true" /> {a.f2}</span>
            <span className="flex items-center gap-1"><IoCheckmarkCircleOutline className="text-hyper-dark-accent" aria-hidden="true" /> {a.f3}</span>
          </div>
          {installed ? (
            <p className="flex items-center gap-2 text-hyper-dark-accent font-bold"><IoCheckmarkCircleOutline size={22} aria-hidden="true" /> {a.installed}</p>
          ) : (
            <button onClick={install} className="flex items-center gap-2 bg-hyper-dark-accent text-black rounded-xl px-6 py-3.5 font-black hover:scale-105 transition-transform">
              <IoDownloadOutline size={22} aria-hidden="true" /> {canInstall ? a.install : a.howTo}
            </button>
          )}
        </div>
      </div>

      {help && (
        <div className="fixed inset-0 z-[100] bg-black/70 flex items-center justify-center p-6" onClick={() => setHelp(false)}>
          <div role="dialog" aria-modal="true" aria-label={a.helpTitle} className="relative bg-hyper-dark-card border border-hyper-dark-border rounded-3xl p-8 max-w-md w-full text-white" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setHelp(false)} aria-label={t.common.close} className="absolute top-4 end-4 text-gray-400 hover:text-white"><IoClose size={22} aria-hidden="true" /></button>
            <h3 className="font-black text-lg mb-4">{a.helpTitle}</h3>
            <ol className="space-y-3 text-sm text-gray-300 leading-7 list-decimal ps-5">
              {(ios ? a.ios : a.android).map((step) => <li key={step}>{step}</li>)}
            </ol>
          </div>
        </div>
      )}
    </section>
  )
}
