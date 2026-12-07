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
    expect(core.baseFlags).toHaveLength(12)
    expect(core.flagNames).toHaveLength(19)
    expect(core.flagNames).toEqual(expect.arrayContaining(['bisexual', 'pansexual']))
    expect(core.flagGradient('bisexual')).toBe(core.flagGradient('bi'))
    expect(core.flagGradient('bi')).toContain('#d07 37.5%,')
  })

  it('ships a stylesheet that matches the colour table', () => {
    const css = readFileSync(new URL('../packages/core/dist/prideflag.css', import.meta.url), 'utf8')
    expect(css).toBe(core.buildCss())
    for (const flag of core.flagNames) expect(css).toContain(`.prideflag[data-flag="${flag}"]`)
    for (const flag of core.baseFlags) {
      expect(css).toContain(`linear-gradient(var(--prideflag-angle), ${(core.flagStops as Record<string, string>)[flag]});`)
    }
  })
})

describe('@prideflag/vue dist', () => {
  it('server-renders every flag', async () => {
    for (const flag of vue.flagNames) {
      for (const orientation of ['horizontal', 'vertical']) {
        const html = await render({ flag, orientation, class: 'h-5' })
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
    const react = (await import('../packages/react/dist/index.mjs')) as typeof import('../packages/react/src')
    const html = renderToString(createElement(react.Prideflag, { flag: 'bi', orientation: 'vertical', className: 'h-5' }))
    expect(html).toContain('class="prideflag h-5"')
    expect(html).toContain('aria-hidden="true"')
    expect(squash(html)).toContain(expected('bi', 'vertical'))
  })
})

describe('@prideflag/preact dist', () => {
  it('builds the same element', async () => {
    const preact = (await import('../packages/preact/dist/index.mjs')) as typeof import('../packages/preact/src')
    const vnode = preact.Prideflag({ flag: 'bi', label: 'Bi flag', class: 'h-5' })
    expect(vnode.type).toBe('div')
    expect(vnode.props).toMatchObject({ class: 'prideflag h-5', role: 'img', 'aria-label': 'Bi flag', 'data-flag': 'bi' })
    expect(vnode.props.style.background).toBe(core.flagGradient('bi'))
  })
})

describe('@prideflag/solid dist', () => {
  it('server-renders', async () => {
    const { renderToString } = await import('solid-js/web')
    const solid = (await import('../packages/solid/dist/index.mjs')) as typeof import('../packages/solid/src')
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
