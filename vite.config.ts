import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        introPreview: 'intro-preview.html',
      },
    },
  },
  server: {
    host: '0.0.0.0',
  },
})
