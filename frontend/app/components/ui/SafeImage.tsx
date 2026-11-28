'use client'
// عکس بهینه‌شده (next/image). اگر فایل پیدا نشد یا لود نشد، به‌جایش جای‌نگهدار (آیکون) نشان داده می‌شود.
import Image from 'next/image'
import { useState } from 'react'

export default function SafeImage({ src, alt, sizes, priority = false, className = '', fallback }: {
  src: string; alt: string; sizes: string; priority?: boolean; className?: string; fallback: React.ReactNode
}) {
  const [failed, setFailed] = useState(false)
  if (failed) return <>{fallback}</>
  return (
    <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${className}`} onError={() => setFailed(true)} />
  )
}
