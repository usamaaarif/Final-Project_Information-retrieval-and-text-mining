import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      usePolling: true,
      interval: 2000,
      ignored: ['**/vite.config.js', '**/package.json'],
    },
  },
  resolve: {
    preserveSymlinks: true,
  },
})
