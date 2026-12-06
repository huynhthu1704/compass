import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import pkg from './package.json' with { type: 'json' }

// base './' so the build works on GitHub Pages under /<repo>/
export default defineConfig({
  base: './',
  plugins: [react()],
  // F-022 REQ-111: the version line shows package.json's version (src/releases.ts)
  define: { __APP_VERSION__: JSON.stringify(pkg.version) },
})
