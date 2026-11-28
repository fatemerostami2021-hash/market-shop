// جای‌نگهدار تصویر: اگر src داده شود عکس نشان می‌دهد، وگرنه (یا اگر فایل نبود) یک آیکون
import type { IconType } from 'react-icons'
import SafeImage from './SafeImage'

export default function ImageSlot({
  src, alt, icon: Icon, iconSize = 48, tone = 'auto', imgClassName = '', sizes = '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw', priority = false,
}: {
  src?: string | null
  alt: string
  icon: IconType
  iconSize?: number
  tone?: 'auto' | 'dark'
  imgClassName?: string
  sizes?: string
  priority?: boolean
}) {
  const bg = tone === 'dark'
    ? 'from-[#241c12] to-[#0d0d0d] text-hyper-dark-accent/50'
    : 'from-gray-100 to-gray-200 text-gray-400 dark:from-[#1f1f1f] dark:to-[#0f0f0f] dark:text-hyper-dark-accent/50'
  const placeholder = (
    <div role="img" aria-label={alt} className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br ${bg}`}>
      <Icon size={iconSize} aria-hidden="true" />
    </div>
  )
  return (
    <div className="relative w-full h-full overflow-hidden">
      {src ? <SafeImage src={src} alt={alt} sizes={sizes} priority={priority} className={imgClassName} fallback={placeholder} /> : placeholder}
    </div>
  )
}
