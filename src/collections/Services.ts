import { lexicalEditor } from '@payloadcms/richtext-lexical'
import type { CollectionConfig } from 'payload'

import { authenticated, publishedOrAuthenticated } from './access'
import { editorialVersions, featuredField, reviewStatus } from './fields'
import { requirePublisherForPublication } from './hooks/requirePublisherForPublication'

export const Services: CollectionConfig = {
  slug: 'services',
  labels: { singular: 'Leistung', plural: 'Leistungen' },
  admin: { useAsTitle: 'title', group: 'Angebot', description: 'Beratung, Weiterbildung und Werkzeuge auf der Website pflegen.' },
  access: {
    create: authenticated,
    delete: authenticated,
    read: publishedOrAuthenticated,
    update: authenticated,
  },
  hooks: { beforeChange: [requirePublisherForPublication] },
  versions: editorialVersions,
  fields: [
    { name: 'title', label: 'Titel', type: 'text', localized: true, required: true },
    { name: 'number', label: 'Nummer', type: 'text', required: true, admin: { description: 'Reihenfolge sichtbar als 01, 02, 03 …' } },
    { name: 'summary', label: 'Kurzbeschreibung', type: 'textarea', localized: true, required: true },
    { name: 'body', label: 'Ausführliche Beschreibung', type: 'richText', localized: true, editor: lexicalEditor() },
    { name: 'slug', label: 'Webadresse', type: 'text', unique: true, required: true, index: true, admin: { description: 'Kurze Adresse ohne Leerzeichen.', position: 'sidebar' } },
    {
      name: 'type',
      label: 'Leistungsart',
      type: 'select',
      required: true,
      options: [
        { label: 'Projektbegleitung', value: 'consulting' },
        { label: 'Weiterbildung', value: 'training' },
        { label: 'Vortrag & Retraite', value: 'keynote' },
        { label: 'Werkzeug', value: 'tool' },
      ],
    },
    { name: 'order', label: 'Sortierung', type: 'number', defaultValue: 100, admin: { description: 'Kleinere Zahlen erscheinen weiter oben.', position: 'sidebar' } },
    featuredField,
    reviewStatus,
  ],
}
