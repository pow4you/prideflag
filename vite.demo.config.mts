import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Demo page in demo/, served with `pnpm dev`.
export default defineConfig({
  root: fileURLToPath(new URL('./demo', import.meta.url)),
  plugins: [vue()],
  server: { port: 5180, strictPort: true },
  build: { outDir: fileURLToPath(new URL('./demo-dist', import.meta.url)), emptyOutDir: true },
})
