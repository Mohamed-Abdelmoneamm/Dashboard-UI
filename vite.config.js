import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'

const pages = [
  'index.html',
  'settings.html',
  'profile.html',
  'projects.html',
  'courses.html',
  'friends.html',
  'files.html',
  'plans.html',
]

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  build: {
    rollupOptions: {
      input: Object.fromEntries(
        pages.map((page) => [page.replace('.html', ''), fileURLToPath(new URL(page, import.meta.url))]),
      ),
    },
  },
})
