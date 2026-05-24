import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/wp-content/themes/prisma-theme-v17/dist/',
  build: {
    rollupOptions: {
      output: {
        format: 'iife',
        entryFileNames: 'assets/prisma-bundle.js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: 'assets/[name].[ext]',
      }
    }
  }
})


