// @vitest-environment node
// Checks the built packages (dist/) as an app would load them. Run `pnpm build` first.
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import * as core from '../packages/core/dist/index.mjs'
import * as vue from '../packages/vue/dist/index.mjs'

const render = (props: Record<string, unknown>) =>
  renderToString(createSSRApp({ render: () => h(vue.Prideflag, props) }))

describe('@prideflag/core dist', () => {
  it('has the flag set with aliases', () => {
    expect(core.baseFlags).toHaveLength(96)
    expect(core.flagNames).toHaveLength(112)
    expect(core.flagNames).toEqual(expect.arrayContaining(['bisexual', 'pansexual', 'genderfluid', 'nonbinary']))
    expect(core.flagGradient('bisexual')).toBe(core.flagGradient('bi'))
    expect(core.flagGradient('bi')).toContain('#d07 37.5%,')
  })

  it('lists every flag name in the README', () => {
    const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8')
    const section = readme.slice(readme.indexOf('## Flags'), readme.indexOf('## Helpers'))
    for (const flag of core.flagNames) expect(section, flag).toContain(`\`${flag}\``)
    expect(section).toContain(`${core.baseFlags.length} flags`)
  })

  it('ships a stylesheet that matches the colour table', () => {
    const css = readFileSync(new URL('../packages/core/dist/prideflag.css', import.meta.url), 'utf8')
    expect(css).toBe(core.buildCss())
    for (const flag of core.flagNames) expect(css).toContain(`.prideflag[data-flag="${flag}"]`)
    for (const flag of core.baseFlags) {
      expect(css).toContain(`--prideflag-stops: ${(core.flagStops as Record<string, string>)[flag]};`)
    }
  })
})

describe('custom flags', () => {
  it('turns colours into equal stripes', () => {
    expect(core.stripeStops(['#f00', '#fff', '#00f'])).toBe('#f00 33.33%, #fff 33.33% 66.67%, #00f 66.67%')
    expect(core.stripeStops(['#d07', '#d07', '#959', '#03a', '#03a'])).toBe('#d07 40%, #959 40% 60%, #03a 60%')
    expect(core.stripeStops(['#123'])).toBe('#123, #123')
    expect(core.flagGradient(['#f00', '#00f'], 'vertical')).toBe('linear-gradient(0.5turn, #f00 50%, #00f 50%)')
  })

  it('rejects empty lists and colours that could add other CSS', () => {
    expect(core.stripeStops([])).toBeUndefined()
    for (const bad of ['red;color:blue', 'red}', '"red"', 'a:b', '<b>', ' ']) {
      expect(core.flagGradient(['#fff', bad])).toBeUndefined()
    }
  })

  it('parses names and colour lists from text', () => {
    expect(core.parseFlag('trans')).toBe('trans')
    expect(core.parseFlag(' #f00 , rgb(0, 0, 255),var(--x) ')).toEqual(['#f00', 'rgb(0, 0, 255)', 'var(--x)'])
  })

  it('marks custom flags with data-flag="custom" in every server renderer', async () => {
    const html = await render({ flag: ['#f00', '#00f'], class: 'h-5' })
    expect(html).toContain('data-flag="custom"')
    expect(html).toContain('style="background:linear-gradient(0.25turn, #f00 50%, #00f 50%);"')
  })
})

