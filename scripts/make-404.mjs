/* GitHub Pages serves dist/404.html for any path without a matching file,
   which is its only SPA history fallback. Copying the app shell to 404.html
   lets React Router boot on deep links and refreshes (the basename strips
   /neo-acoustic, the matching route renders); unknown routes still hit the
   catch-all "*" route and show the custom NotFound page. */
import { copyFileSync, existsSync } from 'node:fs'

if (!existsSync('dist/index.html')) {
  console.error('make-404: dist/index.html not found — run vite build first.')
  process.exit(1)
}

copyFileSync('dist/index.html', 'dist/404.html')
console.log('make-404: dist/404.html created (GitHub Pages SPA fallback).')
