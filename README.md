# prideflag

Pride flags drawn as CSS `linear-gradient` stripes. No images or icon fonts. The parent sets the size.

| package              | what it is                                                                                     |
| -------------------- | ---------------------------------------------------------------------------------------------- |
| `@prideflag/core`    | Plain TypeScript, no dependencies: the colour table, gradients, the ARIA helper, and `prideflag.css` for use without JavaScript |
| `@prideflag/vue`     | Vue 3 component `<Prideflag>`, a thin layer over core. Works in Nuxt 3, with SSR               |
| `@prideflag/element` | Web component `<pride-flag>`, for plain HTML, Angular or any other framework                   |

React and Svelte wrappers are planned. All versions render the same gradients and pass the same behaviour spec (`test/spec.ts`).

```
packages/
  core/      colour table, flagGradient(), prideflagState() (ARIA), prideflag.css
  vue/       <Prideflag>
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

Swap `vue` for `element` or `core` as needed.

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

## Web component

```html
<script type="module">
  import '@prideflag/element/define' // registers <pride-flag>
</script>

<pride-flag flag="lesbian" style="height: 1.25rem"></pride-flag>
<pride-flag flag="trans" orientation="vertical" label="Trans flag" class="flag-lg"></pride-flag>
```

`flag`, `orientation` and `label` work as attributes or properties. To use another tag name, call `definePrideflag('my-flag')` from `@prideflag/element` instead of importing `define`. The element is `display: block` by default, and page CSS can override that. Importing it during server rendering is safe; it renders once it reaches the browser.

In Angular, add `CUSTOM_ELEMENTS_SCHEMA` to the component that uses it. In Vue, prefer `@prideflag/vue`, or set `compilerOptions.isCustomElement`.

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
pnpm test       # shared spec against each wrapper (happy-dom), plus checks on the built dist/
pnpm typecheck
```

Rebuild and commit `dist/` after changing `src/`.

To add a flag, add its colour stops to `stops` in `packages/core/src/flags.ts`, and an alias to `aliases` if it has a long name. To add a wrapper, create `packages/<name>`, import from `../../core/src`, and add a `test/<name>.test.ts` that calls `runPrideflagSpec` with an adapter that mounts it.
