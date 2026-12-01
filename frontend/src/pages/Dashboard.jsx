import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api, apiBlob, clearSession } from '../api'
import AppNav from '../components/AppNav'
import '../guides.css'
import '../profile.css'
import '../profiledetails.css'
import '../profilepage.css'

const FIELDS = [
  'currentCity', 'experienceLevel', 'experienceYears', 'skills', 'degree', 'college',
  'graduationYear', 'cgpa', 'about', 'summary', 'projects', 'achievements',
  'phone', 'linkedin', 'github', 'portfolio',
]
const NUMBERS = ['experienceYears', 'graduationYear']
const URLS = [['linkedin', 'LinkedIn'], ['github', 'GitHub'], ['portfolio', 'Portfolio']]
const EMPTY = Object.fromEntries(FIELDS.map((k) => [k, '']))
const IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/webp']

function toForm(p) {
  const f = {}
  FIELDS.forEach((k) => {
    f[k] = p && p[k] !== null && p[k] !== undefined ? String(p[k]) : ''
  })
  return f
}

function text(v) {
  const s = String(v ?? '').trim()
  return s === '' ? null : s
}

function num(v) {
  const s = String(v ?? '').trim()
  return s === '' ? null : Number(s)
}

function toBody(f) {
  const body = {}
  FIELDS.forEach((k) => {
    body[k] = NUMBERS.includes(k) ? num(f[k]) : text(f[k])
  })
  if (f.experienceLevel !== 'EXPERIENCED') body.experienceYears = null
  return body
}

function isUrl(v) {
  return /^https?:\/\/\S+$/i.test(String(v || ''))
}

function fmt(value) {
  if (!value) return ''
  const d = new Date(value)
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString()
}

function Info({ label, value }) {
  return (
    <div>
      <small>{label}</small>
      <strong>{value || 'Not added'}</strong>
    </div>
  )
}

