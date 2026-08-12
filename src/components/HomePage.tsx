import Link from 'next/link'
import type { CSSProperties } from 'react'

import type { EventItem, InsightItem } from '@/lib/content'
import type { Locale } from '@/lib/i18n'
import { getDictionary } from '@/lib/i18n'

export function HomePage({
  locale,
  events,
  insights,
}: {
  locale: Locale
  events: EventItem[]
  archivedEvents?: EventItem[]
  insights: InsightItem[]
}) {
  const dict = getDictionary(locale)

  return (
    <main id="main-content" className={`home home--${locale}`}>
      <div className="launch-sequence" aria-hidden="true">
        <div className="launch-sequence__mark">
          <svg viewBox="0 0 36 36">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M35.579 0H0v35.556h35.579V0zM21.658 7v7.727h7.803v6.724H15V7h6.658z"
            />
          </svg>
        </div>
        <span>STAATSLABOR / SYSTEM IN BEWEGUNG</span>
      </div>

      <section className="hero" data-hero>
        <div className="hero__stage">
          <div className="hero__grid" aria-hidden="true">
            {Array.from({ length: 12 }).map((_, index) => <i key={index} />)}
          </div>
          <p className="hero__eyebrow">{dict.hero.eyebrow}</p>
          <h1 className="hero__title">
            <span className="hero__line hero__line--1">{dict.hero.line1}</span>
            <span className="hero__line hero__line--2">{dict.hero.line2}</span>
            <span className="hero__line hero__line--3">{dict.hero.line3}</span>
          </h1>
          <div className="hero__bottom">
            <p>{dict.hero.intro}</p>
            <div className="hero__actions">
              <Link className="pill-link pill-link--light" href={`/${locale}/leistungen`} data-cursor="link">
                {dict.hero.explore}<span>↗</span>
              </Link>
              <Link className="text-link text-link--light" href={`/${locale}/events`} data-cursor="link">
                {dict.hero.event}<span>↓</span>
              </Link>
            </div>
          </div>
          <div className="hero__scroll" aria-hidden="true"><span>{dict.hero.scroll}</span><i /></div>
        </div>
      </section>

      <section className="pressure section-dark section-pad">
        <div className="section-heading" data-reveal>
          <p className="section-index">{dict.pressure.index}</p>
          <h2>{dict.pressure.title}</h2>
          <p className="section-lead">{dict.pressure.lead}</p>
        </div>
        <div className="pressure__list">
          {dict.pressure.items.map(([title, text], index) => (
            <article key={title} className="pressure__item" data-reveal style={{ '--i': index } as CSSProperties}>
              <span>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <i aria-hidden="true" />
            </article>
          ))}
        </div>
      </section>

      <section className="response section-pad">
        <div className="section-heading section-heading--wide" data-reveal>
          <p className="section-index">{dict.response.index}</p>
          <h2>{dict.response.title}</h2>
        </div>
        <div className="response__system" data-reveal>
          {dict.response.items.map(([title, text], index) => (
            <article key={title} className="response__item">
              <span className="response__node" aria-hidden="true">{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
          <svg className="response__lines" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true">
            <path d="M95 150H430M480 150H755M805 150H1105" />
          </svg>
        </div>
      </section>

      <section className="services section-red section-pad">
        <div className="section-heading section-heading--split" data-reveal>
          <p className="section-index">{dict.services.index}</p>
          <h2>{dict.services.title}</h2>
          <Link href={`/${locale}/leistungen`} className="text-link text-link--light" data-cursor="link">
            {dict.services.all}<span>↗</span>
          </Link>
        </div>
        <div className="services__list">
          {dict.services.items.map(([number, title, text]) => (
            <Link key={number} href={`/${locale}/leistungen`} className="service-row" data-cursor="link" data-reveal>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <b aria-hidden="true">↗</b>
            </Link>
          ))}
        </div>
      </section>

      <section className="proof section-pad">
        <p className="section-index" data-reveal>{dict.proof.overline}</p>
        <div className="proof__numbers">
          <div data-reveal><strong>100<sup>+</sup></strong><span>{dict.proof.projects}</span></div>
          <div data-reveal><strong>70<sup>+</sup></strong><span>{dict.proof.administrations}</span></div>
          <div data-reveal><strong>03</strong><span>{dict.proof.levels}</span></div>
        </div>
        <p className="proof__statement" data-reveal>{dict.proof.statement}</p>
      </section>

      <section className="project-strip" aria-label="Ausgewählte Projekte">
        {[
          ['Kanton Luzern', 'Strategie für den digitalen Wandel'],
          ['Bundesverwaltung', 'Innovation Fellowship'],
          ['Stadt Zürich', 'Intrapreneurship mit der staatsBox'],
        ].map(([client, project], index) => (
          <Link href={`/${locale}/projekte`} className={`project-tile project-tile--${index + 1}`} key={client} data-cursor="link">
            <div className="project-tile__visual" aria-hidden="true"><i /><i /><i /></div>
            <p>{client}</p>
            <h3>{project}</h3>
            <span>Projekt ansehen ↗</span>
          </Link>
        ))}
      </section>

      <section className="theses section-dark section-pad">
        <div className="theses__intro" data-reveal>
          <p className="section-index">{dict.theses.index}</p>
          <h2>{dict.theses.title}</h2>
          <p>{dict.theses.intro}</p>
        </div>
        <ol className="theses__list">
          {dict.theses.items.map((item, index) => (
            <li key={item} data-reveal>
              <span>0{index + 1}</span><strong>{item}</strong><i aria-hidden="true">→</i>
            </li>
          ))}
        </ol>
        <Link className="pill-link pill-link--light" href={`/${locale}/ueber-uns#thesen`} data-cursor="link">
          {dict.theses.link}<span>↗</span>
        </Link>
      </section>

      <section className="events section-pad">
        <div className="section-heading section-heading--split" data-reveal>
          <p className="section-index">{dict.events.index}</p>
          <h2>{dict.events.title}</h2>
          <Link href={`/${locale}/events`} className="text-link" data-cursor="link">{dict.events.all}<span>↗</span></Link>
        </div>
        <div className="events__list">
          {events.map((event) => (
            <article className="event-row" key={event.slug} data-reveal>
              <time dateTime={event.date}><strong>{event.day}</strong><span>{event.month}</span></time>
              <div><small>{event.type} · {event.location}</small><h3>{event.title}</h3></div>
              <Link href={`/${locale}/events#${event.slug}`} className="round-link" data-cursor="link" aria-label={`${dict.events.register}: ${event.title}`}>↗</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="box-feature">
        <div className="box-feature__visual" aria-hidden="true">
          <div className="box-shape"><i /><i /><i /><i /><i /><i /><i /></div>
        </div>
        <div className="box-feature__copy" data-reveal>
          <p>{dict.box.eyebrow}</p>
          <h2>{dict.box.title}</h2>
          <p>{dict.box.text}</p>
          <Link className="pill-link pill-link--light" href={`/${locale}/staatsbox`} data-cursor="link">{dict.box.link}<span>↗</span></Link>
        </div>
      </section>

      <section className="insights section-pad">
        <div className="section-heading section-heading--split" data-reveal>
          <p className="section-index">{dict.insights.index}</p>
          <h2>{dict.insights.title}</h2>
          <Link href={`/${locale}/insights`} className="text-link" data-cursor="link">{dict.insights.all}<span>↗</span></Link>
        </div>
        <div className="insights__grid">
          {insights.map((insight, index) => (
            <Link
              key={insight.slug}
              href={`/${locale}/insights/${insight.slug}`}
              className={`insight-card insight-card--${insight.tone}`}
              data-cursor="link"
              data-reveal
            >
              <div className="insight-card__pattern" aria-hidden="true"><span>{index + 1}</span></div>
              <p>{insight.kicker} · {insight.date}</p>
              <h3>{insight.title}</h3>
              <span>{dict.insights.read} ↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="final-cta section-red section-pad">
        <p data-reveal>{dict.cta.kicker}</p>
        <h2 data-reveal>{dict.cta.title}</h2>
        <Link className="giant-link" href={`/${locale}/kontakt`} data-cursor="link">
          <span>{dict.cta.link}</span><b>↗</b>
        </Link>
      </section>
    </main>
  )
}
