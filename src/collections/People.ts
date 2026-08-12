import { lexicalEditor } from '@payloadcms/richtext-lexical'
import type { CollectionConfig } from 'payload'

import { authenticated, publicRead } from './access'

export const People: CollectionConfig = {
  slug: 'people',
  labels: { singular: 'Person', plural: 'Personen' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'role', 'group', 'order'],
    group: 'Organisation',
    description: 'Team, Vorstand und Advisory Board auf der Website pflegen.',
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: publicRead,
    update: authenticated,
  },
  fields: [
    { name: 'name', label: 'Name', type: 'text', required: true },
    { name: 'role', label: 'Funktion', type: 'text', localized: true, required: true },
    { name: 'bio', label: 'Kurzporträt', type: 'richText', localized: true, editor: lexicalEditor() },
    {
      name: 'group',
      label: 'Bereich',
      type: 'select',
      required: true,
      options: [
        { label: 'Team', value: 'team' },
        { label: 'Vorstand', value: 'board' },
        { label: 'Advisory Board', value: 'advisory' },
      ],
    },
    { name: 'portrait', label: 'Porträtfoto', type: 'upload', relationTo: 'media' },
    { name: 'email', label: 'E-Mail-Adresse', type: 'email' },
    { name: 'linkedin', label: 'LinkedIn-Profil', type: 'text', admin: { description: 'Vollständige URL zum Profil.' } },
    { name: 'order', label: 'Sortierung', type: 'number', defaultValue: 100, admin: { description: 'Kleinere Zahlen erscheinen weiter oben.', position: 'sidebar' } },
  ],
}
