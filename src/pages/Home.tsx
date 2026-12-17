import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Phone } from 'lucide-react'
import { Seo } from '../components/Seo'
import { SectionHead } from '../components/SectionHead'
import { Reveal } from '../components/Reveal'
import { company, differentiators, process } from '../data/company'
import { services } from '../data/services'
import { projects } from '../data/projects'
import { industries } from '../data/industries'
import { articles } from '../data/articles'
import { projectBySlug } from '../data/projects'
import heroImg from '../assets/images/office-interior.jpg'
import introImg from '../assets/images/architecture-blueprint.jpg'
import introSecondary from '../assets/images/interior-wood-accents.jpg'
import officeLounge from '../assets/images/office-lounge.jpg'
import churchInterior from '../assets/images/church-interior.jpg'
import classroomLearning from '../assets/images/classroom-learning.jpg'
import hotelExterior from '../assets/images/hotel-exterior.jpg'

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

/* Industry rows in the dark band, each tied to a verified project image. */
const INDUSTRY_VISUALS: Record<string, { src: string; alt: string; caption: string; note: string }> = {
  'commercial-offices': {
    src: officeLounge,
    alt: 'A bright office lounge with pale seating and tall windows',
    caption: 'commercial offices',
    note: 'Partitions, glazing and finishes around people still working',
  },
  'social-religious': {
    src: churchInterior,
    alt: 'A church nave with stained-glass windows and hanging lamps',
    caption: 'social & religious centres',
    note: 'Rooms where speech and congregational sound shape the space',
  },
  schools: {
    src: classroomLearning,
    alt: 'Pupils at desks facing a teacher at a whiteboard',
    caption: 'schools & learning',
    note: 'Classrooms where the teacher must be heard at the back',
  },
  hospitality: {
    src: hotelExterior,
    alt: 'A thatched-roof lodge with a pool and sun loungers at dusk',
    caption: 'hospitality',
    note: 'Hotels and guest houses where room quality is the product',
  },
  'private-residential': {
    src: introSecondary,
    alt: 'A warm interior with wooden wall panelling and soft lighting',
    caption: 'private & residential',
    note: 'Homes: interiors, joinery, floors and acoustic comfort',
  },
}

