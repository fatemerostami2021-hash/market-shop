import type { MetadataRoute } from 'next'
import { SITE } from '../src/data/site'
import { INFO_SLUGS } from '../src/data/info'
import { fetchProducts } from '../src/lib/products'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()
  const base = ['', '/products', '/categories', '/club', '/branches'].map((p) => ({ url: `${SITE.url}${p}`, lastModified: now }))
  const info = INFO_SLUGS.map((s) => ({ url: `${SITE.url}/info/${s}`, lastModified: now }))
  const products = (await fetchProducts()).map((p) => ({ url: `${SITE.url}/products/${p.id}`, lastModified: now }))
  return [...base, ...info, ...products]
}
