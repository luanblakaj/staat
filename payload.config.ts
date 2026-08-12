import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { de } from '@payloadcms/translations/languages/de'
import path from 'node:path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'node:url'

import { Events } from './src/collections/Events'
import { Jobs } from './src/collections/Jobs'
import { Media } from './src/collections/Media'
import { Partners } from './src/collections/Partners'
import { People } from './src/collections/People'
import { Posts } from './src/collections/Posts'
import { Projects } from './src/collections/Projects'
import { Publications } from './src/collections/Publications'
import { Registrations } from './src/collections/Registrations'
import { Services } from './src/collections/Services'
import { Users } from './src/collections/Users'
import { migrations } from './src/migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
const serverURL = process.env.NEXT_PUBLIC_SERVER_URL ?? 'http://localhost:3000'

export default buildConfig({
  admin: {
    user: Users.slug,
    theme: 'light',
    dateFormat: 'dd.MM.yyyy',
    importMap: { baseDir: path.resolve(dirname) },
    components: {
      actions: ['/src/components/admin/AdminBrand#AdminWebsiteLink'],
      beforeLogin: ['/src/components/admin/AdminBrand#AdminLoginIntro'],
      graphics: {
        Icon: '/src/components/admin/AdminBrand#AdminIcon',
        Logo: '/src/components/admin/AdminBrand#AdminLogo',
      },
      views: {
        dashboard: {
          Component: '/src/components/admin/AdminDashboard#AdminDashboard',
        },
      },
    },
    meta: {
      titleSuffix: '— staatslabor CMS',
    },
  },
  collections: [
    Users,
    Media,
    Services,
    Events,
    Registrations,
    Posts,
    Projects,
    Publications,
    People,
    Partners,
    Jobs,
  ],
  cors: [serverURL],
  csrf: [serverURL],
  db: postgresAdapter({
    prodMigrations: process.env.PAYLOAD_RUN_MIGRATIONS === 'true' ? migrations : undefined,
    pool: {
      connectionString:
        process.env.DATABASE_URL ?? 'postgres://staatslabor:staatslabor@localhost:5432/staatslabor',
    },
  }),
  editor: lexicalEditor(),
  experimental: {
    localizeStatus: true,
  },
  i18n: {
    fallbackLanguage: 'de',
    supportedLanguages: { de },
  },
  localization: {
    locales: [
      { code: 'de', label: 'Deutsch' },
      { code: 'en', label: 'English', fallbackLocale: 'de' },
      { code: 'fr', label: 'Français', fallbackLocale: 'de' },
    ],
    defaultLocale: 'de',
    fallback: true,
  },
  jobs: {
    autoRun: [{ cron: '* * * * *', queue: 'default' }],
  },
  secret: process.env.PAYLOAD_SECRET ?? 'local-development-secret-change-me',
  serverURL,
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, 'src/payload-types.ts'),
  },
})
