'use client'

import Link from 'next/link'
import type { CSSProperties } from 'react'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

import { Logo } from './Logo'
import type { Locale } from '@/lib/i18n'
import { getDictionary, locales } from '@/lib/i18n'

export function SiteHeader({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale)
  const accessibleCopy = {
    de: { language: 'Sprache wählen', navigation: 'Hauptnavigation' },
    en: { language: 'Choose language', navigation: 'Main navigation' },
    fr: { language: 'Choisir la langue', navigation: 'Navigation principale' },
  }[locale]
  const pathname = usePathname()
  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`
  const isContact = pathname === `/${locale}/kontakt` || pathname === `/${locale}/kontakt/`
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [pastHero, setPastHero] = useState(!isHome)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48)
      setPastHero(!isHome || window.scrollY > window.innerHeight * 0.88)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [isHome])

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open)
    return () => document.documentElement.classList.remove('menu-open')
  }, [open])

  const links = [
    [dict.nav.services, 'leistungen'],
    [dict.nav.events, 'events'],
    [dict.nav.projects, 'projekte'],
    [dict.nav.insights, 'insights'],
    [dict.nav.about, 'ueber-uns'],
  ] as const

  const localePath = (nextLocale: Locale) => {
    const parts = pathname.split('/')
    parts[1] = nextLocale
    return parts.join('/') || `/${nextLocale}`
  }

  return (
    <>
    <header className={`site-header${isHome ? ' is-home' : ''}${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <Logo href={`/${locale}`} />
      <nav className="desktop-nav" aria-label={accessibleCopy.navigation}>
        {links.map(([label, href]) => (
          <Link key={href} href={`/${locale}/${href}`} data-cursor="link">
            <span>{label}</span>
          </Link>
        ))}
      </nav>
      <div className="header-actions">
        <div className="language-switcher" aria-label={accessibleCopy.language}>
          {locales.map((item) => (
            <Link
              key={item}
              href={localePath(item)}
              className={item === locale ? 'is-active' : ''}
              hrefLang={item}
            >
              {item.toUpperCase()}
            </Link>
          ))}
        </div>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? dict.nav.close : dict.nav.menu}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span>{open ? dict.nav.close : dict.nav.menu}</span>
          <i aria-hidden="true" />
        </button>
      </div>
      <div className="mobile-menu" id="mobile-menu" aria-hidden={!open}>
        <div className="mobile-menu__inner">
          {links.map(([label, href], index) => (
            <Link key={href} href={`/${locale}/${href}`} style={{ '--i': index } as CSSProperties} onClick={() => setOpen(false)}>
              <small>0{index + 1}</small>
              <span>{label}</span>
              <b aria-hidden="true">↗</b>
            </Link>
          ))}
          <Link className="mobile-menu__contact" href={`/${locale}/kontakt`} onClick={() => setOpen(false)}>
            {dict.nav.contact} →
          </Link>
        </div>
      </div>
    </header>
    {!isContact && pastHero && (
      <Link
        className={`contact-dock${scrolled ? ' is-scrolled' : ''}${open ? ' is-hidden' : ''}`}
        href={`/${locale}/kontakt`}
        data-cursor="link"
        onClick={() => setOpen(false)}
      >
        <span>{dict.nav.contact}</span><b>↗</b>
      </Link>
    )}
    </>
  )
}
