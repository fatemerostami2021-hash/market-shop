'use client'
import { useSyncExternalStore } from 'react'

// false در سرور و هنگام hydration، true بعد از آن — برای نمایش داده‌های مرورگر (سبد خرید، localStorage) بدون خطای hydration
const subscribe = () => () => {}
export const useMounted = () => useSyncExternalStore(subscribe, () => true, () => false)
