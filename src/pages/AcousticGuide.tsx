import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Seo } from '../components/Seo'
import { PageHero } from '../components/PageHero'
import { guideTopics, guideMatcher } from '../data/guide'

export default function AcousticGuide() {
  const [topic, setTopic] = useState(guideTopics[0].id)
  const [answers, setAnswers] = useState<Record<number, string>>({})

  const active = guideTopics.find((t) => t.id === topic) ?? guideTopics[0]

  const match = useMemo(() => {
    const picks = Object.values(answers)
    if (picks.length < guideMatcher.length) return null
    const score = new Map<string, number>()
    for (const p of picks) score.set(p, (score.get(p) ?? 0) + 1)
    let best = guideTopics[0].id
    let bestN = -1
    for (const [id, n] of score) {
      if (n > bestN) {
        best = id
        bestN = n
      }
    }
    return guideTopics.find((t) => t.id === best) ?? null
  }, [answers])

  return (
    <>
      <Seo
        title="Acoustic guide — soundproofing, reverberation and treatment in plain language"
        description="Understand the difference between soundproofing, reverberation control, acoustic treatment and speech intelligibility — and find what your space needs."
        path="/acoustic-guide"
      />
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Acoustic guide' }]}
        label="Guide / 05 topics"
        title="Which acoustic problem do you actually have?"
        lead="Five plain explanations, and a two-question matcher. No decibel promises — the room gets measured before anything is proposed."
        aside={[
          { label: 'Topics', value: String(guideTopics.length).padStart(2, '0') },
          { label: 'Matcher', value: 'Two questions' },
          { label: 'Next step', value: <Link to="/brief">Site visit & test</Link> },
        ]}
      />

      <section className="section texture-stone">
        <div className="container">
          <div className="guide-nav" role="group" aria-label="Guide topics">
            {guideTopics.map((t) => (
              <button key={t.id} type="button" aria-pressed={t.id === topic} onClick={() => setTopic(t.id)}>
                {t.title}
              </button>
            ))}
          </div>

          <div className="split">
            <div>
              <span className="mono-label">Topic</span>
              <h2 style={{ margin: '14px 0 16px' }}>{active.title}</h2>
              <p className="lead" style={{ marginBottom: 'var(--spacing-6)' }}>
                {active.plain}
              </p>
              <p style={{ marginBottom: 'var(--spacing-6)', color: 'var(--muted)' }}>
                <strong>What it does for you:</strong> {active.helps}
              </p>
              <div className="capability-group">
                <h3>Signs you have this problem</h3>
                <ul className="capability-list capability-list--1">
                  {active.signs.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
              <div className="capability-group">
                <h3>What fixes it</h3>
                <ul className="capability-list capability-list--1">
                  {active.fix.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="card">
              <div className="card__body">
                <div className="card__meta">
                  <span>Two-question matcher</span>
                </div>
                <h3>Point me at the right topic</h3>
                {guideMatcher.map((q, qi) => (
                  <fieldset key={q.question} style={{ marginBottom: 'var(--spacing-5)' }}>
                    <legend className="field-label" style={{ marginBottom: 'var(--spacing-2)' }}>
                      {q.question}
                    </legend>
                    <div className="chip-row" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
                      {q.options.map((o) => (
                        <button
                          key={o.label}
                          type="button"
                          className={`chip${answers[qi] === o.topic ? ' is-active' : ''}`}
                          aria-pressed={answers[qi] === o.topic}
                          style={{ textTransform: 'none', fontFamily: 'var(--font-body)', fontSize: 'var(--fs-small)', justifyContent: 'flex-start' }}
                          onClick={() => {
                            setAnswers((a) => ({ ...a, [qi]: o.topic }))
                            setTopic(o.topic)
                          }}
                        >
                          {o.label}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                ))}
                {match && (
                  <div className="qb-success" role="status" style={{ marginBottom: 'var(--spacing-4)' }}>
                    <strong>Likely starting point: {match.title}.</strong>
                    <p>
                      Read the topic above, then bring it to a site visit — the test decides, not
                      the guess.
                    </p>
                  </div>
                )}
                <Link className="btn btn-detail btn-block" to={`/brief?service=${encodeURIComponent('Acoustic Solutions')}`}>
                  Discuss an acoustic project
                  <span className="btn-detail-icon" aria-hidden="true">
                    <ArrowUpRight size={16} />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}