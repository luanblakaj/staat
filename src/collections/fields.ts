import type { Field } from 'payload'

export const reviewStatus: Field = {
  name: 'reviewStatus',
  label: 'Sprachprüfung',
  type: 'select',
  localized: true,
  defaultValue: 'needs-review',
  options: [
    { label: 'Übersetzung fehlt', value: 'needs-review' },
    { label: 'In Prüfung', value: 'in-review' },
    { label: 'Freigegeben', value: 'approved' },
  ],
  admin: {
    description: 'Gilt nur für die oben ausgewählte Sprache. Vor dem Publizieren auf „Freigegeben“ setzen.',
    position: 'sidebar',
  },
}

export const featuredField: Field = {
  name: 'featured',
  label: 'Auf der Website hervorheben',
  type: 'checkbox',
  defaultValue: false,
  admin: {
    description: 'Hebt diesen Inhalt an prominenter Stelle hervor.',
    position: 'sidebar',
  },
}

export const editorialVersions = {
  drafts: {
    autosave: { interval: 800 },
    localizeStatus: true,
    schedulePublish: true,
  },
  maxPerDoc: 30,
} as const
