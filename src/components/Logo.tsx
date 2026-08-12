import Link from 'next/link'

export function Logo({ href = '/de', inverted = false }: { href?: string; inverted?: boolean }) {
  return (
    <Link className={`brand${inverted ? ' brand--inverted' : ''}`} href={href} aria-label="staatslabor – Startseite">
      <span className="brand__symbol" aria-hidden="true">
        <svg viewBox="0 0 36 36" role="img">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M35.579 0H0v35.556h35.579V0zM21.658 7v7.727h7.803v6.724H15V7h6.658z"
            fill="currentColor"
          />
        </svg>
      </span>
      <span className="brand__word">staatslabor</span>
    </Link>
  )
}
