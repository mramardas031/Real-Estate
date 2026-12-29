import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Listen on the local network so phones on the same Wi-Fi can open the site
  server: { host: true },
  // One stylesheet for every page, so the order of the rules never depends on which page
  // was opened first
  build: { cssCodeSplit: false },
})
