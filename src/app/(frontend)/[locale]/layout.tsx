import '@fontsource-variable/anybody'
import '@fontsource-variable/dosis'
import '@fontsource-variable/source-sans-3'
import '../../globals.css'

import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'

import { Experience } from '@/components/Experience'
import { Footer } from '@/components/Footer'
import { SiteHeader } from '@/components/SiteHeader'
import { isLocale, locales } from '@/lib/i18n'

const localeMetadata = {
  de: {
    description: 'staatslabor unterstützt die öffentliche Verwaltung dabei, kollaborativer, mutiger und offener zu werden.',
    locale: 'de_CH',
    title: 'staatslabor — Verwaltung in Bewegung',
  },
  en: {
    description: 'staatslabor helps public administration become more collaborative, courageous and open.',
    locale: 'en_GB',
    title: 'staatslabor — Public administration in motion',
  },
  fr: {
    description: 'staatslabor aide l’administration publique à devenir plus collaborative, courageuse et ouverte.',
    locale: 'fr_CH',
    title: 'staatslabor — L’administration en mouvement',
  },
} as const

const skipLinkCopy = {
  de: 'Zum Inhalt springen',
  en: 'Skip to content',
  fr: 'Aller au contenu',
} as const

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const meta = localeMetadata[locale]
  const serverURL = process.env.NEXT_PUBLIC_SERVER_URL ?? 'http://localhost:3000'
  const socialImage = new URL('/social-preview.png', serverURL).toString()

  return {
    metadataBase: new URL(serverURL),
    title: { default: meta.title, template: '%s — staatslabor' },
    description: meta.description,
    applicationName: 'staatslabor',
    authors: [{ name: 'staatslabor' }],
    creator: 'staatslabor',
    keywords: ['Public Sector Innovation', 'öffentliche Verwaltung', 'Schweiz', 'Kollaboration', 'Innovation'],
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: 'website',
      locale: meta.locale,
      siteName: 'staatslabor',
      images: [{
        url: socialImage,
        width: 1200,
        height: 630,
        alt: 'staatslabor — Der Staat ist kein Zustand.',
      }],
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
      images: [socialImage],
    },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  return (
    <html lang={locale} suppressHydrationWarning>
      <body>
        <a className="skip-link" href="#main-content">{skipLinkCopy[locale]}</a>
        <SiteHeader locale={locale} />
        <Experience locale={locale} />
        {children}
        <Footer locale={locale} />
      </body>
    </html>
  )
}
