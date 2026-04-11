import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // From claude.ai
  // root: path.resolve('./topend'),
  // From https://github.com/MrBin99/django-vite
  base: "/static/",
  build: {
    manifest: "manifest.json",
    outDir: path.resolve("../assets"),
    rollupOptions: {
      input: {
        main: './src/main.jsx'
      }
    }
  }
})
