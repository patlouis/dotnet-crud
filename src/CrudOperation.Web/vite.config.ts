import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Forward /api requests to the ASP.NET Core API, so the browser only talks to one address (no CORS needed).
    proxy: {
      '/api': 'http://localhost:5139',
    },
  },
})
