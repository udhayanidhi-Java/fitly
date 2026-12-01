import { useState } from 'react'
import { Link } from 'react-router-dom'
import AppNav from '../components/AppNav'
import { templateLayouts } from '../guides/templateLayouts'
import { getSample } from '../guides/resumeSamples'
import '../guides.css'
import '../templates.css'

const FILTERS = [
  ['all', 'All'],
  ['fresher', 'Fresher'],
  ['experienced', 'Experienced'],
]

function Sheet({ layout }) {
  return (
    <div className="t-scene">
      <div className="t-sheet" aria-hidden="true">
        {layout.pages > 1 && <span className="t-pages">{layout.pages} PAGES</span>}
        <div className="t-name">{layout.name_line}</div>
        <div className="t-contact">{layout.contact}</div>
        <div className="t-rule" />
        {layout.blocks.map((b) => (
          <div className="t-block" key={b.heading}>
            <div className="t-heading">{b.heading}</div>
            {b.text.map((line, i) => (
              <p className="t-text" key={i}>{line}</p>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Templates() {
  const [filter, setFilter] = useState('all')

  const shown = templateLayouts.filter(
    (t) => filter === 'all' || t.audience === filter || t.audience === 'all'
  )

  return (
    <div className="g-page">
      <AppNav />
      <main className="g-wrap">
        <Link className="g-back" to="/guides">&larr; All guides</Link>
        <div className="g-head">
          <h1>Resume templates</h1>
          <p>
            ATS-friendly layouts for every level. The 3D view is only a preview.
            Real resumes should stay one column and plain.
          </p>
        </div>

        <div className="g-filters">
          {FILTERS.map(([value, label]) => (
            <button
              key={value}
              type="button"
              className={`g-chip ${filter === value ? 'active' : ''}`}
              onClick={() => setFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="t-grid">
          {shown.map((t) => {
            const hasSample = Boolean(getSample(t.id))
            return (
              <div className="t-item" key={t.id}>
                {hasSample ? (
                  <Link className="t-sheetlink" to={`/templates/${t.id}`} aria-label={`Open ${t.name} resume`}>
                    <Sheet layout={t} />
                  </Link>
                ) : (
                  <Sheet layout={t} />
                )}
                <div className="t-info">
                  <h3>{t.name}</h3>
                  <p>{t.note}</p>
                  {hasSample ? (
                    <Link className="t-link" to={`/templates/${t.id}`}>
                      View full resume &rarr;
                    </Link>
                  ) : (
                    <p style={{ marginTop: 8 }}>Full sample coming soon</p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </main>
    </div>
  )
}