# prideflag

Pride flags drawn as CSS `linear-gradient` stripes, for every major framework. No images or icon fonts, and no global class names. The parent sets the size.

The demo (`pnpm dev`) shows every version side by side. It has the same quickstart with a copy button on each snippet, and clicking any flag copies its code.

## Quickstart

Every package installs from a local checkout. `dist/` is committed and core is bundled into each wrapper, so nothing is built on install. pnpm copies the package, so re-run the install after rebuilding.

- [Vue / Nuxt](#vue--nuxt)
- [React / Next.js](#react--nextjs)
- [Preact](#preact)
- [Solid](#solid)
- [Svelte / SvelteKit](#svelte--sveltekit)
- [Angular](#angular)
- [Web component (plain HTML, Lit, anything)](#web-component)
- [CSS only (no JavaScript)](#css-only)

Every example uses `class="h-5"` for the height; any class or style that sets a height works.

### Vue / Nuxt

Install · `sh`

```sh
pnpm add file:../prideflag/packages/vue
```

`App.vue` · `vue`

```vue
<script setup lang="ts">
import { Prideflag } from '@prideflag/vue'
</script>

<template>
  <Prideflag class="h-5" flag="lesbian" />
  <Prideflag class="h-24 w-40" flag="trans" orientation="vertical" label="Trans flag" />
</template>
```

`plugins/prideflag.ts` · `ts` (Nuxt, optional: registers `<Prideflag>` everywhere; in plain Vue, `app.use(PrideflagPlugin)`)

```ts
import { PrideflagPlugin } from '@prideflag/vue'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(PrideflagPlugin)
})
```

Vue 3.3+. Renders `<div class="prideflag" data-flag="…" data-orientation="…">` with the gradient as an inline style, and works with SSR.

### React / Next.js

Install · `sh`

```sh
pnpm add file:../prideflag/packages/react
```

`App.tsx` · `tsx`

```tsx
import { Prideflag } from '@prideflag/react'

export function App() {
  return <Prideflag className="h-5" flag="lesbian" orientation="vertical" label="Lesbian flag" />
}
```

React 18+. Other `div` props (`style`, `id`, event handlers, `aria-*`) are passed through. It uses no hooks, so it also works as a Server Component. Refs are passed through on React 19, not on 18.

### Preact

Install · `sh`

```sh
pnpm add file:../prideflag/packages/preact
```

`App.tsx` · `tsx`

```tsx
import { Prideflag } from '@prideflag/preact'

export function App() {
  return <Prideflag class="h-5" flag="lesbian" />
}
```

Preact 10. `class` and `className` both work.

### Solid

Install · `sh`

```sh
pnpm add file:../prideflag/packages/solid
```

`App.tsx` · `tsx`

```tsx
import { Prideflag } from '@prideflag/solid'

export function App() {
  return <Prideflag class="h-5" flag="lesbian" orientation="vertical" />
}
```

Solid 1.8+. The published code is plain JavaScript (built on `Dynamic`), so it needs no Solid compiler step and renders on the server (SolidStart).

### Svelte / SvelteKit

Install · `sh`

```sh
pnpm add file:../prideflag/packages/svelte
```

`App.svelte` · `svelte`

```svelte
<script lang="ts">
  import { Prideflag } from '@prideflag/svelte'
</script>

<Prideflag class="h-5" flag="lesbian" />
<Prideflag class="h-24 w-40" flag="trans" orientation="vertical" label="Trans flag" />
```

Svelte 5. Like other Svelte libraries it ships `.svelte` source that your app compiles, so it needs SvelteKit or `@sveltejs/vite-plugin-svelte`.

### Angular

Install · `sh`

```sh
pnpm add file:../prideflag/packages/angular
```

`pronouns.ts` · `ts`

```ts
import { Component } from '@angular/core'
import { Prideflag } from '@prideflag/angular'

@Component({
  selector: 'app-pronouns',
  imports: [Prideflag],
  template: `
    <prideflag class="h-5" flag="lesbian"></prideflag>
    <div prideflag class="h-24 w-40" [flag]="flag" orientation="vertical" label="Trans flag"></div>
  `,
})
export class Pronouns {
  flag = 'trans' as const
}
```

Angular 21+, standalone component with signal inputs. Use it as an element (`<prideflag>`, `display: block`) or as an attribute on any element (`<div prideflag>`). The host element is the flag. It's built with ng-packagr in partial compilation mode, so your app build links it. It works with zoneless change detection.

### Web component

Install · `sh`

```sh
pnpm add file:../prideflag/packages/element
```

`main.ts` · `ts` (with a bundler)

```ts
import '@prideflag/element/define' // registers <pride-flag>
```

`index.html` · `html`

```html
<!-- Without a bundler, load the module directly instead of main.ts -->
<script type="module" src="node_modules/@prideflag/element/dist/define.mjs"></script>

<pride-flag class="h-5" flag="lesbian"></pride-flag>
<pride-flag class="h-24 w-40" flag="trans" orientation="vertical" label="Trans flag"></pride-flag>
```

`flag`, `orientation` and `label` work as attributes or properties. For another tag name, call `definePrideflag('my-flag')` from `@prideflag/element` instead of importing `define`. The element is `display: block`, which page CSS can override. Importing it during server rendering is safe; it renders once it reaches the browser.

### CSS only

Install · `sh`

```sh
pnpm add file:../prideflag/packages/core
```

`index.html` · `html`

```html
<link rel="stylesheet" href="node_modules/@prideflag/core/dist/prideflag.css" />

<div class="prideflag h-5" data-flag="lesbian" aria-hidden="true"></div>
<div class="prideflag h-24 w-40" data-flag="trans" data-orientation="vertical" role="img" aria-label="Trans flag"></div>
```

`main.ts` · `ts` (with a bundler, instead of the `<link>`; in Nuxt, `css: ['@prideflag/core/prideflag.css']`)

```ts
import '@prideflag/core/prideflag.css'
```

All selectors start with `.prideflag`, and the angle is the custom property `--prideflag-angle`. Plain markup gets no ARIA attributes, so add `role="img" aria-label="…"`, or `aria-hidden="true"` for a decorative flag.

## Options

The same three in every version:

| option        | type                         | default        | notes                                                              |
| ------------- | ---------------------------- | -------------- | ------------------------------------------------------------------ |
| `flag`        | `FlagName`                   | required       | see the list below                                                 |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | `horizontal`: stripes left to right. `vertical`: top to bottom, first stripe on top, as on the real flag |
| `label`       | `string`                     | none           | sets `role="img"` and `aria-label`; without it the flag is `aria-hidden` |

No version has a size of its own. Each is a block element that fills the parent's width, so give it a height.

## Flags

| name            | aliases       |
| --------------- | ------------- |
| `lgbt`          |               |
| `gay`           |               |
| `gay-7bars`     |               |
| `lesbian`       |               |
| `lesbian-7bars` |               |
| `bi`            | `bisexual`    |
| `pan`           | `pansexual`   |
| `ace`           | `asexual`     |
| `aro`           | `aromantic`   |
| `demi`          | `demisexual`  |
| `trans`         | `transgender` |
| `enby`          | `non-binary`  |

## Helpers

Exported by every package:

- `flagNames`: every accepted `flag` value, aliases included. `baseFlags`: the twelve flags without aliases.
- `flagGradient(flag, orientation?)`: the CSS `background` value.
- `prideflagState({ flag, orientation, label })`: background, resolved orientation and ARIA attributes, which is what each wrapper applies.
- `flagStops`, `flagAliases`, `orientationAngles`: the raw colour table. `buildCss()`: the contents of `prideflag.css`.
- Types: `FlagName`, `BaseFlagName`, `FlagAlias`, `Orientation`.

## Packages

| package               | framework                    |
| --------------------- | ---------------------------- |
| `@prideflag/core`     | none: colour table, helpers, `prideflag.css` |
| `@prideflag/vue`      | Vue 3.3+                     |
| `@prideflag/react`    | React 18+                    |
| `@prideflag/preact`   | Preact 10                    |
| `@prideflag/solid`    | Solid 1.8+                   |
| `@prideflag/svelte`   | Svelte 5                     |
| `@prideflag/angular`  | Angular 21+                  |
| `@prideflag/element`  | any (web component)          |

```
packages/    core/ and one folder per package above
apps/demo/   every version side by side, quickstart, click-to-copy
test/        shared behaviour spec run against every wrapper, plus server rendering of each dist/
```

## Development

```sh
pnpm install
pnpm dev        # builds the packages, then serves the demo at http://localhost:5180
pnpm build      # dist/ for every package
pnpm test       # shared spec against each wrapper (happy-dom), plus server rendering of each dist/
pnpm typecheck  # vue-tsc for everything, svelte-check for the Svelte package
```

Rebuild and commit `dist/` after changing `src/`. The Angular package has its own toolchain (Angular 21, ng-packagr, TypeScript 5.9) in `packages/angular`, and its spec runs against the built `dist/`.

To add a flag, add its colour stops to `stops` in `packages/core/src/flags.ts`, and an alias to `aliases` if it has a long name.

To add a wrapper:

1. Create `packages/<name>` and import from `../../core/src`.
2. Add `test/<name>.test.ts`, which calls `runPrideflagSpec` with an adapter that mounts it.
3. Add the framework to `apps/demo`: an island in `src/islands.ts` and snippets in `src/snippets.ts`.
