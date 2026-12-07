import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

// dist/index.mjs with core bundled in and the framework left as a peer dependency.
export default defineConfig({
  build: {
    lib: {
      entry: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
      formats: ['es'],
      fileName: () => 'index.mjs',
    },
    rollupOptions: { external: ['react', 'react/jsx-runtime'] },
    minify: false,
  },
})
