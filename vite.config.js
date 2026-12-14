import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const page = (path) => fileURLToPath(new URL(path, import.meta.url))

// Locally, /p/<client> opens the proposal page. vercel.json does this in production.
const proposalRoute = {
  name: 'proposal-route',
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      if (/^\/(p(\/[\w-]*)?|proposal)\/?(\?.*)?$/.test(req.url ?? '')) req.url = '/p/index.html'
      next()
    })
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), proposalRoute],
  build: {
    rollupOptions: {
      input: { main: page('./index.html'), proposal: page('./p/index.html') },
    },
  },
})
