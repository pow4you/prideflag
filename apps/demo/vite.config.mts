import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { svelte } from '@sveltejs/vite-plugin-svelte'

// Uses the built packages (dist/), so run `pnpm build` at the root first; `pnpm dev` there does both.
export default defineConfig({
  plugins: [
    vue({ template: { compilerOptions: { isCustomElement: (tag) => tag === 'pride-flag' } } }),
    svelte(),
  ],
  server: { port: 5180, strictPort: true },
  build: { outDir: fileURLToPath(new URL('../../dist-demo', import.meta.url)), emptyOutDir: true },
})
