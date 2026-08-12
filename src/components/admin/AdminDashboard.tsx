import type { AdminViewServerProps } from 'payload'
import Link from 'next/link'
import { redirect } from 'next/navigation'

type DashboardSummary = {
  drafts: number
  inReview: number
  registrations: number
  upcomingEvents: number
}

const createActions = [
  { eyebrow: 'Artikel', label: 'Beitrag schreiben', href: '/admin/collections/posts/create' },
  { eyebrow: 'Agenda', label: 'Event anlegen', href: '/admin/collections/events/create' },
  { eyebrow: 'Portfolio', label: 'Projekt erfassen', href: '/admin/collections/projects/create' },
  { eyebrow: 'Mediathek', label: 'Datei hochladen', href: '/admin/collections/media/create' },
]

const contentGroups = [
  {
    title: 'Veröffentlichen',
    description: 'Beiträge, Veranstaltungen und Referenzen bearbeiten.',
    links: [
      ['Beiträge', '/admin/collections/posts'],
      ['Events', '/admin/collections/events'],
      ['Projekte', '/admin/collections/projects'],
      ['Publikationen', '/admin/collections/publications'],
    ],
  },
  {
    title: 'Angebot & Organisation',
    description: 'Leistungen, Menschen und offene Stellen aktuell halten.',
    links: [
      ['Leistungen', '/admin/collections/services'],
      ['Personen', '/admin/collections/people'],
      ['Partner', '/admin/collections/partners'],
      ['Offene Stellen', '/admin/collections/jobs'],
    ],
  },
  {
    title: 'Verwalten',
    description: 'Dateien, Anmeldungen und Zugänge organisieren.',
    links: [
      ['Medien', '/admin/collections/media'],
      ['Anmeldungen', '/admin/collections/registrations'],
      ['Benutzer:innen', '/admin/collections/users'],
    ],
  },
] as const

async function getSummary(payload: AdminViewServerProps['payload']): Promise<DashboardSummary | null> {
  try {
    const now = new Date().toISOString()
    const [postDrafts, eventDrafts, projectDrafts, postReview, eventReview, projectReview, registrations, upcomingEvents] = await Promise.all([
      payload.count({ collection: 'posts', where: { _status: { equals: 'draft' } } }),
      payload.count({ collection: 'events', where: { _status: { equals: 'draft' } } }),
      payload.count({ collection: 'projects', where: { _status: { equals: 'draft' } } }),
      payload.count({ collection: 'posts', where: { reviewStatus: { equals: 'in-review' } } }),
      payload.count({ collection: 'events', where: { reviewStatus: { equals: 'in-review' } } }),
      payload.count({ collection: 'projects', where: { reviewStatus: { equals: 'in-review' } } }),
      payload.count({ collection: 'registrations' }),
      payload.count({ collection: 'events', where: { startDate: { greater_than_equal: now } } }),
    ])

    return {
      drafts: postDrafts.totalDocs + eventDrafts.totalDocs + projectDrafts.totalDocs,
      inReview: postReview.totalDocs + eventReview.totalDocs + projectReview.totalDocs,
      registrations: registrations.totalDocs,
      upcomingEvents: upcomingEvents.totalDocs,
    }
  } catch {
    return null
  }
}

export async function AdminDashboard({ initPageResult }: AdminViewServerProps) {
  const { req } = initPageResult
  const user = req.user

  if (!user) redirect('/admin/login')

  const summary = await getSummary(req.payload)
  const firstName = typeof user.name === 'string' ? user.name.trim().split(/\s+/)[0] : ''

  return (
      <main className="sl-dashboard">
        <header className="sl-dashboard__hero">
          <div>
            <p className="sl-dashboard__eyebrow">Redaktionsübersicht</p>
            <h1>Guten Tag{firstName ? `, ${firstName}` : ''}.</h1>
            <p>Was möchten Sie heute aktualisieren?</p>
          </div>
          <a className="sl-dashboard__site-link" href="/de" target="_blank" rel="noreferrer">
            Website ansehen <span aria-hidden="true">↗</span>
          </a>
        </header>

        <section className="sl-dashboard__section" aria-labelledby="quick-actions-title">
          <div className="sl-dashboard__section-heading">
            <h2 id="quick-actions-title">Direkt loslegen</h2>
            <p>Die häufigsten Aufgaben mit einem Klick.</p>
          </div>
          <div className="sl-quick-actions">
            {createActions.map((action) => (
              <Link className="sl-quick-action" href={action.href} key={action.href}>
                <span>{action.eyebrow}</span>
                <strong>{action.label}</strong>
                <b aria-hidden="true">＋</b>
              </Link>
            ))}
          </div>
        </section>

        {summary && (
          <section className="sl-dashboard__status" aria-label="Redaktionsstatus">
            <div>
              <strong>{summary.drafts}</strong><span>Entwürfe</span>
            </div>
            <div>
              <strong>{summary.inReview}</strong><span>In Prüfung</span>
            </div>
            <Link href="/admin/collections/events">
              <strong>{summary.upcomingEvents}</strong><span>Kommende Events</span>
            </Link>
            <Link href="/admin/collections/registrations">
              <strong>{summary.registrations}</strong><span>Anmeldungen</span>
            </Link>
          </section>
        )}

        <section className="sl-dashboard__section" aria-labelledby="manage-content-title">
          <div className="sl-dashboard__section-heading">
            <h2 id="manage-content-title">Alle Inhalte</h2>
            <p>Nach Aufgabe geordnet, nicht nach Technik.</p>
          </div>
          <div className="sl-content-groups">
            {contentGroups.map((group) => (
              <article className="sl-content-group" key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <nav aria-label={group.title}>
                  {group.links.map(([label, href]) => (
                    <Link href={href} key={href}><span>{label}</span><b aria-hidden="true">→</b></Link>
                  ))}
                </nav>
              </article>
            ))}
          </div>
        </section>

        <section className="sl-editorial-guide" aria-labelledby="workflow-title">
          <div>
            <p className="sl-dashboard__eyebrow">Einfacher Ablauf</p>
            <h2 id="workflow-title">Von der Idee zur Veröffentlichung</h2>
          </div>
          <ol>
            <li><span>1</span><div><strong>Entwurf erstellen</strong><p>Inhalte speichern, ohne sie öffentlich zu machen.</p></div></li>
            <li><span>2</span><div><strong>Sprachen prüfen</strong><p>Deutsch, Französisch und Englisch nacheinander freigeben.</p></div></li>
            <li><span>3</span><div><strong>Veröffentlichen</strong><p>Sofort publizieren oder einen Zeitpunkt planen.</p></div></li>
          </ol>
        </section>
      </main>
  )
}
