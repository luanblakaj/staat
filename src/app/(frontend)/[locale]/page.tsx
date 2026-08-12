import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { HomePage } from '@/components/HomePage'
import { getHomepageContent } from '@/lib/cms'
import { getDictionary, isLocale } from '@/lib/i18n'

export const revalidate = 60

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const content = await getHomepageContent(locale)
  return <HomePage locale={locale} {...content} />
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const dict = getDictionary(locale)
  const socialImage = new URL(
    '/social-preview.png',
    process.env.NEXT_PUBLIC_SERVER_URL ?? 'http://localhost:3000',
  ).toString()
  return {
    title: locale === 'de' ? 'Der Staat ist kein Zustand.' : `${dict.hero.line1} ${dict.hero.line2} ${dict.hero.line3}`,
    description: dict.hero.intro,
    alternates: {
      canonical: `/${locale}`,
      languages: { de: '/de', en: '/en', fr: '/fr' },
    },
    openGraph: {
      title: locale === 'de' ? 'Der Staat ist kein Zustand.' : `${dict.hero.line1} ${dict.hero.line2} ${dict.hero.line3}`,
      description: dict.hero.intro,
      locale: locale === 'de' ? 'de_CH' : locale === 'fr' ? 'fr_CH' : 'en_GB',
      siteName: 'staatslabor',
      type: 'website',
      images: [{ url: socialImage, width: 1200, height: 630, alt: 'staatslabor — Der Staat ist kein Zustand.' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: locale === 'de' ? 'Der Staat ist kein Zustand.' : `${dict.hero.line1} ${dict.hero.line2} ${dict.hero.line3}`,
      description: dict.hero.intro,
      images: [socialImage],
    },
  }
}
