import { Link } from 'react-router-dom'
import { ArrowRight, Phone } from 'lucide-react'
import { Seo } from '../components/Seo'
import { Reveal } from '../components/Reveal'
import { company, differentiators, process } from '../data/company'
import { services } from '../data/services'
import { projects } from '../data/projects'
import { industries } from '../data/industries'
import { articles } from '../data/articles'
import heroImg from '../assets/images/interior-detail.jpg'
import introImg from '../assets/images/architecture-blueprint.jpg'

const localBusiness = {
  '@context': 'https://schema.org',
  '@type': 'GeneralContractor',
  name: company.name,
  url: window.location.origin,
  telephone: company.phone,
  email: company.email,
  foundingDate: '2009-03',
  address: {
    '@type': 'PostalAddress',
    streetAddress: company.address.street,
    addressLocality: company.address.city,
    addressCountry: 'KE',
  },
  openingHours: 'Mo-Fr 10:00-20:00',
  description: company.summary,
}

export default function Home() {
  return (
    <>
      <Seo
        title="Neo Acoustic & Interiors — Acoustic solutions, interior fit-outs and joinery in Nairobi"
        description="Nairobi design-and-build firm for room acoustics, soundproofing, interior fit-outs, custom joinery and construction, working since March 2009."
        path="/"
        image={heroImg}
        jsonLd={localBusiness}
      />

      {/* 1 — hero */}
      <section className="hero">
        <div className="hero__media" aria-hidden="true">
          <img src={heroImg} alt="" fetchPriority="high" />
        </div>
        <div className="hero__scrim" aria-hidden="true" />
        <div className="container hero__body">
          <p className="eyebrow">Nairobi · Building since {company.founded}</p>
          <h1>Acoustics, interiors and joinery — designed, built and tuned by one team.</h1>
          <p className="lead">
            {company.summary} Sound is tested before and after, joinery is cut in our own workshop, and the
            building keeps working while we fit it out.
          </p>
          <div className="btn-row">
            <Link className="btn btn--light" to="/projects">
              Explore our work <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link className="btn btn--outline-light" to="/brief">
              Discuss your project
            </Link>
          </div>
          <dl className="hero__facts">
            <div>
              <dt>Founded</dt>
              <dd>{company.founded}</dd>
            </div>
            <div>
              <dt>Base</dt>
              <dd>{company.address.area}, {company.address.city}</dd>
            </div>
            <div>
              <dt>Joinery</dt>
              <dd>In-house workshop</dd>
            </div>
            <div>
              <dt>Acoustics</dt>
              <dd>Tested before &amp; after</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 2 — company introduction */}
      <section className="section">
        <div className="container split">
          <Reveal>
            <p className="eyebrow">The company</p>
            <h2>One contract from the first drawing to the last panel.</h2>
            <p className="lead">
              Neo Acoustic and Interiors Ltd has worked from Nairobi since {company.founded}: interior design and
              build, room acoustics and soundproofing, custom joinery and construction under one roof.
            </p>
            <p>
              That means the people specifying the work, cutting the joinery and installing the acoustic treatment
              answer to the same company — and to the same site manager. When a room stops sounding right, there is
              no argument about whose scope it is in.
            </p>
            <p>
              The company works with architects, acoustic engineers and contractors, and takes on refurbishment in
              buildings that keep trading while the work happens.
            </p>
            <div className="btn-row">
              <Link className="btn btn--secondary" to="/about">
                About the company
              </Link>
              <Link className="btn btn--ghost" to="/how-we-work">
                How we work
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="split__media">
              <img src={introImg} alt="A designer marking up drawings at a workbench" loading="lazy" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3 — service pillars */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Services</p>
            <h2>Four principal lines, one accountable team.</h2>
            <p className="lead">
              Each line carries its own capabilities and its own verified references — follow any of them to the
              detail.
            </p>
          </div>
          <div className="grid grid--4">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.06} as="article">
                <Link className="card" to={`/services/${s.slug}`} style={{ height: '100%' }}>
                  <div className="card__media">
                    <img src={s.image} alt={s.imageAlt} loading="lazy" />
                  </div>
                  <div className="card__body">
                    <span className="card__tag">Service</span>
                    <h3>{s.name}</h3>
                    <p>{s.short}</p>
                    <span className="card__link">
                      View service <ArrowRight size={15} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4 — selected projects */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Selected projects</p>
            <h2>Offices, a church, a school and a hotel.</h2>
            <p className="lead">
              The four projects the company publishes, with the scope exactly as it states it. Case studies name
              what was delivered — nothing more.
            </p>
          </div>
          <div className="grid grid--4">
            {projects.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.06} as="article">
                <Link className="card" to={`/projects/${p.slug}`} style={{ height: '100%' }}>
                  <div className="card__media">
                    <img src={p.gallery[0].src} alt={p.gallery[0].alt} loading="lazy" />
                  </div>
                  <div className="card__body">
                    <span className="card__tag">{p.category}</span>
                    <h3>{p.name}</h3>
                    <p>
                      {p.location} · {p.services.join(' · ')}
                    </p>
                    <span className="card__link">
                      Read the case <ArrowRight size={15} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <p className="muted" style={{ marginTop: 'var(--s-5)' }}>
            Project imagery is illustrative: the company publishes no project photography.
          </p>
        </div>
      </section>

      {/* 5 — why Neo (verified differentiators) */}
      <section className="section section--dark">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Why Neo</p>
            <h2>What you can verify, before you commit.</h2>
            <p className="lead">
              No awards wall, no invented statistics. These are capabilities and working practices stated on the
              company’s own record.
            </p>
          </div>
          <ul className="grid grid--2" style={{ listStyle: 'none' }}>
            {differentiators.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.05} as="li">
                <div style={{ display: 'grid', gap: 'var(--s-2)', padding: 'var(--s-5)', background: 'var(--dark-surface)', border: '1px solid var(--dark-line)', borderRadius: 'var(--r-md)', height: '100%' }}>
                  <h3 style={{ fontSize: '1.1rem' }}>{d.title}</h3>
                  <p style={{ color: 'var(--dark-muted)', fontSize: '0.95rem' }}>{d.line}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 6 — industries */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Industries served</p>
            <h2>Rooms with different jobs to do.</h2>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--s-3)' }}>
            {industries.map((ind) => (
              <Link key={ind.key} className="chip chip--bronze" to="/industries" style={{ fontSize: '0.95rem', padding: '10px 18px' }}>
                {ind.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7 — how we work */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">How we work</p>
            <h2>The five stages, in order, every time.</h2>
          </div>
          <ol className="steps">
            {process.map((s) => (
              <li key={s.step}>
                <h3>{s.title}</h3>
                <p>{s.line}</p>
              </li>
            ))}
          </ol>
          <div className="btn-row" style={{ marginTop: 'var(--s-6)' }}>
            <Link className="btn btn--secondary" to="/how-we-work">
              The full process
            </Link>
          </div>
        </div>
      </section>

      {/* 8 — consultation CTA */}
      <section className="section section--tight">
        <div className="container">
          <div className="cta-band">
            <p className="eyebrow">Start a project</p>
            <h2>Begin with a site visit and a measured brief.</h2>
            <p>
              Tell us the space and the problem. We visit, test, and send a costed plan you approve before anything
              is bought or built.
            </p>
            <div className="btn-row">
              <Link className="btn btn--light" to="/brief">
                Discuss your project <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a className="btn btn--outline-light" href={company.phoneHref}>
                <Phone size={16} aria-hidden="true" /> {company.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 9 — insights */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Insights</p>
            <h2>Plain explanations before you spend.</h2>
          </div>
          <div className="grid grid--3">
            {articles.map((a, i) => (
              <Reveal key={a.slug} delay={i * 0.06} as="article">
                <Link className="card" to={`/insights/${a.slug}`} style={{ height: '100%' }}>
                  <div className="card__body">
                    <span className="card__tag">
                      {a.topic} · {a.minutes} min
                    </span>
                    <h3>{a.title}</h3>
                    <p>{a.dek}</p>
                    <span className="card__link">
                      Read the article <ArrowRight size={15} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}