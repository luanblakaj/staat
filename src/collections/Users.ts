import type { CollectionConfig } from 'payload'

import { adminsField, adminsOnly, authenticated } from './access'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Benutzer:in', plural: 'Benutzer:innen' },
  auth: true,
  admin: {
    useAsTitle: 'email',
    group: 'Verwaltung',
    description: 'Zugänge und Rollen für das Redaktionsteam verwalten.',
  },
  access: {
    create: adminsOnly,
    delete: adminsOnly,
    read: authenticated,
    update: authenticated,
  },
  fields: [
    {
      name: 'name',
      label: 'Name',
      type: 'text',
      required: true,
      admin: { description: 'Vor- und Nachname der Person.' },
    },
    {
      name: 'role',
      label: 'Berechtigung',
      type: 'select',
      required: true,
      defaultValue: ({ req }) => (req.user ? 'editor' : 'admin'),
      saveToJWT: true,
      access: {
        create: adminsField,
        update: adminsField,
      },
      admin: { description: 'Redaktion erstellt Entwürfe, Publisher prüfen und veröffentlichen, Administrator:innen verwalten zusätzlich Zugänge.' },
      options: [
        { label: 'Administrator:in', value: 'admin' },
        { label: 'Publisher / Review', value: 'publisher' },
        { label: 'Redaktion', value: 'editor' },
      ],
    },
  ],
}
