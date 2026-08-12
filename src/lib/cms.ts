import type { EventItem, InsightItem } from './content'
import { getPlaceholderContent } from './content'
import type { Locale } from './i18n'
import type { ArticleContent } from './article'

type HomepageContent = { events: EventItem[]; archivedEvents: EventItem[]; insights: InsightItem[] }

export async function getHomepageContent(locale: Locale): Promise<HomepageContent> {
  const fallback = getPlaceholderContent(locale)
  const fallbackContent: HomepageContent = {
    ...fallback,
    archivedEvents: [{
      ...fallback.events[0],
      title: locale === 'de' ? 'Verwaltungspionier:innen Forum' : locale === 'fr' ? 'Forum des pionnier·ères publics' : 'Public sector pioneers forum',
      date: '2026-05-14',
      day: '14',
      month: locale === 'de' ? 'MAI' : 'MAY',
    }],
  }
  if (!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET) return fallbackContent

  try {
    const [{ getPayload }, { default: config }] = await Promise.all([
      import('payload'),
      import('../../payload.config'),
    ])
    const payload = await getPayload({ config })
    const now = new Date().toISOString()
    const [eventResult, archivedEventResult, postResult] = await Promise.all([
      payload.find({
        collection: 'events',
        locale,
        limit: 3,
        sort: 'startDate',
        where: {
          and: [
            { _status: { equals: 'published' } },
            { startDate: { greater_than_equal: now } },
          ],
        },
      }),
      payload.find({
        collection: 'events',
        locale,
        limit: 8,
        sort: '-startDate',
        where: {
          and: [
            { _status: { equals: 'published' } },
            {
              or: [
                { endDate: { less_than: now } },
                { and: [{ endDate: { exists: false } }, { startDate: { less_than: now } }] },
              ],
            },
          ],
        },
      }),
      payload.find({
        collection: 'posts',
        locale,
        limit: 3,
        sort: ['-featured', '-publishedAt'],
        where: { _status: { equals: 'published' } },
      }),
    ])

    const format = new Intl.DateTimeFormat(locale, { day: '2-digit', month: 'short' })
    const mapEvent = (event: (typeof eventResult.docs)[number]): EventItem => {
      const [day, month = ''] = format.format(new Date(event.startDate)).replace('.', '').split(' ')
      return {
        title: event.title,
        date: event.startDate,
        day,
        month: month.toUpperCase(),
        location: event.location,
        type: event.format ?? 'Event',
        slug: event.slug,
      }
    }
    const events = eventResult.docs.map(mapEvent)
    const archivedEvents = archivedEventResult.docs.map(mapEvent)

    const tones: InsightItem['tone'][] = ['red', 'paper', 'black']
    const insights: InsightItem[] = postResult.docs.map((post, index) => ({
      title: post.title,
      kicker: post.kicker ?? 'Insight',
      date: post.publishedAt
        ? new Intl.DateTimeFormat(locale).format(new Date(post.publishedAt))
        : '',
      slug: post.slug,
      tone: tones[index % tones.length],
    }))

    return {
      events: events.length ? events : fallback.events,
      archivedEvents: archivedEvents.length ? archivedEvents : fallbackContent.archivedEvents,
      insights: insights.length ? insights : fallback.insights,
    }
  } catch (error) {
    console.warn('CMS unavailable; rendering curated fallback content.', error)
    return fallbackContent
  }
}

const fallbackArticleCopy: Record<Locale, {
  excerpt: string
  kicker: string
}> = {
  de: {
    excerpt: 'Ein Denkanstoss für eine öffentliche Verwaltung, die auch unter Unsicherheit wirksam bleibt.',
    kicker: 'Insight',
  },
  en: {
    excerpt: 'A perspective on public administration that remains effective even under uncertainty.',
    kicker: 'Insight',
  },
  fr: {
    excerpt: 'Une réflexion pour une administration publique qui reste efficace même dans l’incertitude.',
    kicker: 'Perspective',
  },
}

function getFallbackArticle(locale: Locale, slug: string): ArticleContent | null {
  const insight = getPlaceholderContent(locale).insights.find((item) => item.slug === slug)
  if (!insight) return null

  return {
    excerpt: fallbackArticleCopy[locale].excerpt,
    kicker: insight.kicker || fallbackArticleCopy[locale].kicker,
    publishedAt: '2026-08-12T08:00:00.000Z',
    slug,
    title: insight.title,
  }
}

export async function getArticleContent(locale: Locale, slug: string): Promise<ArticleContent | null> {
  const fallback = getFallbackArticle(locale, slug)
  if (!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET) return fallback

  try {
    const [{ getPayload }, { default: config }] = await Promise.all([
      import('payload'),
      import('../../payload.config'),
    ])
    const payload = await getPayload({ config })
    const result = await payload.find({
      collection: 'posts',
      depth: 1,
      draft: false,
      fallbackLocale: false,
      limit: 1,
      locale,
      where: {
        and: [
          { slug: { equals: slug } },
          { _status: { equals: 'published' } },
        ],
      },
    })
    const post = result.docs[0]
    if (!post) return fallback

    return {
      body: post.body,
      excerpt: post.excerpt,
      featured: post.featured,
      id: post.id,
      image: post.image,
      kicker: post.kicker ?? fallbackArticleCopy[locale].kicker,
      publishedAt: post.publishedAt,
      slug: post.slug,
      title: post.title,
    }
  } catch (error) {
    console.warn('CMS unavailable while loading an article; rendering curated fallback content.', error)
    return fallback
  }
}
