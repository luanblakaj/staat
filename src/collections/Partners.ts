import type { CollectionConfig } from 'payload'

import { authenticated, publicRead } from './access'

export const Partners: CollectionConfig = {
  slug: 'partners',
  labels: { singular: 'Partner', plural: 'Partner' },
  admin: { useAsTitle: 'name', group: 'Organisation', description: 'Partnerorganisationen und ihr Logo verwalten.' },
  access: {
    create: authenticated,
    delete: authenticated,
    read: publicRead,
    update: authenticated,
  },
  fields: [
    { name: 'name', label: 'Name', type: 'text', required: true },
    { name: 'description', label: 'Kurzbeschreibung', type: 'textarea', localized: true },
    { name: 'url', label: 'Website', type: 'text', admin: { description: 'Vollständige URL inklusive https://.' } },
    { name: 'logo', label: 'Logo', type: 'upload', relationTo: 'media' },
    { name: 'order', label: 'Sortierung', type: 'number', defaultValue: 100, admin: { description: 'Kleinere Zahlen erscheinen weiter oben.' } },
  ],
}
