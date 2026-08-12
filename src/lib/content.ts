import type { Locale } from './i18n'

export type EventItem = {
  title: string
  date: string
  day: string
  month: string
  location: string
  type: string
  slug: string
}

export type InsightItem = {
  title: string
  kicker: string
  date: string
  slug: string
  tone: 'red' | 'black' | 'paper'
}

const eventCopy: Record<Locale, EventItem[]> = {
  de: [
    { title: 'Strategien für unsichere Zeiten', date: '2026-09-17', day: '17', month: 'SEP', location: 'Bern', type: 'Weiterbildung', slug: 'strategien-unsichere-zeiten' },
    { title: 'Service Design in der Verwaltung', date: '2026-10-22', day: '22', month: 'OKT', location: 'Zürich', type: 'Weiterbildung', slug: 'service-design-verwaltung' },
    { title: 'Verwaltungspionier:innen Abend', date: '2026-11-05', day: '05', month: 'NOV', location: 'staatslabor Bern', type: 'Community', slug: 'verwaltungspioniere-abend' },
  ],
  en: [
    { title: 'Strategies for uncertain times', date: '2026-09-17', day: '17', month: 'SEP', location: 'Bern', type: 'Training', slug: 'strategien-unsichere-zeiten' },
    { title: 'Service design in government', date: '2026-10-22', day: '22', month: 'OCT', location: 'Zurich', type: 'Training', slug: 'service-design-verwaltung' },
    { title: 'Public sector pioneers evening', date: '2026-11-05', day: '05', month: 'NOV', location: 'staatslabor Bern', type: 'Community', slug: 'verwaltungspioniere-abend' },
  ],
  fr: [
    { title: 'Stratégies pour temps incertains', date: '2026-09-17', day: '17', month: 'SEP', location: 'Berne', type: 'Formation', slug: 'strategien-unsichere-zeiten' },
    { title: 'Service design dans l’administration', date: '2026-10-22', day: '22', month: 'OCT', location: 'Zurich', type: 'Formation', slug: 'service-design-verwaltung' },
    { title: 'Soirée des pionnier·ères publics', date: '2026-11-05', day: '05', month: 'NOV', location: 'staatslabor Berne', type: 'Communauté', slug: 'verwaltungspioniere-abend' },
  ],
}

const insightCopy: Record<Locale, InsightItem[]> = {
  de: [
    { title: 'Was Handlungsfähigkeit heute bedeutet', kicker: 'Essay', date: '12.08.2026', slug: 'handlungsfaehigkeit-heute', tone: 'red' },
    { title: 'KI in der Verwaltung: vom Versuch zur Verantwortung', kicker: 'Praxisnotiz', date: '04.08.2026', slug: 'ki-verantwortung', tone: 'paper' },
    { title: 'Die Verwaltung aus Sicht ihrer Mitarbeitenden', kicker: 'staatsUmfrage', date: '22.07.2026', slug: 'staatsumfrage', tone: 'black' },
  ],
  en: [
    { title: 'What capacity to act means today', kicker: 'Essay', date: '12.08.2026', slug: 'handlungsfaehigkeit-heute', tone: 'red' },
    { title: 'AI in government: from experiment to responsibility', kicker: 'Field note', date: '04.08.2026', slug: 'ki-verantwortung', tone: 'paper' },
    { title: 'Public administration through its employees’ eyes', kicker: 'Survey', date: '22.07.2026', slug: 'staatsumfrage', tone: 'black' },
  ],
  fr: [
    { title: "Ce que signifie aujourd’hui la capacité d’agir", kicker: 'Essai', date: '12.08.2026', slug: 'handlungsfaehigkeit-heute', tone: 'red' },
    { title: "L’IA dans l’administration : de l’essai à la responsabilité", kicker: 'Note pratique', date: '04.08.2026', slug: 'ki-verantwortung', tone: 'paper' },
    { title: "L’administration vue par son personnel", kicker: 'Enquête', date: '22.07.2026', slug: 'staatsumfrage', tone: 'black' },
  ],
}

export function getPlaceholderContent(locale: Locale) {
  return { events: eventCopy[locale], insights: insightCopy[locale] }
}
