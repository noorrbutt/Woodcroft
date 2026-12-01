import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
  server: {
    port: 5173,
    proxy: {
      // Same-origin in dev, so the API client never needs a base URL and
      // cookies/headers behave the way they will in production.
      '/api': { target: 'http://127.0.0.1:8000', changeOrigin: true },
      '/media': { target: 'http://127.0.0.1:8000', changeOrigin: true },
    },
  },
  build: {
    assetsInlineLimit: (filePath) =>
      /\.(woff2?|ttf|otf)$/i.test(filePath) ? false : undefined,
    rollupOptions: {
      output: {
        manualChunks: {
          // Admin pulls in the charting library the storefront never needs.
          charts: ['recharts'],
        },
      },
    },
  },
})
