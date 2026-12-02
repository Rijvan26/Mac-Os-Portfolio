import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: ['babel-plugin-react-compiler'],
      },
    }),
  ],
  build: {
    chunkSizeWarningLimit: 950,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (id.includes('/three/')) return 'three-vendor'
          if (
            id.includes('/react-syntax-highlighter/') ||
            id.includes('/refractor/') ||
            id.includes('/highlight.js/')
          ) {
            return 'syntax-vendor'
          }
          if (id.includes('/gsap/')) return 'gsap-vendor'
          return undefined
        },
      },
    },
  },
})
