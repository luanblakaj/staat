import { APIError, type CollectionBeforeChangeHook } from 'payload'

type EditorialUser = { role?: 'admin' | 'publisher' | 'editor' }

export const requirePublisherForPublication: CollectionBeforeChangeHook = ({ data, req }) => {
  if (data?._status !== 'published' || !req.user) return data

  const role = (req.user as EditorialUser).role
  if (role === 'admin' || role === 'publisher') return data

  throw new APIError(
    'Für die Veröffentlichung ist die Rolle „Publisher / Review“ erforderlich. Sie können den Entwurf weiterhin speichern.',
    403,
    undefined,
    true,
  )
}
