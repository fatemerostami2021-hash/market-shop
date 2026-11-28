import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PageShell from '../../components/layout/PageShell'
import { getInfo } from '../../../src/data/info'
import { getT } from '../../../src/i18n/server'

type P = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params
  const { t, locale } = await getT()
  const page = getInfo(locale)[slug]
  return page ? { title: `${page.title} | ${t.brand.name}`, alternates: { canonical: `/info/${slug}` } } : {}
}

export default async function InfoPage({ params }: P) {
  const { slug } = await params
  const { locale } = await getT()
  const page = getInfo(locale)[slug]
  if (!page) notFound()
  return (
    <PageShell title={page.title}>
      <div className="max-w-2xl space-y-5 leading-8 text-gray-700 dark:text-gray-300">
        {page.body.map((line, i) => <p key={i}>{line}</p>)}
      </div>
    </PageShell>
  )
}
