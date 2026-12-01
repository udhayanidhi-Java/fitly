import { Link } from 'react-router-dom'
import { getToken } from '../api'
import Navbar from '../components/Navbar'

function Icon({ name }) {
  const paths = {
    file: (
      <>
        <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
        <path d="M14 3v5h5" />
      </>
    ),
    gauge: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 12l4-4" />
      </>
    ),
    list: (
      <>
        <path d="M9 6h11M9 12h11M9 18h11" />
        <path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2" />
      </>
    ),
    wand: (
      <>
        <path d="M15 4l5 5-11 11H4v-5z" />
        <path d="M13 6l5 5" />
      </>
    ),
  }
  return (
    <svg className="f-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

const features = [
  { icon: 'file', title: 'Parse check', text: 'We read your PDF the way an applicant tracking system does and flag what it would lose: missing sections, unreadable text or no contact details.' },
  { icon: 'gauge', title: 'Job match score', text: 'Your resume is compared with the job description across skills, experience, education, soft skills and keywords.' },
  { icon: 'list', title: 'Skill gaps', text: 'See the exact skills and keywords the job asks for that your resume does not show yet.' },
  { icon: 'wand', title: 'Fixes you can use', text: 'Clear, prioritised suggestions for what to change in your resume, plus skills worth learning next.' },
]

const scoreParts = [
  ['Technical skills', 'Skills the job asks for that your resume shows', '40'],
  ['Keywords', 'Important words the job repeats that your resume also uses', '20'],
  ['Experience', 'Your years of experience against the range the job asks for, including freshers', '15'],
  ['Education', 'Any engineering degree counts when the job asks for CS, IT or a relevant engineering degree', '10'],
  ['Soft skills', 'Evidence of communication, teamwork, critical thinking and quick learning', '10'],
  ['Passout year', 'Your graduation year against the batch the job is hiring for', '5'],
]

const faqs = [
  ['Is Fitly free?', 'Yes. Fitly is free to use while it is in beta.'],
  ['Does a good score guarantee an interview?', 'No. Every company uses a different system, so no tool can show the exact score an employer sees. Fitly gives you a clear, explained score and shows you what to fix.'],
  ['How are soft skills checked?', 'We look for evidence in your resume, such as leading a team, presenting or solving a problem, instead of guessing.'],
  ['Which degrees count as a match?', 'If a job asks for CS, IT or a relevant engineering degree, any engineering degree such as B.E. or B.Tech counts as a match.'],
  ['Is my resume private?', 'Only your own account can see the resumes you upload.'],
]

export default function Landing() {
  const loggedIn = Boolean(getToken())
    const startLink = loggedIn ? '/dashboard' : '/login?mode=signup'

  return (
    <>
      <Navbar />

      <header className="f-hero">
        <p className="f-eyebrow">Free ATS resume checker</p>
        <h1>Know how well your resume fits the job before you apply</h1>
        <p className="f-lead">
          Upload your resume, paste a job description, and get a match score, an ATS
          score and clear fixes in about a minute.
        </p>
        <div className="f-hero-actions">
          <Link className="f-btn f-btn-lg" to={startLink}>
            {loggedIn ? 'Open dashboard' : 'Sign up and scan free'} &rarr;
          </Link>
          <a className="f-btn f-btn-light f-btn-lg" href="#score">See how scoring works</a>
        </div>
      </header>

      <section id="features" className="f-section">
        <h2>How Fitly works</h2>
        <p className="f-sub">One upload, one job description, and a full breakdown you can act on.</p>
        <div className="f-cards">
          {features.map((f) => (
            <div className="f-card" key={f.title}>
              <Icon name={f.icon} />
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="score" className="f-section f-narrow">
        <h2>What your score measures</h2>
        <p className="f-sub">You get a breakdown, not one mystery number, so you know exactly what to change.</p>
        <div className="f-list">
          {scoreParts.map(([name, text, points]) => (
            <div className="f-row" key={name}>
              <div>
                <strong>{name}</strong>
                <span>{text}</span>
              </div>
              <div className="f-points">{points} pts</div>
            </div>
          ))}
        </div>
        <p className="f-note">
          Your ATS resume score is separate. It checks contact details, section headings, length,
          bullet points, action verbs, numbers and dates.
        </p>
      </section>

      <section id="faq" className="f-section f-narrow f-faq">
        <h2>Questions</h2>
        <p className="f-sub">Straight answers about how Fitly works.</p>
        {faqs.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>

      <section className="f-section f-narrow">
        <div className="f-cta">
          <h2>Run your free resume check</h2>
          <p className="f-sub">One resume, one job description, a full scored breakdown.</p>
          <Link className="f-btn f-btn-lg" to={startLink}>Check my resume now &rarr;</Link>
        </div>
      </section>

      <footer className="f-footer">
        <span>&copy; {new Date().getFullYear()} Fitly</span>
        <Link to="/privacy">Privacy</Link>
        <span>Made for job seekers</span>
      </footer>
    </>
  )
}