// Code snippets for every version. Used by click-to-copy on the flags and by the quickstart,
// so both always show the flag, orientation and label currently selected.
import {
  flagColours,
  overlayLayers,
  repeatCount,
  resolvePattern,
  startAngle,
  stripeStops,
  type CustomFlag,
  type CustomFlagSpec,
  type FlagName,
  type Orientation,
  type Pattern,
} from '@prideflag/core'

export type Version = 'vue' | 'react' | 'preact' | 'solid' | 'svelte' | 'angular' | 'element' | 'css'

export interface SnippetInput {
  flag: FlagName | CustomFlag
  orientation?: Orientation
  label?: string
  pattern?: Pattern
  mirror?: boolean
  repeat?: number
  start?: number
  /** For a custom flag with an overlay: the source of the overlay object, shown in copied code. */
  overlaySource?: string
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

const list = (colours: readonly string[]) => `[${colours.map((c) => `'${c}'`).join(', ')}]`

/**
 * Source for a custom flag with an overlay, as copied: the overlay is written as the `shapes`
 * calls that built it (overlaySource), so the copied code stays readable.
 */
function specSource(flag: CustomFlagSpec, overlaySource: string) {
  return `{ stripes: ${list(flag.stripes)}, overlay: ${overlaySource} }`
}

const isSpec = (flag: SnippetInput['flag']): flag is CustomFlagSpec =>
  typeof flag === 'object' && flag !== null && !Array.isArray(flag)

/** The flag attribute in each framework's syntax. A custom flag is an array, or a comma list in HTML. */
function flagAttr(version: Version, flag: FlagName | CustomFlag) {
  if (isSpec(flag)) {
    if (version === 'element') return ` flag='${JSON.stringify(flag)}'`
    if (version === 'vue') return ' :flag="flag"'
    if (version === 'angular') return ' [flag]="flag"'
    return ' flag={flag}'
  }
  if (!Array.isArray(flag)) return attr('flag', flag as string)
  switch (version) {
    case 'vue':
      return ` :flag="${list(flag)}"`
    case 'angular':
      return ` [flag]="${list(flag)}"`
    case 'element':
      return attr('flag', flag.join(', '))
    default:
      return ` flag={${list(flag)}}`
  }
}

/** A number prop in each framework's syntax. */
function numberAttr(version: Version, name: string, value: number) {
  if (version === 'vue') return ` :${name}="${value}"`
  if (version === 'angular' || version === 'element') return ` ${name}="${value}"`
  return ` ${name}={${value}}`
}

/** The attributes every component version takes, without defaults. */
function props(version: Version, { flag, orientation, label, pattern, mirror, repeat, start }: SnippetInput) {
  const drawn = resolvePattern(flag, pattern)
  const times = repeatCount(repeat)
  const degrees = startAngle(start)
  return (
    flagAttr(version, flag) +
    (orientation === 'vertical' ? attr('orientation', 'vertical') : '') +
    (drawn === 'stripes' ? '' : attr('pattern', drawn)) +
    (drawn === 'conic' && degrees ? numberAttr(version, 'start', degrees) : '') +
    (mirror ? ' mirror' : '') +
    (times > 1 ? numberAttr(version, 'repeat', times) : '') +
    attr('label', label)
  )
}

/**
 * The custom properties the CSS-only version sets inline: a custom flag's stops and overlay, the
 * colours when they repeat, and where a conic flag starts.
 */
export function cssVars(input: Omit<SnippetInput, 'label'>): [string, string][] {
  const { flag, orientation, mirror } = input
  const vars: [string, string][] = []
  const times = repeatCount(input.repeat)
  const stripes = isSpec(flag) ? flag.stripes : Array.isArray(flag) ? flag : undefined
  if (times > 1) vars.push(['--prideflag-colours', flagColours(flag, { mirror, repeat: times }) ?? ''])
  else if (stripes) {
    vars.push(['--prideflag-stops', stripeStops(stripes) ?? ''])
    if (mirror) vars.push(['--prideflag-stops-mirror', stripeStops(stripes, { mirror: true }) ?? ''])
  }
  if (isSpec(flag)) {
    const layers = overlayLayers(flag.overlay, orientation).join(', ')
    if (layers) vars.push(['--prideflag-overlay', layers])
  }
  const degrees = startAngle(input.start)
  if (resolvePattern(flag, input.pattern) === 'conic' && degrees) vars.push(['--prideflag-start', `${degrees}deg`])
  return vars
}

/** One element, as copied when a flag is clicked. A flag with an overlay also gets its definition. */
export function tag(version: Version, input: SnippetInput, cls = 'h-5'): string {
  const p = props(version, input)
  const pkg = versions.find((v) => v.id === version)!.pkg
  const spec = isSpec(input.flag) ? specSource(input.flag, input.overlaySource ?? '{}') : ''
  const define = spec ? `// import { shapes } from '${pkg}'
const flag = ${spec}

` : ''
  switch (version) {
    case 'vue':
    case 'preact':
    case 'solid':
    case 'svelte':
      return `${define}<Prideflag class="${cls}"${p} />`
    case 'react':
      return `${define}<Prideflag className="${cls}"${p} />`
    case 'angular':
      return `${spec ? `// in the component class, with shapes imported from '${pkg}'
flag = ${spec}

` : ''}<prideflag class="${cls}"${p}></prideflag>`
    case 'element':
      return `<pride-flag class="${cls}"${p}></pride-flag>`
    case 'css': {
      const drawn = resolvePattern(input.flag, input.pattern)
      const look =
        (input.orientation === 'vertical' ? attr('data-orientation', 'vertical') : '') +
        (drawn === 'stripes' ? '' : attr('data-pattern', drawn)) +
        (input.mirror ? ' data-mirror' : '')
      const vars = cssVars(input)
      const style = vars.length ? ` style="${vars.map(([name, value]) => `${name}: ${value}`).join('; ')}"` : ''
      const aria = input.label ? ` role="img"${attr('aria-label', input.label)}` : ' aria-hidden="true"'
      const flag = attr('data-flag', typeof input.flag === 'string' ? input.flag : 'custom')
      return `<div class="prideflag ${cls}"${flag}${look}${style}${aria}></div>`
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
