export const locales = ['de', 'en', 'fr'] as const
export type Locale = (typeof locales)[number]

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale)
}

const dictionaries = {
  de: {
    language: 'Deutsch',
    nav: {
      services: 'Leistungen',
      events: 'Events',
      projects: 'Projekte',
      insights: 'Insights',
      about: 'Über uns',
      contact: 'Kontakt',
      menu: 'Menü',
      close: 'Schliessen',
    },
    hero: {
      eyebrow: 'Innovation für den öffentlichen Sektor · seit 2017',
      line1: 'Der Staat',
      line2: 'ist kein',
      line3: 'Zustand.',
      intro:
        'Wir machen Verwaltung gemeinsam zukunftsfähig — kollaborativ, mutig und offen.',
      explore: 'Unsere Leistungen',
      event: 'Nächste Events',
      scroll: 'Weiterdenken',
    },
    pressure: {
      index: '01 — Ausgangslage',
      title: 'Die Welt wartet nicht.',
      lead:
        'Damit der Staat handlungsfähig und wirksam bleibt, muss sich auch die Verwaltung verändern.',
      items: [
        ['Multiple Krisen', 'Komplexität ist kein Ausnahmezustand mehr.'],
        ['Exponentieller Wandel', 'Technologie verändert Aufgaben, Tempo und Möglichkeiten.'],
        ['Neue Erwartungen', 'Menschen erwarten zugängliche, zeitgemässe öffentliche Leistungen.'],
      ],
    },
    response: {
      index: '02 — Unser Beitrag',
      title: 'Veränderung wird möglich, wenn wir sie gemeinsam gestalten.',
      items: [
        ['Kollaborativ', 'Brücken bauen — zwischen Ebenen, Disziplinen und Perspektiven.'],
        ['Mutig', 'Handlungsspielräume öffnen und neue Wege erproben.'],
        ['Offen', 'Wissen teilen, Menschen einbeziehen und sichtbar lernen.'],
      ],
    },
    services: {
      index: '03 — Was wir tun',
      title: 'Von der Ambition zur Wirkung.',
      all: 'Alle Leistungen entdecken',
      items: [
        ['01', 'Projektbegleitung', 'Strategien, Organisationen und öffentliche Dienstleistungen weiterentwickeln.'],
        ['02', 'Weiterbildungen', 'Innovationskompetenzen aufbauen, die im Verwaltungsalltag wirken.'],
        ['03', 'Vorträge & Retraiten', 'Neue Perspektiven öffnen und Führungsteams ins Handeln bringen.'],
      ],
    },
    proof: {
      overline: 'Gemeinsam erprobt',
      projects: 'Innovationsprojekte',
      administrations: 'Verwaltungen',
      levels: 'Ebenen: Gemeinde, Kanton, Bund',
      statement: 'Nicht Beratung von aussen. Veränderung von innen — gemeinsam.',
    },
    theses: {
      index: '04 — Verwaltung der Zukunft',
      title: 'Sieben Thesen. Eine offene Einladung.',
      intro: 'Die öffentliche Verwaltung der Zukunft …',
      items: [
        'zeigt Mut und Ambition',
        'arbeitet offen und sichtbar',
        'lernt und ist anpassungsfähig',
        'fällt auch schwierige Entscheidungen',
        'lässt sich von ihrer Umgebung prägen',
        'stellt die Bedürfnisse der Menschen ins Zentrum',
        'lässt sich von ihren Mitarbeitenden inspirieren',
      ],
      link: 'Alle Thesen lesen',
    },
    events: {
      index: '05 — Zusammen lernen',
      title: 'Was als Nächstes passiert.',
      all: 'Alle Events',
      register: 'Anmelden',
    },
    box: {
      eyebrow: 'Werkzeug für Veränderung',
      title: 'staatsBox',
      text: 'Sieben Etappen, erprobte Methoden und der nötige Freiraum, um bessere öffentliche Dienstleistungen zu entwickeln.',
      link: 'Die staatsBox öffnen',
    },
    insights: {
      index: '06 — Debatte',
      title: 'Gedanken für die Verwaltung von morgen.',
      all: 'Alle Insights',
      read: 'Lesen',
    },
    cta: {
      kicker: 'Eine Idee für morgen?',
      title: 'Lassen Sie uns den ersten mutigen Schritt gemeinsam machen.',
      link: 'Projekt besprechen',
    },
    footer: {
      claim: 'Für einen Staat, der der Gesellschaft von morgen dient.',
      newsletter: 'staatsbulletin abonnieren',
      address: 'staatslabor · Bern, Schweiz',
    },
  },
  en: {
    language: 'English',
    nav: {
      services: 'Services', events: 'Events', projects: 'Projects', insights: 'Insights',
      about: 'About', contact: 'Contact', menu: 'Menu', close: 'Close',
    },
    hero: {
      eyebrow: 'Public sector innovation · since 2017',
      line1: 'The state', line2: 'is never', line3: 'static.',
      intro: 'We make public administration fit for the future — collaboratively, courageously and openly.',
      explore: 'Explore our services', event: 'Upcoming events', scroll: 'Think forward',
    },
    pressure: {
      index: '01 — The context', title: 'The world does not wait.',
      lead: 'To remain capable and effective, public administration must evolve with society.',
      items: [
        ['Multiple crises', 'Complexity is no longer an exceptional state.'],
        ['Exponential change', 'Technology is reshaping tasks, pace and possibility.'],
        ['New expectations', 'People expect accessible, contemporary public services.'],
      ],
    },
    response: {
      index: '02 — Our contribution', title: 'Change becomes possible when we shape it together.',
      items: [
        ['Collaborative', 'Building bridges across levels, disciplines and perspectives.'],
        ['Courageous', 'Opening room to act and testing new paths.'],
        ['Open', 'Sharing knowledge, involving people and learning visibly.'],
      ],
    },
    services: {
      index: '03 — What we do', title: 'From ambition to impact.', all: 'Discover all services',
      items: [
        ['01', 'Project partnerships', 'Develop strategies, organizations and public services.'],
        ['02', 'Training', 'Build innovation skills that work in everyday administration.'],
        ['03', 'Keynotes & retreats', 'Open new perspectives and move leadership teams into action.'],
      ],
    },
    proof: {
      overline: 'Tested together', projects: 'innovation projects', administrations: 'public administrations',
      levels: 'levels: municipal, cantonal, federal',
      statement: 'Not consulting from the outside. Change from within — together.',
    },
    theses: {
      index: '04 — Administration of the future', title: 'Seven theses. One open invitation.',
      intro: 'The public administration of the future …',
      items: [
        'shows courage and ambition', 'works openly and visibly', 'learns and adapts',
        'makes difficult decisions', 'is shaped by its environment', 'centres people’s needs',
        'is inspired by its employees',
      ],
      link: 'Read all theses',
    },
    events: { index: '05 — Learn together', title: 'What happens next.', all: 'All events', register: 'Register' },
    box: {
      eyebrow: 'A tool for change', title: 'staatsBox',
      text: 'Seven stages, proven methods and the freedom needed to create better public services.',
      link: 'Open the staatsBox',
    },
    insights: {
      index: '06 — The debate', title: 'Ideas for tomorrow’s administration.', all: 'All insights', read: 'Read',
    },
    cta: {
      kicker: 'An idea for tomorrow?', title: 'Let’s take the first courageous step together.',
      link: 'Discuss a project',
    },
    footer: {
      claim: 'For a state that serves tomorrow’s society.', newsletter: 'Subscribe to staatsbulletin',
      address: 'staatslabor · Bern, Switzerland',
    },
  },
  fr: {
    language: 'Français',
    nav: {
      services: 'Prestations', events: 'Événements', projects: 'Projets', insights: 'Perspectives',
      about: 'À propos', contact: 'Contact', menu: 'Menu', close: 'Fermer',
    },
    hero: {
      eyebrow: 'Innovation pour le secteur public · depuis 2017',
      line1: "L’État", line2: "n’est jamais", line3: 'figé.',
      intro: 'Nous préparons l’administration à l’avenir — dans la collaboration, le courage et l’ouverture.',
      explore: 'Découvrir nos prestations', event: 'Prochains événements', scroll: 'Penser plus loin',
    },
    pressure: {
      index: '01 — Le contexte', title: "Le monde n’attend pas.",
      lead: "Pour rester capable d’agir et efficace, l’administration doit évoluer avec la société.",
      items: [
        ['Crises multiples', "La complexité n’est plus une situation exceptionnelle."],
        ['Évolution exponentielle', 'La technologie transforme les tâches, le rythme et les possibles.'],
        ['Nouvelles attentes', 'La population attend des services publics accessibles et actuels.'],
      ],
    },
    response: {
      index: '02 — Notre contribution', title: 'Le changement devient possible lorsque nous le construisons ensemble.',
      items: [
        ['Collaboratif', 'Créer des ponts entre niveaux, disciplines et perspectives.'],
        ['Courageux', 'Ouvrir des marges de manœuvre et tester de nouvelles voies.'],
        ['Ouvert', 'Partager, impliquer et apprendre de manière visible.'],
      ],
    },
    services: {
      index: '03 — Notre action', title: "De l’ambition à l’impact.", all: 'Découvrir toutes les prestations',
      items: [
        ['01', 'Accompagnement de projets', 'Faire évoluer stratégies, organisations et services publics.'],
        ['02', 'Formations', "Développer des compétences d’innovation utiles au quotidien."],
        ['03', 'Conférences & retraites', 'Ouvrir des perspectives et mettre les équipes dirigeantes en mouvement.'],
      ],
    },
    proof: {
      overline: 'Éprouvé ensemble', projects: "projets d’innovation", administrations: 'administrations publiques',
      levels: 'niveaux : communes, cantons, Confédération',
      statement: "Pas du conseil depuis l’extérieur. Un changement de l’intérieur — ensemble.",
    },
    theses: {
      index: "04 — L’administration de demain", title: 'Sept thèses. Une invitation ouverte.',
      intro: "L’administration publique de demain …",
      items: [
        'fait preuve de courage et d’ambition', 'travaille ouvertement et visiblement', 'apprend et s’adapte',
        'prend aussi des décisions difficiles', 'se laisse façonner par son environnement',
        'place les besoins humains au centre', 's’inspire des capacités de son personnel',
      ],
      link: 'Lire les sept thèses',
    },
    events: { index: '05 — Apprendre ensemble', title: 'La suite du programme.', all: 'Tous les événements', register: "S’inscrire" },
    box: {
      eyebrow: 'Un outil de changement', title: 'staatsBox',
      text: 'Sept étapes, des méthodes éprouvées et la liberté nécessaire pour créer de meilleurs services publics.',
      link: 'Ouvrir la staatsBox',
    },
    insights: {
      index: '06 — Le débat', title: "Des idées pour l’administration de demain.", all: 'Toutes les perspectives', read: 'Lire',
    },
    cta: {
      kicker: 'Une idée pour demain ?', title: 'Faisons ensemble le premier pas courageux.',
      link: 'Parler de votre projet',
    },
    footer: {
      claim: 'Pour un État au service de la société de demain.', newsletter: 'Recevoir le staatsbulletin',
      address: 'staatslabor · Berne, Suisse',
    },
  },
} as const

export function getDictionary(locale: Locale) {
  return dictionaries[locale]
}
