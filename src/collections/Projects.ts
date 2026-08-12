import { lexicalEditor } from '@payloadcms/richtext-lexical'
import type { CollectionConfig } from 'payload'

import { authenticated, publishedOrAuthenticated } from './access'
import { editorialVersions, featuredField, reviewStatus } from './fields'
import { requirePublisherForPublication } from './hooks/requirePublisherForPublication'

export const Projects: CollectionConfig = {
  slug: 'projects',
  labels: { singular: 'Projekt', plural: 'Projekte' },
  admin: { useAsTitle: 'title', group: 'Inhalte', description: 'Abgeschlossene und laufende Zusammenarbeiten als Referenzen zeigen.' },
  access: {
    create: authenticated,
    delete: authenticated,
    read: publishedOrAuthenticated,
    update: authenticated,
  },
  hooks: { beforeChange: [requirePublisherForPublication] },
  versions: editorialVersions,
  fields: [
    { name: 'title', label: 'Projekttitel', type: 'text', localized: true, required: true },
    { name: 'summary', label: 'Kurzbeschreibung', type: 'textarea', localized: true, required: true, admin: { description: 'Ausgangslage und Wirkung in zwei bis drei Sätzen.' } },
    { name: 'body', label: 'Projektbeschreibung', type: 'richText', localized: true, editor: lexicalEditor() },
    { name: 'client', label: 'Auftraggeber:in / Partner', type: 'text', localized: true, required: true },
    { name: 'year', label: 'Projektjahr', type: 'number', min: 2017, max: 2100 },
    { name: 'image', label: 'Projektbild', type: 'upload', relationTo: 'media' },
    { name: 'slug', label: 'Webadresse', type: 'text', unique: true, required: true, index: true, admin: { description: 'Kurze Adresse ohne Leerzeichen.', position: 'sidebar' } },
    featuredField,
    reviewStatus,
  ],
}
