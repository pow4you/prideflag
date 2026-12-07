# prideflag

Pride flags drawn as CSS `linear-gradient` stripes, as a Vue 3 component or as a plain stylesheet. No images or icon fonts. The parent sets the size.

- Vue component: the gradient is an inline style on one `<div>`, so it adds no global CSS. Works in Vue 3.3+ and Nuxt 3, with SSR.
- CSS only: `dist/prideflag.css` (2.4 kB), for any HTML page, no JavaScript. Both are generated from the same colour table.

## Install

From a local checkout (pnpm copies the package, so re-run the install after rebuilding):

```sh
pnpm add file:../prideflag
```

From a git remote, once the repo is pushed:

```sh
pnpm add github:<user>/prideflag
```

`dist/` is committed, so installing from git needs no build step.

## Usage

```vue
<script setup lang="ts">
import { Prideflag } from 'prideflag'
</script>

<template>
  <Prideflag class="h-5" flag="lesbian" />
  <Prideflag class="h-24 w-40" flag="trans" orientation="vertical" label="Trans flag" />
</template>
```

Global registration in a Vue app:

```ts
import { PrideflagPlugin } from 'prideflag'
app.use(PrideflagPlugin)
```

In Nuxt 3, add `plugins/prideflag.ts`:

```ts
import { PrideflagPlugin } from 'prideflag'
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(PrideflagPlugin)
})
```

### Props

| prop          | type                         | default        | notes                                                              |
| ------------- | ---------------------------- | -------------- | ------------------------------------------------------------------ |
| `flag`        | `FlagName`                   | required       | see the list below                                                 |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | `horizontal`: stripes left to right. `vertical`: top to bottom, first stripe on top, as on the real flag |
| `label`       | `string`                     | none           | sets `role="img"` and `aria-label`; without it the flag is `aria-hidden` |

The root element is a `<div class="prideflag" data-flag="…" data-orientation="…">`. It has no size of its own: as a block element it fills the parent's width, and it needs a height from a class or style.

## CSS only

Load the stylesheet, then give any element the `prideflag` class and a `data-flag` attribute:

```html
<link rel="stylesheet" href="node_modules/prideflag/dist/prideflag.css" />

<div class="prideflag" style="height: 1.25rem" data-flag="lesbian"></div>
<div class="prideflag" style="width: 10rem; height: 6rem" data-flag="trans" data-orientation="vertical"></div>
```

With a bundler, `import 'prideflag/prideflag.css'`. In Nuxt, add `css: ['prideflag/prideflag.css']` to `nuxt.config`.

`data-orientation="vertical"` works as the prop does; without it the stripes run left to right. All selectors start with `.prideflag`, and the angle is the custom property `--prideflag-angle`. The markup is the same as the component's root element, so the two can be mixed on one page. The component doesn't need the stylesheet.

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

- `flagNames`: every accepted `flag` value, aliases included.
- `baseFlags`: the twelve flags without aliases.
- `flagGradient(flag, orientation?)`: the CSS `background` value, for use outside Vue.
- `flagStops`, `flagAliases`, `orientationAngles`: the raw colour table.
- `buildCss()`: the contents of `dist/prideflag.css` as a string.
- Types: `FlagName`, `BaseFlagName`, `FlagAlias`, `Orientation`.

## Development

```sh
pnpm install
pnpm dev        # demo pages, http://localhost:5180 (component) and /css-only.html
pnpm build      # dist/prideflag.mjs, dist/prideflag.css and .d.ts files
pnpm test       # renders every flag from dist/ on the server, checks the markup and the CSS
pnpm typecheck
```

Rebuild and commit `dist/` after changing `src/`.

To add a flag, add its colour stops to `stops` in `src/flags.ts`, and an alias to `aliases` if it has a long name.
