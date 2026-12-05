import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// `base: './'` makes every asset path relative, so the build works on any
// GitHub Pages URL (user site or /<repo>/ project site) without changes.
// Routing uses HashRouter for the same reason: no server-side rewrites needed.
export default defineConfig({
  base: './',
  plugins: [react()],
})
