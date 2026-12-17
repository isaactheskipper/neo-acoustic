import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import {
  store,
  formatDate,
  STATUS_CLASS,
  STATUS_LABEL,
  type Enquiry,
  type EnquiryStatus,
} from '../lib/enquiries'

const STATUSES: EnquiryStatus[] = ['new', 'in-review', 'quoted', 'completed', 'lost']

export default function Studio() {
  const [rows, setRows] = useState<Enquiry[] | null>(null)
  const [selected, setSelected] = useState<string | null>(null)
  const [note, setNote] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    store.list().then((list) => {
      setRows(list)
      setSelected((cur) => cur ?? list[0]?.id ?? null)
    })
  }, [])

  const current = rows?.find((r) => r.id === selected) ?? null

  const setStatus = async (status: EnquiryStatus) => {
    if (!current) return
    const updated = await store.setStatus(current.id, status)
    setRows(await store.list())
    setSelected(updated?.id ?? null)
  }

  const addNote = async () => {
    if (!current || !note.trim()) return
    await store.addNote(current.id, note.trim())
    setRows(await store.list())
    setNote('')
    setSaved(true)
    window.setTimeout(() => setSaved(false), 2500)
  }

  return (
    <>
      <Seo
        title="Enquiry workspace (demo) — Neo Acoustic & Interiors concept"
        description="Private demonstration workspace showing how incoming project enquiries could be listed, reviewed and progressed. Local demo data only."
        path="/studio"
      />
      <div className="page-hero">
        <div className="container">
          <p className="eyebrow" style={{ marginTop: 'var(--s-2)' }}>
            Internal · demonstration
          </p>
          <h1>Enquiry workspace.</h1>
          <p className="lead">
            How the company could work its incoming enquiries: list, detail, status and notes. This is a private
            prototype with local demo data — not a production CRM and not connected to Neo.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="demo-banner" style={{ marginBottom: 'var(--s-6)' }}>
            <strong>Demo mode.</strong> Records live in this browser only (localStorage). Entries marked “Demo
            record” are sample data written for this concept; anything you submit from the brief builder or the
            contact form appears here on this device.
          </div>

          {rows === null ? (
            <p className="muted" aria-busy="true">Loading enquiries…</p>
          ) : rows.length === 0 ? (
            <div className="card">
              <div className="card__body">
                <h2 style={{ fontSize: '1.3rem' }}>No enquiries yet</h2>
                <p className="lead">
                  Submit the <Link to="/brief">project brief builder</Link> or the <Link to="/contact">contact
                  form</Link> and the enquiry will appear here.
                </p>
              </div>
            </div>
          ) : (
            <div className="studio">
              <ul className="studio__list" aria-label="Enquiries">
                {rows.map((r) => (
                  <li key={r.id}>
                    <button type="button" className="studio__item" aria-pressed={r.id === selected} onClick={() => setSelected(r.id)}>
                      <strong>
                        {r.ref} · {r.service}
                      </strong>
                      <span className="studio__meta">
                        <span>{r.location}</span>
                        <span>{r.budget}</span>
                        <span>{formatDate(r.createdAt)}</span>
                        {r.demo && <span className="chip" style={{ padding: '1px 8px', fontSize: '0.7rem' }}>Demo record</span>}
                      </span>
                      <span className={`status-chip ${STATUS_CLASS[r.status]}`}>{STATUS_LABEL[r.status]}</span>
                    </button>
                  </li>
                ))}
              </ul>

              {current && (
                <div className="card">
                  <div className="card__body" style={{ gap: 'var(--s-5)' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--s-3)', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div>
                        <span className="card__tag">{current.ref}</span>
                        <h2 style={{ fontSize: '1.4rem', marginTop: 'var(--s-2)' }}>{current.service}</h2>
                      </div>
                      <label style={{ display: 'grid', gap: 'var(--s-2)', fontSize: 'var(--t-small)', fontWeight: 600 }}>
                        Status
                        <select value={current.status} onChange={(e) => setStatus(e.target.value as EnquiryStatus)} style={{ minWidth: 160, padding: '8px 10px', borderRadius: 'var(--r-sm)', border: '1px solid var(--line-strong)' }}>
                          {STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {STATUS_LABEL[s]}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <dl className="review" style={{ marginBottom: 0 }}>
                      <div>
                        <dt>Received</dt>
                        <dd>{formatDate(current.createdAt)}</dd>
                        <span />
                      </div>
                      <div>
                        <dt>Source</dt>
                        <dd>{current.source === 'demo' ? 'Demo record' : current.source === 'brief-builder' ? 'Project brief builder' : 'Contact form'}</dd>
                        <span />
                      </div>
                      <div>
                        <dt>Property</dt>
                        <dd>{current.propertyType}</dd>
                        <span />
                      </div>
                      <div>
                        <dt>Location</dt>
                        <dd>{current.location}</dd>
                        <span />
                      </div>
                      <div>
                        <dt>Budget range</dt>
                        <dd>{current.budget}</dd>
                        <span />
                      </div>
                      <div>
                        <dt>Timeline</dt>
                        <dd>{current.timeline}</dd>
                        <span />
                      </div>
                      <div>
                        <dt>Contact</dt>
                        <dd>
                          {current.contact.name} · {current.contact.email}
                          {current.contact.phone ? ` · ${current.contact.phone}` : ''}
                        </dd>
                        <span />
                      </div>
                    </dl>

                    <div>
                      <h3 style={{ fontSize: '1rem', marginBottom: 'var(--s-2)' }}>The brief</h3>
                      <p>{current.description}</p>
                    </div>

                    {current.files.length > 0 && (
                      <div>
                        <h3 style={{ fontSize: '1rem', marginBottom: 'var(--s-2)' }}>References</h3>
                        <ul className="uploader__list">
                          {current.files.map((f, i) => (
                            <li key={i}>
                              <span>
                                {f.name} · {Math.max(1, Math.round(f.size / 1024))} KB
                                {f.stored ? '' : ' · noted only (demo size cap)'}
                              </span>
                              {f.dataUrl && (
                                <a href={f.dataUrl} download={f.name} style={{ fontWeight: 600, fontSize: 'var(--t-small)' }}>
                                  Download
                                </a>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div>
                      <h3 style={{ fontSize: '1rem', marginBottom: 'var(--s-2)' }}>Notes</h3>
                      <ul className="check-list" style={{ marginBottom: 'var(--s-3)' }}>
                        {current.notes.length === 0 && <li className="muted">No notes yet.</li>}
                        {current.notes.map((n, i) => (
                          <li key={i}>
                            <span>{n}</span>
                          </li>
                        ))}
                      </ul>
                      <div style={{ display: 'grid', gap: 'var(--s-3)' }}>
                        <label className="visually-hidden" htmlFor="note-input">
                          Add a note
                        </label>
                        <textarea id="note-input" rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Add a note — site visit booked, quote sent…" />
                        <div className="btn-row">
                          <button type="button" className="btn btn--secondary btn--sm" onClick={addNote} disabled={!note.trim()}>
                            Save note
                          </button>
                          {saved && <span role="status" style={{ alignSelf: 'center', color: 'var(--ok)', fontWeight: 600, fontSize: 'var(--t-small)' }}>Note saved.</span>}
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 style={{ fontSize: '1rem', marginBottom: 'var(--s-2)' }}>Status history</h3>
                      <ul className="check-list">
                        {current.history.map((h, i) => (
                          <li key={i}>
                            <span className={`status-chip ${STATUS_CLASS[h.status]}`}>{STATUS_LABEL[h.status]}</span>
                            <span className="muted">{formatDate(h.at)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  )
}