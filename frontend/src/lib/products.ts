// دریافت محصولات از بک‌اند؛ اگر بک‌اند در دسترس نبود (مثلاً روی Vercel) از داده نمونه استفاده می‌شود
import { normalizeCategory } from './categories'

export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

export interface Product {
  id: number
  name: string
  description?: string | null
  price: number
  discount_price: number | null
  stock?: number
  image_url: string | null
  category?: string | null
  sold?: number
}

export const FA_NAMES: Record<string, string> = {
  'Fresh Milk 1L': 'شیر تازه ۱ لیتری',
  'Plain Yogurt 900g': 'ماست ساده ۹۰۰ گرمی',
  'White Cheese 400g': 'پنیر سفید ۴۰۰ گرمی',
  'Red Apples 1kg': 'سیب قرمز ۱ کیلویی',
  'Tomatoes 1kg': 'گوجه‌فرنگی ۱ کیلویی',
  'Cucumbers 1kg': 'خیار ۱ کیلویی',
  'Mineral Water 1.5L': 'آب معدنی ۱.۵ لیتری',
  'Orange Juice 1L': 'آب‌پرتقال ۱ لیتری',
  'Dish Soap 750ml': 'مایع ظرفشویی ۷۵۰ میلی‌لیتری',
  'Facial Tissue 200pcs': 'دستمال کاغذی ۲۰۰ برگ',
  'Chicken Breast 1kg': 'سینه مرغ ۱ کیلویی',
  'Ground Beef 500g': 'گوشت چرخ‌کردهٔ گوساله ۵۰۰ گرمی',
  'Salmon Fillet 400g': 'فیله ماهی سالمون ۴۰۰ گرمی',
  'Barbari Bread': 'نان بربری',
  'Chocolate Cake 400g': 'کیک شکلاتی ۴۰۰ گرمی',
  'Natural Honey 500g': 'عسل طبیعی ۵۰۰ گرمی',
  'Strawberry Jam 380g': 'مربای توت‌فرنگی ۳۸۰ گرمی',
  'Salted Pistachios 250g': 'پسته شور ۲۵۰ گرمی',
  'Potato Chips 150g': 'چیپس سیب‌زمینی ۱۵۰ گرمی',
  'Basmati Rice 5kg': 'برنج پاکستانی ۵ کیلویی',
  'Sunflower Oil 1.8L': 'روغن آفتابگردان ۱.۸ لیتری',
}
export const FA_DESC: Record<string, string> = {
  'Pasteurized whole milk': 'شیر کامل پاستوریزه',
  'Creamy plain yogurt': 'ماست ساده و کرمی',
  'Traditional white cheese': 'پنیر سفید سنتی',
  'Fresh red apples': 'سیب قرمز تازه',
  'Ripe tomatoes': 'گوجه‌فرنگی رسیده',
  'Fresh cucumbers': 'خیار تازه',
  'Natural mineral water': 'آب معدنی طبیعی',
  '100 percent orange juice': 'آب‌پرتقال ۱۰۰٪ طبیعی',
  'Lemon dish washing liquid': 'مایع ظرفشویی با رایحهٔ لیمو',
  'Soft 2-ply facial tissue': 'دستمال کاغذی نرم دو لایه',
  'Fresh skinless chicken breast': 'سینه مرغ تازه و بدون پوست',
  'Lean fresh ground beef': 'گوشت چرخ‌کردهٔ تازه و کم‌چرب',
  'Fresh Atlantic salmon fillet': 'فیله تازهٔ ماهی سالمون',
  'Freshly baked traditional flatbread': 'نان تازه و سنتی بربری',
  'Soft chocolate layer cake': 'کیک شکلاتی نرم و خامه‌ای',
  'Pure natural honey': 'عسل طبیعی و خالص',
  'Sweet strawberry fruit jam': 'مربای توت‌فرنگی خوش‌طعم',
  'Roasted and salted pistachios': 'پستهٔ بوداده و شور',
  'Crispy salted potato chips': 'چیپس سیب‌زمینی ترد و شور',
  'Long grain basmati rice': 'برنج بلند و معطر',
  'Refined sunflower cooking oil': 'روغن مایع آفتابگردان',
}
export const faName = (name: string) => FA_NAMES[name] || name
// نام و توضیح محصول بر اساس زبان (نام انگلیسی همان مقدار دیتابیس است)
export const pName = (name: string, l: 'fa' | 'en') => (l === 'fa' ? faName(name) : name)
export const pDesc = (d: string | null | undefined, l: 'fa' | 'en') => (d ? (l === 'fa' ? FA_DESC[d] || d : d) : '')
export const effectivePrice = (p: Product) => (p.discount_price && p.discount_price > 0 ? p.discount_price : p.price)
export const discountPercent = (p: Product) =>
  p.discount_price && p.discount_price > 0 && p.price > 0 ? Math.round((1 - p.discount_price / p.price) * 100) : 0
export const toman = (n: number, l: 'fa' | 'en' = 'fa') => Number(n).toLocaleString(l === 'fa' ? 'fa-IR' : 'en-US')

