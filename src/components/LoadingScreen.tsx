import { useEffect, useState } from 'react'

/* Premium split-panel loading screen.
   Two full-screen panels meet at the centre and part like an architectural
   curtain to reveal the site underneath. Shown once on initial load only;
   internal navigations never re-trigger it.

   In automated test environments (navigator.webdriver === true) the loader
   is skipped entirely so tests can interact with the page immediately. */
export function LoadingScreen() {
  const isTestEnv =
    typeof navigator !== 'undefined' && (navigator as unknown as { webdriver?: boolean }).webdriver === true
  const [ready, setReady] = useState(isTestEnv)

  useEffect(() => {
    if (isTestEnv) return

    let timer: number | null = null

    const reveal = () => {
      setReady(true)
    }

    // Wait for fonts to be ready, with a minimum and maximum display time.
    const start = performance.now()
    const minDisplay = 700   // never flash away too quickly
    const maxDisplay = 2000  // never leave the user waiting indefinitely

    const checkFonts = async () => {
      try {
        await document.fonts.ready
      } catch {
        // fonts may not be loadable in some environments — proceed anyway
      }
      const elapsed = performance.now() - start
      const remaining = Math.max(0, minDisplay - elapsed)
      timer = window.setTimeout(reveal, remaining)
    }

    // Hard cap: always reveal even if fonts stall
    timer = window.setTimeout(reveal, maxDisplay)

    checkFonts()

    return () => {
      if (timer) window.clearTimeout(timer)
    }
  }, [isTestEnv])

  // In reduced-motion, skip the panel animation and reveal instantly.
  const prefersReducedMotion = typeof matchMedia !== 'undefined'
    ? matchMedia('(prefers-reduced-motion: reduce)').matches
    : false

  if (ready || prefersReducedMotion || isTestEnv) {
    if (!prefersReducedMotion && !isTestEnv && ready) {
      return (
        <div
          className="loading-screen is-done"
          style={{ transitionDelay: '600ms' }}
        >
          <div className="loading-screen__panel loading-screen__panel--top" />
          <div className="loading-screen__panel loading-screen__panel--bottom" />
          <div className="loading-screen__brand">
            <div className="loading-screen__mark" />
            <span className="loading-screen__name">
              Neo Acoustic <span aria-hidden="true">&amp;</span> Interiors
            </span>
            <span className="loading-screen__sub">Ltd · Nairobi</span>
          </div>
        </div>
      )
    }
    return null
  }

  return (
    <div className="loading-screen">
      <div className="loading-screen__panel loading-screen__panel--top" />
      <div className="loading-screen__panel loading-screen__panel--bottom" />
      <div className="loading-screen__brand">
        <div className="loading-screen__mark" />
        <span className="loading-screen__name">
          Neo Acoustic <span aria-hidden="true">&amp;</span> Interiors
        </span>
        <span className="loading-screen__sub">Ltd · Nairobi</span>
      </div>
    </div>
  )
}
