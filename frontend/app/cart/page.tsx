import type { Metadata } from 'next'
import PageShell from '../components/layout/PageShell'
import CartView from '../components/cart/CartView'
import { getT } from '../../src/i18n/server'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return { title: t.cart.metaTitle, robots: { index: false } }
}

export default async function CartPage() {
  const { t } = await getT()
  return (
    <PageShell title={t.cart.title} subtitle={t.cart.subtitle}>
      <CartView />
    </PageShell>
  )
}
