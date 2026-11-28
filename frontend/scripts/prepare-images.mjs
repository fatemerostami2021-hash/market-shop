// scripts/prepare-images.mjs
// عکس‌های اصلی را از public/images-market برمی‌دارد و با نام تمیز در public/images کپی می‌کند.
// نام فایل‌ها را لازم نیست دقیق بنویسی؛ از روی کلمهٔ کلیدی تشخیص می‌دهد (مثلاً هر فایلی که "dairy" دارد).
// اجرا: npm run prepare-images   (قبل از npm run dev و npm run build هم خودکار اجرا می‌شود)
import { existsSync, mkdirSync, readdirSync, copyFileSync, statSync } from 'node:fs'
import { join, extname } from 'node:path'

const SRC = join(process.cwd(), 'public', 'images-market')
const DEST = join(process.cwd(), 'public', 'images')
// عکس‌ها را هم در images-market و هم مستقیم در images پیدا می‌کند

// نام نهایی  ←  کلمه‌های کلیدی نام فایل
// ترتیب مهم است: قاعده‌های دقیق‌تر (اپلیکیشن و بسته‌ها) اول می‌آیند تا با دسته‌ها اشتباه نشوند
const RULES = [
  { out: 'app', words: ['app-showcase', 'showcase'], where: 'بخش «اپلیکیشن کیمیا مارت»' },
  { out: 'bundle-breakfast', words: ['for-two', 'for two'], where: 'بستهٔ «صبحانهٔ دونفره»' },
  { out: 'bundle-lunch', words: ['quinoa', 'lunch'], where: 'بستهٔ «سبد ناهار سالم»' },
  { out: 'bundle-party', words: ['movie', 'party'], where: 'بستهٔ «پک دورهمی سینمایی»' },
  { out: 'hero-market', words: ['hero'], where: 'بنر اصلی صفحه اول (Hero)' },
  { out: 'produce', words: ['produce', 'basket'], where: 'دستهٔ «میوه و سبزی»' },
  { out: 'dairy', words: ['dairy'], where: 'دستهٔ «لبنیات»' },
  { out: 'meat-seafood', words: ['meat', 'seafood'], where: 'دستهٔ «پروتئینی»' },
  { out: 'beverages', words: ['beverage', 'drink'], where: 'دستهٔ «نوشیدنی»' },
  { out: 'staples', words: ['stapl'], where: 'دستهٔ «کالاهای اساسی»' },
  { out: 'bakery', words: ['bakery', 'bread', 'pastr'], where: 'دستهٔ «نان و شیرینی»' },
  { out: 'breakfast', words: ['breakfast'], where: 'دستهٔ «صبحانه»' },
  { out: 'snacks', words: ['snack'], where: 'دستهٔ «تنقلات»' },
]
const EXT = new Set(['.png']) // فقط png (مسیرهای سایت با پسوند .png نوشته شده‌اند)

mkdirSync(DEST, { recursive: true })

const listPng = (dir) => (existsSync(dir) ? readdirSync(dir) : [])
  .filter((f) => EXT.has(extname(f).toLowerCase()) && statSync(join(dir, f)).isFile())
  .map((f) => ({ name: f, dir }))
const files = [...listPng(SRC), ...listPng(DEST)]
const used = new Set()
let missing = 0

for (const r of RULES) {
  // اگر فایل تمیز (مثلاً dairy.png) همین الان وجود دارد همان را بردار
  const clean = files.find((f) => f.dir === DEST && f.name === `${r.out}.png`)
  const hit = clean || files.find((f) => !used.has(f.name) && r.words.some((w) => f.name.toLowerCase().includes(w)))
  if (!hit) { console.log(`⚠ عکسی برای «${r.where}» پیدا نشد (کلمهٔ کلیدی: ${r.words.join(' / ')})`); missing++; continue }
  used.add(hit.name)
  if (join(hit.dir, hit.name) !== join(DEST, `${r.out}.png`)) copyFileSync(join(hit.dir, hit.name), join(DEST, `${r.out}.png`))
  console.log(`✓ ${hit.name}  →  images/${r.out}.png   (${r.where})`)
}
const notPng = (existsSync(SRC) ? readdirSync(SRC) : []).filter((f) => !EXT.has(extname(f).toLowerCase()) && /\.(jpe?g|webp|avif|gif)$/i.test(f))
if (notPng.length) console.log(`⚠ این فایل‌ها png نیستند و نادیده گرفته شدند (به png تبدیل کن): ${notPng.join(', ')}`)
const extra = files.filter((f) => !used.has(f.name) && !RULES.some((r) => f.name === `${r.out}.png`))
if (extra.length) console.log(`ℹ فایل‌های بدون جایگاه: ${extra.map((f) => f.name).join(', ')}`)
if (missing === 0) console.log('✓ همهٔ عکس‌ها آماده است.')
