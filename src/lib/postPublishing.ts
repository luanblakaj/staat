import type { Payload, PayloadRequest } from 'payload'

import type { Post } from '@/payload-types'

export const POST_LOCALES = [
  { code: 'de', label: 'Deutsch', shortLabel: 'DE' },
  { code: 'en', label: 'English', shortLabel: 'EN' },
  { code: 'fr', label: 'Français', shortLabel: 'FR' },
] as const

export type PostLocale = (typeof POST_LOCALES)[number]['code']

export type PostTranslationSnapshot = Pick<Post, 'body' | 'excerpt' | 'reviewStatus' | 'title'>

export type PostTranslationReadiness = {
  complete: boolean
  missing: string[]
  snapshot: Partial<PostTranslationSnapshot>
}

const fieldLabels: Record<keyof PostTranslationSnapshot, string> = {
  body: 'Artikeltext',
  excerpt: 'Kurzbeschreibung',
  reviewStatus: 'Sprachfreigabe',
  title: 'Titel',
}

function hasText(value: unknown): boolean {
  return typeof value === 'string' && value.trim().length > 0
}

export function richTextHasContent(value: unknown): boolean {
  if (!value || typeof value !== 'object') return false

  const record = value as Record<string, unknown>
  if (typeof record.text === 'string' && record.text.trim().length > 0) return true
  if (Array.isArray(record.children)) return record.children.some(richTextHasContent)
  if (record.root) return richTextHasContent(record.root)

  return false
}

export function getPostTranslationReadiness(
  snapshot: Partial<PostTranslationSnapshot>,
): PostTranslationReadiness {
  const missing: string[] = []

  if (!hasText(snapshot.title)) missing.push(fieldLabels.title)
  if (!hasText(snapshot.excerpt)) missing.push(fieldLabels.excerpt)
  if (!richTextHasContent(snapshot.body)) missing.push(fieldLabels.body)
  if (snapshot.reviewStatus !== 'approved') missing.push(fieldLabels.reviewStatus)

  return { complete: missing.length === 0, missing, snapshot }
}

export async function loadPostTranslationSnapshots({
  id,
  payload,
  req,
}: {
  id: number | string
  payload: Payload
  req?: PayloadRequest
}): Promise<Record<PostLocale, Partial<PostTranslationSnapshot>>> {
  const fields = ['title', 'excerpt', 'body', 'reviewStatus'] as const
  const empty = (): Record<PostLocale, Partial<PostTranslationSnapshot>> => ({
    de: {},
    en: {},
    fr: {},
  })
  const isRecord = (value: unknown): value is Record<string, unknown> => (
    Boolean(value) && typeof value === 'object' && !Array.isArray(value)
  )
  const containsEveryLocale = (version: Record<string, unknown>) => fields.every((field) => {
    const localizedField = version[field]
    return isRecord(localizedField) && POST_LOCALES.every(({ code }) => code in localizedField)
  })
  const snapshotsFromVersion = (version: Record<string, unknown>) => {
    const snapshots = empty()

    for (const field of fields) {
      const localizedField = version[field]
      if (!isRecord(localizedField)) continue

      for (const { code } of POST_LOCALES) {
        if (code in localizedField) snapshots[code][field] = localizedField[code] as never
      }
    }

    return snapshots
  }

  // Payload creates an in-progress, single-locale version immediately before
  // running a publication hook. Reading the document directly at that moment
  // can therefore make valid translations appear to have vanished. The newest
  // structurally complete version is the authoritative multilingual snapshot.
  const versions = await payload.findVersions({
    collection: 'posts',
    depth: 0,
    fallbackLocale: false,
    limit: 50,
    locale: 'all',
    overrideAccess: true,
    req,
    sort: '-updatedAt',
    where: { parent: { equals: id } },
  })
  const versionRecords = versions.docs.map(({ version }) => (
    version as unknown as Record<string, unknown>
  ))
  const selectedVersion = versionRecords.find(containsEveryLocale) ?? versionRecords[0]

  if (selectedVersion) return snapshotsFromVersion(selectedVersion)

  // Older imported content may predate version history. Keep that content
  // publishable by falling back to one explicit, non-fallback read per locale.
  const entries = await Promise.all(POST_LOCALES.map(async ({ code }) => {
    const post = await payload.findByID({
      collection: 'posts',
      id,
      depth: 0,
      draft: true,
      fallbackLocale: false,
      locale: code,
      overrideAccess: true,
      req,
    })

    return [code, {
      body: post.body,
      excerpt: post.excerpt,
      reviewStatus: post.reviewStatus,
      title: post.title,
    }] as const
  }))

  return Object.fromEntries(entries) as Record<PostLocale, Partial<PostTranslationSnapshot>>
}

export function mergeIncomingTranslation({
  currentLocale,
  data,
  snapshots,
}: {
  currentLocale: 'all' | PostLocale | undefined
  data: Partial<Post>
  snapshots: Record<PostLocale, Partial<PostTranslationSnapshot>>
}) {
  const fields = ['title', 'excerpt', 'body', 'reviewStatus'] as const

  if (currentLocale === 'all') {
    for (const field of fields) {
      const localizedValue = data[field]
      if (!localizedValue || typeof localizedValue !== 'object') continue
      const localizedRecord = localizedValue as unknown as Record<PostLocale, unknown>

      for (const { code } of POST_LOCALES) {
        if (code in localizedRecord) {
          snapshots[code][field] = localizedRecord[code] as never
        }
      }
    }
    return snapshots
  }

  if (!currentLocale) return snapshots

  for (const field of fields) {
    if (field in data) {
      snapshots[currentLocale][field] = data[field] as never
    }
  }

  return snapshots
}
