import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Library build: dist/prideflag.mjs, with vue left as a peer dependency.
export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
      formats: ['es'],
      fileName: () => 'prideflag.mjs',
    },
    rollupOptions: {
      external: ['vue'],
    },
    minify: false,
  },
})
