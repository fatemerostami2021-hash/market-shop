// همهٔ متن‌های سایت — فارسی و انگلیسی. برای تغییر هر متن فقط همین‌جا را ویرایش کنید.
// نکته: ساختار en باید دقیقاً مثل fa باشد (TypeScript اگر کلیدی جا بیفتد خطا می‌دهد).
import type { Locale } from './config'

const fa = {
  brand: { name: 'کیمیا مارت', logo1: 'کیمیا', logo2: 'مارِت', hyperino: 'هایپرینو' },
  meta: {
    title: 'کیمیا مارت | هایپرمارکت آنلاین',
    description: 'کیمیا مارت، هایپرمارکت آنلاین: خرید روزانهٔ کالاهای تازه و اصل با ارسال سریع و تضمین کیفیت.',
    ogAlt: 'کیمیا مارت — هایپرمارکت آنلاین',
    manifestDesc: 'فروشگاه آنلاین هایپرمارکت کیمیا',
  },
  currency: 'تومان',
  itemsUnit: 'کالا',
  off: (n: string) => `٪${n} تخفیف`,
  common: {
    viewAll: 'مشاهده همه', home: 'خانه', products: 'محصولات', startShopping: 'شروع خرید',
    backHome: 'بازگشت به خانه', close: 'بستن', allProducts: 'همه محصولات', discounts: 'تخفیف‌ها',
    best: 'پرفروش‌ها', new: 'تازه‌ها', allCategories: 'همه دسته‌ها', skip: 'پرش به محتوای اصلی',
  },
  header: {
    support: 'پشتیبانی', freeShipping: 'ارسال رایگان سفارش‌های بالای ۱,۵۰۰,۰۰۰ تومان در تهران',
    search: 'جستجوی کالا، برند یا دسته‌بندی...', searchLabel: 'جستجوی کالا', login: 'ورود / ثبت‌نام',
    wishlist: 'علاقه‌مندی‌ها', cart: 'سبد خرید', language: 'تغییر زبان به انگلیسی', theme: 'تغییر پوسته روشن/تاریک',
    club: 'باشگاه مشتریان', branches: 'شعب هایپرینو', mainNav: 'ناوبری اصلی', social: 'شبکه‌های اجتماعی',
    menu: 'منو', openMenu: 'باز کردن منو',
  },
  nav: {
    categories: 'دسته‌بندی کالاها', best: 'پرفروش‌ها', new: 'تازه‌ها',
    filters: 'فیلترها', price: 'محدوده قیمت (تومان)', min: 'از', max: 'تا',
    brands: 'برند', discounted: 'فقط کالاهای تخفیف‌دار', sort: 'مرتب‌سازی',
    apply: 'اعمال فیلتر', reset: 'پاک کردن',
    sorts: { newest: 'جدیدترین', cheap: 'ارزان‌ترین', expensive: 'گران‌ترین' },
  },
  hero: {
    badge: 'تازه، اصیل، انتخاب‌شده',
    title1: 'خرید روزانه، با کیفیتی که', title2: 'شایستهٔ شماست',
    text: 'هزاران کالای تازه و منتخب، از قفسه تا خانهٔ شما؛ سریع، مطمئن و با تضمین کیفیت هایپرینو.',
    cta: 'شروع خرید', offers: 'مشاهده پیشنهادها',
    stat1: 'رضایت مشتریان', stat1v: '۹۸٪', stat2: 'کالای منتخب', stat2v: '+۱۲,۰۰۰', stat3: 'ارسال سریع', stat3v: '۴۵ دقیقه',
    imgAlt: 'سبد خرید پر از میوه، سبزی و کالاهای تازهٔ کیمیا مارت',
  },
  categoriesSection: { kicker: 'هر آنچه نیاز دارید', title: 'خرید بر اساس دسته‌بندی', all: 'همه دسته‌ها' },
  featured: {
    specialTitle: 'پیشنهادهای ویژه هایپرینو', specialKicker: 'فرصت محدود',
    bestTitle: 'پرفروش‌های این هفته', bestKicker: 'انتخاب هزاران مشتری',
  },
  banner: {
    kicker: 'جشنواره آخر هفته هایپرینو', pre: 'تا', post: 'تخفیف روی تازه‌های فصل', percent: '٪۳۵',
    text: 'از پنجشنبه تا شنبه؛ میوه، سبزیجات و پروتئین تازه با تضمین بازگشت وجه.', cta: 'همین حالا خرید کنید',
  },
  why: {
    kicker: 'همراه شما، از انتخاب تا تحویل', title: 'چرا هایپرینو؟',
    items: [
      { title: 'تحویل دقیق', desc: 'ارسال زمان‌بندی‌شده و سریع' },
      { title: 'بازگشت آسان', desc: 'ضمانت بی‌قیدوشرط تا ۷ روز' },
      { title: 'تضمین اصالت', desc: 'همه کالاها از تأمین‌کننده معتبر' },
      { title: 'پشتیبانی واقعی', desc: 'پاسخ‌گویی هر روز از ۸ صبح تا ۱۲ شب' },
    ],
  },
  bundles: {
    kicker: 'هر روز یک انتخاب تازه', title: 'پیشنهادهای خوشمزهٔ امروز', tomorrow: 'دیدن پیشنهاد فردا', shop: 'مشاهده کالاهای این بسته',
    items: [
      { tag: 'پیشنهاد امروز', title: 'صبحانهٔ دونفرهٔ کامل', desc: 'نان تازه، پنیر، عسل، کره، آب‌پرتقال و قهوه', price: '۲۴۹,۰۰۰' },
      { tag: 'انتخاب سرآشپز', title: 'سبد ناهار سالم', desc: 'فیلهٔ سالمون، سبزیجات تازه، کینوا و سس لیمو', price: '۸۹۰,۰۰۰' },
      { tag: 'تخفیف ۲۵٪', title: 'پک دورهمی سینمایی', desc: 'پاپ‌کورن، چیپس، دیپ پنیر و نوشیدنی برای ۴ نفر', price: '۵۹۹,۰۰۰' },
    ],
  },
  app: {
    badge: 'خرید همیشه همراه شما', title1: 'اپلیکیشن کیمیا مارت؛ سریع‌تر،', title2: 'شخصی‌تر، ساده‌تر',
    text: 'بدون نیاز به فروشگاه اپلیکیشن، با یک کلیک کیمیا مارت را روی گوشی خود نصب کنید و مثل یک اپ معمولی از صفحهٔ اصلی گوشی باز کنید.',
    f1: 'نصب سریع', f2: 'بدون اشغال حافظهٔ زیاد', f3: 'همیشه به‌روز',
    install: 'نصب اپلیکیشن', howTo: 'روش نصب اپلیکیشن', installed: 'اپلیکیشن روی این دستگاه نصب است.',
    clickHint: 'برای نصب اپلیکیشن کلیک کنید', installAria: 'نصب اپلیکیشن کیمیا مارت', imgAlt: 'اپلیکیشن کیمیا مارت روی گوشی',
    helpTitle: 'نصب کیمیا مارت روی گوشی',
    ios: ['سایت را در Safari باز کنید.', 'روی دکمهٔ اشتراک‌گذاری (Share) بزنید.', 'گزینهٔ Add to Home Screen را انتخاب کنید.'],
    android: ['سایت را در Chrome باز کنید.', 'منوی سه‌نقطه (⋮) را بزنید.', 'گزینهٔ Install app یا Add to Home screen را انتخاب کنید.'],
  },
  newsletter: {
    title: 'از تخفیف‌ها زودتر باخبر شوید', text: 'خبرنامه هایپرینو؛ پیشنهادهای شخصی، تازه‌های بازار و کدهای تخفیف اختصاصی.',
    placeholder: 'ایمیل یا شماره موبایل شما', join: 'عضویت', thanks: 'ممنون! به‌زودی برای شما پیام می‌فرستیم.', label: 'ایمیل یا شماره موبایل',
  },
  footer: {
    tagline: 'هایپرمارکت تجربه‌محور آنلاین کیمیا مارت؛ کالاهای اصلی، انتخاب دقیق و تحویل قابل اعتماد.',
    about: 'درباره هایپرینو', guide: 'راهنمای خرید', service: 'خدمات مشتریان',
    rights: '© ۱۴۰۵ کیمیا مارت — تمامی حقوق محفوظ است.', designedBy: 'طراحی و توسعه:', trust: 'نماد اعتماد الکترونیکی و ساماندهی',
    links: {
      about: 'داستان ما', partnership: 'همکاری با ما', careers: 'فرصت‌های شغلی', contact: 'تماس با ما',
      'how-to-order': 'روش ثبت سفارش', payment: 'شیوه‌های پرداخت', shipping: 'نحوه ارسال سفارش', privacy: 'حریم خصوصی',
      tracking: 'پیگیری سفارش', returns: 'رویه بازگرداندن کالا', faq: 'پرسش‌های متداول', report: 'گزارش مشکل',
    } as Record<string, string>,
  },
  social: { telegram: 'تلگرام', instagram: 'اینستاگرام', linkedin: 'لینکدین', whatsapp: 'واتساپ' },
  cart: {
    title: 'سبد خرید', subtitle: 'مرور و نهایی‌سازی', empty: 'سبد خرید شما خالی است.', browse: 'مشاهده محصولات',
    inc: 'افزایش', dec: 'کاهش', remove: 'حذف', clear: 'خالی کردن سبد', summary: 'خلاصه سفارش', subtotal: 'جمع کالاها',
    freeShip: 'ارسال رایگان بالای ۱٬۵۰۰٬۰۰۰ تومان (تهران)', checkout: 'پرداخت آنلاین به‌زودی فعال می‌شود',
    metaTitle: 'سبد خرید | کیمیا مارت',
  },
  product: {
    add: 'افزودن به سبد خرید', added: 'به سبد اضافه شد', addAria: 'افزودن به سبد', inStock: 'موجود در انبار', outOfStock: 'ناموجود',
    rating: '۴.۸', ratingAria: 'امتیاز ۴.۸ از ۵', brand: 'کیمیا مارت',
  },
  list: {
    metaTitle: 'محصولات | کیمیا مارت', all: 'همه محصولات', searchFor: (q: string) => `نتایج جستجو برای «${q}»`,
    filters: 'فیلترها', category: 'دسته‌بندی', allCats: 'همه دسته‌ها', price: 'محدودهٔ قیمت (تومان)', from: 'از', to: 'تا',
    onlyDiscounted: 'فقط کالاهای تخفیف‌دار', sort: 'مرتب‌سازی', apply: 'اعمال فیلتر', clear: 'پاک کردن',
    none: 'محصولی با این فیلترها پیدا نشد.',
    sorts: { newest: 'جدیدترین', best: 'پرفروش‌ترین', cheap: 'ارزان‌ترین', expensive: 'گران‌ترین' },
    sections: { best: 'پرفروش‌ها', new: 'تازه‌ها', discounts: 'تخفیف‌ها' } as Record<string, string>,
  },
  categoriesPage: { metaTitle: 'دسته‌بندی کالاها | کیمیا مارت', title: 'دسته‌بندی کالاها', subtitle: 'هر آنچه نیاز دارید' },
  club: {
    metaTitle: 'باشگاه مشتریان | کیمیا مارت', title: 'باشگاه مشتریان', subtitle: 'خرید کنید، امتیاز بگیرید',
    benefits: [
      { title: 'امتیاز با هر خرید', text: 'از هر خرید امتیاز بگیرید و در خریدهای بعدی استفاده کنید.' },
      { title: 'تخفیف اختصاصی اعضا', text: 'پیشنهادهای ویژه‌ای که فقط برای اعضای باشگاه نمایش داده می‌شود.' },
      { title: 'هدیه مناسبتی', text: 'در مناسبت‌ها و جشنواره‌ها هدیه و کد تخفیف دریافت کنید.' },
      { title: 'سطح‌های عضویت', text: 'هرچه بیشتر خرید کنید، به سطح بالاتر و مزایای بیشتر می‌رسید.' },
    ],
    joinTitle: 'به باشگاه مشتریان کیمیا مارت بپیوندید',
    joinText: 'عضویت پس از فعال شدن حساب کاربری در سایت امکان‌پذیر خواهد بود. تا آن زمان خرید خود را ادامه دهید.',
  },
  branches: { metaTitle: 'شعب هایپرینو | کیمیا مارت', title: 'شعب هایپرینو', subtitle: 'به ما سر بزنید', directions: 'مسیریابی' },
  notFound: { text: 'صفحه‌ای که دنبالش بودید پیدا نشد.', code: '۴۰۴' },
  cookie: {
    text: 'ما برای نگه‌داشتن سبد خرید، زبان و پوستهٔ انتخابی شما از حافظهٔ مرورگر استفاده می‌کنیم. از ردیاب تبلیغاتی استفاده نمی‌شود.',
    ok: 'متوجه شدم', label: 'اطلاعیهٔ کوکی',
  },
}

