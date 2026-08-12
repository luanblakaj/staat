import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ArticlePage } from '@/components/ArticlePage'
import { getArticleImage } from '@/lib/article'
import { getArticleContent } from '@/lib/cms'
import { isLocale } from '@/lib/i18n'

export const revalidate = 60

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; article: string }>
  searchParams: Promise<{ livePreview?: string }>
}) {
  const { locale, article } = await params
  if (!isLocale(locale)) notFound()
  const livePreview = (await searchParams).livePreview === 'true'
  const content = await getArticleContent(locale, article)
  if (!content && !livePreview) notFound()

  return (
    <ArticlePage
      article={content ?? { excerpt: '', kicker: 'Vorschau', slug: article, title: 'Vorschau wird geladen …' }}
      livePreview={livePreview}
      locale={locale}
    />
  )
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; article: string }>
}): Promise<Metadata> {
  const { locale, article: slug } = await params
  if (!isLocale(locale)) return {}

  const article = await getArticleContent(locale, slug)
  if (!article) return { title: 'Insight' }

  const image = getArticleImage(article)
  const socialImage = new URL(
    '/social-preview.png',
    process.env.NEXT_PUBLIC_SERVER_URL ?? 'http://localhost:3000',
  ).toString()
  const imageMetadata = image
    ? [{ url: image.url, width: image.width, height: image.height, alt: image.alt }]
    : [{ url: socialImage, width: 1200, height: 630, alt: 'staatslabor — Der Staat ist kein Zustand.' }]

  return {
    title: article.title,
    description: article.excerpt,
    alternates: {
      canonical: `/${locale}/insights/${article.slug}`,
      languages: {
        de: `/de/insights/${article.slug}`,
        en: `/en/insights/${article.slug}`,
        fr: `/fr/insights/${article.slug}`,
      },
    },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: 'article',
      locale: locale === 'de' ? 'de_CH' : locale === 'fr' ? 'fr_CH' : 'en_GB',
      publishedTime: article.publishedAt ?? undefined,
      images: imageMetadata,
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.excerpt,
      images: imageMetadata.map(({ url }) => url),
    },
  }
}
