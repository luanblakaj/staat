import { lexicalEditor } from '@payloadcms/richtext-lexical'
import type { CollectionConfig } from 'payload'

import { authenticated, publishedOrAuthenticated } from './access'
import { editorialVersions, reviewStatus } from './fields'
import { requirePublisherForPublication } from './hooks/requirePublisherForPublication'

export const Jobs: CollectionConfig = {
  slug: 'jobs',
  labels: { singular: 'Offene Stelle', plural: 'Offene Stellen' },
  admin: { useAsTitle: 'title', group: 'Organisation', description: 'Offene Stellen veröffentlichen und nach Ablauf entfernen.' },
  access: {
    create: authenticated,
    delete: authenticated,
    read: publishedOrAuthenticated,
    update: authenticated,
  },
  hooks: { beforeChange: [requirePublisherForPublication] },
  versions: editorialVersions,
  fields: [
    { name: 'title', label: 'Stellenbezeichnung', type: 'text', localized: true, required: true },
    { name: 'summary', label: 'Kurzbeschreibung', type: 'textarea', localized: true, required: true },
    { name: 'description', label: 'Stellenbeschreibung', type: 'richText', localized: true, editor: lexicalEditor() },
    { name: 'workload', label: 'Pensum', type: 'text', localized: true, admin: { description: 'Zum Beispiel 60–80 %.' } },
    { name: 'location', label: 'Arbeitsort', type: 'text', localized: true, defaultValue: 'Bern / Hybrid' },
    { name: 'applicationUrl', label: 'Bewerbungslink', type: 'text' },
    { name: 'closesAt', label: 'Bewerbungsfrist', type: 'date' },
    { name: 'slug', label: 'Webadresse', type: 'text', unique: true, required: true, admin: { description: 'Kurze Adresse ohne Leerzeichen.', position: 'sidebar' } },
    reviewStatus,
  ],
}
