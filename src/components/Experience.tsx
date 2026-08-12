'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'

import type { Locale } from '@/lib/i18n'

export function Experience({ locale }: { locale: Locale }) {
  const pathname = usePathname()
  const cursorRef = useRef<HTMLDivElement>(null)
  const [cursorMode, setCursorMode] = useState('default')

  useEffect(() => {
    const root = document.documentElement
    root.lang = locale
    root.classList.add('motion-ready')
    const hero = document.querySelector<HTMLElement>('[data-hero]')
    let frame = 0
    let pointerX = -100
    let pointerY = -100
    let currentX = -100
    let currentY = -100

    const updateCursor = () => {
      currentX += (pointerX - currentX) * 0.2
      currentY += (pointerY - currentY) * 0.2
      cursorRef.current?.style.setProperty('transform', `translate3d(${currentX}px, ${currentY}px, 0)`)
      frame = requestAnimationFrame(updateCursor)
    }
    frame = requestAnimationFrame(updateCursor)

    const onPointerMove = (event: PointerEvent) => {
      pointerX = event.clientX
      pointerY = event.clientY
      const target = event.target as HTMLElement
      setCursorMode(target.closest('[data-cursor]')?.getAttribute('data-cursor') ?? 'default')
    }

    let scrollFrame = 0
    const updateScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      root.style.setProperty('--page-progress', `${max > 0 ? window.scrollY / max : 0}`)
      if (hero) {
        const bounds = hero.getBoundingClientRect()
        const total = hero.offsetHeight - window.innerHeight
        const progress = total > 0 ? Math.min(1, Math.max(0, -bounds.top / total)) : 0
        hero.style.setProperty('--hero-progress', `${progress}`)
      }
      scrollFrame = 0
    }
    const onScroll = () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.14, rootMargin: '0px 0px -6% 0px' },
    )
    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element))
    const revealFallback = window.setTimeout(() => {
      document.querySelectorAll('[data-reveal]').forEach((element) => element.classList.add('is-visible'))
    }, 1600)

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    updateScroll()

    return () => {
      cancelAnimationFrame(frame)
      if (scrollFrame) cancelAnimationFrame(scrollFrame)
      observer.disconnect()
      window.clearTimeout(revealFallback)
      root.classList.remove('motion-ready')
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('scroll', onScroll)
    }
  }, [locale, pathname])

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <div ref={cursorRef} className={`custom-cursor custom-cursor--${cursorMode}`} aria-hidden="true">
        <svg viewBox="0 0 36 36">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M35.579 0H0v35.556h35.579V0zM21.658 7v7.727h7.803v6.724H15V7h6.658z"
          />
        </svg>
      </div>
    </>
  )
}
