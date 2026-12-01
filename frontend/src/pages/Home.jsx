import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, clearSession } from '../api'
import AppNav from '../components/AppNav'
import ScoreRing from '../components/ScoreRing'
import TiltCard from '../components/TiltCard'
import '../dashboard.css'

const STAGES = ['Reading your resume', 'Saving the job description', 'Scoring the match']

const DEGREE_NAMES = {
  ENGINEERING: 'Engineering degree',
  COMPUTER_APPLICATIONS: 'Computer applications or science degree',
  OTHER: 'Other degree',
  UNKNOWN: 'Not found',
}

function csv(text) {
  return text ? text.split(',').map((s) => s.trim()).filter(Boolean) : []
}

function statusLabel(status) {
  if (status === 'good') return 'Strong'
  if (status === 'partial') return 'Partial'
  return 'Weak'
}

function Tags({ items, kind, empty }) {
  if (!items || items.length === 0) return <p className="a-none">{empty}</p>
  return (
    <div className="a-tags">
      {items.map((s) => (
        <span key={s} className={`a-tag ${kind}`}>{s}</span>
      ))}
    </div>
  )
}

function Preview() {
  return (
    <div className="a-stage">
      <div className="a-stack" aria-hidden="true">
        <div className="a-layer l1">
          <div className="a-bar-mock w1" />
          <div className="a-bar-mock w2" />
          <div className="a-bar-mock w3" />
          <div className="a-bar-mock w1" />
        </div>
        <div className="a-layer l2">
          <div className="a-bar-mock w2" />
          <div className="a-bar-mock w1" />
          <div className="a-bar-mock w3" />
        </div>
        <div className="a-layer l3">
          <div className="a-mock-score">?</div>
          <div className="a-mock-label">Your match score</div>
        </div>
      </div>
      <div className="a-stage-caption">
        <h3>Your report will appear here</h3>
        <p>Match score, ATS score, skill gaps and what to fix first.</p>
      </div>
    </div>
  )
}

function Scanning({ stage }) {
  return (
    <div className="a-panel a-scan">
      <div className="a-beam" />
      <h3 className="a-card-title">Analysing your resume</h3>
      <ul className="a-stage-list">
        {STAGES.map((s, i) => (
          <li key={s} className={i < stage ? 'done' : i === stage ? 'active' : ''}>
            <i>{i < stage ? '\u2713' : ''}</i>
            {s}
          </li>
        ))}
      </ul>
    </div>
  )
}

