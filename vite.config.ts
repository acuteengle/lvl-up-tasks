import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages: relative URLs so assets load from /repo/ or a custom domain.
  base: './',
  build: {
    outDir: 'docs',
  },
})
