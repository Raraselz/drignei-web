import { copyFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serves 404.html for unknown paths, so a copy of index.html
// makes direct links and refreshes on /bouncegame work
const githubPagesFallback = {
  name: 'github-pages-fallback',
  apply: 'build',
  writeBundle({ dir }) {
    copyFileSync(join(dir, 'index.html'), join(dir, '404.html'))
  },
}

// https://vite.dev/config/
export default defineConfig({
  // Use a relative base so built files work when served from GitHub Pages
  base: '/drignei-web',
  build: {
    outDir: 'docs',
  },
  plugins: [react(), tailwindcss(), githubPagesFallback],
})