function Results({ result, history }) {
  const report = result.report
  const sections = report?.sections ?? []
  const matched = report ? report.matchedSkills : csv(result.matchedSkills)
  const missing = report ? report.missingSkills : csv(result.missingSkills)
  const missingKeywords = report?.missingKeywords ?? []
  const ats = report?.ats
  const soft = report?.softSkills
  const facts = report?.resumeFacts
  const fixes = ats
    ? [...ats.checks.filter((c) => !c.passed)].sort((a, b) => (b.max - b.points) - (a.max - a.points)).slice(0, 6)
    : []

  return (
    <div className="a-results">
      <TiltCard className="a-panel" max={3}>
        <div className="a-hero-card">
          <div>
            <h2>{result.jobTitle}{result.company ? ` at ${result.company}` : ''}</h2>
            <p>Match report for this job</p>
          </div>
          {report && <span className="a-pill">{report.verdict}</span>}
        </div>
      </TiltCard>

      <div className="a-rings">
        <TiltCard className="a-panel a-ring-card" max={9}>
          <ScoreRing value={result.score} />
          <h3>Job match score</h3>
          <p>How well you fit this job</p>
        </TiltCard>
        {ats && (
          <TiltCard className="a-panel a-ring-card" max={9}>
            <ScoreRing value={ats.score} />
            <h3>ATS resume score</h3>
            <p>How readable your resume is for ATS software</p>
          </TiltCard>
        )}
      </div>

      {sections.length > 0 && (
        <TiltCard className="a-panel" max={2}>
          <h3 className="a-card-title">Score breakdown</h3>
          {sections.map((s) => {
            const pct = s.max ? Math.round((s.points / s.max) * 100) : 0
            return (
              <div className="a-sec" key={s.name}>
                <div className="a-sec-top">
                  {s.name}
                  <span>{s.points} / {s.max} &middot; {statusLabel(s.status)}</span>
                </div>
                <div className="a-bar">
                  <div className="a-bar-fill" style={{ width: `${pct}%` }} />
                </div>
                <p className="a-sec-note">{s.note}</p>
              </div>
            )
          })}
        </TiltCard>
      )}

      <TiltCard className="a-panel" max={2}>
        <h3 className="a-card-title">Skills</h3>
        <div className="a-label first">You have</div>
        <Tags items={matched} kind="a-tag-ok" empty="No matching skills found yet." />
        <div className="a-label">Missing from your resume</div>
        <Tags items={missing} kind="a-tag-miss" empty="Nothing missing. Nice." />
        {missingKeywords.length > 0 && (
          <>
            <div className="a-label">Keywords the job repeats that you do not use</div>
            <Tags items={missingKeywords} kind="a-tag-miss" empty="" />
          </>
        )}
      </TiltCard>

      {soft && (
        <TiltCard className="a-panel" max={2}>
          <h3 className="a-card-title">Soft skills</h3>
          <div className="a-tags">
            {Object.entries(soft.evidence).map(([name, n]) => (
              <span key={name} className={`a-tag ${n > 0 ? 'a-tag-ok' : 'a-tag-miss'}`}>
                {name}{n > 0 ? ` (${n})` : ''}
              </span>
            ))}
          </div>
          <p className="a-sec-note">
            {soft.missing.length === 0
              ? 'Your resume shows evidence for every soft skill we checked.'
              : `Add proof for: ${soft.missing.join(', ')}. For example, "led a team of 4" or "presented a demo to the class".`}
          </p>
        </TiltCard>
      )}

      {fixes.length > 0 && (
        <TiltCard className="a-panel" max={2}>
          <h3 className="a-card-title">Fix these first</h3>
          {fixes.map((c) => (
            <div className="a-fix" key={c.name}>
              <b>{c.name}</b>
              {c.tip}
            </div>
          ))}
        </TiltCard>
      )}

      {facts && (
        <TiltCard className="a-panel" max={2}>
          <h3 className="a-card-title">What we read from your resume</h3>
          <div className="a-facts">
            <div className="a-fact">
              <small>Degree</small>
              <strong>{DEGREE_NAMES[facts.degreeType] ?? 'Not found'}</strong>
            </div>
            <div className="a-fact">
              <small>Graduation year</small>
              <strong>{facts.graduationYear ?? 'Not found'}</strong>
            </div>
            <div className="a-fact">
              <small>Experience</small>
              <strong>{facts.experienceYears > 0 ? `${facts.experienceYears} years` : 'Fresher'}</strong>
            </div>
          </div>
          <p className="a-sec-note">If any of these look wrong, check how they are written in your resume. That is how a recruiter's software reads it too.</p>
        </TiltCard>
      )}

      {history.length > 1 && (
        <TiltCard className="a-panel" max={2}>
          <h3 className="a-card-title">Other matches for this resume</h3>
          {history.map((h) => (
            <div className="a-history-row" key={h.id}>
              <span>{h.jobTitle}{h.company ? ` - ${h.company}` : ''}</span>
              <strong>{h.score}%</strong>
            </div>
          ))}
        </TiltCard>
      )}
    </div>
  )
}

