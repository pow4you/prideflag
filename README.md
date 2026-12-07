# prideflag

Pride flags drawn as CSS `linear-gradient` stripes, for every major framework, with triangles, chevrons and symbols drawn as vector (SVG) layers on top. 95 flags are built in, and any other flag can be drawn from a list of colours plus your own shapes. No images or icon fonts, and no global class names. The parent sets the size.

The demo (`pnpm dev`) shows every version side by side, including a custom flag you can edit and give shapes. It has the same quickstart with a copy button on each snippet, and clicking any flag copies its code.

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

`flag`, `orientation`, `label`, `pattern`, `mirror` and `ratio` work as attributes or properties; `mirror` is a boolean attribute. For another tag name, call `definePrideflag('my-flag')` from `@prideflag/element` instead of importing `define`. The element is `display: block`, which page CSS can override. Importing it during server rendering is safe; it renders once it reaches the browser.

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

The options are data attributes: `data-pattern="conic"` or `"radial"`, `data-mirror`, and `data-ratio` with one of the [ratio presets](#ratios) (for any other ratio, set `aspect-ratio` in the style). All selectors start with `.prideflag`. The angle is the custom property `--prideflag-angle`, the colours are `--prideflag-stops` and, mirrored, `--prideflag-stops-mirror`. Plain markup gets no ARIA attributes, so add `role="img" aria-label="…"`, or `aria-hidden="true"` for a decorative flag.

## Options

The same in every version:

| option        | type                         | default        | notes                                                              |
| ------------- | ---------------------------- | -------------- | ------------------------------------------------------------------ |
| `flag`        | `FlagName \| CustomFlag`     | required       | a name from the list below, or a flag of your own ([custom flags](#custom-flags)) |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | `horizontal`: stripes left to right. `vertical`: top to bottom, first stripe on top, as on the real flag |
| `label`       | `string`                     | none           | sets `role="img"` and `aria-label`; without it the flag is `aria-hidden` |
| `pattern`     | `'stripes' \| 'conic' \| 'radial'` | `'stripes'` | how the colours are laid out ([patterns](#patterns))         |
| `mirror`      | `boolean`                    | `false`        | colours run first to last, then back to first                      |
| `ratio`       | `FlagRatio`, e.g. `'2:3'`    | none           | height to width; sets the CSS `aspect-ratio` ([ratios](#ratios))   |

No version has a size of its own. Each is a block element that fills the parent's width, so give it a height, or a `ratio`.

### Patterns

- `stripes`: the flag as it is.
- `conic`: the stripes turn around the centre like a pie, clockwise, starting at the left (`horizontal`) or the top (`vertical`).
- `radial`: rings from the centre outwards, first stripe in the middle.

With `mirror`, the colours run out and back, each stripe half as wide: `stripes` reads first to last to first, a `conic` flag goes down one half and up the other, and `radial` ends on the colour it started with. Mirror works on every flag.

`conic` and `radial` apply to flags without a shape, and to flags with a symbol in the middle (`intersex`, `intergender`, `lesbian-labrys`), which stays on top. Flags whose design depends on a triangle or chevron at the hoist or across the flag (`progress`, `demisexual`, `ally` and the others with a `hoist` or `full` overlay) are always drawn as stripes, and their root element gets no `data-pattern`. `supportsPattern(flag)` says which is which.

```vue
<Prideflag flag="bi" pattern="conic" mirror class="size-8 rounded-full" />
```

### Ratios

`ratio` is written height to width, as flag ratios are, and works in either orientation. With a ratio, set only a width or only a height. Any `'h:w'` works; these are the presets in `flagRatios` (and the values `data-ratio` takes in `prideflag.css`):

| ratio   | use                                        |
| ------- | ------------------------------------------ |
| `1:1`   | square, e.g. Switzerland                   |
| `2:3`   | most pride flags; e.g. France, Italy, Japan |
| `3:5`   | e.g. Germany                               |
| `1:2`   | e.g. United Kingdom, Canada, Australia     |
| `10:19` | United States                              |
| `5:8`   | e.g. Sweden                                |
| `13:15` | Belgium                                    |
| `28:37` | Denmark                                    |
| `1:4`   | strip                                      |
| `1:6`   | strip                                      |
| `1:8`   | strip                                      |
| `1:12`  | strip                                      |
| `1:16`  | strip                                      |
| `1:24`  | strip                                      |

```html
<pride-flag flag="trans" ratio="2:3" class="w-24"></pride-flag>
<pride-flag flag="lgbt" ratio="1:16" class="w-full"></pride-flag>
```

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

If the list is empty, or a colour contains `; : { } < > " ' \`, nothing is drawn, the same as for an unknown name. That keeps colours from user input from adding other CSS to the style attribute.

### Triangles, chevrons and symbols

Pass `{ stripes, overlay }` to draw vector shapes over the stripes. An overlay has up to three layers of SVG markup, each with its own coordinates. All of them are measured in flag heights, so shapes keep their proportions however wide the flag is:

| layer    | anchored to                     | coordinates                                                         | for                                        |
| -------- | ------------------------------- | ------------------------------------------------------------------- | ------------------------------------------ |
| `hoist`  | the hoist (left on the real flag) | x: distance from the hoist (up to 2 is shown), y: 0 (top) to 1 (bottom) | triangles and chevrons                     |
| `center` | the middle of the flag          | x and y: -0.5 to 0.5 across the height                              | symbols                                    |
| `full`   | the whole flag, stretched       | x and y: 0 to 1                                                     | designs that span the width, like `ally`   |

`center` is drawn over `hoist`, which is drawn over `full`. With `orientation="horizontal"` the whole flag turns a quarter anticlockwise, so the hoist is at the bottom.

`shapes` builds the markup: `shapes.chevron(colour, top, apex)`, `shapes.polygon(colour, points)`, `shapes.circle(colour, cx, cy, r)`, `shapes.ring(colour, cx, cy, r, width)` and `shapes.path(colour, d)`. Any other SVG markup works too, for example a symbol exported from a vector editor and scaled to flag heights. Colours inside the markup must be literal colours: an SVG image can't read the page's CSS variables.

`flags.ts` · `ts`

```ts
import { shapes, type CustomFlag } from '@prideflag/vue'

export const teamFlag: CustomFlag = {
  stripes: ['#0b3954', '#087e8b', '#bfd7ea', '#bfd7ea', '#ff5a5f'],
  overlay: {
    // A white triangle with its base on the hoist and its tip 0.6 flag heights in
    hoist: shapes.chevron('#ffffff', 0, 0.6),
    // A ring in the middle, 0.4 flag heights across
    center: shapes.ring('#ff5a5f', 0, 0, 0.2, 0.06),
  },
}
```

Pass it like any custom flag: `:flag="teamFlag"` in Vue, `flag={teamFlag}` in React, Preact, Solid and Svelte, `[flag]="teamFlag"` in Angular. The web component takes it as the `flag` property, or as JSON in the attribute.

`index.html` · `html` (CSS only: `--prideflag-overlay` takes the background layers that `overlayLayers()` returns)

```html
<div class="prideflag h-5" data-flag="custom" style="--prideflag-stops: …; --prideflag-overlay: …"></div>
```

Overlays are percent-encoded into `url('data:image/svg+xml,…')` background layers, so markup can't add other CSS to the style. Browsers don't run scripts in SVG background images. A shape builder throws for a colour it can't use.

## Flags

95 flags, aliases in brackets.

- **Rainbow:** `lgbt`, `lgbt-1978` (Gilbert Baker's original eight stripes), `philadelphia` (with black and brown stripes, 2017)
- **Lesbian and gay:** `gay`, `gay-7bars`, `lesbian`, `lesbian-7bars`, `lesbian-sappho`, `butch`, `femme`
- **Orientations:** `bi` (`bisexual`), `pan` (`pansexual`), `ace` (`asexual`), `ace-spectrum` (`asexual-spectrum`), `demi`, `graysexual` (`greysexual`), `aroace`, `alloace`, `oriented-aroace`, `abrosexual`, `androsexual`, `gynesexual`, `bicurious`, `ceterosexual`, `cupiosexual`, `fraysexual`, `monosexual`, `multisexual`, `omnisexual`, `polysexual`, `pomosexual`, `queer`, `queerhet`, `straight-queer`, `unlabeled`
- **Romantic orientations:** `aro` (`aromantic`), `aro-spectrum` (`aromantic-spectrum`), `aroflux`, `aroaceflux`, `angled-aroace`, `alloaro`, `autoromantic`, `cupioromantic`, `desinoromantic`, `frayromantic`, `grayromantic` (`greyromantic`), `lithromantic`, `quoiromantic`
- **Gender identities:** `trans` (`transgender`), `transfeminine`, `transfeminine-5bars`, `transmasculine`, `transmasculine-5bars`, `enby` (`non-binary`, `nonbinary`), `nonbinary-boy`, `nonbinary-girl`, `agender`, `androgyne`, `aporagender`, `bigender`, `bigender-5bars`, `boyflux`, `girlflux`, `demiboy`, `demigirl`, `demigender`, `demiflux`, `gender-neutral`, `gender-nonconforming` (`gender-creative`), `genderfae`, `genderfaun`, `genderflor`, `genderfluid`, `genderflux`, `genderqueer`, `graygender` (`greygender`), `maverique`, `multigender`, `neutrois`, `pangender`, `polygender`, `trigender`, `waria`
- **With triangles, chevrons or circles:** `progress` (`progress-pride`), `progress-intersex` (`intersex-inclusive`), `intersex`, `intergender`, `demisexual`, `demiromantic`, `aegosexual`, `aegoromantic`, `polyamorous` (`polyamory`, the 2022 flag), `ally`, `queer-chevron`, `lesbian-labrys`

Colours: the twelve flags from the original card component (`lgbt`, `gay`, `gay-7bars`, `lesbian`, `lesbian-7bars`, `bi`, `pan`, `ace`, `aro`, `demi`, `trans`, `enby`) keep its colours. Most of the others were read from the SVGs in the [LGBTQIA+ Wiki pride flag gallery](https://lgbtqia.fandom.com/wiki/Pride_flag_gallery), including their stripe proportions (`autoromantic` is 3:2:3, `graygender` 4:1:4:1:4). The triangles, chevrons and circles keep the proportions of the wiki's SVGs. `demi` is the card's five-stripe version; `demisexual` is the usual flag with the black triangle. `lesbian-labrys` uses the wiki's colour and triangle, with a labrys drawn for this package rather than copied from the wiki's artwork. Flags with other drawn symbols (Two-Spirit feathers, flowers, letters) aren't included; any of them can be drawn as a [custom flag](#triangles-chevrons-and-symbols) with your own artwork.

## Helpers

Exported by every package:

- `flagNames`: every flag name, aliases included. `baseFlags`: every flag without aliases.
- `flagGradient(flag, orientation?, { pattern?, mirror? })`: the CSS `background` value, for a name or a custom flag, overlay layers included.
- `stripeStops(colours, { mirror? })`: gradient stops for equal stripes, e.g. for `--prideflag-stops`. `mirrorStops(stops)`: the same stops out and back, e.g. for `--prideflag-stops-mirror`.
- `supportsPattern(flag)`: whether `conic` and `radial` apply. `resolvePattern(flag, pattern)`: the pattern a flag is actually drawn with.
- `aspectRatio(ratio)`: `'2:3'` to the CSS value `'3 / 2'`, undefined for anything else. `flagRatios`: the presets with notes.
- `parseFlag(text)`: a name, a colour list from comma-separated text, or a `{ stripes, overlay }` from JSON (what the web component does with its attribute).
- `shapes`: builders for overlay markup. `overlayLayers(overlay, orientation?)`: the background layers for an overlay, e.g. for `--prideflag-overlay`.
- `prideflagState({ flag, orientation, label, pattern, mirror, ratio })`: background, aspect ratio, data attributes and ARIA attributes, which is what each wrapper applies.
- `flagStops`, `flagOverlays`, `flagAliases`, `orientationAngles`, `conicStarts`: the raw tables. `buildCss()`: the contents of `prideflag.css`.
- Types: `FlagName`, `BaseFlagName`, `FlagAlias`, `CustomFlag`, `CustomFlagSpec`, `FlagOverlay`, `Orientation`, `Pattern`, `PatternOptions`, `FlagRatio`.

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
