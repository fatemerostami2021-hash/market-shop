// مسیر عکس‌های واقعی سایت. هر جا مقدار خالی باشد، به‌جای عکس یک آیکون نشان داده می‌شود.
// عکس‌های اصلی تو در public/images-market هستند؛ دستور `npm run prepare-images` آن‌ها را با نام تمیز در public/images کپی می‌کند
// (این دستور خودکار قبل از npm run dev و npm run build اجرا می‌شود).
export const IMAGES = {
  hero: '/images/hero-market.png',
  app: '/images/app.png',
  bundles: ['/images/bundle-breakfast.png', '/images/bundle-lunch.png', '/images/bundle-party.png'] as string[], // صبحانه، ناهار، دورهمی
  categories: {
    'fruits-veg': '/images/produce.png',
    dairy: '/images/dairy.png',
    protein: '/images/meat-seafood.png',
    drinks: '/images/beverages.png',
    staples: '/images/staples.png',
    bread: '/images/bakery.png',
    breakfast: '/images/breakfast.png',
    snacks: '/images/snacks.png',
    // household: '/images/household.png',  // عکس شوینده و بهداشتی (هنوز ساخته نشده)
  } as Record<string, string>,
}

// اگر کالایی عکس مخصوص نداشت، عکس دستهٔ خودش نشان داده شود (false = آیکون)
export const USE_CATEGORY_IMAGE_FOR_PRODUCTS = true

// عکس کالا: اول عکس خود کالا (image_url)، بعد عکس دستهٔ آن
export const productImage = (p: { image_url?: string | null; category?: string | null }) =>
  p.image_url || (USE_CATEGORY_IMAGE_FOR_PRODUCTS && p.category ? IMAGES.categories[p.category] : '') || ''
