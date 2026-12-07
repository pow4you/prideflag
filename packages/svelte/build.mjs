// Svelte libraries ship .svelte source for the app to compile. This puts the component next to a
// bundled copy of core, so the package works on its own.
import { copyFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { build } from 'vite'

const here = (path) => fileURLToPath(new URL(path, import.meta.url))

await build({
  configFile: false,
  logLevel: 'warn',
  build: {
    outDir: here('./dist'),
    emptyOutDir: true,
    minify: false,
    lib: { entry: here('../core/src/index.ts'), formats: ['es'], fileName: () => 'core.js' },
  },
})

for (const file of ['Prideflag.svelte', 'Prideflag.svelte.d.ts', 'index.js', 'index.d.ts']) {
  copyFileSync(here(`./src/${file}`), here(`./dist/${file}`))
}
writeFileSync(here('./dist/core.d.ts'), "export * from './types/core/src/index'\n")
