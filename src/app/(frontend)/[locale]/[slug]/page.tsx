import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { SecondaryPage } from '@/components/SecondaryPage'
import { getHomepageContent } from '@/lib/cms'
import { isLocale } from '@/lib/i18n'

export const revalidate = 60

const pageSlugs = ['leistungen', 'events', 'projekte', 'insights', 'staatsbox', 'ueber-uns', 'kontakt', 'impressum'] as const
type PageSlug = (typeof pageSlugs)[number]

const metadataCopy: Record<'de' | 'en' | 'fr', Record<PageSlug, { description: string; title: string }>> = {
  de: {
    leistungen: { title: 'Leistungen', description: 'Projektbegleitung, Weiterbildungen und Werkzeuge für eine wirksame öffentliche Verwaltung.' },
    events: { title: 'Events', description: 'Weiterbildungen und Begegnungen für Verwaltungspionier:innen auf allen Ebenen.' },
    projekte: { title: 'Projekte', description: 'Ausgewählte Transformationen mit Gemeinden, Kantonen und dem Bund.' },
    insights: { title: 'Insights', description: 'Analysen, Werkzeuge und Debattenbeiträge für die Verwaltung von morgen.' },
    staatsbox: { title: 'staatsBox', description: 'Der Design-Thinking-Werkzeugkasten für die öffentliche Verwaltung.' },
    'ueber-uns': { title: 'Über uns', description: 'Das staatslabor unterstützt den Staat dabei, kollaborativer, mutiger und offener zu werden.' },
    kontakt: { title: 'Kontakt', description: 'Besprechen Sie Ihre Herausforderung mit dem staatslabor in Bern.' },
    impressum: { title: 'Impressum & Datenschutz', description: 'Rechtliche Angaben zum digitalen Angebot des staatslabors.' },
  },
  en: {
    leistungen: { title: 'Services', description: 'Project partnerships, training and tools for effective public administration.' },
    events: { title: 'Events', description: 'Training and encounters for public sector pioneers at every level.' },
    projekte: { title: 'Projects', description: 'Selected transformations with municipalities, cantons and the federal administration.' },
    insights: { title: 'Insights', description: 'Analysis, tools and ideas for tomorrow’s administration.' },
    staatsbox: { title: 'staatsBox', description: 'The design-thinking toolkit for public administration.' },
    'ueber-uns': { title: 'About us', description: 'staatslabor helps government become more collaborative, courageous and open.' },
    kontakt: { title: 'Contact', description: 'Discuss your challenge with staatslabor in Bern.' },
    impressum: { title: 'Legal & privacy', description: 'Legal information about the staatslabor website.' },
  },
  fr: {
    leistungen: { title: 'Prestations', description: 'Accompagnement, formations et outils pour une administration publique efficace.' },
    events: { title: 'Événements', description: 'Formations et rencontres pour les pionnier·ères du service public.' },
    projekte: { title: 'Projets', description: 'Transformations choisies avec les communes, les cantons et la Confédération.' },
    insights: { title: 'Perspectives', description: 'Analyses, outils et idées pour l’administration de demain.' },
    staatsbox: { title: 'staatsBox', description: 'La boîte à outils de design thinking pour l’administration publique.' },
    'ueber-uns': { title: 'À propos', description: 'staatslabor aide l’État à devenir plus collaboratif, courageux et ouvert.' },
    kontakt: { title: 'Contact', description: 'Échangez sur votre défi avec le staatslabor à Berne.' },
    impressum: { title: 'Mentions légales & confidentialité', description: 'Informations juridiques relatives au site du staatslabor.' },
  },
}

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params
  if (!isLocale(locale) || !pageSlugs.includes(slug as PageSlug)) notFound()
  const content = await getHomepageContent(locale)
  return <SecondaryPage locale={locale} slug={slug as PageSlug} {...content} />
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isLocale(locale) || !pageSlugs.includes(slug as PageSlug)) return {}
  const meta = metadataCopy[locale][slug as PageSlug]
  const socialImage = new URL(
    '/social-preview.png',
    process.env.NEXT_PUBLIC_SERVER_URL ?? 'http://localhost:3000',
  ).toString()

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `/${locale}/${slug}`,
      languages: {
        de: `/de/${slug}`,
        en: `/en/${slug}`,
        fr: `/fr/${slug}`,
      },
    },
    openGraph: {
      title: `${meta.title} — staatslabor`,
      description: meta.description,
      locale: locale === 'de' ? 'de_CH' : locale === 'fr' ? 'fr_CH' : 'en_GB',
      siteName: 'staatslabor',
      type: 'website',
      images: [{ url: socialImage, width: 1200, height: 630, alt: 'staatslabor — Der Staat ist kein Zustand.' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${meta.title} — staatslabor`,
      description: meta.description,
      images: [socialImage],
    },
  }
}
