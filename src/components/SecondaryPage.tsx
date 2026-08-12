import Link from 'next/link'

import type { EventItem, InsightItem } from '@/lib/content'
import type { Locale } from '@/lib/i18n'
import { getDictionary } from '@/lib/i18n'
import { secondaryContent } from '@/lib/secondaryContent'

const copy = {
  de: {
    leistungen: ['Leistungen', 'Wir bringen Strategie, Menschen und Methoden zusammen — für Veränderung, die in der öffentlichen Verwaltung tatsächlich wirkt.'],
    events: ['Events', 'Räume zum Lernen, Austauschen und gemeinsamen Weiterdenken. Für Verwaltungspionier:innen auf allen Ebenen.'],
    projekte: ['Projekte', 'Über 100 Vorhaben mit mehr als 70 Verwaltungen. Eine Auswahl von Transformation, die gemeinsam entstanden ist.'],
    insights: ['Insights', 'Analysen, Werkzeuge und Debattenbeiträge für Menschen, die den öffentlichen Sektor weiterdenken.'],
    staatsbox: ['staatsBox', 'Der Design-Thinking-Werkzeugkasten für die öffentliche Verwaltung — physisch, digital und frei zugänglich.'],
    'ueber-uns': ['Über uns', 'Ein unabhängiges, nicht gewinnorientiertes Zuhause für Verwaltungspionier:innen und mutige öffentliche Institutionen.'],
    kontakt: ['Lassen Sie uns reden.', 'Eine Herausforderung, eine Projektidee oder einfach Neugier? Wir hören zu und denken gerne mit.'],
    impressum: ['Impressum & Datenschutz', 'Die rechtlichen Angaben für dieses digitale Angebot.'],
    services: ['Strategien entwickeln', 'Innovationskultur fördern', 'Zusammenarbeit gestalten', 'Nutzerzentrierung verankern', 'Dienstleistungen optimieren', 'Organisationen weiterentwickeln', 'Wirksam kommunizieren', 'Kader inspirieren'],
    archive: 'Vergangene Events',
    upcoming: 'Kommende Events',
  },
  en: {
    leistungen: ['Services', 'We connect strategy, people and methods — creating change that genuinely works in public administration.'],
    events: ['Events', 'Spaces to learn, exchange and think forward together. For public sector pioneers at every level.'],
    projekte: ['Projects', 'More than 100 initiatives with over 70 administrations. A selection of transformation shaped together.'],
    insights: ['Insights', 'Analysis, tools and contributions for people rethinking the public sector.'],
    staatsbox: ['staatsBox', 'The design-thinking toolkit built for public administration — physical, digital and freely accessible.'],
    'ueber-uns': ['About us', 'An independent non-profit home for public sector pioneers and courageous institutions.'],
    kontakt: ["Let's talk.", 'A challenge, a project idea, or simply curiosity? We listen and think with you.'],
    impressum: ['Legal & privacy', 'Legal information for this digital service.'],
    services: ['Develop strategy', 'Build innovation culture', 'Shape collaboration', 'Embed user centricity', 'Improve services', 'Evolve organizations', 'Communicate effectively', 'Inspire leaders'],
    archive: 'Past events',
    upcoming: 'Upcoming events',
  },
  fr: {
    leistungen: ['Prestations', 'Nous relions stratégie, personnes et méthodes — pour un changement qui agit réellement dans l’administration.'],
    events: ['Événements', 'Des espaces pour apprendre, échanger et penser ensemble. Pour les pionnier·ères du service public.'],
    projekte: ['Projets', 'Plus de 100 initiatives avec plus de 70 administrations. Une sélection de transformations construites ensemble.'],
    insights: ['Perspectives', 'Analyses, outils et contributions pour celles et ceux qui repensent le secteur public.'],
    staatsbox: ['staatsBox', 'La boîte à outils de design thinking pour l’administration — physique, numérique et librement accessible.'],
    'ueber-uns': ['À propos', 'Un espace indépendant et sans but lucratif pour les pionnier·ères et les institutions courageuses.'],
    kontakt: ['Parlons-en.', 'Un défi, une idée de projet ou simplement de la curiosité ? Nous vous écoutons.'],
    impressum: ['Mentions légales & confidentialité', 'Informations juridiques relatives à cette offre numérique.'],
    services: ['Développer des stratégies', "Stimuler la culture d’innovation", 'Façonner la collaboration', 'Ancrer le centrage usager', 'Améliorer les services', 'Faire évoluer les organisations', 'Communiquer avec impact', 'Inspirer les cadres'],
    archive: 'Événements passés',
    upcoming: 'Prochains événements',
  },
} as const

