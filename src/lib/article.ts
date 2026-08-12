import type { Media, Post } from '@/payload-types'

export type ArticleContent = {
  body?: Post['body']
  excerpt: string
  featured?: boolean | null
  id?: number
  image?: Post['image']
  kicker: string
  publishedAt?: string | null
  slug: string
  title: string
}

function isPopulatedMedia(value: Post['image']): value is Media {
  return Boolean(value && typeof value === 'object' && 'id' in value)
}

export function getArticleImage(article: ArticleContent) {
  if (!isPopulatedMedia(article.image) || !article.image.url) return null

  return {
    alt: article.image.alt,
    height: article.image.height ?? undefined,
    url: article.image.url,
    width: article.image.width ?? undefined,
  }
}
