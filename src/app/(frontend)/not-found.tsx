import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="not-found section-red">
      <p>404 / Nicht gefunden</p>
      <h1>Diese Seite ist<br />noch nicht erfunden.</h1>
      <Link className="pill-link pill-link--light" href="/de">Zurück zum staatslabor <span>↗</span></Link>
    </main>
  )
}