describe('overlays', () => {
  const decode = (layer: string) => decodeURIComponent(layer.match(/url\('data:image\/svg\+xml,([^']*)'\)/)![1])

  it('draws shapes over the stripes of the flags that have them', () => {
    for (const flag of ['progress', 'progress-intersex', 'intersex', 'demisexual', 'ally', 'polyamorous', 'lesbian-labrys'] as const) {
      for (const orientation of ['horizontal', 'vertical'] as const) {
        const background = core.flagGradient(flag, orientation)!
        expect(background).toMatch(/^url\('data:image\/svg\+xml,[^'()]*'\) /)
        expect(background).toMatch(/, linear-gradient\([^)]*\)$/)
      }
    }
    expect(core.flagGradient('demi')).not.toContain('url(')
  })

  it('anchors hoist shapes to the left, or the bottom when the flag is turned', () => {
    expect(core.overlayLayers({ hoist: 'x' }, 'vertical')[0]).toMatch(/ left center \/ auto 100% no-repeat$/)
    expect(core.overlayLayers({ hoist: 'x' }, 'horizontal')[0]).toMatch(/ center bottom \/ 100% auto no-repeat$/)
    expect(decode(core.overlayLayers({ hoist: 'x' }, 'horizontal')[0])).toContain('<g transform="matrix(0 -1 1 0 0 2)">x</g>')
    expect(core.overlayLayers({ center: 'c', hoist: 'h', full: 'f' }, 'vertical').map(decode).map((svg) => svg.slice(-7, -6))).toEqual(['c', 'h', 'f'])
  })

  it('builds shapes in flag heights and rejects unusable colours', () => {
    expect(core.shapes.chevron('#000', 0, 0.5)).toBe('<polygon fill="#000" points="-1,0 0,0 0.5,0.5 0,1 -1,1"/>')
    expect(core.shapes.ring('#7902aa', 0, 0, 0.25, 0.1)).toBe('<circle fill="none" stroke="#7902aa" stroke-width="0.1" cx="0" cy="0" r="0.25"/>')
    expect(() => core.shapes.circle('red"/><script', 0, 0, 1)).toThrow()
    expect(() => core.shapes.path('#000', 'M0 0" onload="x')).toThrow()
  })

  it('builds ring segments clockwise from the top', () => {
    expect(core.shapes.sector('#000', 0, 0, 0.25, 0.5, 0, 90)).toBe('<path fill="#000" d="M0 -0.5A0.5 0.5 0 0 1 0.5 0L0.25 0A0.25 0.25 0 0 0 0 -0.25Z"/>')
    expect(core.shapes.sector('#000', 0, 0, 0, 0.5, 0, 270)).toBe('<path fill="#000" d="M0 -0.5A0.5 0.5 0 1 1 -0.5 0L0 0Z"/>')
    expect(() => core.shapes.sector('red"', 0, 0, 0, 1, 0, 90)).toThrow()
  })

  it('draws the MOGAI rings as 24 segments on white', () => {
    const svg = decode(core.overlayLayers(core.flagOverlays.mogai, 'vertical')[0])
    expect(svg.match(/<path /g)).toHaveLength(24)
    expect(svg).toContain('fill="#bc57b4" d="M0 -0.4019A0.4019 0.4019 0 0 1 0.2009 -0.348')
    expect(core.flagStops.mogai).toBe('#ffffff, #ffffff')
    expect(core.supportsPattern('mogai')).toBe(true)
  })

  it('keeps any markup inside the url()', () => {
    const [layer] = core.overlayLayers({ center: `<text>') ; background: red; ("</text>` })
    expect(layer).toMatch(/^url\('data:image\/svg\+xml,[^'()]*'\) center/)
  })

  it('takes custom flags with an overlay, also as JSON text', () => {
    const spec = { stripes: ['#f00', '#00f'], overlay: { hoist: core.shapes.chevron('#fff', 0, 0.4) } }
    expect(core.flagGradient(spec, 'vertical')).toBe(
      `${core.overlayLayers(spec.overlay, 'vertical')[0]}, linear-gradient(0.5turn, #f00 50%, #00f 50%)`,
    )
    expect(core.parseFlag(JSON.stringify(spec))).toEqual(spec)
    expect(core.prideflagState({ flag: spec, orientation: undefined, label: undefined, pattern: undefined, mirror: undefined, repeat: undefined, start: undefined }).name).toBe('custom')
  })

  it('puts orientation-specific overlays in the stylesheet', () => {
    const css = core.buildCss()
    expect(css).toContain('.prideflag[data-flag="progress"],\n.prideflag[data-flag="progress-pride"] {')
    expect(css).toContain('.prideflag[data-flag="progress"][data-orientation="vertical"]')
    expect(css).toContain(`--prideflag-overlay: ${core.overlayLayers(core.flagOverlays.progress, 'vertical').join(', ')};`)
  })
})

describe('patterns, mirror and repeat', () => {
  it('mirrors colours: last first, each keeping its width', () => {
    expect(core.stripeStops(['#f00', '#0f0', '#00f'], { mirror: true })).toBe('#00f 33.33%, #0f0 33.33% 66.67%, #f00 66.67%')
    expect(core.mirrorStops(core.flagStops.bi)).toBe('#03a 37.5%, #959 37.5% 62.5%, #d07 62.5%')
    expect(core.mirrorStops('#123, #123')).toBe('#123, #123')
    expect(core.mirrorStops('rgb(1, 2, 3) 25%, #fff 25%')).toBe('#fff 75%, rgb(1, 2, 3) 75%')
    expect(core.flagGradient('bi', 'vertical', { mirror: true })).toBe(`linear-gradient(0.5turn, ${core.mirrorStops(core.flagStops.bi)})`)
  })

  it('repeats the colours, merging where the ends meet', () => {
    expect(core.stripeStops(['#f00', '#00f'], { repeat: 2 })).toBe('#f00 25%, #00f 25% 50%, #f00 50% 75%, #00f 75%')
    expect(core.stripeStops(['#f00', '#00f'], { repeat: 2, mirror: true })).toBe('#00f 25%, #f00 25% 50%, #00f 50% 75%, #f00 75%')
    expect(core.flagColours('trans', { repeat: 2 })).toBe(
      '#6cf 10%, #fab 10% 20%, #fff 20% 30%, #fab 30% 40%, #6cf 40% 60%, #fab 60% 70%, #fff 70% 80%, #fab 80% 90%, #6cf 90%',
    )
    expect(core.flagColours('gay')).toBe(core.flagStops.gay)
    expect(core.flagColours('not-a-flag' as 'gay')).toBeUndefined()
    expect(core.flagColours(['#f00', 'red;'], { repeat: 2 })).toBeUndefined()
    expect([3, '3', 0, 2.5, 'x', 500, undefined, -1].map((v) => core.repeatCount(v))).toEqual([3, 3, 1, 1, 1, 100, 1, 1])
  })

  it('starts conic at the hoist side, turned by start', () => {
    expect(core.flagGradient('gay', 'horizontal', { pattern: 'conic' })).toBe(`conic-gradient(from 270deg, ${core.flagStops.gay})`)
    expect(core.flagGradient('gay', 'vertical', { pattern: 'conic' })).toBe(`conic-gradient(from 0deg, ${core.flagStops.gay})`)
    expect(core.conicFrom('horizontal', 90)).toBe('360deg')
    expect(core.conicFrom('vertical', -45)).toBe('-45deg')
    expect(core.conicFrom('vertical', '22.5' as unknown as number)).toBe('22.5deg')
    expect(core.conicFrom('vertical', 'x' as unknown as number)).toBe('0deg')
    expect(core.flagGradient('gay', 'vertical', { start: 90 })).toBe(core.flagGradient('gay', 'vertical'))
  })

  it('keeps hoist and full-width shapes on stripes, and centre symbols on any pattern', () => {
    for (const flag of ['progress', 'intersex-inclusive', 'ally', 'queer-chevron', 'polyamorous'] as const) {
      expect(core.supportsPattern(flag), flag).toBe(false)
      expect(core.flagGradient(flag, 'vertical', { pattern: 'conic' })).toBe(core.flagGradient(flag, 'vertical'))
      expect(core.resolvePattern(flag, 'conic')).toBe('stripes')
    }
    expect(core.supportsPattern('intersex')).toBe(true)
    expect(core.flagGradient('intersex', 'vertical', { pattern: 'conic' })).toMatch(/^url\(.*no-repeat, conic-gradient\(/)
    expect(core.supportsPattern('not-a-flag' as 'gay')).toBe(false)
    expect(core.resolvePattern('gay', 'radial' as 'conic')).toBe('stripes')
  })

  it('puts pattern, start and mirror in the stylesheet', () => {
    const css = core.buildCss()
    expect(css).toContain('.prideflag[data-mirror] {\n  --prideflag-colours: var(--prideflag-stops-mirror);\n}')
    expect(css).toContain('conic-gradient(from calc(var(--prideflag-from) + var(--prideflag-start)), var(--prideflag-colours))')
    expect(css).toContain('--prideflag-start: 0deg;')
    expect(css).toContain(`--prideflag-stops-mirror: ${core.mirrorStops(core.flagStops.bi)};`)
    expect(css).toContain('.prideflag[data-flag="progress"][data-pattern]')
    expect(css).not.toContain('.prideflag[data-flag="intersex"][data-pattern]')
    expect(css).not.toMatch(/radial|aspect-ratio/)
  })

  it('server-renders the new props', async () => {
    const options = { pattern: 'conic', mirror: true, repeat: 2, start: 45 } as const
    const html = await render({ flag: 'bi', orientation: 'vertical', ...options })
    expect(html).toContain('data-pattern="conic"')
    expect(html).toMatch(/ data-mirror(="")? /)
    expect(html).toContain(`background:${core.flagGradient('bi', 'vertical', options)};`)
    const progress = await render({ flag: 'progress', pattern: 'conic' })
    expect(progress).not.toContain('data-pattern')
  })
})

describe('@prideflag/vue dist', () => {
  it('server-renders every flag', async () => {
    for (const flag of vue.flagNames) {
      for (const orientation of ['horizontal', 'vertical']) {
        const html = (await render({ flag, orientation, class: 'h-5' })).replace(/&#39;/g, "'")
        expect(html).toContain(`style="background:${core.flagGradient(flag, orientation as 'vertical')};"`)
        expect(html).toContain('class="prideflag h-5"')
        expect(html).not.toMatch(/\sid=/)
      }
    }
  })

  it('renders the default orientation and ARIA attributes', async () => {
    expect(await render({ flag: 'lgbt' })).toContain('data-orientation="horizontal"')
    expect(await render({ flag: 'trans' })).toContain('aria-hidden="true"')
    expect(await render({ flag: 'trans', label: 'Trans flag' })).toMatch(/role="img" aria-label="Trans flag"/)
  })
})

describe('@prideflag/element dist', () => {
  it('can be imported during server rendering', async () => {
    const element = await import('../packages/element/dist/index.mjs')
    await import('../packages/element/dist/define.mjs')
    expect(typeof element.definePrideflag).toBe('function')
    expect(element.flagGradient('trans')).toBe(core.flagGradient('trans'))
  })
})

// Server-rendered markup every framework must produce for the same input.
const expected = (flag: string, orientation: 'horizontal' | 'vertical') =>
  core.flagGradient(flag as 'trans', orientation)!.replace(/, /g, ',').replace(/\s+/g, ' ')
const squash = (html: string) => html.replace(/, /g, ',').replace(/\s+/g, ' ')

describe('@prideflag/react dist', () => {
  it('server-renders', async () => {
    const { createElement } = await import('react')
    const { renderToString } = await import('react-dom/server')
    const react = (await import('../packages/react/dist/index.mjs')) as unknown as typeof import('../packages/react/src')
    const html = renderToString(createElement(react.Prideflag, { flag: 'bi', orientation: 'vertical', className: 'h-5' }))
    expect(html).toContain('class="prideflag h-5"')
    expect(html).toContain('aria-hidden="true"')
    expect(squash(html)).toContain(expected('bi', 'vertical'))
    const progress = renderToString(createElement(react.Prideflag, { flag: 'progress', orientation: 'vertical' }))
    expect(progress.replace(/&#x27;/g, "'")).toContain(`background:${core.flagGradient('progress', 'vertical')}`)
  })
})

describe('@prideflag/preact dist', () => {
  it('builds the same element', async () => {
    const preact = (await import('../packages/preact/dist/index.mjs')) as unknown as typeof import('../packages/preact/src')
    const vnode = preact.Prideflag({ flag: 'bi', label: 'Bi flag', class: 'h-5' })
    expect(vnode.type).toBe('div')
    expect(vnode.props).toMatchObject({ class: 'prideflag h-5', role: 'img', 'aria-label': 'Bi flag', 'data-flag': 'bi' })
    expect(vnode.props.style.background).toBe(core.flagGradient('bi'))
  })
})

describe('@prideflag/solid dist', () => {
  it('server-renders', async () => {
    const { renderToString } = await import('solid-js/web')
    const solid = (await import('../packages/solid/dist/index.mjs')) as unknown as typeof import('../packages/solid/src')
    const html = renderToString(() => solid.Prideflag({ flag: 'bi', orientation: 'vertical', class: 'h-5' }))
    // Solid's server renderer leaves a trailing space in class.
    expect(html).toMatch(/class="prideflag h-5 ?"/)
    expect(html).toContain('aria-hidden="true"')
    expect(squash(html)).toContain(expected('bi', 'vertical'))
  })
})

describe('@prideflag/svelte dist', () => {
  it('server-renders the shipped .svelte source', async () => {
    const { render } = await import('svelte/server')
    const svelte = await import('../packages/svelte/dist/index.js')
    const { body } = render(svelte.Prideflag, { props: { flag: 'bi', orientation: 'vertical', class: 'h-5' } })
    expect(body).toContain('class="prideflag h-5"')
    expect(body).toContain('aria-hidden="true"')
    expect(squash(body)).toContain(expected('bi', 'vertical'))
  })
})
