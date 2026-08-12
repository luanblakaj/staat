import type { CollectionConfig } from 'payload'

import { authenticated, publishedOrAuthenticated } from './access'
import { editorialVersions, featuredField, reviewStatus } from './fields'
import { requirePublisherForPublication } from './hooks/requirePublisherForPublication'

export const Publications: CollectionConfig = {
  slug: 'publications',
  labels: { singular: 'Publikation', plural: 'Publikationen' },
  admin: { useAsTitle: 'title', group: 'Inhalte', description: 'Studien, Leitfäden und weitere PDF-Publikationen veröffentlichen.' },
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
    { name: 'summary', label: 'Kurzbeschreibung', type: 'textarea', localized: true, required: true },
    { name: 'publishedAt', label: 'Erscheinungsdatum', type: 'date', required: true },
    { name: 'cover', label: 'Titelbild', type: 'upload', relationTo: 'media' },
    { name: 'file', label: 'PDF-Datei', type: 'upload', relationTo: 'media', required: true, admin: { description: 'Die Datei, die Besucher:innen herunterladen können.' } },
    { name: 'slug', label: 'Webadresse', type: 'text', unique: true, required: true, index: true, admin: { description: 'Kurze Adresse ohne Leerzeichen.', position: 'sidebar' } },
    featuredField,
    reviewStatus,
  ],
}
