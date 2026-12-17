import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves the site from /NovaWatch/ (set by the deploy workflow).
  // Firebase Hosting and local development stay at /.
  base: process.env.BASE_PATH || '/',
  plugins: [vue(), tailwindcss()],
})