export function SecondaryPage({
  locale,
  slug,
  events,
  archivedEvents,
  insights,
}: {
  locale: Locale
  slug: keyof (typeof copy)['de']
  events: EventItem[]
  archivedEvents: EventItem[]
  insights: InsightItem[]
}) {
  const pageCopy = copy[locale]
  const details = secondaryContent[locale]
  const dictionary = getDictionary(locale)
  const heading = pageCopy[slug]
  if (!Array.isArray(heading)) return null

  return (
    <main id="main-content" className={`secondary secondary--${slug}`}>
      <section className="page-hero">
        <div className="page-hero__grid" aria-hidden="true">{Array.from({ length: 8 }).map((_, i) => <i key={i} />)}</div>
        <p>staatslabor / {heading[0].toUpperCase()}</p>
        <h1>{heading[0]}</h1>
        <p className="page-hero__lead">{heading[1]}</p>
        <span className="page-hero__mark" aria-hidden="true">↘</span>
      </section>

      {slug === 'leistungen' && (
        <>
          <section className="catalog section-pad">
            <p className="section-index">{details.catalogIndex}</p>
            <div className="catalog__list">
              {pageCopy.services.map((service, index) => (
                <article key={service} data-reveal>
                  <span>0{index + 1}</span><h2>{service}</h2><p>{details.serviceDescription}</p>
                </article>
              ))}
            </div>
          </section>
          <section className="training-band section-red section-pad">
            <p className="section-index">{details.training.index}</p>
            <h2>{details.training.title[0]}<br />{details.training.title[1]}</h2>
            <div className="topic-cloud">
              {details.training.topics.map((topic) => <span key={topic}>{topic}</span>)}
            </div>
            <Link className="pill-link pill-link--light" href={`/${locale}/events`}>{details.training.dates} <span>↗</span></Link>
          </section>
        </>
      )}

      {slug === 'events' && (
        <section className="events-page section-pad">
          <h2>{pageCopy.upcoming}</h2>
          <div className="events__list">
            {events.map((event) => (
              <article className="event-row" id={event.slug} key={event.slug} data-reveal>
                <time dateTime={event.date}><strong>{event.day}</strong><span>{event.month}</span></time>
                <div><small>{event.type} · {event.location}</small><h3>{event.title}</h3><p>{details.eventDescription}</p></div>
                <a href="mailto:hello@staatslabor.ch" className="pill-link">{dictionary.events.register} <span>↗</span></a>
              </article>
            ))}
          </div>
          <div className="event-archive">
            <h2>{pageCopy.archive}</h2>
            <p>{details.archiveDescription}</p>
            {archivedEvents.map((event) => (
              <div key={event.slug}><span>{new Date(event.date).getFullYear()}</span><strong>{event.title}</strong><span>{event.location}</span></div>
            ))}
          </div>
        </section>
      )}

      {slug === 'projekte' && (
        <section className="projects-page section-pad">
          <p className="section-index">{details.projectIndex}</p>
          <div className="projects-grid">
            {details.projects.map(([number, client, title]) => (
              <article key={number} data-reveal>
                <div className="project-placeholder" aria-hidden="true"><span>{number}</span><i /><i /></div>
                <p>{client}</p><h2>{title}</h2><a href="mailto:hello@staatslabor.ch">{details.projectCta}</a>
              </article>
            ))}
          </div>
        </section>
      )}

      {slug === 'insights' && (
        <section className="insights-page section-pad">
          <div className="filter-line">{details.insightFilters.map((filter) => <span key={filter}>{filter}</span>)}</div>
          <div className="insights__grid">
            {insights.concat(insights).map((insight, index) => (
              <Link key={`${insight.slug}-${index}`} href={`/${locale}/insights/${insight.slug}`} className={`insight-card insight-card--${insight.tone}`} data-reveal>
                <div className="insight-card__pattern"><span>{(index % 3) + 1}</span></div>
                <p>{insight.kicker} · {insight.date}</p><h3>{insight.title}</h3><span>{dictionary.insights.read} ↗</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {slug === 'staatsbox' && (
        <>
          <section className="box-intro section-pad">
            <p className="section-index">{details.box.index}</p>
            <h2>{details.box.title}</h2>
            <p>{details.box.text}</p>
          </section>
          <section className="box-steps section-dark">
            {details.box.steps.map((step, index) => (
              <div key={step} data-reveal><span>0{index + 1}</span><strong>{step}</strong></div>
            ))}
          </section>
          <section className="download-band section-red section-pad"><h2>{details.box.downloadTitle}</h2><p>{details.box.downloadText}</p><a className="pill-link pill-link--light" href="mailto:hello@staatslabor.ch">{details.box.request} <span>↗</span></a></section>
        </>
      )}

      {slug === 'ueber-uns' && (
        <>
          <section className="mission-page section-pad" id="thesen">
            <p className="section-index">Mission</p>
            <h2>{details.mission.title}</h2>
            <p>{details.mission.text}</p>
            <div className="values-row">{details.mission.values.map((value) => <span key={value}>{value}</span>)}</div>
          </section>
          <section className="people section-dark section-pad">
            <p className="section-index">{details.team.index}</p><h2>{details.team.title[0]}<br />{details.team.title[1]}</h2>
            <div className="people-grid">
              {['Alex', 'Lea', 'Lukas', 'Nina', 'Romain', 'Sarah'].map((name, index) => (
                <article key={name}><div className={`portrait-placeholder portrait-placeholder--${index}`}><span>{name.slice(0, 1)}</span></div><h3>{name} Muster</h3><p>{details.team.role}</p></article>
              ))}
            </div>
          </section>
        </>
      )}

      {slug === 'kontakt' && (
        <>
          <section className="contact-page section-pad">
            <a className="contact-line" href="mailto:hello@staatslabor.ch"><span>E-Mail</span><strong>hello@staatslabor.ch</strong><b>↗</b></a>
            <a className="contact-line" href="tel:+41315391859"><span>{details.phone}</span><strong>+41 31 539 18 59</strong><b>↗</b></a>
            <a className="contact-line" href="https://www.openstreetmap.org/?mlat=46.9467561&mlon=7.4416667#map=18/46.9467561/7.4416667" target="_blank" rel="noreferrer">
              <span>{locale === 'fr' ? 'Adresse' : locale === 'en' ? 'Address' : 'Adresse'}</span>
              <strong>Bundesgasse 16<br />3011 Bern</strong><b>↗</b>
            </a>
            <p>{locale === 'fr' ? 'Pour les formations' : locale === 'en' ? 'For training enquiries' : 'Für Weiterbildungen'}: <a href="mailto:alex@staatslabor.ch">alex@staatslabor.ch</a></p>
          </section>
          <section className="office-map">
            <div className="office-map__copy">
              <p className="section-index">46.9468° N · 7.4417° E</p>
              <h2>{locale === 'fr' ? 'Au cœur de Berne.' : locale === 'en' ? 'At the heart of Bern.' : 'Mitten in Bern.'}</h2>
              <p>{locale === 'fr' ? 'À quelques minutes de la gare, entre les institutions fédérales et la ville.' : locale === 'en' ? 'A few minutes from the main station, between federal institutions and the city.' : 'Wenige Minuten vom Hauptbahnhof, zwischen Bundesinstitutionen und Stadt.'}</p>
              <a className="pill-link pill-link--light" href="https://www.openstreetmap.org/directions?from=&to=46.9467561%2C7.4416667" target="_blank" rel="noreferrer">
                {locale === 'fr' ? 'Planifier le trajet' : locale === 'en' ? 'Plan your route' : 'Route planen'} <span>↗</span>
              </a>
            </div>
            <div className="office-map__frame">
              <iframe
                title={locale === 'fr' ? 'Carte du bureau staatslabor à Berne' : locale === 'en' ? 'Map of the staatslabor office in Bern' : 'Karte des staatslabor Büros in Bern'}
                src="https://www.openstreetmap.org/export/embed.html?bbox=7.4365%2C46.9438%2C7.4468%2C46.9502&layer=mapnik&marker=46.9467561%2C7.4416667"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="office-map__grid" aria-hidden="true">{Array.from({ length: 12 }).map((_, index) => <i key={index} />)}</div>
              <a className="office-map__credit" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap contributors</a>
            </div>
          </section>
        </>
      )}

      {slug === 'impressum' && (
        <section className="legal section-pad"><h2>staatslabor</h2><p>{details.legal.entity}<br />hello@staatslabor.ch<br />+41 31 539 18 59</p><h2>{details.legal.privacyTitle}</h2><p>{details.legal.privacyText}</p></section>
      )}

      {!['kontakt', 'impressum'].includes(slug) && (
        <section className="subpage-cta section-red section-pad"><p>{details.continue}</p><h2>{dictionary.cta.title}</h2><Link href={`/${locale}/kontakt`} className="giant-link"><span>{dictionary.cta.link}</span><b>↗</b></Link></section>
      )}
    </main>
  )
}
