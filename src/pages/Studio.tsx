import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'
import { Seo } from '../components/Seo'
import { PageHero } from '../components/PageHero'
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
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Enquiry workspace' }]}
        label="Internal · demonstration"
        title="Enquiry workspace."
        lead="How the company could work its incoming enquiries: list, detail, status and notes. This is a private prototype with local demo data — not a production CRM and not connected to Neo."
        aside={[
          { label: 'Records', value: rows ? String(rows.length).padStart(2, '0') : '—' },
          { label: 'Storage', value: 'This browser only' },
          { label: 'Source', value: 'Local prototype' },
        ]}
      />

      <section className="section texture-stone">
        <div className="container">
          <div className="demo-banner" style={{ marginBottom: 'var(--spacing-8)' }}>
            <Check size={16} aria-hidden="true" />
            <span>
              <strong>Demo mode.</strong> Records live in this browser only (localStorage). Entries
              marked “Demo record” are sample data written for this concept; anything you submit from
              the brief builder or the contact form appears here on this device.
            </span>
          </div>

          {rows === null ? (
            <p style={{ color: 'var(--muted)' }} aria-busy="true">Loading enquiries…</p>
          ) : rows.length === 0 ? (
            <div className="empty-state">
              <h3>No enquiries yet</h3>
              <p>
                Submit the <Link to="/brief" style={{ textDecoration: 'underline' }}>project brief builder</Link> or
                the <Link to="/contact" style={{ textDecoration: 'underline' }}>contact form</Link> and the
                enquiry will appear here.
              </p>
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
                        {r.demo && <span style={{ color: 'var(--signal-deep)' }}>Demo record</span>}
                      </span>
                      <span className={`status-chip ${STATUS_CLASS[r.status]}`}>{STATUS_LABEL[r.status]}</span>
                    </button>
                  </li>
                ))}
              </ul>

              {current && (
                <div className="qb-panel">
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-4)', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--spacing-6)' }}>
                    <div>
                      <span className="mono-label">{current.ref}</span>
                      <h2 style={{ fontSize: 'var(--fs-h3)', marginTop: 10 }}>{current.service}</h2>
                    </div>
                    <div className="field" style={{ minWidth: 180 }}>
                      <label htmlFor="status-select">Status</label>
                      <select
                        id="status-select"
                        value={current.status}
                        onChange={(e) => setStatus(e.target.value as EnquiryStatus)}
                        style={{ minHeight: 44 }}
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {STATUS_LABEL[s]}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <table className="spec-table" style={{ marginBottom: 'var(--spacing-6)' }}>
                    <tbody>
                      <tr>
                        <th scope="row">Received</th>
                        <td>{formatDate(current.createdAt)}</td>
                      </tr>
                      <tr>
                        <th scope="row">Source</th>
                        <td>{current.source === 'demo' ? 'Demo record' : current.source === 'brief-builder' ? 'Project brief builder' : 'Contact form'}</td>
                      </tr>
                      <tr>
                        <th scope="row">Property</th>
                        <td>{current.propertyType}</td>
                      </tr>
                      <tr>
                        <th scope="row">Location</th>
                        <td>{current.location}</td>
                      </tr>
                      <tr>
                        <th scope="row">Budget range</th>
                        <td>{current.budget}</td>
                      </tr>
                      <tr>
                        <th scope="row">Timeline</th>
                        <td>{current.timeline}</td>
                      </tr>
                      <tr>
                        <th scope="row">Contact</th>
                        <td>
                          {current.contact.name} · {current.contact.email}
                          {current.contact.phone ? ` · ${current.contact.phone}` : ''}
                        </td>
                      </tr>
                    </tbody>
                  </table>

                  <div className="capability-group">
                    <h3>The brief</h3>
                    <p style={{ color: 'var(--muted)', fontSize: 'var(--fs-small)', lineHeight: 1.6 }}>{current.description}</p>
                  </div>

                  {current.specs && current.specs.length > 0 && (
                    <div className="capability-group">
                      <h3>Specification answers</h3>
                      <table className="spec-table">
                        <tbody>
                          {current.specs.map((s) => (
                            <tr key={s.label}>
                              <th scope="row">{s.label}</th>
                              <td>{s.value}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {current.files.length > 0 && (
                    <div className="capability-group">
                      <h3>References</h3>
                      <ul className="qb-file-list">
                        {current.files.map((f, i) => (
                          <li key={i}>
                            <span>
                              {f.name}
                              {f.stored ? '' : ' · noted only (demo size cap)'}
                            </span>
                            <span className="qb-file-size">{Math.max(1, Math.round(f.size / 1024))} KB</span>
                            {f.dataUrl ? (
                              <a href={f.dataUrl} download={f.name} style={{ color: 'var(--signal-deep)', fontSize: 'var(--fs-xxs)', textDecoration: 'underline', textUnderlineOffset: 3 }}>
                                Download
                              </a>
                            ) : (
                              <span />
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="capability-group">
                    <h3>Notes</h3>
                    <ul className="capability-list capability-list--1">
                      {current.notes.length === 0 && <li style={{ color: 'var(--muted)' }}>No notes yet.</li>}
                      {current.notes.map((n, i) => (
                        <li key={i}>{n}</li>
                      ))}
                    </ul>
                    <div style={{ display: 'grid', gap: 'var(--spacing-3)', marginTop: 'var(--spacing-4)' }}>
                      <label className="visually-hidden" htmlFor="note-input">
                        Add a note
                      </label>
                      <div className="field">
                        <textarea id="note-input" rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Add a note — site visit booked, quote sent…" />
                      </div>
                      <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                        <button type="button" className="btn btn-outline btn-sm" onClick={addNote} disabled={!note.trim()}>
                          Save note
                          <span className="btn-icon">
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </span>
                        </button>
                        {saved && (
                          <span role="status" style={{ color: 'var(--success)', fontWeight: 600, fontSize: 'var(--fs-small)' }}>
                            Note saved.
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="capability-group">
                    <h3>Status history</h3>
                    <ul className="capability-list capability-list--1">
                      {current.history.map((h, i) => (
                        <li key={i} style={{ justifyContent: 'space-between' }}>
                          <span className={`status-chip ${STATUS_CLASS[h.status]}`}>{STATUS_LABEL[h.status]}</span>
                          <span style={{ color: 'var(--muted-2)', fontSize: 'var(--fs-xxs)' }}>{formatDate(h.at)}</span>
                        </li>
                      ))}
                    </ul>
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