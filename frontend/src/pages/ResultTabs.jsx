import { useState } from 'react'

const TABS = ['Overview', 'ATS', 'Fix my resume', 'Learn', 'Soft skills']

function Ring({ value, label }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div className="score-ring" style={{ '--score': value }}>
        <span>{value}</span>
      </div>
      <div className="muted">{label}</div>
    </div>
  )
}

export default function ResultTabs({ report }) {
  const [tab, setTab] = useState('Overview')
  if (!report) return null

  return (
    <div>
      <div className="tabs">
        {TABS.map((t) => (
          <button key={t} type="button" className={tab === t ? 'active' : ''} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>

      {tab === 'Overview' && (
        <div>
          <p><strong>{report.verdict}</strong></p>
          {report.sections.map((s) => (
            <div className="bar-row" key={s.name}>
              <div className="bar-head">
                <span>{s.name}</span>
                <span>{s.points}/{s.max}</span>
              </div>
              <div className="bar">
                <div className={`bar-fill bar-${s.status}`} style={{ width: `${(s.points / s.max) * 100}%` }} />
              </div>
              <p className="muted small">{s.note}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'ATS' && (
        <div>
          <Ring value={report.ats.score} label="ATS resume score" />
          {report.ats.checks.map((c) => (
            <div className="check-row" key={c.name}>
              <span className={c.passed ? 'badge-good' : 'badge-partial'}>{c.passed ? '✔' : '!'}</span>
              <div>
                <strong>{c.name}</strong> <span className="muted">({c.points}/{c.max})</span>
                {c.tip && <p className="muted small">{c.tip}</p>}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'Fix my resume' && (
        <ul className="plain-list">
          {report.fixes.map((f, i) => <li key={i}>{f}</li>)}
        </ul>
      )}

      {tab === 'Learn' && (
        report.learn.length === 0
          ? <p className="muted">No missing skills. Nothing to learn for this job.</p>
          : report.learn.map((l) => (
              <div className="learn-row" key={l.skill}>
                <strong>{l.skill}</strong>
                <p className="small">{l.tip}</p>
                <a href={l.url} target="_blank" rel="noopener noreferrer">{l.resource} →</a>
              </div>
            ))
      )}

      {tab === 'Soft skills' && (
        report.softAdvice.map((a) => (
          <div className="learn-row" key={a.skill}>
            <strong>{a.skill}</strong>{' '}
            <span className={a.status === 'shown' ? 'badge-good' : 'badge-poor'}>
              {a.status === 'shown' ? '✔ Shown in your resume' : 'Missing'}
            </span>
            <p className="small">{a.tip}</p>
            <p className="muted small">Example: {a.example}</p>
          </div>
        ))
      )}
    </div>
  )
}