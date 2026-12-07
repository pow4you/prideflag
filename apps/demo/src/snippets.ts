// Code snippets for every version. Used by click-to-copy on the flags and by the quickstart,
// so both always show the flag, orientation and label currently selected.
import type { FlagName, Orientation } from '@prideflag/core'

export type Version = 'vue' | 'react' | 'preact' | 'solid' | 'svelte' | 'angular' | 'element' | 'css'

export interface SnippetInput {
  flag: FlagName
  orientation?: Orientation
  label?: string
}

export interface Snippet {
  /** Shown above the code, e.g. a file name. */
  title: string
  /** Language tag, shown next to the title. */
  lang: 'sh' | 'vue' | 'tsx' | 'ts' | 'svelte' | 'html'
  code: string
}

export const versions: { id: Version; name: string; pkg: string }[] = [
  { id: 'vue', name: 'Vue', pkg: '@prideflag/vue' },
  { id: 'react', name: 'React', pkg: '@prideflag/react' },
  { id: 'preact', name: 'Preact', pkg: '@prideflag/preact' },
  { id: 'solid', name: 'Solid', pkg: '@prideflag/solid' },
  { id: 'svelte', name: 'Svelte', pkg: '@prideflag/svelte' },
  { id: 'angular', name: 'Angular', pkg: '@prideflag/angular' },
  { id: 'element', name: 'Web component', pkg: '@prideflag/element' },
  { id: 'css', name: 'CSS only', pkg: '@prideflag/core' },
]

const attr = (name: string, value?: string) => (value ? ` ${name}="${value}"` : '')

/** The attributes every component version takes, without defaults. */
function props({ flag, orientation, label }: SnippetInput) {
  return attr('flag', flag) + (orientation === 'vertical' ? attr('orientation', 'vertical') : '') + attr('label', label)
}

/** One element, as copied when a flag is clicked. */
export function tag(version: Version, input: SnippetInput, cls = 'h-5'): string {
  const p = props(input)
  switch (version) {
    case 'vue':
    case 'preact':
    case 'solid':
    case 'svelte':
      return `<Prideflag class="${cls}"${p} />`
    case 'react':
      return `<Prideflag className="${cls}"${p} />`
    case 'angular':
      return `<prideflag class="${cls}"${p}></prideflag>`
    case 'element':
      return `<pride-flag class="${cls}"${p}></pride-flag>`
    case 'css': {
      const orientation = input.orientation === 'vertical' ? attr('data-orientation', 'vertical') : ''
      const aria = input.label ? ` role="img"${attr('aria-label', input.label)}` : ' aria-hidden="true"'
      return `<div class="prideflag ${cls}"${attr('data-flag', input.flag)}${orientation}${aria}></div>`
    }
  }
}

const install = (pkg: string): Snippet => ({
  title: 'Install',
  lang: 'sh',
  code: `pnpm add file:../prideflag/packages/${pkg.replace('@prideflag/', '')}`,
})

/** Install, set up and use one version: the quickstart for that tab. */
export function quickstart(version: Version, input: SnippetInput): Snippet[] {
  const pkg = versions.find((v) => v.id === version)!.pkg
  const use = tag(version, input)
  switch (version) {
    case 'vue':
      return [
        install(pkg),
        {
          title: 'App.vue',
          lang: 'vue',
          code: `<script setup lang="ts">\nimport { Prideflag } from '${pkg}'\n</script>\n\n<template>\n  ${use}\n</template>`,
        },
        {
          title: 'plugins/prideflag.ts (Nuxt, optional: registers <Prideflag> everywhere)',
          lang: 'ts',
          code: `import { PrideflagPlugin } from '${pkg}'\n\nexport default defineNuxtPlugin((nuxtApp) => {\n  nuxtApp.vueApp.use(PrideflagPlugin)\n})`,
        },
      ]
    case 'react':
    case 'preact':
    case 'solid':
      return [
        install(pkg),
        {
          title: 'App.tsx',
          lang: 'tsx',
          code: `import { Prideflag } from '${pkg}'\n\nexport function App() {\n  return ${use}\n}`,
        },
      ]
    case 'svelte':
      return [
        install(pkg),
        {
          title: 'App.svelte',
          lang: 'svelte',
          code: `<script lang="ts">\n  import { Prideflag } from '${pkg}'\n</script>\n\n${use}`,
        },
      ]
    case 'angular':
      return [
        install(pkg),
        {
          title: 'pronouns.ts',
          lang: 'ts',
          code: `import { Component } from '@angular/core'\nimport { Prideflag } from '${pkg}'\n\n@Component({\n  selector: 'app-pronouns',\n  imports: [Prideflag],\n  template: \`${use}\`,\n})\nexport class Pronouns {}`,
        },
      ]
    case 'element':
      return [
        install(pkg),
        {
          title: 'main.ts (with a bundler)',
          lang: 'ts',
          code: `import '${pkg}/define' // registers <pride-flag>`,
        },
        {
          title: 'index.html',
          lang: 'html',
          code: `<!-- Without a bundler, load the module directly instead of main.ts -->\n<script type="module" src="node_modules/${pkg}/dist/define.mjs"></script>\n\n${use}`,
        },
      ]
    case 'css':
      return [
        install(pkg),
        {
          title: 'index.html',
          lang: 'html',
          code: `<link rel="stylesheet" href="node_modules/${pkg}/dist/prideflag.css" />\n\n${use}`,
        },
        {
          title: 'main.ts (with a bundler, instead of the <link>)',
          lang: 'ts',
          code: `import '${pkg}/prideflag.css'`,
        },
      ]
  }
}
