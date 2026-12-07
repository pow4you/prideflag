import { defineWorkspace } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import { svelte } from '@sveltejs/vite-plugin-svelte'

const plugins = () => [vue(), svelte({ compilerOptions: { css: 'injected' } })]

export default defineWorkspace([
  {
    // Shared behaviour spec against each wrapper's source, in a simulated browser.
    plugins: plugins(),
    resolve: { conditions: ['browser'] },
    test: {
      name: 'dom',
      environment: 'happy-dom',
      include: ['test/**/*.test.ts'],
      exclude: ['test/dist.test.ts'],
      // Bundle these so the browser build of each framework is used, not its server build.
      server: { deps: { inline: [/solid-js/, /svelte/] } },
    },
  },
  {
    // Angular, against its built dist/, with the Angular toolchain from packages/angular.
    test: {
      name: 'angular',
      environment: 'happy-dom',
      include: ['packages/angular/test/**/*.test.ts'],
    },
  },
  {
    // The built dist/ of each package, loaded on the server as an app would.
    plugins: plugins(),
    test: { name: 'ssr', environment: 'node', include: ['test/dist.test.ts'] },
  },
])
