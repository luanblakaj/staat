export function AdminLogo() {
  return (
    <div className="sl-admin-brand" aria-label="staatslabor Redaktion">
      <AdminMark />
      <span className="sl-admin-brand__text">
        <strong>staatslabor</strong>
        <small>Redaktion</small>
      </span>
    </div>
  )
}

export function AdminIcon() {
  return <AdminMark />
}

function AdminMark() {
  return (
    <svg className="sl-admin-mark" viewBox="0 0 36 36" aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" d="M35.579 0H0v35.556h35.579V0zM21.658 7v7.727h7.803v6.724H15V7h6.658z" />
    </svg>
  )
}

export function AdminWebsiteLink() {
  return (
    <a className="sl-admin-website-link" href="/de" target="_blank" rel="noreferrer">
      Website öffnen <span aria-hidden="true">↗</span>
    </a>
  )
}

export function AdminLoginIntro() {
  return (
    <div className="sl-login-intro">
      <h1>Anmelden</h1>
      <p>Mit Ihrem Redaktionskonto anmelden.</p>
    </div>
  )
}
