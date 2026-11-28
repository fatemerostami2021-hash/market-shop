import { SITE } from './site'
import type { Locale } from '../i18n/config'

// شعب — فقط شعبه‌ای که در فوتر سایت بود ثبت شده. شعب واقعی دیگر را اینجا اضافه کنید.
export interface Branch { name: string; address: string; phone: string; hours?: string }
export const getBranches = (l: Locale): Branch[] => [
  { name: l === 'fa' ? 'شعبه مرکزی' : 'Main branch', address: SITE.address[l], phone: SITE.phoneDisplay[l] },
  // { name: l === 'fa' ? 'شعبه ...' : 'Branch ...', address: '...', phone: '...', hours: l === 'fa' ? 'هر روز ۸ تا ۲۴' : 'Daily 8 AM – midnight' },
]
