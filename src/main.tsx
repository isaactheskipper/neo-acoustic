import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

/* Fonts (General Sans + Instrument Sans) are self-hosted from /public/fonts,
   declared in styles/base.css — the same pairing verified in the reference. */
import './styles/tokens.css'
import './styles/base.css'
import './styles/components.css'
import './styles/forms.css'
import './styles/editorial.css'
import './styles/print.css'

import App from './App'

/* GitHub Pages SPA fallback.
   When a deep link (e.g. /neo-acoustic/projects) is refreshed, GitHub Pages
   serves 404.html which redirects to index.html?__gh_path=/neo-acoustic/projects.
   We read that parameter here, synchronously replace the history entry so the
   address bar shows the real route, then let BrowserRouter render it. */
(function () {
  const params = new URLSearchParams(window.location.search)
  const ghPath = params.get('__gh_path')
  if (ghPath) {
    window.history.replaceState({}, '', ghPath)
    // Strip the query param from the URL without adding a history entry.
    const clean = window.location.origin + window.location.pathname + window.location.hash
    window.history.replaceState({}, '', clean)
  }
})()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
