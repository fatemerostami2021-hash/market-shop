# کیمیا مارت — هایپرمارکت آنلاین (Kimia Mart)

وب‌سایت دوزبانه (فارسی RTL / انگلیسی LTR) — فرانت‌اند Next.js و بک‌اند Express + PostgreSQL.

## اجرا روی کامپیوتر

```bash
cd frontend
npm install
npm run dev
```

بک‌اند (اختیاری — اگر روشن نباشد، سایت از داده نمونه استفاده می‌کند):

```bash
cd backend
npm install
npm run dev
```

## عکس‌ها

1. عکس‌های PNG را در `frontend/public/images-market/` بگذار.
2. `npm run prepare-images` (یا خود `npm run dev` / `npm run build`) آن‌ها را با نام تمیز به `frontend/public/images/` کپی می‌کند.
3. جایگاه هر عکس در `frontend/src/data/images.ts` تعریف شده است.

| فایل نهایی | جای نمایش |
|---|---|
| hero-market.png | بنر اصلی صفحه اول |
| produce.png | دستهٔ میوه و سبزی (دایره‌ها، صفحهٔ دسته‌ها، کالاهای همین دسته) |
| dairy.png | دستهٔ لبنیات |
| meat-seafood.png | دستهٔ پروتئینی |
| beverages.png | دستهٔ نوشیدنی |
| staples.png | دستهٔ کالاهای اساسی |
| bakery.png | دستهٔ نان و شیرینی |
| breakfast.png | دستهٔ صبحانه |
| snacks.png | دستهٔ تنقلات |
| app.png | بخش «اپلیکیشن کیمیا مارت» |
| bundle-breakfast.png / bundle-lunch.png / bundle-party.png | سه بستهٔ «پیشنهادهای خوشمزهٔ امروز» |

عکس‌های هنوز ساخته‌نشده (اختیاری): عکس دستهٔ شوینده و بهداشتی — مسیرشان را در `images.ts` فعال کن.

اسکریپت عکس‌ها هم `images-market` و هم خود `images` را می‌گردد.

## کالاها و دیتابیس

برای اضافه شدن کالاهای دسته‌های پروتئینی، نان، صبحانه، تنقلات و کالاهای اساسی به دیتابیس، یک بار `backend/seed.sql` را دوباره اجرا کن (تکراری اضافه نمی‌کند). تا آن موقع، سایت برای دسته‌هایی که در دیتابیس کالا ندارند از داده نمونه استفاده می‌کند.

## دو زبانه بودن

- همهٔ متن‌ها در `frontend/src/i18n/dict.ts` است (فارسی و انگلیسی کنار هم).
- زبان در کوکی `locale` ذخیره می‌شود؛ سرور همان زبان را رندر می‌کند.
- متن صفحه‌های فوتر: `src/data/info.ts` — شعب: `src/data/branches.ts` — تماس و لینک‌ها: `src/data/site.ts`.
- نام و توضیح کالا: انگلیسی از دیتابیس، فارسی از `FA_NAMES` / `FA_DESC` در `src/lib/products.ts` (برای کالای جدید آن‌ها را اضافه کن).

## دستورهای بررسی

```bash
npm run typecheck
npm run lint
npm run build
```

## انتشار (Vercel)

متغیرهای `NEXT_PUBLIC_API_URL` و `NEXT_PUBLIC_SITE_URL` را در تنظیمات Vercel بگذار (نمونه: `frontend/.env.example`).
