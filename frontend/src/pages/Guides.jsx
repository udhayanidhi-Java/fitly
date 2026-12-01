import { useState } from 'react'
import { Link } from 'react-router-dom'
import AppNav from '../components/AppNav'
import { guides } from '../guides'
import '../guides.css'

const FILTERS = [
  ['all', 'All'],
  ['fresher', 'Fresher'],
  ['experienced', 'Experienced'],
]

const AUDIENCE_LABEL = {
  fresher: 'Fresher',
  experienced: 'Experienced',
  all: 'Everyone',
}

export default function Guides() {
  const [filter, setFilter] = useState('all')

  const shown = guides.filter(
    (g) => filter === 'all' || g.audience === filter || g.audience === 'all'
  )

  return (
    <div className="g-page">
      <AppNav />
      <main className="g-wrap">
        <div className="g-head">
          <h1>Guides</h1>
          <p>
            Simple, practical advice to improve your resume and get shortlisted.
            Pick your level to see what matters most for you.
          </p>
        </div>

        <Link className="g-card" to="/templates" style={{ margin: '24px 0 0' }}>
          <span className="g-badge">New</span>
          <h3>Resume templates</h3>
          <p>
            See full sample resumes with a tip beside each section that explains
            what makes it ATS-friendly.
          </p>
          <span className="g-read">View templates &rarr;</span>
        </Link>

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

        {shown.length === 0 ? (
          <p className="g-empty">No guides here yet. More are coming soon.</p>
        ) : (
          <div className="g-grid">
            {shown.map((g) => (
              <Link className="g-card" key={g.slug} to={`/guides/${g.slug}`}>
                <span className="g-badge">{AUDIENCE_LABEL[g.audience] ?? 'Everyone'}</span>
                <h3>{g.title}</h3>
                <p>{g.summary}</p>
                <span className="g-read">Read guide &rarr;</span>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}