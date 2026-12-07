// Renders every flag from the built package (dist/) on the server and checks the markup,
// then checks the CSS-only stylesheet.
// Run `pnpm build` first.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import {
  Prideflag,
  baseFlags,
  buildCss,
  flagGradient,
  flagNames,
  flagStops,
  orientationAngles,
} from '../dist/prideflag.mjs'

async function render(props, attrs = {}) {
  return renderToString(createSSRApp({ render: () => h(Prideflag, { ...props, ...attrs }) }))
}

assert.equal(baseFlags.length, 12)
assert.ok(flagNames.includes('bisexual') && flagNames.includes('pansexual'))

for (const flag of flagNames) {
  for (const orientation of ['horizontal', 'vertical']) {
    const html = await render({ flag, orientation }, { class: 'h-5' })
    assert.match(html, /background:linear-gradient\(/, `${flag} ${orientation}: no gradient`)
    assert.match(html, /class="prideflag h-5"/, `${flag}: parent class not merged`)
    assert.doesNotMatch(html, /\sid=/, `${flag}: has an id`)
  }
}

assert.match(await render({ flag: 'lgbt' }), /data-orientation="horizontal"/, 'default orientation')
assert.match(await render({ flag: 'trans', label: 'Trans flag' }), /role="img" aria-label="Trans flag"/)
assert.match(await render({ flag: 'trans' }), /aria-hidden="true"/)
assert.equal(flagGradient('bisexual'), flagGradient('bi'))
assert.ok(flagGradient('bi').includes('#d07 37.5%,'), 'bi stop fixed')
assert.equal(flagGradient('nope'), undefined)

// CSS-only version: one rule per flag, aliases sharing it, same stops as the component.
const css = readFileSync(new URL('../dist/prideflag.css', import.meta.url), 'utf8')
assert.equal(css, buildCss(), 'dist/prideflag.css is out of date')
for (const flag of flagNames) {
  assert.ok(css.includes(`.prideflag[data-flag="${flag}"]`), `css: no selector for ${flag}`)
}
for (const flag of baseFlags) {
  assert.ok(css.includes(`linear-gradient(var(--prideflag-angle), ${flagStops[flag]});`), `css: wrong stops for ${flag}`)
}
assert.ok(css.includes(`--prideflag-angle: ${orientationAngles.vertical};`))

console.log(`ok: ${flagNames.length} flag names x 2 orientations rendered, CSS matches`)
