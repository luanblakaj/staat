import type { MetadataRoute } from 'next'

import { locales } from '@/lib/i18n'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SERVER_URL ?? 'http://localhost:3000'
  const pages = ['', '/leistungen', '/events', '/projekte', '/insights', '/staatsbox', '/ueber-uns', '/kontakt']
  return locales.flatMap((locale) => pages.map((page) => ({
    url: `${base}/${locale}${page}`,
    lastModified: new Date(),
    changeFrequency: page === '' ? 'weekly' as const : 'monthly' as const,
    priority: page === '' ? 1 : 0.7,
  })))
}