export type Messages = typeof fa

const en: Messages = {
  brand: { name: 'Kimia Mart', logo1: 'Kimia', logo2: 'Mart', hyperino: 'Hyperino' },
  meta: {
    title: 'Kimia Mart | Online Hypermarket',
    description: 'Kimia Mart, your online hypermarket: everyday fresh and authentic groceries with fast delivery and a quality guarantee.',
    ogAlt: 'Kimia Mart — Online Hypermarket',
    manifestDesc: 'Kimia online hypermarket',
  },
  currency: 'Toman',
  itemsUnit: 'items',
  off: (n: string) => `${n}% off`,
  common: {
    viewAll: 'View all', home: 'Home', products: 'Products', startShopping: 'Start shopping',
    backHome: 'Back to home', close: 'Close', allProducts: 'All products', discounts: 'Deals',
    best: 'Best Sellers', new: 'New Arrivals', allCategories: 'All categories', skip: 'Skip to main content',
  },
  header: {
    support: 'Support', freeShipping: 'Free delivery on orders over 1,500,000 Toman in Tehran',
    search: 'Search products, brands or categories...', searchLabel: 'Search products', login: 'Sign in / Register',
    wishlist: 'Wishlist', cart: 'Shopping cart', language: 'Switch language to Persian', theme: 'Toggle light/dark theme',
    club: 'Customer Club', branches: 'Our Branches', mainNav: 'Main navigation', social: 'Social media',
    menu: 'Menu', openMenu: 'Open menu',
  },
  nav: {
    categories: 'Categories', best: 'Best Sellers', new: 'New Arrivals',
    filters: 'Filters', price: 'Price range (Toman)', min: 'From', max: 'To',
    brands: 'Brand', discounted: 'Discounted only', sort: 'Sort by',
    apply: 'Apply filters', reset: 'Reset',
    sorts: { newest: 'Newest', cheap: 'Cheapest', expensive: 'Most expensive' },
  },
  hero: {
    badge: 'Fresh, authentic, hand-picked',
    title1: 'Everyday shopping, with the quality', title2: 'you deserve',
    text: 'Thousands of fresh, selected products, from the shelf to your home — fast, reliable and backed by the Hyperino quality guarantee.',
    cta: 'Start shopping', offers: 'View offers',
    stat1: 'Customer satisfaction', stat1v: '98%', stat2: 'Selected products', stat2v: '12,000+', stat3: 'Fast delivery', stat3v: '45 min',
    imgAlt: 'A market basket full of fresh fruit, vegetables and groceries from Kimia Mart',
  },
  categoriesSection: { kicker: 'Everything you need', title: 'Shop by category', all: 'All categories' },
  featured: {
    specialTitle: 'Hyperino Special Offers', specialKicker: 'Limited time',
    bestTitle: 'This Week’s Best Sellers', bestKicker: 'Chosen by thousands of customers',
  },
  banner: {
    kicker: 'Hyperino Weekend Festival', pre: 'Up to', post: 'off seasonal fresh picks', percent: '35%',
    text: 'Thursday to Saturday: fresh fruit, vegetables and protein with a money-back guarantee.', cta: 'Shop now',
  },
  why: {
    kicker: 'With you, from choosing to delivery', title: 'Why Hyperino?',
    items: [
      { title: 'On-time delivery', desc: 'Scheduled, fast shipping' },
      { title: 'Easy returns', desc: 'No-questions-asked guarantee for 7 days' },
      { title: 'Authenticity guaranteed', desc: 'Every product from a trusted supplier' },
      { title: 'Real support', desc: 'Answering every day from 8 AM to midnight' },
    ],
  },
  bundles: {
    kicker: 'A fresh pick every day', title: 'Today’s Tasty Offers', tomorrow: 'See tomorrow’s offer', shop: 'Shop this bundle',
    items: [
      { tag: 'Offer of the day', title: 'Complete Breakfast for Two', desc: 'Fresh bread, cheese, honey, butter, orange juice and coffee', price: '249,000' },
      { tag: 'Chef’s choice', title: 'Healthy Lunch Basket', desc: 'Salmon fillet, fresh vegetables, quinoa and lemon sauce', price: '890,000' },
      { tag: '25% off', title: 'Movie Night Party Pack', desc: 'Popcorn, chips, cheese dip and drinks for 4 people', price: '599,000' },
    ],
  },
  app: {
    badge: 'Shopping always with you', title1: 'The Kimia Mart app: faster,', title2: 'more personal, simpler',
    text: 'No app store needed — install Kimia Mart on your phone in one click and open it from your home screen like a regular app.',
    f1: 'Quick install', f2: 'Light on storage', f3: 'Always up to date',
    install: 'Install the app', howTo: 'How to install the app', installed: 'The app is installed on this device.',
    clickHint: 'Click to install the app', installAria: 'Install the Kimia Mart app', imgAlt: 'The Kimia Mart app on a phone',
    helpTitle: 'Install Kimia Mart on your phone',
    ios: ['Open the site in Safari.', 'Tap the Share button.', 'Choose Add to Home Screen.'],
    android: ['Open the site in Chrome.', 'Tap the three-dot menu (⋮).', 'Choose Install app or Add to Home screen.'],
  },
  newsletter: {
    title: 'Be the first to know about deals', text: 'The Hyperino newsletter: personal offers, market news and exclusive discount codes.',
    placeholder: 'Your email or mobile number', join: 'Subscribe', thanks: 'Thank you! We will message you soon.', label: 'Email or mobile number',
  },
  footer: {
    tagline: 'Kimia Mart, the experience-driven online hypermarket: authentic goods, careful selection and reliable delivery.',
    about: 'About Hyperino', guide: 'Shopping guide', service: 'Customer service',
    rights: '© 2026 Kimia Mart — All rights reserved.', designedBy: 'Designed & developed by:', trust: 'Electronic trust & organization badges',
    links: {
      about: 'Our story', partnership: 'Partner with us', careers: 'Careers', contact: 'Contact us',
      'how-to-order': 'How to order', payment: 'Payment methods', shipping: 'Shipping', privacy: 'Privacy policy',
      tracking: 'Order tracking', returns: 'Return policy', faq: 'FAQ', report: 'Report a problem',
    },
  },
  social: { telegram: 'Telegram', instagram: 'Instagram', linkedin: 'LinkedIn', whatsapp: 'WhatsApp' },
  cart: {
    title: 'Shopping cart', subtitle: 'Review and finalize', empty: 'Your cart is empty.', browse: 'Browse products',
    inc: 'Increase', dec: 'Decrease', remove: 'Remove', clear: 'Clear cart', summary: 'Order summary', subtotal: 'Subtotal',
    freeShip: 'Free delivery over 1,500,000 Toman (Tehran)', checkout: 'Online payment coming soon',
    metaTitle: 'Cart | Kimia Mart',
  },
  product: {
    add: 'Add to cart', added: 'Added to cart', addAria: 'Add to cart', inStock: 'In stock', outOfStock: 'Out of stock',
    rating: '4.8', ratingAria: 'Rated 4.8 out of 5', brand: 'Kimia Mart',
  },
  list: {
    metaTitle: 'Products | Kimia Mart', all: 'All products', searchFor: (q: string) => `Search results for “${q}”`,
    filters: 'Filters', category: 'Category', allCats: 'All categories', price: 'Price range (Toman)', from: 'From', to: 'To',
    onlyDiscounted: 'Discounted items only', sort: 'Sort by', apply: 'Apply filters', clear: 'Clear',
    none: 'No products match these filters.',
    sorts: { newest: 'Newest', best: 'Best selling', cheap: 'Cheapest', expensive: 'Most expensive' },
    sections: { best: 'Best Sellers', new: 'New Arrivals', discounts: 'Deals' },
  },
  categoriesPage: { metaTitle: 'Categories | Kimia Mart', title: 'Categories', subtitle: 'Everything you need' },
  club: {
    metaTitle: 'Customer Club | Kimia Mart', title: 'Customer Club', subtitle: 'Shop, earn points',
    benefits: [
      { title: 'Points on every purchase', text: 'Earn points on every order and use them on your next purchases.' },
      { title: 'Member-only discounts', text: 'Special offers shown only to club members.' },
      { title: 'Occasion gifts', text: 'Get gifts and discount codes on holidays and festivals.' },
      { title: 'Membership tiers', text: 'The more you shop, the higher your tier and the more benefits you unlock.' },
    ],
    joinTitle: 'Join the Kimia Mart Customer Club',
    joinText: 'Membership will be available once user accounts are enabled on the site. Until then, keep shopping.',
  },
  branches: { metaTitle: 'Our Branches | Kimia Mart', title: 'Our Branches', subtitle: 'Come visit us', directions: 'Get directions' },
  notFound: { text: 'The page you were looking for could not be found.', code: '404' },
  cookie: {
    text: 'We use your browser’s storage to keep your cart, language and theme. No advertising trackers are used.',
    ok: 'Got it', label: 'Cookie notice',
  },
}

export const DICT: Record<Locale, Messages> = { fa, en }
