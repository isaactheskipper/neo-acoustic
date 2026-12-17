import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages deploys at https://isaactheskipper.github.io/neo-acoustic/,
// so the build base must be /neo-acoustic/ in CI. Locally it defaults to '/'.
const base = process.env.VITE_BASE ?? '/'

export default defineConfig({
  plugins: [react()],
  base,
})