function LinkInfo({ label, url }) {
  return (
    <div>
      <small>{label}</small>
      <strong>
        {isUrl(url) ? (
          <a className="d-link" href={url} target="_blank" rel="noopener noreferrer">
            {url.replace(/^https?:\/\//i, '')}
          </a>
        ) : 'Not added'}
      </strong>
    </div>
  )
}

function TextCard({ title, value, empty }) {
  return (
    <section className="d-card">
      <div className="d-card-head"><h2>{title}</h2></div>
      {value ? <p className="d-text">{value}</p> : <p className="d-empty">{empty}</p>}
    </section>
  )
}

function Field({ id, label, wide, children }) {
  return (
    <div className={`d-field${wide ? ' wide' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {children}
    </div>
  )
}

export default function Dashboard() {
  const navigate = useNavigate()
  const [me, setMe] = useState(null)
  const [profile, setProfile] = useState(EMPTY)
  const [form, setForm] = useState(EMPTY)
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState('')
  const [resumes, setResumes] = useState([])
  const [matches, setMatches] = useState([])
  const [pic, setPic] = useState(null)
  const [banner, setBanner] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    let alive = true
    Promise.all([api('/api/me'), api('/api/profile'), api('/api/resumes'), api('/api/matches')])
      .then(([m, p, r, x]) => {
        if (!alive) return
        setMe(m)
        setProfile(toForm(p))
        setResumes(r)
        setMatches(x)
      })
      .catch((err) => {
        if (!alive) return
        if (err.status === 401) navigate('/login')
        else setError(err.message)
      })
      .finally(() => {
        if (alive) setLoading(false)
      })
    return () => {
      alive = false
    }
  }, [navigate])

  useEffect(() => {
    let alive = true
    ;['picture', 'banner'].forEach((kind) => {
      apiBlob(`/api/profile/image/${kind}`)
        .then((blob) => {
          if (!alive || !blob) return
          const url = URL.createObjectURL(blob)
          if (kind === 'picture') setPic(url)
          else setBanner(url)
        })
        .catch(() => {})
    })
    return () => {
      alive = false
    }
  }, [])

  function handleErr(err) {
    if (err.status === 401) navigate('/login')
    else setError(err.message)
  }

  function logout() {
    clearSession()
    navigate('/login')
  }

  async function deleteAccount() {
    const sure = window.confirm(
      'Delete your account and ALL your data (resumes, matches, profile, photos)? This cannot be undone.'
    )
    if (!sure) return
    setError('')
    setDeleting(true)
    try {
      await api('/api/me', { method: 'DELETE' })
      clearSession()
      navigate('/')
    } catch (err) {
      setDeleting(false)
      handleErr(err)
    }
  }

  function showImage(kind, blob) {
    const url = blob ? URL.createObjectURL(blob) : null
    const setter = kind === 'picture' ? setPic : setBanner
    setter((old) => {
      if (old) URL.revokeObjectURL(old)
      return url
    })
  }

  async function uploadImage(kind, e) {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    setError('')
    if (!IMAGE_TYPES.includes(file.type)) return setError('Please choose a PNG, JPG or WebP image.')
    if (file.size > 2 * 1024 * 1024) return setError('That image is larger than 2 MB.')
    try {
      const body = new FormData()
      body.append('file', file)
      await api(`/api/profile/image/${kind}`, { method: 'POST', body })
      showImage(kind, file)
    } catch (err) {
      handleErr(err)
    }
  }

  async function removeImage(kind) {
    setError('')
    try {
      await api(`/api/profile/image/${kind}`, { method: 'DELETE' })
      showImage(kind, null)
    } catch (err) {
      handleErr(err)
    }
  }

  async function openResume(r) {
    setError('')
    const win = window.open('', '_blank')
    try {
      const blob = await apiBlob(`/api/resumes/${r.id}/file`)
      if (!blob) throw new Error('File not found.')
      const url = URL.createObjectURL(blob)
      if (win) win.location.href = url
      else window.open(url, '_blank')
      setTimeout(() => URL.revokeObjectURL(url), 60000)
    } catch (err) {
      if (win) win.close()
      handleErr(err)
    }
  }

  async function downloadResume(r) {
    setError('')
    try {
      const blob = await apiBlob(`/api/resumes/${r.id}/file`)
      if (!blob) throw new Error('File not found.')
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = r.fileName || 'resume.pdf'
      document.body.appendChild(a)
      a.click()
      a.remove()
      setTimeout(() => URL.revokeObjectURL(url), 1000)
    } catch (err) {
      handleErr(err)
    }
  }

  function startEdit() {
    setForm(profile)
    setSaved('')
    setError('')
    setEditing(true)
  }

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  const bind = (k) => ({ value: form[k], onChange: (e) => set(k, e.target.value) })

  async function save(e) {
    e.preventDefault()
    setError('')
    for (const [k, label] of URLS) {
      const v = form[k].trim()
      if (v && !isUrl(v)) return setError(`${label} link must start with https://`)
    }
    setSaving(true)
    try {
      const data = await api('/api/profile', { method: 'PUT', body: toBody(form) })
      setProfile(toForm(data))
      setEditing(false)
      setSaved('Profile saved.')
    } catch (err) {
      handleErr(err)
    } finally {
      setSaving(false)
    }
  }

  const best = matches.length ? Math.max(...matches.map((m) => m.score)) : null
  const initial = me?.name ? me.name.trim().charAt(0).toUpperCase() : '?'
  const skills = profile.skills ? profile.skills.split(',').map((s) => s.trim()).filter(Boolean) : []

  let experience = ''
  if (profile.experienceLevel === 'FRESHER') experience = 'Fresher'
  if (profile.experienceLevel === 'EXPERIENCED') {
    experience = profile.experienceYears ? `Experienced, ${profile.experienceYears} years` : 'Experienced'
  }
  const education = [profile.degree, profile.college].filter(Boolean).join(', ')
  const eduMore = [profile.graduationYear && `Graduated ${profile.graduationYear}`, profile.cgpa && `CGPA ${profile.cgpa}`]
    .filter(Boolean)
    .join(' | ')

  const errorBox = error ? <div className="d-error" role="alert">{error}</div> : null

  return (
    <div className="g-page">
      <AppNav />
      <main className="g-wrap">
        {!editing && errorBox}

        <div className="d-banner">
          {banner && <img src={banner} alt="" />}
          <div className="d-banner-tools">
            <label className="d-mini">
              {banner ? 'Change banner' : 'Add banner'}
              <input type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => uploadImage('banner', e)} />
            </label>
            {banner && (
              <button type="button" className="d-mini" onClick={() => removeImage('banner')}>Remove</button>
            )}
          </div>
        </div>

        <div className="d-top attached">
          <div className="d-user big">
            <div className="d-avatar big">
              {pic ? <img src={pic} alt="Your profile" /> : initial}
            </div>
            <div>
              <h1>{loading ? 'Loading...' : me?.name || 'Your account'}</h1>
              <p>{me?.email}</p>
              <div className="d-photo-tools">
                <label className="d-mini">
                  {pic ? 'Change photo' : 'Add photo'}
                  <input type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => uploadImage('picture', e)} />
                </label>
                {pic && (
                  <button type="button" className="d-mini" onClick={() => removeImage('picture')}>Remove photo</button>
                )}
              </div>
            </div>
          </div>
          <div className="d-actions">
            <Link className="d-btn primary" to="/app">New match</Link>
            <button type="button" className="d-btn" onClick={logout}>Log out</button>
          </div>
        </div>

        <div className="d-stats">
          <div className="d-stat"><strong>{resumes.length}</strong><span>Resumes uploaded</span></div>
          <div className="d-stat"><strong>{matches.length}</strong><span>Recent matches</span></div>
          <div className="d-stat"><strong>{best === null ? '-' : `${best}%`}</strong><span>Best match score</span></div>
        </div>

        {editing ? (
          <section className="d-card">
            <div className="d-card-head"><h2>Edit profile</h2></div>
            <form onSubmit={save}>
              <div className="d-form">
                <Field id="city" label="Current city">
                  <input id="city" className="d-input" maxLength={100} {...bind('currentCity')} />
                </Field>

                <div className="d-field">
                  <label>Experience</label>
                  <div className="d-seg">
                    <button type="button" className={form.experienceLevel === 'FRESHER' ? 'on' : ''}
                      onClick={() => set('experienceLevel', 'FRESHER')}>Fresher</button>
                    <button type="button" className={form.experienceLevel === 'EXPERIENCED' ? 'on' : ''}
                      onClick={() => set('experienceLevel', 'EXPERIENCED')}>Experienced</button>
                  </div>
                </div>

                {form.experienceLevel === 'EXPERIENCED' && (
                  <Field id="years" label="Years of experience">
                    <input id="years" className="d-input" type="number" min="0" max="50" {...bind('experienceYears')} />
                  </Field>
                )}

                <Field id="degree" label="Degree">
                  <input id="degree" className="d-input" maxLength={150} placeholder="B.E. Computer Science" {...bind('degree')} />
                </Field>
                <Field id="college" label="College">
                  <input id="college" className="d-input" maxLength={200} {...bind('college')} />
                </Field>
                <Field id="grad" label="Graduation year">
                  <input id="grad" className="d-input" type="number" min="1990" max="2100" {...bind('graduationYear')} />
                </Field>
                <Field id="cgpa" label="CGPA or percentage">
                  <input id="cgpa" className="d-input" maxLength={20} {...bind('cgpa')} />
                </Field>

                <Field id="phone" label="Phone">
                  <input id="phone" className="d-input" maxLength={20} placeholder="+91 90000 00000" {...bind('phone')} />
                </Field>
                <Field id="linkedin" label="LinkedIn link">
                  <input id="linkedin" className="d-input" maxLength={300} placeholder="https://linkedin.com/in/your-name" {...bind('linkedin')} />
                </Field>
                <Field id="github" label="GitHub link">
                  <input id="github" className="d-input" maxLength={300} placeholder="https://github.com/your-name" {...bind('github')} />
                </Field>
                <Field id="portfolio" label="Portfolio link">
                  <input id="portfolio" className="d-input" maxLength={300} placeholder="https://your-site.com" {...bind('portfolio')} />
                </Field>

                <Field id="about" label="About you (short intro)" wide>
                  <textarea id="about" className="d-input" rows={3} maxLength={600} {...bind('about')} />
                </Field>
                <Field id="summary" label="Professional summary" wide>
                  <textarea id="summary" className="d-input" rows={5} maxLength={3000} {...bind('summary')} />
                </Field>
                <Field id="skills" label="Key skills (separate with commas)" wide>
                  <textarea id="skills" className="d-input" rows={3} maxLength={1000}
                    placeholder="Java, Spring Boot, React, MySQL" {...bind('skills')} />
                </Field>
                <Field id="projects" label="Projects done (one project per line)" wide>
                  <textarea id="projects" className="d-input" rows={6} maxLength={6000}
                    placeholder="Fitly: resume matcher with Spring Boot and React" {...bind('projects')} />
                </Field>
                <Field id="achievements" label="Achievements (one per line)" wide>
                  <textarea id="achievements" className="d-input" rows={4} maxLength={4000} {...bind('achievements')} />
                </Field>
              </div>

              {errorBox}
              <div className="d-save-row">
                <button type="submit" className="d-btn primary" disabled={saving}>
                  {saving ? 'Saving...' : 'Save'}
                </button>
                <button type="button" className="d-btn" onClick={() => { setEditing(false); setError('') }}>Cancel</button>
              </div>
            </form>
          </section>
        ) : (
          <>
            <section className="d-card">
              <div className="d-card-head">
                <h2>Personal details</h2>
                <button type="button" className="d-btn" onClick={startEdit}>Edit profile</button>
              </div>
              <div className="d-info">
                <Info label="Current city" value={profile.currentCity} />
                <Info label="Experience" value={experience} />
                <Info label="Education" value={education} />
                <Info label="Graduation and score" value={eduMore} />
              </div>
              {saved && <p className="d-ok">{saved}</p>}
            </section>

            <section className="d-card">
              <div className="d-card-head"><h2>Contact details</h2></div>
              <div className="d-info">
                <Info label="Email" value={me?.email} />
                <Info label="Phone" value={profile.phone} />
                <LinkInfo label="LinkedIn" url={profile.linkedin} />
                <LinkInfo label="GitHub" url={profile.github} />
                <LinkInfo label="Portfolio" url={profile.portfolio} />
              </div>
            </section>

            <TextCard title="About" value={profile.about} empty="Add a short intro about yourself." />
            <TextCard title="Summary" value={profile.summary} empty="Add a professional summary." />

            <section className="d-card">
              <div className="d-card-head"><h2>Key skills</h2></div>
              {skills.length === 0 ? (
                <p className="d-empty">No skills added yet. Click Edit profile to add them.</p>
              ) : (
                <div className="d-chips">
                  {skills.map((s) => <span className="d-chip" key={s}>{s}</span>)}
                </div>
              )}
            </section>

            <TextCard title="Projects" value={profile.projects} empty="Add the projects you have done." />
            <TextCard title="Achievements" value={profile.achievements} empty="Add your achievements." />
          </>
        )}

        <section className="d-card">
          <div className="d-card-head"><h2>My uploaded resumes</h2></div>
          {resumes.length === 0 ? (
            <p className="d-empty">No resumes yet. Start a new match to upload one.</p>
          ) : (
            resumes.map((r) => (
              <div className="d-row" key={r.id}>
                <div>
                  <b>{r.fileName}</b>
                  <small>Uploaded {fmt(r.uploadedAt)}</small>
                </div>
                {r.hasFile ? (
                  <div className="d-row-actions">
                    <button type="button" className="d-btn sm" onClick={() => openResume(r)}>View</button>
                    <button type="button" className="d-btn sm" onClick={() => downloadResume(r)}>Download</button>
                  </div>
                ) : (
                  <small>Original file not saved</small>
                )}
              </div>
            ))
          )}
        </section>

        <section className="d-card">
          <div className="d-card-head"><h2>Recent matches</h2></div>
          {matches.length === 0 ? (
            <p className="d-empty">No matches yet. Your scores will show here.</p>
          ) : (
            matches.map((m) => (
              <div className="d-row" key={m.id}>
                <div>
                  <b>{m.jobTitle}{m.company ? ` - ${m.company}` : ''}</b>
                  <small>{fmt(m.createdAt)}</small>
                </div>
                <span className="d-score">{m.score}%</span>
              </div>
            ))
          )}
        </section>

        <section className="d-card">
          <div className="d-card-head"><h2>Privacy and data</h2></div>
          <p className="d-text">
            You can delete your account and all your data at any time. This cannot be undone.
            Read our <Link className="d-link" to="/privacy">privacy page</Link>.
          </p>
          {errorBox}
          <div className="d-save-row">
            <button type="button" className="d-btn" onClick={deleteAccount} disabled={deleting}>
              {deleting ? 'Deleting...' : 'Delete my account and data'}
            </button>
          </div>
        </section>
      </main>
    </div>
  )
}