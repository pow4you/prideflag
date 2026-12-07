# prideflag

Pride flags drawn as CSS `linear-gradient` stripes. No images or icon fonts. The parent sets the size.

| package              | what it is                                                                                     |
| -------------------- | ---------------------------------------------------------------------------------------------- |
| `@prideflag/core`    | Plain TypeScript, no dependencies: the colour table, gradients, the ARIA helper, and `prideflag.css` for use without JavaScript |
| `@prideflag/vue`     | Vue 3 `<Prideflag>`. Works in Nuxt 3, with SSR                                                 |
| `@prideflag/react`   | React 18+ `<Prideflag>`. No hooks, so it also works as a Server Component (Next.js)            |
| `@prideflag/preact`  | Preact 10 `<Prideflag>`                                                                        |
| `@prideflag/solid`   | Solid 1.8+ `<Prideflag>`. Works with SolidStart SSR                                            |
| `@prideflag/svelte`  | Svelte 5 `<Prideflag>`. Works with SvelteKit SSR                                               |
| `@prideflag/element` | Web component `<pride-flag>`, for plain HTML, Angular, Lit or any other framework              |

Each wrapper is a thin layer over core, and all of them render the same markup and gradients. One behaviour spec (`test/spec.ts`) runs against every wrapper.

```
packages/
  core/      colour table, flagGradient(), prideflagState() (ARIA), prideflag.css
  vue/  react/  preact/  solid/  svelte/   <Prideflag>
  element/   <pride-flag>
apps/demo/   every version side by side
test/        shared behaviour spec run against every wrapper, plus checks on the built dist/
```

## Install

Each package is self-contained: core is bundled into the Vue and element builds, and `dist/` is committed, so nothing needs building on install.

From a local checkout (pnpm copies the package, so re-run the install after rebuilding):

```sh
pnpm add file:../prideflag/packages/vue
```

Swap `vue` for `react`, `preact`, `solid`, `svelte`, `element` or `core` as needed.

## Vue

```vue
<script setup lang="ts">
import { Prideflag } from '@prideflag/vue'
</script>

<template>
  <Prideflag class="h-5" flag="lesbian" />
  <Prideflag class="h-24 w-40" flag="trans" orientation="vertical" label="Trans flag" />
</template>
```

Global registration: `app.use(PrideflagPlugin)`. In Nuxt 3, add `plugins/prideflag.ts`:

```ts
import { PrideflagPlugin } from '@prideflag/vue'
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(PrideflagPlugin)
})
```

The root element is `<div class="prideflag" data-flag="…" data-orientation="…">` with the gradient as an inline style, so the component adds no global CSS and doesn't need the stylesheet.

## React

```tsx
import { Prideflag } from '@prideflag/react'

<Prideflag className="h-5" flag="lesbian" />
<Prideflag className="h-24 w-40" flag="trans" orientation="vertical" label="Trans flag" />
```

Other `div` props (`style`, `id`, event handlers, `aria-*`) are passed through. The component is a plain function with no hooks, so it renders in Server Components as well. It doesn't forward refs on React 18.

## Preact

```tsx
import { Prideflag } from '@prideflag/preact'

<Prideflag class="h-5" flag="lesbian" />
```

`class` and `className` both work. Preact with `preact/compat` can also use `@prideflag/react`.

## Solid

```tsx
import { Prideflag } from '@prideflag/solid'

<Prideflag class="h-5" flag={flag()} orientation="vertical" />
```

The published code is plain JavaScript (built on `Dynamic`), so it needs no Solid compiler and renders on the server.

## Svelte

```svelte
<script>
  import { Prideflag } from '@prideflag/svelte'
</script>

<Prideflag class="h-5" flag="lesbian" />
<Prideflag class="h-24 w-40" flag="trans" orientation="vertical" label="Trans flag" />
```

Svelte 5 only. Like other Svelte libraries, the package ships `.svelte` source that your app compiles, so it needs a Svelte-aware bundler (SvelteKit or `@sveltejs/vite-plugin-svelte`).

## Web component

```html
<script type="module">
  import '@prideflag/element/define' // registers <pride-flag>
</script>

<pride-flag flag="lesbian" style="height: 1.25rem"></pride-flag>
<pride-flag flag="trans" orientation="vertical" label="Trans flag" class="flag-lg"></pride-flag>
```

`flag`, `orientation` and `label` work as attributes or properties. To use another tag name, call `definePrideflag('my-flag')` from `@prideflag/element` instead of importing `define`. The element is `display: block` by default, and page CSS can override that. Importing it during server rendering is safe; it renders once it reaches the browser.

In Vue, prefer `@prideflag/vue`, or set `compilerOptions.isCustomElement`.

### Angular

There is no separate Angular package; use the web component:

```ts
import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core'
import '@prideflag/element/define'

@Component({
  selector: 'app-pronouns',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<pride-flag class="flag" [flag]="flag" orientation="vertical" label="Trans flag"></pride-flag>`,
})
export class PronounsComponent {
  flag = 'trans'
}
```

## CSS only

```html
<link rel="stylesheet" href="node_modules/@prideflag/core/dist/prideflag.css" />

<div class="prideflag" style="height: 1.25rem" data-flag="lesbian"></div>
<div class="prideflag" style="width: 10rem; height: 6rem" data-flag="trans" data-orientation="vertical"></div>
```

With a bundler, `import '@prideflag/core/prideflag.css'`. In Nuxt, add `css: ['@prideflag/core/prideflag.css']` to `nuxt.config`. All selectors start with `.prideflag`, and the angle is the custom property `--prideflag-angle`. Plain markup gets no ARIA attributes: add `role="img" aria-label="…"`, or `aria-hidden="true"` for a decorative flag.

## Options

| option        | type                         | default        | notes                                                              |
| ------------- | ---------------------------- | -------------- | ------------------------------------------------------------------ |
| `flag`        | `FlagName`                   | required       | see the list below                                                 |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | `horizontal`: stripes left to right. `vertical`: top to bottom, first stripe on top, as on the real flag |
| `label`       | `string`                     | none           | sets `role="img"` and `aria-label`; without it the flag is `aria-hidden` |

None of the versions has a size of its own. Each is a block element that fills the parent's width, so give it a height with a class or style.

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

## Development

```sh
pnpm install
pnpm dev        # builds the packages, then serves the demo at http://localhost:5180
pnpm build      # dist/ for every package
pnpm test       # shared spec against each wrapper (happy-dom), plus server rendering of each dist/
pnpm typecheck  # vue-tsc for everything, svelte-check for the Svelte package
```

Rebuild and commit `dist/` after changing `src/`.

To add a flag, add its colour stops to `stops` in `packages/core/src/flags.ts`, and an alias to `aliases` if it has a long name. To add a wrapper, create `packages/<name>`, import from `../../core/src`, add a `test/<name>.test.ts` that calls `runPrideflagSpec` with an adapter that mounts it, and add a column to `apps/demo`. The demo mounts the non-Vue versions as small islands inside its Vue page (`apps/demo/src/islands.ts`).
