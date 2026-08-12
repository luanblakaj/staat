import Link from 'next/link'

import { Logo } from './Logo'
import type { Locale } from '@/lib/i18n'
import { getDictionary } from '@/lib/i18n'

export function Footer({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale)
  return (
    <footer className="footer">
      <div className="footer__top">
        <Logo href={`/${locale}`} inverted />
        <p>{dict.footer.claim}</p>
      </div>
      <div className="footer__grid">
        <div>
          <span>Kontakt</span>
          <a href="mailto:hello@staatslabor.ch">hello@staatslabor.ch</a>
          <a href="tel:+41315391859">+41 31 539 18 59</a>
        </div>
        <div>
          <span>Entdecken</span>
          <Link href={`/${locale}/leistungen`}>{dict.nav.services}</Link>
          <Link href={`/${locale}/events`}>{dict.nav.events}</Link>
          <Link href={`/${locale}/insights`}>{dict.nav.insights}</Link>
        </div>
        <div>
          <span>Folgen</span>
          <a href="#">LinkedIn</a>
          <a href="#">Instagram</a>
          <a href="#">{dict.footer.newsletter}</a>
        </div>
      </div>
      <div className="footer__bottom">
        <span>{dict.footer.address}</span>
        <span>© {new Date().getFullYear()}</span>
        <Link href={`/${locale}/impressum`}>Impressum · Datenschutz</Link>
      </div>
    </footer>
  )
}
