import { lexicalEditor } from '@payloadcms/richtext-lexical'
import type { CollectionConfig } from 'payload'

import { authenticated, publishedOrAuthenticated } from './access'
import { editorialVersions, featuredField, reviewStatus } from './fields'
import { requirePublisherForPublication } from './hooks/requirePublisherForPublication'

export const Events: CollectionConfig = {
  slug: 'events',
  labels: { singular: 'Event', plural: 'Events' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'startDate', 'capacity', '_status'],
    group: 'Events & Anmeldungen',
    description: 'Veranstaltungen publizieren und Anmeldungen steuern.',
  },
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
    { name: 'summary', label: 'Kurzbeschreibung', type: 'textarea', localized: true, required: true, admin: { description: 'Worum geht es und für wen ist der Event gedacht?' } },
    { name: 'body', label: 'Beschreibung', type: 'richText', localized: true, editor: lexicalEditor(), admin: { description: 'Programm, Zielgruppe und weitere wichtige Informationen.' } },
    { name: 'image', label: 'Eventbild', type: 'upload', relationTo: 'media' },
    { name: 'slug', label: 'Webadresse', type: 'text', unique: true, required: true, index: true, admin: { description: 'Kurze Adresse ohne Leerzeichen, z. B. staatslabor-forum-2027.', position: 'sidebar' } },
    {
      type: 'row',
      fields: [
        { name: 'startDate', label: 'Beginn', type: 'date', required: true, admin: { date: { pickerAppearance: 'dayAndTime' } } },
        { name: 'endDate', label: 'Ende', type: 'date', admin: { date: { pickerAppearance: 'dayAndTime' } } },
      ],
    },
    { name: 'location', label: 'Ort oder Online-Link', type: 'text', localized: true, required: true },
    {
      name: 'format',
      label: 'Durchführung',
      type: 'select',
      defaultValue: 'onsite',
      options: [
        { label: 'Vor Ort', value: 'onsite' },
        { label: 'Online', value: 'online' },
        { label: 'Hybrid', value: 'hybrid' },
      ],
    },
    {
      type: 'group',
      name: 'registration',
        label: 'Anmeldung',
        fields: [
        { name: 'open', label: 'Anmeldung geöffnet', type: 'checkbox', defaultValue: true },
        { name: 'capacity', label: 'Maximale Anzahl Plätze', type: 'number', min: 1, required: true },
        { name: 'externalUrl', label: 'Externe Anmeldeseite', type: 'text', admin: { description: 'Leer lassen, wenn die Anmeldung direkt über staatslabor.ch erfolgt.' } },
        { name: 'waitlist', label: 'Warteliste aktivieren', type: 'checkbox', defaultValue: true },
      ],
    },
    {
      name: 'autoArchive',
      label: 'Nach dem Event automatisch archivieren',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        description: 'Nach dem Enddatum erscheint der Event automatisch im Archiv.',
        position: 'sidebar',
      },
    },
    featuredField,
    reviewStatus,
  ],
}
