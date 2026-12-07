import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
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

export default defineConfig({
  plugins: [prideflagCss()],
  build: {
    lib: {
      entry: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
      formats: ['es'],
      fileName: () => 'index.mjs',
    },
    minify: false,
  },
})
