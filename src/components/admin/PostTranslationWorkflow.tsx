import type { UIFieldServerProps } from 'payload'

import {
  getPostTranslationReadiness,
  loadPostTranslationSnapshots,
  POST_LOCALES,
} from '@/lib/postPublishing'

export async function PostTranslationWorkflow({ id, payload, req }: UIFieldServerProps) {
  const snapshots = id
    ? await loadPostTranslationSnapshots({ id, payload, req })
    : null

  const translations = POST_LOCALES.map((locale) => ({
    ...locale,
    readiness: snapshots ? getPostTranslationReadiness(snapshots[locale.code]) : null,
  }))
  const readyCount = translations.filter(({ readiness }) => readiness?.complete).length
  const currentLocale = POST_LOCALES.some(({ code }) => code === req.locale) ? req.locale : 'de'

  return (
    <section className="sl-translation-workflow" aria-labelledby="translation-workflow-title">
      <div className="sl-translation-workflow__intro">
        <p>Redaktionsablauf</p>
        <h2 id="translation-workflow-title">Ein Artikel. Drei vollständige Sprachen.</h2>
        <p>
          Schreiben Sie zuerst die deutsche Fassung, speichern Sie den Entwurf und wechseln Sie danach über die
          Sprachkarten zu English und Français. Eine Sprachfassung lässt sich erst veröffentlichen, wenn alle drei
          Fassungen vollständig und freigegeben sind.
        </p>
      </div>

      <div className="sl-translation-workflow__progress">
        <div className="sl-translation-workflow__meter" aria-label={`${readyCount} von 3 Sprachen bereit`}>
          <span style={{ width: `${(readyCount / 3) * 100}%` }} />
        </div>
        <strong>{readyCount}/3 bereit</strong>
      </div>

      <div className="sl-translation-workflow__locales">
        {translations.map(({ code, label, readiness, shortLabel }) => {
          const isCurrent = code === currentLocale
          const className = [readiness?.complete && 'is-ready', isCurrent && 'is-current']
            .filter(Boolean)
            .join(' ') || undefined
          const content = (
            <>
              <span className="sl-translation-workflow__locale-code">{shortLabel}</span>
              <span>
                <strong>{label}</strong>
                <small>
                  {!id
                    ? code === 'de' ? 'Hier beginnen' : 'Nach dem ersten Speichern verfügbar'
                    : readiness?.complete ? 'Vollständig & freigegeben' : readiness?.missing.join(', ')}
                </small>
              </span>
              <b aria-hidden="true">{readiness?.complete ? '✓' : id ? '→' : '–'}</b>
            </>
          )

          return id ? (
            <a
              aria-current={isCurrent ? 'page' : undefined}
              className={className}
              href={`/admin/collections/posts/${id}?locale=${code}`}
              key={code}
            >
              {content}
            </a>
          ) : (
            <div className={className} key={code}>{content}</div>
          )
        })}
      </div>

      <ol className="sl-translation-workflow__steps">
        <li><span>1</span><strong>Text schreiben</strong><small>Titel, Kurzbeschreibung und Artikeltext</small></li>
        <li><span>2</span><strong>Sprache prüfen</strong><small>Je Sprache „Freigegeben“ wählen</small></li>
        <li><span>3</span><strong>Vorschau & Publikation</strong><small>Sprachfassungen bei 3/3 veröffentlichen</small></li>
      </ol>
    </section>
  )
}
