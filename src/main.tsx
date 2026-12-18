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
import { ThemeProvider } from './components/ThemeProvider'

/* The basename keeps route matching and generated links correct both in dev
   (BASE_URL '/') and in the GitHub Pages build (BASE_URL '/neo-acoustic/',
   set via VITE_BASE in CI). */
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)