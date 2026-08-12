import { APIError, type CollectionBeforeChangeHook } from 'payload'

import type { Post } from '@/payload-types'
import {
  getPostTranslationReadiness,
  loadPostTranslationSnapshots,
  mergeIncomingTranslation,
  POST_LOCALES,
  type PostLocale,
  type PostTranslationSnapshot,
} from '@/lib/postPublishing'

function emptySnapshots(): Record<PostLocale, Partial<PostTranslationSnapshot>> {
  return { de: {}, en: {}, fr: {} }
}

export const validatePostPublication: CollectionBeforeChangeHook<Post> = async ({
  data,
  operation,
  originalDoc,
  req,
}) => {
  if (data?._status !== 'published') return data

  const id = operation === 'update' ? originalDoc?.id : undefined
  const snapshots = id
    ? await loadPostTranslationSnapshots({ id, payload: req.payload, req })
    : emptySnapshots()

  const currentLocale = req.locale === 'all' || POST_LOCALES.some(({ code }) => code === req.locale)
    ? req.locale as 'all' | PostLocale
    : undefined

  mergeIncomingTranslation({
    currentLocale,
    data: data ?? {},
    snapshots,
  })

  const incomplete = POST_LOCALES.map((locale) => ({
    ...locale,
    ...getPostTranslationReadiness(snapshots[locale.code]),
  })).filter((translation) => !translation.complete)

  if (incomplete.length > 0) {
    const details = incomplete
      .map(({ label, missing }) => `${label}: ${missing.join(', ')}`)
      .join(' · ')

    throw new APIError(
      `Veröffentlichung noch nicht möglich. Bitte vervollständigen und freigeben: ${details}.`,
      400,
      { incompleteTranslations: incomplete.map(({ code, missing }) => ({ code, missing })) },
      true,
    )
  }

  return data
}
