import Link from 'next/link'
import PageShell from './components/layout/PageShell'
import { getT } from '../src/i18n/server'

export default async function NotFound() {
  const { t } = await getT()
  return (
    <PageShell>
      <div className="text-center py-20">
        <h1 className="text-6xl font-black text-hyper-dark-accent mb-4">{t.notFound.code}</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">{t.notFound.text}</p>
        <Link href="/" className="inline-block bg-red-700 text-white font-bold rounded-xl px-8 py-3">{t.common.backHome}</Link>
      </div>
    </PageShell>
  )
}
