import { Fragment } from 'react'
import { Link, useParams } from 'react-router-dom'
import AppNav from '../components/AppNav'
import { getSample, resumeSamples } from '../guides/resumeSamples'
import '../guides.css'
import '../resumeview.css'
import '../templates.css'

function Block({ block }) {
  if (block.kind === 'text') {
    return <p className="r-text">{block.text}</p>
  }
  if (block.kind === 'list') {
    return (
      <ul className="r-list">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    )
  }
  return (
    <div className="r-entry">
      <p className="r-entry-title">{block.title}</p>
      {block.sub && <p className="r-entry-sub">{block.sub}</p>}
      {block.bullets && block.bullets.length > 0 && (
        <ul className="r-list">
          {block.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default function TemplateView() {
  const { id } = useParams()
  const sample = getSample(id)

  if (!sample) {
    return (
      <div className="g-page">
        <AppNav />
        <main className="g-wrap">
          <Link className="g-back" to="/templates">&larr; All templates</Link>
          <div className="g-head">
            <h1>Template not found</h1>
            <p>We could not find that template. Try picking one from the list.</p>
          </div>
        </main>
      </div>
    )
  }

  const totalPages = Math.max(...sample.sections.map((s) => s.page || 1))

  return (
    <div className="g-page">
      <AppNav />
      <main className="r-wrap">
        <Link className="g-back" to="/templates">&larr; All templates</Link>

        <div className="r-intro">
          <h1>{sample.name} resume sample</h1>
          <p>
            A full sample resume with fake details
            {totalPages > 1 ? ` (${totalPages} pages)` : ' (1 page)'}. The notes beside
            each section explain what makes it ATS-friendly. Copy the structure, not the content.
          </p>
        </div>

        <div className="r-picker">
          {resumeSamples.map((r) => (
            <Link
              key={r.id}
              to={`/templates/${r.id}`}
              className={r.id === sample.id ? 'active' : ''}
            >
              {r.name}
            </Link>
          ))}
        </div>

        {totalPages > 1 && <div className="r-pagebreak">Page 1</div>}

        <div className="r-row">
          <div className="r-paper">
            <h2 className="r-name">{sample.header.name}</h2>
            {sample.header.subtitle && <p className="r-subtitle">{sample.header.subtitle}</p>}
            <p className="r-contact">{sample.header.contact.join(' | ')}</p>
          </div>
          <aside className="r-tip">
            <b>ATS tip: Contact details</b>
            {sample.header.tip}
          </aside>
        </div>

        {sample.sections.map((s, i) => {
          const prev = i > 0 ? sample.sections[i - 1].page || 1 : 1
          const showBreak = (s.page || 1) !== prev
          return (
            <Fragment key={s.heading}>
              {showBreak && <div className="r-pagebreak">Page {s.page}</div>}
              <div className="r-row">
                <div className="r-paper">
                  <h3 className="r-heading">{s.heading}</h3>
                  {s.blocks.map((b, j) => (
                    <Block block={b} key={j} />
                  ))}
                </div>
                <aside className="r-tip">
                  <b>ATS tip: {s.heading}</b>
                  {s.tip}
                </aside>
              </div>
            </Fragment>
          )
        })}
      </main>
    </div>
  )
}