# prideflag

Pride flags drawn as CSS `linear-gradient` stripes, for every major framework. 25 flags are built in, and any other striped flag can be drawn from a list of colours. No images or icon fonts, and no global class names. The parent sets the size.

The demo (`pnpm dev`) shows every version side by side, including a custom flag you can edit. It has the same quickstart with a copy button on each snippet, and clicking any flag copies its code.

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

All selectors start with `.prideflag`. The angle is the custom property `--prideflag-angle` and the colours are `--prideflag-stops`. Plain markup gets no ARIA attributes, so add `role="img" aria-label="…"`, or `aria-hidden="true"` for a decorative flag.

## Options

The same three in every version:

| option        | type                         | default        | notes                                                              |
| ------------- | ---------------------------- | -------------- | ------------------------------------------------------------------ |
| `flag`        | `FlagName \| string[]`       | required       | a name from the list below, or stripe colours ([custom flags](#custom-flags)) |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | `horizontal`: stripes left to right. `vertical`: top to bottom, first stripe on top, as on the real flag |
| `label`       | `string`                     | none           | sets `role="img"` and `aria-label`; without it the flag is `aria-hidden` |

No version has a size of its own. Each is a block element that fills the parent's width, so give it a height.

## Custom flags

Pass stripe colours instead of a name, first stripe first (top on the real flag). Stripes are equally wide; repeat a colour to make its stripe wider. Any CSS colour works, including `rgb()` and `var(--brand)`. The root element gets `data-flag="custom"`.

`flags.ts` · `ts` (optional: keep a flag in one place and import it where it's used)

```ts
import type { CustomFlag } from '@prideflag/vue' // every package exports the type

export const teamFlag: CustomFlag = ['#0b3954', '#087e8b', '#bfd7ea', '#bfd7ea', '#ff5a5f']
```

`App.vue` · `vue`

```vue
<Prideflag class="h-5" :flag="['#0b3954', '#087e8b', '#bfd7ea', '#bfd7ea', '#ff5a5f']" />
<Prideflag class="h-5" :flag="teamFlag" orientation="vertical" label="Team flag" />
```

`App.tsx` · `tsx` (React; Preact, Solid and Svelte take `class` instead of `className`)

```tsx
<Prideflag className="h-5" flag={['#0b3954', '#087e8b', '#bfd7ea', '#bfd7ea', '#ff5a5f']} />
```

Angular template · `html`

```html
<prideflag class="h-5" [flag]="['#0b3954', '#087e8b', '#bfd7ea', '#bfd7ea', '#ff5a5f']"></prideflag>
```

`index.html` · `html` (web component: colours separated by commas in the attribute, or an array through the `flag` property)

```html
<pride-flag class="h-5" flag="#0b3954, #087e8b, #bfd7ea, #bfd7ea, #ff5a5f"></pride-flag>
```

`index.html` · `html` (CSS only: write the gradient stops yourself, or generate them with `stripeStops()`)

```html
<div class="prideflag h-5" data-flag="custom" aria-hidden="true"
     style="--prideflag-stops: #0b3954 20%, #087e8b 20% 40%, #bfd7ea 40% 80%, #ff5a5f 80%"></div>
```

A flag used across a CSS-only site can get its own rule instead: `.prideflag[data-flag="team"] { --prideflag-stops: …; }`.

If the list is empty, or a colour contains `; : { } < > " ' \`, nothing is drawn, the same as for an unknown name. That keeps colours from user input from adding other CSS to the style attribute. Flags with symbols or chevrons (intersex, Progress Pride, polyamory, two-spirit) can't be drawn as stripes and aren't included.

## Flags

| name            | aliases                   | flag                                         |
| --------------- | ------------------------- | -------------------------------------------- |
| `lgbt`          |                           | six-stripe rainbow                           |
| `lgbt-1978`     |                           | original eight-stripe rainbow (Gilbert Baker) |
| `philadelphia`  |                           | rainbow with black and brown stripes (2017)  |
| `gay`           |                           | gay men, five stripes                        |
| `gay-7bars`     |                           | gay men, seven stripes                       |
| `lesbian`       |                           | five stripes                                 |
| `lesbian-7bars` |                           | seven stripes                                |
| `bi`            | `bisexual`                |                                              |
| `pan`           | `pansexual`               |                                              |
| `ace`           | `asexual`                 |                                              |
| `aro`           | `aromantic`               |                                              |
| `aroace`        |                           | aromantic asexual                            |
| `demi`          | `demisexual`              |                                              |
| `graysexual`    | `greysexual`              |                                              |
| `abrosexual`    |                           |                                              |
| `omnisexual`    |                           |                                              |
| `polysexual`    |                           |                                              |
| `trans`         | `transgender`             |                                              |
| `enby`          | `non-binary`, `nonbinary` |                                              |
| `agender`       |                           |                                              |
| `bigender`      |                           |                                              |
| `demiboy`       |                           |                                              |
| `demigirl`      |                           |                                              |
| `genderfluid`   |                           |                                              |
| `genderqueer`   |                           |                                              |

The twelve flags from the original card component (`lgbt`, `gay`, `gay-7bars`, `lesbian`, `lesbian-7bars`, `bi`, `pan`, `ace`, `aro`, `demi`, `trans`, `enby`) keep its colours; the others use their commonly published colours. Anything missing can be drawn as a [custom flag](#custom-flags).

## Helpers

Exported by every package:

- `flagNames`: every flag name, aliases included. `baseFlags`: every flag without aliases.
- `flagGradient(flag, orientation?)`: the CSS `background` value, for a name or a list of colours.
- `stripeStops(colours)`: gradient stops for equal stripes, e.g. for `--prideflag-stops`.
- `parseFlag(text)`: a name, or a colour list from comma-separated text (what the web component does with its attribute).
- `prideflagState({ flag, orientation, label })`: background, resolved orientation and ARIA attributes, which is what each wrapper applies.
- `flagStops`, `flagAliases`, `orientationAngles`: the raw colour table. `buildCss()`: the contents of `prideflag.css`.
- Types: `FlagName`, `BaseFlagName`, `FlagAlias`, `CustomFlag`, `Orientation`.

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

To add a built-in flag, add it to `stops` in `packages/core/src/flags.ts` (`stripeStops([...colours])` for equal stripes), and to `aliases` if it has another common name.

To add a wrapper:

1. Create `packages/<name>` and import from `../../core/src`.
2. Add `test/<name>.test.ts`, which calls `runPrideflagSpec` with an adapter that mounts it.
3. Add the framework to `apps/demo`: an island in `src/islands.ts` and snippets in `src/snippets.ts`.
