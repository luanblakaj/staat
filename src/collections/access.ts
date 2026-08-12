import type { Access, FieldAccess } from 'payload'

type EditorialUser = { role?: 'admin' | 'publisher' | 'editor' }

export const authenticated: Access = ({ req }) => Boolean(req.user)

export const publicRead: Access = () => true

export const publishedOrAuthenticated: Access = ({ req }) => {
  if (req.user) return true
  return { _status: { equals: 'published' } }
}

export const adminsOnly: Access = ({ req }) =>
  (req.user as EditorialUser | null)?.role === 'admin'

export const publishers: Access = ({ req }) => {
  const role = (req.user as EditorialUser | null)?.role
  return role === 'admin' || role === 'publisher'
}

export const adminsField: FieldAccess = ({ req }) =>
  (req.user as EditorialUser | null)?.role === 'admin'
