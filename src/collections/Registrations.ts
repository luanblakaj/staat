import type { CollectionConfig } from 'payload'

import { authenticated } from './access'

export const Registrations: CollectionConfig = {
  slug: 'registrations',
  labels: { singular: 'Anmeldung', plural: 'Anmeldungen' },
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['event', 'firstName', 'lastName', 'email', 'createdAt'],
    group: 'Events & Anmeldungen',
    description: 'Eingegangene Event-Anmeldungen ansehen und bearbeiten.',
  },
  access: {
    create: () => true,
    delete: authenticated,
    read: authenticated,
    update: authenticated,
  },
  hooks: {
    beforeValidate: [
      async ({ data, operation, req }) => {
        if (operation !== 'create' || !data?.event) return data
        const eventID =
          typeof data.event === 'object' && data.event !== null
            ? (data.event as { id: number | string }).id
            : data.event
        const event = await req.payload.findByID({ collection: 'events', id: eventID })
        const registration = event.registration as { capacity?: number; open?: boolean } | undefined
        if (!registration?.open) throw new Error('Die Anmeldung für diesen Event ist geschlossen.')
        if (registration.capacity) {
          const current = await req.payload.count({
            collection: 'registrations',
            where: { event: { equals: eventID } },
          })
          if (current.totalDocs >= registration.capacity) {
            throw new Error('Dieser Event ist ausgebucht.')
          }
        }
        return data
      },
    ],
  },
  fields: [
    { name: 'event', label: 'Event', type: 'relationship', relationTo: 'events', required: true },
    {
      type: 'row',
      fields: [
        { name: 'firstName', label: 'Vorname', type: 'text', required: true },
        { name: 'lastName', label: 'Nachname', type: 'text', required: true },
      ],
    },
    { name: 'email', label: 'E-Mail-Adresse', type: 'email', required: true, index: true },
    { name: 'organization', label: 'Organisation', type: 'text', required: true },
    { name: 'locale', label: 'Korrespondenzsprache', type: 'select', options: [{ label: 'Deutsch', value: 'de' }, { label: 'English', value: 'en' }, { label: 'Français', value: 'fr' }], defaultValue: 'de' },
    { name: 'consent', label: 'Datenschutz akzeptiert', type: 'checkbox', required: true },
    { name: 'notes', label: 'Interne Notizen', type: 'textarea', admin: { description: 'Nur für das Redaktionsteam sichtbar.' } },
  ],
}
