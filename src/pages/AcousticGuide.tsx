import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Seo } from '../components/Seo'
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
      <div className="page-hero">
        <div className="container">
          <p className="eyebrow" style={{ marginTop: 'var(--s-2)' }}>
            Acoustic guide
          </p>
          <h1>Which acoustic problem do you actually have?</h1>
          <p className="lead">
            Five plain explanations, and a two-question matcher. No decibel promises — the room gets measured
            before anything is proposed.
          </p>
        </div>
      </div>

      <section className="section">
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
              <h2 style={{ marginBottom: 'var(--s-3)' }}>{active.title}</h2>
              <p className="lead" style={{ marginBottom: 'var(--s-5)' }}>
                {active.plain}
              </p>
              <p style={{ marginBottom: 'var(--s-5)' }}>
                <strong>What it does for you:</strong> {active.helps}
              </p>
              <h3 style={{ fontSize: '1rem', marginBottom: 'var(--s-3)' }}>Signs you have this problem</h3>
              <ul className="check-list" style={{ marginBottom: 'var(--s-5)' }}>
                {active.signs.map((s) => (
                  <li key={s}>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
              <h3 style={{ fontSize: '1rem', marginBottom: 'var(--s-3)' }}>What fixes it</h3>
              <ul className="check-list">
                {active.fix.map((f) => (
                  <li key={f}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M4 12.5 9.5 18 20 6.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card">
              <div className="card__body">
                <span className="card__tag">Two-question matcher</span>
                <h3>Point me at the right topic</h3>
                {guideMatcher.map((q, qi) => (
                  <fieldset key={q.question} style={{ marginBottom: 'var(--s-4)' }}>
                    <legend className="field-label" style={{ marginBottom: 'var(--s-2)' }}>
                      {q.question}
                    </legend>
                    <div style={{ display: 'grid', gap: 'var(--s-2)' }}>
                      {q.options.map((o) => (
                        <label key={o.label} className="choice" style={{ padding: '10px 14px' }}>
                          <input
                            type="radio"
                            name={`match-${qi}`}
                            value={o.topic}
                            checked={answers[qi] === o.topic}
                            onChange={() => {
                              setAnswers((a) => ({ ...a, [qi]: o.topic }))
                              setTopic(o.topic)
                            }}
                          />
                          <span style={{ color: 'var(--ink)', fontWeight: 500 }}>{o.label}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                ))}
                {match && (
                  <div className="form-status form-status--ok" role="status" style={{ marginBottom: 0 }}>
                    <strong>Likely starting point: {match.title}.</strong>
                    <span>
                      Read the topic above, then bring it to a site visit — the test decides, not the guess.
                    </span>
                  </div>
                )}
                <Link className="btn btn--primary" to={`/brief?service=${encodeURIComponent('Acoustic Solutions')}`}>
                  Discuss an acoustic project <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}