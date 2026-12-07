import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const src = (file: string) => fileURLToPath(new URL(`./src/${file}`, import.meta.url))

// dist/index.mjs (class and definePrideflag) and dist/define.mjs (registers <pride-flag>).
export default defineConfig({
  build: {
    lib: {
      entry: { index: src('index.ts'), define: src('define.ts') },
      formats: ['es'],
      fileName: (_format, name) => `${name}.mjs`,
    },
    rollupOptions: { output: { chunkFileNames: '[name].mjs' } },
    minify: false,
  },
})
