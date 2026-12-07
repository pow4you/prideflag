import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const demo = (file: string) => fileURLToPath(new URL(`./demo/${file}`, import.meta.url))

// Demo pages in demo/, served with `pnpm dev`.
export default defineConfig({
  root: demo(''),
  plugins: [vue()],
  server: { port: 5180, strictPort: true },
  build: {
    outDir: fileURLToPath(new URL('./demo-dist', import.meta.url)),
    emptyOutDir: true,
    rollupOptions: { input: [demo('index.html'), demo('css-only.html')] },
  },
})