export default function Home() {
  const [activeIndustry, setActiveIndustry] = useState('commercial-offices')
  const visual = INDUSTRY_VISUALS[activeIndustry] ?? INDUSTRY_VISUALS['commercial-offices']

  return (
    <>
      <Seo
        title="Neo Acoustic & Interiors — Acoustic solutions, interior fit-outs and joinery in Nairobi"
        description="Nairobi design-and-build firm for room acoustics, soundproofing, interior fit-outs, custom joinery and construction, working since March 2009."
        path="/"
        image={heroImg}
        jsonLd={localBusiness}
      />

      {/* ---------- Hero: immersive architectural plate ---------- */}
      <section className="hero">
        <div className="hero-media" aria-hidden="true">
          <img src={heroImg} alt="" fetchPriority="high" />
        </div>

        <span className="hero-image-note">
          Illustrative architectural interior — the company publishes no project photography.
        </span>

        <span className="hero-caption vertical-caption" aria-hidden="true">
          Nairobi — building since {company.founded}
        </span>

        <div className="hero-inner">
          <div className="hero-eyebrow">
            <span>
              <span className="dot" aria-hidden="true" />
              Neo Acoustic &amp; Interiors / Nairobi
            </span>
          </div>

          <h1 className="editorial">
            Interiors, acoustics &amp; joinery.
          </h1>

          <div className="hero-bottom">
            <p className="hero-lede">
              Interior design, acoustic solutions and bespoke joinery, thoughtfully delivered by
              one Nairobi-based team.
            </p>
            <div className="hero-actions">
              <Link to="/projects" className="btn btn-signal">
                Explore our work
                <span className="btn-icon">
                  <ArrowUpRight size={17} aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Overlapping editorial statement ---------- */}
      <div className="hero-overlap">
        <div className="hero-overlap-card texture-stone">
          <div>
            <span className="mono-label">The studio</span>
            <p className="editorial editorial--statement statement" style={{ marginTop: 16 }}>
              Rooms shaped by light, material and <em>measured sound</em> — from first drawing to
              final test.
            </p>
          </div>
          <div className="hero-overlap-meta">
            <div>
              <span>Founded</span>
              <span>{company.founded}</span>
            </div>
            <div>
              <span>Base</span>
              <span>{company.address.area}, {company.address.city}</span>
            </div>
            <div>
              <span>Service lines</span>
              <span>04 — one accountable team</span>
            </div>
            <div>
              <span>Verification</span>
              <span>Sound tested before &amp; after</span>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- Services: image-led editorial rows ---------- */}
      <section className="section texture-stone">
        <div className="container">
          <SectionHead
            index="01"
            label="04 service lines"
            title="Four principal lines, one accountable team."
            action={
              <Link to="/services" className="link-arrow">
                Explore services
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            }
          >
            <p>
              Each line carries its own capabilities and its own verified references — follow any
              of them to the detail.
            </p>
          </SectionHead>

          <div className="service-rows">
            {services.map((service, index) => (
              <div key={service.slug} className="service-row service-row--media">
                <Link
                  to={`/services/${service.slug}`}
                  className="service-row-mobile-link"
                  aria-label={`View ${service.name}`}
                />
                <span className="service-row-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <Reveal className="service-row-media" delay={index * 0.05}>
                  <img src={service.image} alt={service.imageAlt} loading="lazy" />
                </Reveal>
                <div>
                  <h3>
                    <Link to={`/services/${service.slug}`} className="service-row-title">
                      {service.name}
                    </Link>
                  </h3>
                  <p>{service.short}</p>
                  <span className="service-row-material">{service.material}</span>
                </div>
                <div className="service-caps">
                  {service.capabilities.flatMap((group) => group.items).slice(0, 3).map((cap) => (
                    <span key={cap}>{cap}</span>
                  ))}
                </div>
                <span className="service-row-arrow">
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Selected projects: the journal composition ---------- */}
      <section className="section paper-2-band">
        <div className="container">
          <SectionHead
            index="02"
            label="Verified references"
            title="Offices, a church, a school and a hotel."
            action={
              <Link to="/projects" className="link-arrow">
                View all projects
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            }
          >
            <p>
              The projects the company publishes, with the scope exactly as it states it. Case
              studies name what was delivered — nothing more.
            </p>
          </SectionHead>

          <div className="journal-grid">
            {projects.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.06} as="article">
                <Link className={`card${i === 0 ? ' card--feature' : ''}`} to={`/projects/${p.slug}`}>
                  <div className="card__media">
                    <span className="card-index">{String(i + 1).padStart(2, '0')}</span>
                    <img src={p.gallery[0].src} alt={p.gallery[0].alt} loading="lazy" />
                  </div>
                  <div className="card__body">
                    <div className="card__meta">
                      <span>{p.category}</span>
                      <span>{p.location}</span>
                    </div>
                    <h3>{p.name}</h3>
                    <p>{p.services.join(' · ')}</p>
                    <div className="card__foot">
                      <span>Read the case</span>
                      <ArrowUpRight size={16} aria-hidden="true" className="card__link-arrow" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <p className="mono" style={{ marginTop: 'var(--spacing-5)', color: 'var(--muted-2)' }}>
            Project imagery is illustrative: the company publishes no project photography.
          </p>
        </div>
      </section>

      {/* ---------- Company introduction: expressive editorial split ---------- */}
      <section className="section">
        <div className="container">
          <div className="intro-editorial">
            <Reveal>
              <div>
                <span className="mono-label">The company</span>
                <h2 className="editorial editorial--statement statement">
                  One contract from the first drawing to the last panel.
                </h2>
                <p style={{ color: 'var(--muted)', maxWidth: '52ch', marginBottom: 14 }}>
                  Neo Acoustic and Interiors Ltd has worked from Nairobi since {company.founded}:
                  interior design and build, room acoustics and soundproofing, custom joinery and
                  construction under one roof.
                </p>
                <p style={{ color: 'var(--muted)', maxWidth: '52ch' }}>
                  The people specifying the work, cutting the joinery and installing the acoustic
                  treatment answer to the same company — and to the same site manager. When a room
                  stops sounding right, there is no argument about whose scope it is in.
                </p>
                <ul className="split-list">
                  <li>
                    <strong>Founded</strong>
                    <span>{company.founded}, {company.address.area}, {company.address.city}</span>
                  </li>
                  <li>
                    <strong>Joinery</strong>
                    <span>In-house woodwork factory with modern machinery</span>
                  </li>
                  <li>
                    <strong>Acoustics</strong>
                    <span>Rooms tested before and after every visit</span>
                  </li>
                  <li>
                    <strong>Works</strong>
                    <span>Operational buildings that keep trading during works</span>
                  </li>
                </ul>
                <p style={{ marginTop: 24 }}>
                  <Link to="/about" className="link-arrow">
                    About the company
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="intro-media">
                <span className="vertical-caption" aria-hidden="true">
                  Design to handover
                </span>
                <div className="frame">
                  <img src={introImg} alt="A designer marking up drawings at a workbench" loading="lazy" />
                </div>
                <div className="frame-secondary" aria-hidden="true">
                  <img src={introSecondary} alt="" loading="lazy" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Industries (dark band) ---------- */}
      <section className="industries-band texture-dark">
        <div className="container">
          <SectionHead index="03" label="Industries served" title="Rooms with different jobs to do.">
            <p>
              From head offices that stay open during fit-out to sanctuaries where speech shapes
              the room — each sector draws on a different part of the work.
            </p>
          </SectionHead>

          <div className="industry-layout">
            <div className="industry-rows">
              {industries.map((industry, index) => {
                const project = industry.project ? projectBySlug(industry.project) : undefined
                const content = (
                  <>
                    <span className="industry-index">{String(index + 1).padStart(2, '0')}</span>
                    <span className="industry-name">{industry.name}</span>
                    <span className="industry-note">{industry.projectNote}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </>
                )
                return project ? (
                  <Link
                    key={industry.key}
                    to={`/projects/${project.slug}`}
                    className={`industry-row${activeIndustry === industry.key ? ' is-active' : ''}`}
                    onMouseEnter={() => setActiveIndustry(industry.key)}
                    onFocus={() => setActiveIndustry(industry.key)}
                  >
                    {content}
                  </Link>
                ) : (
                  <div
                    key={industry.key}
                    className={`industry-row${activeIndustry === industry.key ? ' is-active' : ''}`}
                    onMouseEnter={() => setActiveIndustry(industry.key)}
                  >
                    {content}
                  </div>
                )
              })}
            </div>

            <div className="industry-visual" aria-hidden="true">
              {Object.entries(INDUSTRY_VISUALS).map(([key, v]) => (
                <img key={key} src={v.src} alt="" className={key === activeIndustry ? 'is-active' : ''} loading="lazy" />
              ))}
              <div className="industry-visual-caption">
                {visual.caption}
                <span>{visual.note}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Why Neo (verified differentiators) ---------- */}
      <section className="section texture-stone">
        <div className="container">
          <SectionHead index="04" label="Why Neo" title="What you can verify, before you commit.">
            <p>
              No awards wall, no invented statistics. These are capabilities and working practices
              stated on the company’s own record.
            </p>
          </SectionHead>

          <div className="value-grid value-grid--editorial">
            {differentiators.map((d, i) => (
              <div key={d.title} className="value-cell">
                <span className="value-num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3>{d.title}</h3>
                <p>{d.line}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- How we work ---------- */}
      <section className="section paper-2-band">
        <div className="container">
          <SectionHead
            label="The process"
            title="The five stages, in order, every time."
            action={
              <Link to="/how-we-work" className="link-arrow">
                The full process
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            }
          >
            <p>
              Consultation to completion test — the same documented stages run every project,
              whatever the line.
            </p>
          </SectionHead>
          <ol className="steps">
            {process.map((s) => (
              <li key={s.step}>
                <h3>{s.title}</h3>
                <p>{s.line}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- CTA band ---------- */}
      <section className="cta-band texture-dark">
        <div className="container cta-inner">
          <div>
            <span className="mono-label">Next step</span>
            <h2 style={{ marginTop: 18 }}>
              Begin with a site visit and a <em>measured brief</em>.
            </h2>
          </div>
          <div className="cta-side">
            <p>
              Tell us the space and the problem. We visit, test, and send a costed plan you
              approve before anything is bought or built.
            </p>
            <div className="cta-actions">
              <Link to="/brief" className="btn btn-signal">
                Discuss your project
                <span className="btn-icon">
                  <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </Link>
              <a href={company.phoneHref} className="btn btn-ghost-light">
                <span className="btn-icon">
                  <Phone size={15} aria-hidden="true" />
                </span>
                {company.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Insights ---------- */}
      <section className="section">
        <div className="container">
          <SectionHead
            label="Insights"
            title="Plain explanations before you spend."
            action={
              <Link to="/insights" className="link-arrow">
                All articles
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            }
          >
            <p>
              How soundproofing, absorption and fit-out decisions are actually made — written for
              clients, not for other contractors.
            </p>
          </SectionHead>
          <div className="card-grid">
            {articles.map((a, i) => (
              <Reveal key={a.slug} delay={i * 0.06} as="article">
                <Link className="card card--serif" to={`/insights/${a.slug}`}>
                  <div className="card__body">
                    <div className="card__meta">
                      <span>{a.topic}</span>
                      <span>{a.minutes} min</span>
                    </div>
                    <h3>{a.title}</h3>
                    <p>{a.dek}</p>
                    <div className="card__foot">
                      <span>Read the article</span>
                      <ArrowUpRight size={16} aria-hidden="true" className="card__link-arrow" />
                    </div>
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