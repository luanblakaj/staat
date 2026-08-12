import type { CollectionConfig } from 'payload'

import { authenticated, publicRead } from './access'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Datei', plural: 'Medien' },
  upload: {
    staticDir: 'media',
    mimeTypes: ['image/*', 'application/pdf'],
    imageSizes: [
      { name: 'thumb', width: 480, height: 320, position: 'centre' },
      { name: 'card', width: 960, height: 640, position: 'centre' },
      { name: 'wide', width: 1800, height: 1000, position: 'centre' },
    ],
  },
  admin: {
    group: 'Medien',
    description: 'Bilder und PDF-Dateien zentral hochladen und wiederverwenden.',
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: publicRead,
    update: authenticated,
  },
  fields: [
    {
      name: 'alt',
      label: 'Bildbeschreibung',
      type: 'text',
      localized: true,
      required: true,
      admin: { description: 'Kurz beschreiben, was auf dem Bild zu sehen ist. Wichtig für Barrierefreiheit.' },
    },
    { name: 'caption', label: 'Bildlegende', type: 'textarea', localized: true, admin: { description: 'Optionaler sichtbarer Text unter dem Bild.' } },
  ],
}
