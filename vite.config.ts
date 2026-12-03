import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss()
  ],
  resolve: {
    alias: {
      "@i18n": path.resolve(import.meta.dirname, 'i18n'),
      "@": path.resolve(import.meta.dirname, './src'),
    }
  },
  server: {
    allowedHosts: ['.ngrok-free.app'],
  },
  build: {
    rolldownOptions: {
      output: {
        // Code splitting via Rolldown `codeSplitting` (replaces deprecated `advancedChunks`).
        // Each group matches modules by path pattern; `priority` decides which group wins first.
        codeSplitting: {
          groups: [
            {
              name: 'vendor/@react',
              test: /node_modules[\\/](react|react-dom|react-router)[\\/]/,
              priority: 30
            },
            {
              name: 'vendor/@lucide-icons',
              test: /node_modules[\\/]lucide-react[\\/]/,
              priority: 25
            },
            {
              name: 'vendor/@framer-motion',
              test: /node_modules[\\/]framer-motion[\\/]/,
              priority: 20
            },
            {
              name: 'vendor/@motion',
              test: /node_modules[\\/]motion[\\/]/,
              priority: 20
            },
            {
              name: 'vendor/@axios',
              test: /node_modules[\\/](axios|zod)[\\/]/,
              priority: 20
            }
          ]
        }
      }
    }
  }
})