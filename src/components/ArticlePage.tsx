'use client'

import { RichText } from '@payloadcms/richtext-lexical/react'
import { useLivePreview } from '@payloadcms/live-preview-react'
import Image from 'next/image'
import Link from 'next/link'

import type { ArticleContent } from '@/lib/article'
import { getArticleImage } from '@/lib/article'
import type { Locale } from '@/lib/i18n'

const articleCopy = {
  de: {
    share: 'Teilen',
    linkedIn: 'Auf LinkedIn teilen',
    whatsapp: 'Über WhatsApp teilen',
    email: 'Per E-Mail teilen',
    fallbackLead: 'Die Herausforderungen unserer Zeit passen selten sauber in Zuständigkeiten, Organigramme oder Legislaturperioden. Handlungsfähigkeit entsteht deshalb nicht allein durch Planung — sondern durch die Fähigkeit, gemeinsam zu lernen.',
    sectionTitle: 'Vom Plan zur lernenden Praxis',
    sectionText: 'Öffentliche Institutionen brauchen verlässliche Strukturen. Gleichzeitig müssen sie Signale früh erkennen, unterschiedliche Perspektiven verbinden und Lösungen im kleinen Massstab erproben können. Diese beiden Logiken sind kein Widerspruch.',
    quote: 'Die Verwaltung der Zukunft verbindet Stabilität mit der Fähigkeit, sich sichtbar weiterzuentwickeln.',
    closingTitle: 'Der nächste mutige Schritt',
    closingText: 'Transformation beginnt selten mit der perfekten Roadmap. Sie beginnt mit einer konkreten Herausforderung, einem vielfältigen Team und der Bereitschaft, den ersten Schritt überprüfbar zu machen.',
    cta: 'Gespräch beginnen',
  },
  en: {
    share: 'Share',
    linkedIn: 'Share on LinkedIn',
    whatsapp: 'Share via WhatsApp',
    email: 'Share by email',
    fallbackLead: 'Today’s challenges rarely fit neatly into responsibilities, organizational charts or legislative periods. The capacity to act grows not only from planning, but from the ability to learn together.',
    sectionTitle: 'From plans to a learning practice',
    sectionText: 'Public institutions need dependable structures. At the same time, they must recognize signals early, connect perspectives and test solutions on a small scale. These two modes are not opposites.',
    quote: 'The administration of the future combines stability with the ability to develop visibly.',
    closingTitle: 'The next courageous step',
    closingText: 'Transformation rarely starts with the perfect roadmap. It starts with a concrete challenge, a diverse team and the willingness to make the first step testable.',
    cta: 'Start a conversation',
  },
  fr: {
    share: 'Partager',
    linkedIn: 'Partager sur LinkedIn',
    whatsapp: 'Partager via WhatsApp',
    email: 'Partager par e-mail',
    fallbackLead: 'Les défis actuels entrent rarement dans des responsabilités, organigrammes ou législatures bien délimités. La capacité d’agir naît aussi de notre aptitude à apprendre ensemble.',
    sectionTitle: 'Du plan à une pratique apprenante',
    sectionText: 'Les institutions publiques ont besoin de structures fiables. Elles doivent aussi repérer les signaux tôt, relier les perspectives et tester des solutions à petite échelle. Ces deux logiques ne s’opposent pas.',
    quote: 'L’administration de demain allie stabilité et capacité à évoluer de manière visible.',
    closingTitle: 'Le prochain pas courageux',
    closingText: 'La transformation commence rarement par la feuille de route parfaite. Elle commence par un défi concret, une équipe diverse et la volonté de rendre le premier pas vérifiable.',
    cta: 'Ouvrir la conversation',
  },
} as const

function ArticleContentView({ article, locale }: { article: ArticleContent; locale: Locale }) {
  const copy = articleCopy[locale]
  const image = getArticleImage(article)
  const serverURL = process.env.NEXT_PUBLIC_SERVER_URL ?? 'http://localhost:3000'
  const canonicalURL = `${serverURL}/${locale}/insights/${article.slug}`
  const encodedURL = encodeURIComponent(canonicalURL)
  const encodedTitle = encodeURIComponent(article.title)
  const publishedAt = article.publishedAt ? new Date(article.publishedAt) : null
  const date = publishedAt && !Number.isNaN(publishedAt.getTime())
    ? new Intl.DateTimeFormat(locale, { day: '2-digit', month: '2-digit', year: 'numeric' }).format(publishedAt)
    : null

  return (
    <main id="main-content" className="article-page">
      <header className="article-hero section-red">
        <p>{article.kicker}{date ? ` · ${date}` : ''}</p>
        <h1>{article.title || 'Vorschau'}</h1>
        <p>{article.excerpt}</p>
      </header>
      {image && (
        <figure className="article-cover">
          <Image
            alt={image.alt}
            height={image.height ?? 1000}
            sizes="100vw"
            src={image.url}
            width={image.width ?? 1800}
          />
        </figure>
      )}
      <div className="article-layout section-pad">
        <aside>
          <span>{copy.share}</span>
          <a aria-label={copy.linkedIn} href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedURL}`} rel="noreferrer" target="_blank">LinkedIn ↗</a>
          <a aria-label={copy.whatsapp} href={`https://wa.me/?text=${encodedTitle}%20${encodedURL}`} rel="noreferrer" target="_blank">WhatsApp ↗</a>
          <a aria-label={copy.email} href={`mailto:?subject=${encodedTitle}&body=${encodedURL}`}>E-Mail ↗</a>
        </aside>
        <article>
          {article.body ? (
            <RichText className="article-rich-text" data={article.body} />
          ) : (
            <>
              <p className="article-lead">{copy.fallbackLead}</p>
              <h2>{copy.sectionTitle}</h2>
              <p>{copy.sectionText}</p>
              <blockquote>{copy.quote}</blockquote>
              <h2>{copy.closingTitle}</h2>
              <p>{copy.closingText}</p>
            </>
          )}
          <Link href={`/${locale}/kontakt`} className="pill-link">{copy.cta} <span>↗</span></Link>
        </article>
      </div>
    </main>
  )
}

function LivePreviewArticle({ article, locale }: { article: ArticleContent; locale: Locale }) {
  const { data } = useLivePreview<ArticleContent>({
    depth: 1,
    initialData: article,
    serverURL: process.env.NEXT_PUBLIC_SERVER_URL ?? 'http://localhost:3000',
  })

  return <ArticleContentView article={{ ...article, ...data }} locale={locale} />
}

export function ArticlePage({
  article,
  livePreview = false,
  locale,
}: {
  article: ArticleContent
  livePreview?: boolean
  locale: Locale
}) {
  return livePreview
    ? <LivePreviewArticle article={article} locale={locale} />
    : <ArticleContentView article={article} locale={locale} />
}
