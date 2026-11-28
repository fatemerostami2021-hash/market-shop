import { SITE } from './site'
import type { Locale } from '../i18n/config'

// متن صفحه‌های اطلاعاتی فوتر — متن‌ها عمومی‌اند؛ قوانین و تعهدات واقعی فروشگاه را خودتان جایگزین کنید.
export interface InfoPage { title: string; body: string[] }

export const INFO_SLUGS = ['about', 'partnership', 'careers', 'contact', 'how-to-order', 'payment', 'shipping', 'privacy', 'tracking', 'returns', 'faq', 'report'] as const

export function getInfo(l: Locale): Record<string, InfoPage> {
  const ph = SITE.phoneDisplay[l]
  if (l === 'fa') {
    return {
      about: { title: 'داستان ما', body: [
        'کیمیا مارت یک هایپرمارکت آنلاین است که خرید روزانه را ساده، سریع و قابل اعتماد می‌کند.',
        'هدف ما این است که کالای اصل و تازه را با انتخاب دقیق و تحویل مطمئن به خانهٔ شما برسانیم.' ] },
      partnership: { title: 'همکاری با ما', body: [
        'اگر تأمین‌کننده یا تولیدکننده هستید و می‌خواهید کالایتان در کیمیا مارت عرضه شود، با ما تماس بگیرید.',
        'تیم خرید ما درخواست‌ها را بررسی می‌کند و برای ادامهٔ همکاری با شما هماهنگ می‌شود.' ] },
      careers: { title: 'فرصت‌های شغلی', body: [
        'ما همیشه به همکاران خوب علاقه‌مندیم. رزومهٔ خود را از طریق صفحهٔ تماس با ما برایمان ارسال کنید.' ] },
      contact: { title: 'تماس با ما', body: [
        `تلفن پشتیبانی: ${ph}`, `ایمیل: ${SITE.email}`, `آدرس: ${SITE.address.fa}`,
        'برای دیدن شعبه‌ها و مسیریابی به صفحهٔ شعب هایپرینو مراجعه کنید.' ] },
      'how-to-order': { title: 'روش ثبت سفارش', body: [
        'کالاهای مورد نظر را به سبد خرید اضافه کنید، سبد را بررسی کنید و سفارش را نهایی کنید.',
        'پس از ثبت سفارش، وضعیت آن را از بخش پیگیری سفارش می‌توانید دنبال کنید.' ] },
      payment: { title: 'شیوه‌های پرداخت', body: [
        'روش‌های پرداخت فعال فروشگاه در مرحلهٔ نهایی‌سازی سفارش نمایش داده می‌شود.' ] },
      shipping: { title: 'نحوه ارسال سفارش', body: [
        'ارسال سفارش‌های بالای ۱٬۵۰۰٬۰۰۰ تومان در تهران رایگان است.',
        'زمان و هزینهٔ ارسال سایر سفارش‌ها هنگام ثبت سفارش بر اساس آدرس شما نمایش داده می‌شود.' ] },
      privacy: { title: 'حریم خصوصی', body: [
        'اطلاعات شما فقط برای ثبت و ارسال سفارش و بهبود خدمات استفاده می‌شود و بدون اجازهٔ شما در اختیار دیگران قرار نمی‌گیرد.' ] },
      tracking: { title: 'پیگیری سفارش', body: [
        `برای پیگیری سفارش با شمارهٔ پشتیبانی ${ph} تماس بگیرید. پیگیری آنلاین پس از فعال شدن حساب کاربری در دسترس خواهد بود.` ] },
      returns: { title: 'رویه بازگرداندن کالا', body: [
        'اگر کالا آسیب‌دیده یا اشتباه تحویل شد، موضوع را در اسرع وقت به پشتیبانی اطلاع دهید تا پیگیری شود.' ] },
      faq: { title: 'پرسش‌های متداول', body: [
        'ارسال سفارش‌های بالای ۱٬۵۰۰٬۰۰۰ تومان در تهران رایگان است.',
        `برای هر سؤال یا مشکلی با پشتیبانی ${ph} تماس بگیرید.`,
        'می‌توانید کیمیا مارت را از صفحهٔ اصلی به‌عنوان اپلیکیشن روی گوشی نصب کنید.' ] },
      report: { title: 'گزارش مشکل', body: [
        `اگر در سایت یا سفارش خود به مشکلی برخوردید، از طریق تلفن پشتیبانی ${ph} به ما اطلاع دهید.` ] },
    }
  }
  return {
    about: { title: 'Our story', body: [
      'Kimia Mart is an online hypermarket that makes everyday shopping simple, fast and reliable.',
      'Our goal is to bring authentic, fresh products to your home with careful selection and dependable delivery.' ] },
    partnership: { title: 'Partner with us', body: [
      'If you are a supplier or manufacturer and would like your products sold on Kimia Mart, please get in touch.',
      'Our purchasing team reviews every request and will contact you to move forward.' ] },
    careers: { title: 'Careers', body: [
      'We are always interested in great colleagues. Send us your résumé through the Contact us page.' ] },
    contact: { title: 'Contact us', body: [
      `Support phone: ${ph}`, `Email: ${SITE.email}`, `Address: ${SITE.address.en}`,
      'To see our branches and get directions, visit the Our Branches page.' ] },
    'how-to-order': { title: 'How to order', body: [
      'Add the products you want to your cart, review the cart and finalize your order.',
      'After placing an order, you can follow its status in the Order tracking section.' ] },
    payment: { title: 'Payment methods', body: [
      'The store’s active payment methods are shown at the final step of checkout.' ] },
    shipping: { title: 'Shipping', body: [
      'Delivery is free for orders over 1,500,000 Toman in Tehran.',
      'The time and cost of delivery for other orders are shown at checkout based on your address.' ] },
    privacy: { title: 'Privacy policy', body: [
      'Your information is used only to place and deliver orders and to improve our service, and is never shared with others without your permission.' ] },
    tracking: { title: 'Order tracking', body: [
      `To follow up on an order, call our support line at ${ph}. Online tracking will be available once user accounts are enabled.` ] },
    returns: { title: 'Return policy', body: [
      'If an item arrives damaged or is the wrong item, let our support team know as soon as possible so we can sort it out.' ] },
    faq: { title: 'FAQ', body: [
      'Delivery is free for orders over 1,500,000 Toman in Tehran.',
      `For any question or problem, call support at ${ph}.`,
      'You can install Kimia Mart on your phone as an app from the home page.' ] },
    report: { title: 'Report a problem', body: [
      `If you run into a problem with the site or your order, let us know by calling support at ${ph}.` ] },
  }
}
