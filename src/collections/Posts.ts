import { lexicalEditor } from '@payloadcms/richtext-lexical'
import type { CollectionConfig } from 'payload'

import { authenticated, publishedOrAuthenticated } from './access'
import { editorialVersions, reviewStatus } from './fields'
import { validatePostPublication } from './hooks/validatePostPublication'
import { requirePublisherForPublication } from './hooks/requirePublisherForPublication'

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'Beitrag', plural: 'Beiträge' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', '_status', 'publishedAt', 'updatedAt'],
    group: 'Inhalte',
    description: 'Artikel, Positionen und Einblicke für den Bereich Insights.',
    livePreview: {
      url: ({ data, locale }) => {
        if (!data.slug) return null
        const serverURL = process.env.NEXT_PUBLIC_SERVER_URL ?? 'http://localhost:3000'
        return `${serverURL}/${locale.code}/insights/${data.slug}?livePreview=true`
      },
      breakpoints: [
        { name: 'mobile', label: 'Mobil', width: 390, height: 844 },
        { name: 'tablet', label: 'Tablet', width: 820, height: 1180 },
        { name: 'desktop', label: 'Desktop', width: 1440, height: 900 },
      ],
    },
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: publishedOrAuthenticated,
    update: authenticated,
  },
  hooks: {
    beforeChange: [requirePublisherForPublication, validatePostPublication],
  },
  versions: editorialVersions,
  fields: [
    {
      name: 'translationWorkflow',
      type: 'ui',
      admin: {
        components: {
          Field: '/src/components/admin/PostTranslationWorkflow#PostTranslationWorkflow',
        },
      },
    },
    { name: 'title', label: 'Titel', type: 'text', localized: true, required: true },
    { name: 'kicker', label: 'Rubrik', type: 'text', localized: true, admin: { description: 'Kurze Einordnung über dem Titel, z. B. „Praxis“ oder „Perspektive“.' } },
    { name: 'excerpt', label: 'Kurzbeschreibung', type: 'textarea', localized: true, required: true, admin: { description: 'Zwei bis drei Sätze für Übersichten und Vorschauen.' } },
    { name: 'body', label: 'Artikeltext', type: 'richText', localized: true, required: true, editor: lexicalEditor(), admin: { description: 'Der vollständige Beitrag. Zwischenüberschriften erleichtern das Lesen.' } },
    { name: 'image', label: 'Titelbild', type: 'upload', relationTo: 'media', admin: { description: 'Wird in Übersichten und am Artikelanfang verwendet.' } },
    { name: 'slug', label: 'Webadresse', type: 'text', unique: true, required: true, index: true, admin: { description: 'Nur Kleinbuchstaben und Bindestriche, z. B. mutige-verwaltung.', position: 'sidebar' } },
    {
      name: 'publishedAt',
      label: 'Publikationsdatum',
      type: 'date',
      admin: { date: { pickerAppearance: 'dayAndTime' }, description: 'Optional. Der geplante oder tatsächliche Veröffentlichungszeitpunkt.', position: 'sidebar' },
    },
    {
      name: 'featured',
      label: 'Auf der Startseite bevorzugen',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Zeigt diesen Beitrag bevorzugt in der Insights-Auswahl auf der Startseite. Sind mehrere markiert, entscheidet das neueste Publikationsdatum.',
        position: 'sidebar',
      },
    },
    reviewStatus,
  ],
}