// داده نمونه (هم‌نام با seed.sql) — id بزرگ‌تر یعنی جدیدتر
export const SAMPLE_PRODUCTS: Product[] = [
  { id: 21, name: 'Sunflower Oil 1.8L', price: 175000, discount_price: 160000, image_url: null, category: 'staples', stock: 90, sold: 130, description: 'Refined sunflower cooking oil' },
  { id: 20, name: 'Basmati Rice 5kg', price: 650000, discount_price: null, image_url: null, category: 'staples', stock: 50, sold: 175, description: 'Long grain basmati rice' },
  { id: 19, name: 'Potato Chips 150g', price: 42000, discount_price: null, image_url: null, category: 'snacks', stock: 200, sold: 220, description: 'Crispy salted potato chips' },
  { id: 18, name: 'Salted Pistachios 250g', price: 290000, discount_price: 265000, image_url: null, category: 'snacks', stock: 45, sold: 90, description: 'Roasted and salted pistachios' },
  { id: 17, name: 'Strawberry Jam 380g', price: 78000, discount_price: null, image_url: null, category: 'breakfast', stock: 85, sold: 70, description: 'Sweet strawberry fruit jam' },
  { id: 16, name: 'Natural Honey 500g', price: 320000, discount_price: 295000, image_url: null, category: 'breakfast', stock: 40, sold: 110, description: 'Pure natural honey' },
  { id: 15, name: 'Chocolate Cake 400g', price: 120000, discount_price: null, image_url: null, category: 'bread', stock: 30, sold: 60, description: 'Soft chocolate layer cake' },
  { id: 14, name: 'Barbari Bread', price: 25000, discount_price: null, image_url: null, category: 'bread', stock: 100, sold: 280, description: 'Freshly baked traditional flatbread' },
  { id: 13, name: 'Salmon Fillet 400g', price: 690000, discount_price: 640000, image_url: null, category: 'protein', stock: 25, sold: 85, description: 'Fresh Atlantic salmon fillet' },
  { id: 12, name: 'Ground Beef 500g', price: 420000, discount_price: null, image_url: null, category: 'protein', stock: 35, sold: 140, description: 'Lean fresh ground beef' },
  { id: 11, name: 'Chicken Breast 1kg', price: 260000, discount_price: 240000, image_url: null, category: 'protein', stock: 60, sold: 230, description: 'Fresh skinless chicken breast' },
  { id: 10, name: 'Facial Tissue 200pcs', price: 30000, discount_price: null, image_url: null, category: 'household', stock: 150, sold: 40, description: 'Soft 2-ply facial tissue' },
  { id: 9, name: 'Dish Soap 750ml', price: 48000, discount_price: null, image_url: null, category: 'household', stock: 75, sold: 55, description: 'Lemon dish washing liquid' },
  { id: 8, name: 'Orange Juice 1L', price: 55000, discount_price: 50000, image_url: null, category: 'drinks', stock: 100, sold: 95, description: '100 percent orange juice' },
  { id: 7, name: 'Mineral Water 1.5L', price: 12000, discount_price: null, image_url: null, category: 'drinks', stock: 300, sold: 310, description: 'Natural mineral water' },
  { id: 6, name: 'Cucumbers 1kg', price: 32000, discount_price: null, image_url: null, category: 'fruits-veg', stock: 70, sold: 120, description: 'Fresh cucumbers' },
  { id: 5, name: 'Tomatoes 1kg', price: 38000, discount_price: null, image_url: null, category: 'fruits-veg', stock: 90, sold: 180, description: 'Ripe tomatoes' },
  { id: 4, name: 'Red Apples 1kg', price: 70000, discount_price: 65000, image_url: null, category: 'fruits-veg', stock: 60, sold: 210, description: 'Fresh red apples' },
  { id: 3, name: 'White Cheese 400g', price: 135000, discount_price: null, image_url: null, category: 'dairy', stock: 40, sold: 150, description: 'Traditional white cheese' },
  { id: 2, name: 'Plain Yogurt 900g', price: 62000, discount_price: 58000, image_url: null, category: 'dairy', stock: 80, sold: 260, description: 'Creamy plain yogurt' },
  { id: 1, name: 'Fresh Milk 1L', price: 45000, discount_price: null, image_url: null, category: 'dairy', stock: 120, sold: 340, description: 'Pasteurized whole milk' },
]

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const normalize = (p: any): Product => ({
  id: Number(p.id),
  name: String(p.name),
  description: p.description ?? null,
  price: Number(p.price),
  discount_price: p.discount_price != null ? Number(p.discount_price) : null,
  stock: p.stock != null ? Number(p.stock) : undefined,
  image_url: p.image_url ?? null,
  category: normalizeCategory(p.category),
  sold: p.sold != null ? Number(p.sold) : undefined,
})

async function get(path: string) {
  const res = await fetch(`${API_URL}${path}`, { next: { revalidate: 60 }, signal: AbortSignal.timeout(3000) })
  if (!res.ok) throw new Error(String(res.status))
  return res.json()
}

export async function fetchProducts(): Promise<Product[]> {
  try {
    const json = await get('/products?limit=100')
    const rows: Product[] = Array.isArray(json.data) ? json.data.map(normalize) : []
    if (!rows.length) return SAMPLE_PRODUCTS
    // دسته‌هایی که هنوز در دیتابیس کالا ندارند (مثلاً پروتئینی) با داده نمونه پر می‌شوند تا صفحه خالی نماند
    const have = new Set(rows.map((p) => p.category))
    const taken = new Set(rows.map((p) => p.id))
    const extra = SAMPLE_PRODUCTS.filter((p) => !have.has(p.category) && !taken.has(p.id))
    return [...rows, ...extra].sort((a, b) => b.id - a.id)
  } catch {
    return SAMPLE_PRODUCTS
  }
}

export async function fetchProduct(id: number): Promise<Product | null> {
  try {
    const json = await get(`/products/${id}`)
    if (json?.data) return normalize(json.data)
  } catch {}
  return SAMPLE_PRODUCTS.find((p) => p.id === id) ?? null
}
