import { Link, useParams } from 'react-router-dom'
import AppNav from '../components/AppNav'
import { getGuide } from '../guides'
import '../guides.css'

const AUDIENCE_LABEL = {
  fresher: 'Fresher',
  experienced: 'Experienced',
  all: 'Everyone',
}

export default function GuideArticle() {
  const { slug } = useParams()
  const guide = getGuide(slug)

  if (!guide) {
    return (
      <div className="g-page">
        <AppNav />
        <main className="g-wrap">
          <Link className="g-back" to="/guides">&larr; All guides</Link>
          <div className="g-head">
            <h1>Guide not found</h1>
            <p>We could not find that guide. Try picking one from the list.</p>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="g-page">
      <AppNav />
      <main className="g-wrap">
        <article className="g-article">
          <Link className="g-back" to="/guides">&larr; All guides</Link>
          <span className="g-badge">{AUDIENCE_LABEL[guide.audience] ?? 'Everyone'}</span>
          <h1>{guide.title}</h1>
          <p className="g-lead">{guide.summary}</p>

          {guide.sections.map((s) => (
            <section className="g-section" key={s.heading}>
              <h2>{s.heading}</h2>
              <ul>
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </section>
          ))}
        </article>
      </main>
    </div>
  )
}