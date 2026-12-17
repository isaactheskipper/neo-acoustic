import { lazy, Suspense, useEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { LoadingScreen } from './components/LoadingScreen'

/* Route-level code splitting keeps the first screen light; every route is also a
   real URL that survives refresh (BrowserRouter + the dev/preview server fallback). */
const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const ServicesOverview = lazy(() => import('./pages/ServicesOverview'))
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'))
const Projects = lazy(() => import('./pages/Projects'))
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))
const Industries = lazy(() => import('./pages/Industries'))
const HowWeWork = lazy(() => import('./pages/HowWeWork'))
const Insights = lazy(() => import('./pages/Insights'))
const ArticleDetail = lazy(() => import('./pages/ArticleDetail'))
const Contact = lazy(() => import('./pages/Contact'))
const BriefBuilder = lazy(() => import('./pages/BriefBuilder'))
const Studio = lazy(() => import('./pages/Studio'))
const CompanyProfile = lazy(() => import('./pages/CompanyProfile'))
const AcousticGuide = lazy(() => import('./pages/AcousticGuide'))
const NotFound = lazy(() => import('./pages/NotFound'))

function RouteEffects() {
  const { pathname } = useLocation()
  const main = useRef<HTMLElement | null>(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    // move focus to the main region after navigation (WCAG focus-on-route-change)
    const t = window.setTimeout(() => main.current?.focus({ preventScroll: true }), 0)
    return () => window.clearTimeout(t)
  }, [pathname])

  return (
    <main id="main" ref={main} tabIndex={-1} style={{ outline: 'none' }}>
      <Suspense
        fallback={
          <div className="container section" aria-busy="true">
            <p className="muted">Loading…</p>
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<ServicesOverview />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/how-we-work" element={<HowWeWork />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/insights/:slug" element={<ArticleDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/brief" element={<BriefBuilder />} />
          <Route path="/studio" element={<Studio />} />
          <Route path="/company" element={<CompanyProfile />} />
          <Route path="/acoustic-guide" element={<AcousticGuide />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </main>
  )
}

export default function App() {
  return (
    <>
      <LoadingScreen />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <RouteEffects />
      <Footer />
    </>
  )
}