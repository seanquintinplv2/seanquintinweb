import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    entries: ['intro-preview.html'],
    include: ['react', 'react-dom/client'],
    noDiscovery: true,
  },
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        introPreview: 'intro-preview.html',
      },
    },
  },
})
