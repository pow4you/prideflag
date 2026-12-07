# prideflag

A Vue 3 component that draws pride flags as CSS `linear-gradient` stripes. No images or icon fonts, and no global CSS: the gradient is set as an inline style on one `<div>`. The parent sets the size.

Works in Vue 3.3+ and Nuxt 3, with SSR.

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

### Flags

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

### Helpers

- `flagNames`: every accepted `flag` value, aliases included.
- `baseFlags`: the twelve flags without aliases.
- `flagGradient(flag, orientation?)`: the CSS `background` value, for use outside Vue.
- Types: `FlagName`, `BaseFlagName`, `FlagAlias`, `Orientation`.

## Development

```sh
pnpm install
pnpm dev        # demo page with every flag in both orientations, http://localhost:5180
pnpm build      # dist/prideflag.mjs and .d.ts files
pnpm test       # renders every flag from dist/ on the server and checks the markup
pnpm typecheck
```

Rebuild and commit `dist/` after changing `src/`.

To add a flag, add its colour stops to `stops` in `src/flags.ts`, and an alias to `aliases` if it has a long name.
