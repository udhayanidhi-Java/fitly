import AppNav from '../components/AppNav'
import '../guides.css'

const CONTACT_EMAIL = 'fitly.assist@gmail.com'

const page = {
  minHeight: 'calc(100vh - 80px)',
  background: '#000',
  color: '#e8e8e8',
  padding: '32px 20px 48px',
}
const box = { maxWidth: 760, margin: '0 auto', lineHeight: 1.7 }
const h2 = { marginTop: 28, color: '#fff' }

export default function Privacy() {
  return (
    <>
      <AppNav />
      <div style={page}>
        <div style={box}>
          <h1 style={{ color: '#fff' }}>Privacy</h1>
          <p>Last updated: December 2026</p>

          <h2 style={h2}>What Fitly stores</h2>
          <ul>
            <li>Your name, email and a scrambled (hashed) password.</li>
            <li>The resume PDFs you upload and the text read from them.</li>
            <li>The job descriptions you paste and your match results.</li>
            <li>Profile details and photos you choose to add.</li>
          </ul>

          <h2 style={h2}>Why</h2>
          <p>
            Only to show you your scores and suggestions and to keep your
            dashboard. Fitly uses simple rules, not an outside AI service, so
            your resume is not sent to an AI company.
          </p>

          <h2 style={h2}>What we do not do</h2>
          <ul>
            <li>We do not sell your data.</li>
            <li>We do not show your resume to other users.</li>
          </ul>

          <h2 style={h2}>Your control</h2>
          <p>
            You can delete your account and all your data from your dashboard at
            any time. It cannot be undone.
          </p>

          <h2 style={h2}>Tip</h2>
          <p>
            Only upload your own resume. Do not upload documents that contain
            other people's private details.
          </p>

          <h2 style={h2}>Contact</h2>
          <p>Questions: {CONTACT_EMAIL}</p>
        </div>
      </div>
    </>
  )
}