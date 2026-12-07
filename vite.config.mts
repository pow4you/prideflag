import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import { buildCss } from './src/css'

// Writes the CSS-only version, dist/prideflag.css, from the same flag table.
function prideflagCss(): Plugin {
  return {
    name: 'prideflag-css',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'prideflag.css', source: buildCss() })
    },
  }
}

// Library build: dist/prideflag.mjs, with vue left as a peer dependency.
export default defineConfig({
  plugins: [vue(), prideflagCss()],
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