export default function Home() {
  const navigate = useNavigate()
  const rightRef = useRef(null)
  const [file, setFile] = useState(null)
  const [over, setOver] = useState(false)
  const [title, setTitle] = useState('')
  const [company, setCompany] = useState('')
  const [description, setDescription] = useState('')
  const [result, setResult] = useState(null)
  const [history, setHistory] = useState([])
  const [error, setError] = useState('')
  const [stage, setStage] = useState(-1)
  const loading = stage >= 0

  useEffect(() => {
    if (result && rightRef.current && window.innerWidth < 980) {
      rightRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [result])

  function handleLogout() {
    clearSession()
    navigate('/login')
  }

  function pickFile(f) {
    if (!f) return
    if (!f.name.toLowerCase().endsWith('.pdf')) return setError('Please choose a PDF file.')
    if (f.size > 5 * 1024 * 1024) return setError('That file is larger than 5 MB.')
    setError('')
    setFile(f)
  }

  function onDrop(e) {
    e.preventDefault()
    setOver(false)
    pickFile(e.dataTransfer.files[0])
  }

  async function handleMatch(e) {
    e.preventDefault()
    setError('')
    setResult(null)
    if (!file) return setError('Please choose a PDF resume.')
    try {
      setStage(0)
      const form = new FormData()
      form.append('file', file)
      const resume = await api('/api/resumes', { method: 'POST', body: form })
      setStage(1)
      const job = await api('/api/jobs', { method: 'POST', body: { title, company, description } })
      setStage(2)
      const match = await api('/api/matches', { method: 'POST', body: { resumeId: resume.id, jobId: job.id } })
      setResult(match)
      setHistory(await api(`/api/matches/resume/${resume.id}`))
    } catch (err) {
      if (err.status === 401) navigate('/login')
      else setError(err.message)
    } finally {
      setStage(-1)
    }
  }

  return (
    <div className="a-page">
      <AppNav onLogout={handleLogout} />
      <main className="a-wrap">
        <div className="a-head">
          <h1>Check your resume match</h1>
          <p>Upload your resume and paste a job description to see how well they fit.</p>
        </div>

        <div className="a-grid">
          <div className="a-left">
            <TiltCard className="a-panel" max={3}>
              <div className="a-steps">
                <div className={`a-step ${file ? 'done' : ''}`}><b>1</b> Resume</div>
                <div className={`a-step ${title && description ? 'done' : ''}`}><b>2</b> Job</div>
                <div className={`a-step ${result ? 'done' : ''}`}><b>3</b> Match</div>
              </div>

              <form onSubmit={handleMatch}>
                <div className="a-field">
                  <label>Your resume <small>PDF, max 5 MB</small></label>
                  <label
                    className={`a-drop ${over ? 'over' : ''} ${file ? 'has-file' : ''}`}
                    onDragOver={(e) => { e.preventDefault(); setOver(true) }}
                    onDragLeave={() => setOver(false)}
                    onDrop={onDrop}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 16V4M7 9l5-5 5 5" />
                      <path d="M5 20h14" />
                    </svg>
                    <strong>{file ? file.name : 'Drop your PDF here'}</strong>
                    <span>{file ? 'Click to choose a different file' : 'or click to browse'}</span>
                    <input type="file" accept="application/pdf" onChange={(e) => pickFile(e.target.files[0])} />
                  </label>
                </div>

                <div className="a-field">
                  <label htmlFor="title">Job title</label>
                  <input id="title" className="a-input" type="text" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={200} required />
                </div>
                <div className="a-field">
                  <label htmlFor="company">Company <small>optional</small></label>
                  <input id="company" className="a-input" type="text" value={company} onChange={(e) => setCompany(e.target.value)} maxLength={200} />
                </div>
                <div className="a-field">
                  <label htmlFor="jd">Job description <small>{description.length} / 20000</small></label>
                  <textarea id="jd" className="a-input" value={description} onChange={(e) => setDescription(e.target.value)} maxLength={20000} required />
                </div>

                {error && <div className="a-error" role="alert">{error}</div>}
                <button className="a-btn3d" disabled={loading}>
                  {loading ? 'Analysing...' : 'Match my resume'}
                </button>
              </form>
            </TiltCard>
          </div>

          <div ref={rightRef}>
            {loading ? <Scanning stage={stage} /> : result ? <Results result={result} history={history} /> : <Preview />}
          </div>
        </div>
      </main>
    </div>
  )
}