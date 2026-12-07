// One behaviour spec for every wrapper. Each wrapper's test file passes an adapter that mounts
// its version and returns the root element; the spec only looks at that element.
import { afterEach, describe, expect, it } from 'vitest'
import {
  flagGradient,
  flagNames,
  flagOverlays,
  resolveFlag,
  type CustomFlag,
  type FlagName,
  type FlagRatio,
  type Orientation,
  type Pattern,
} from '../packages/core/src'

export interface FlagProps {
  flag: FlagName | CustomFlag
  orientation?: Orientation
  label?: string
  pattern?: Pattern
  mirror?: boolean
  ratio?: FlagRatio
}

export interface Mounted {
  el: HTMLElement
  update(props: Partial<FlagProps>): Promise<void>
  unmount(): void
}

export interface Adapter {
  /** Mounts one flag with an extra class, as a parent would set for sizing. */
  mount(props: FlagProps, className?: string): Promise<Mounted>
  /** False for versions that don't set data-* attributes for the stylesheet (the custom element). */
  dataAttributes?: boolean
}

/** The browser-normalised form of a CSS background value, so different spellings compare equal. */
function normalise(background: string | undefined): string {
  const probe = document.createElement('div')
  probe.style.background = background ?? ''
  return probe.style.background
}

// happy-dom drops backgrounds with several layers, so flags with overlays can only be checked in a
// real browser (the demo page) and in the server-rendering tests (test/dist.test.ts).
const domDrawsOverlays = (() => {
  const probe = document.createElement('div')
  probe.style.background = flagGradient('progress') ?? ''
  return probe.style.background !== ''
})()
const hasOverlay = (flag: FlagName) => Boolean(flagOverlays[resolveFlag(flag)!])

export function runPrideflagSpec(name: string, adapter: Adapter) {
  describe(`${name}: shared prideflag behaviour`, () => {
    const mounted: Mounted[] = []
    const mount = async (props: FlagProps, className?: string) => {
      const m = await adapter.mount(props, className)
      mounted.push(m)
      return m
    }
    afterEach(() => {
      mounted.splice(0).forEach((m) => m.unmount())
    })

    it('can compare backgrounds in this DOM', () => {
      expect(normalise(flagGradient('trans'))).not.toBe('')
    })

    for (const flag of flagNames) {
      for (const orientation of ['horizontal', 'vertical'] as const) {
        it.skipIf(hasOverlay(flag) && !domDrawsOverlays)(`draws ${flag} ${orientation}`, async () => {
          const { el } = await mount({ flag, orientation })
          expect(el.style.background).toBe(normalise(flagGradient(flag, orientation)))
        })
      }
    }

    it('defaults to horizontal', async () => {
      const { el } = await mount({ flag: 'lesbian' })
      expect(el.style.background).toBe(normalise(flagGradient('lesbian', 'horizontal')))
    })

    it('treats the flag as decorative without a label', async () => {
      const { el } = await mount({ flag: 'trans' })
      expect(el.getAttribute('aria-hidden')).toBe('true')
      expect(el.hasAttribute('role')).toBe(false)
      expect(el.hasAttribute('aria-label')).toBe(false)
    })

    it('exposes a label as an image name', async () => {
      const { el } = await mount({ flag: 'trans', label: 'Trans flag' })
      expect(el.getAttribute('role')).toBe('img')
      expect(el.getAttribute('aria-label')).toBe('Trans flag')
      expect(el.hasAttribute('aria-hidden')).toBe(false)
    })

    it('updates the same element when props change', async () => {
      const m = await mount({ flag: 'lesbian', orientation: 'vertical' })
      const before = m.el
      await m.update({ flag: 'bisexual', orientation: 'horizontal', label: 'Bi flag' })
      expect(m.el).toBe(before)
      expect(m.el.style.background).toBe(normalise(flagGradient('bi', 'horizontal')))
      expect(m.el.getAttribute('aria-label')).toBe('Bi flag')
      await m.update({ label: undefined })
      expect(m.el.getAttribute('aria-hidden')).toBe('true')
      expect(m.el.hasAttribute('role')).toBe(false)
    })

    it('keeps the class set by the parent', async () => {
      const { el } = await mount({ flag: 'pan' }, 'h-5')
      expect(el.classList.contains('h-5')).toBe(true)
    })

    it('sets no id and leaves the host page classes alone', async () => {
      const { el } = await mount({ flag: 'trans', orientation: 'vertical' })
      expect(el.id).toBe('')
      for (const cls of ['trans', 'vertical', 'horizontal']) expect(el.classList.contains(cls)).toBe(false)
    })

    it('renders several flags independently', async () => {
      const a = await mount({ flag: 'ace' })
      const b = await mount({ flag: 'aro', orientation: 'vertical' })
      expect(a.el.style.background).toBe(normalise(flagGradient('ace')))
      expect(b.el.style.background).toBe(normalise(flagGradient('aro', 'vertical')))
    })

    it('draws a custom flag from stripe colours', async () => {
      const colours = ['#d07', '#d07', '#959', '#03a', '#03a']
      const { el } = await mount({ flag: colours, orientation: 'vertical' })
      expect(el.style.background).toBe(normalise(flagGradient(colours, 'vertical')))
      expect(el.style.background).not.toBe('')
    })

    it('switches between a named and a custom flag in place', async () => {
      const m = await mount({ flag: 'trans' })
      const before = m.el
      await m.update({ flag: ['#000', '#fff'] })
      expect(m.el).toBe(before)
      expect(m.el.style.background).toBe(normalise(flagGradient(['#000', '#fff'])))
      await m.update({ flag: 'gay' })
      expect(m.el.style.background).toBe(normalise(flagGradient('gay')))
    })

    it('draws nothing for colours that try to add other CSS', async () => {
      const { el } = await mount({ flag: ['#f00', 'red; position: fixed'] })
      expect(el.style.background).toBe('')
      expect(el.style.position).toBe('')
    })

    for (const pattern of ['conic', 'radial'] as const) {
      for (const orientation of ['horizontal', 'vertical'] as const) {
        for (const mirror of [false, true]) {
          it(`draws trans as ${pattern}${mirror ? ' mirrored' : ''} ${orientation}`, async () => {
            const { el } = await mount({ flag: 'trans', orientation, pattern, mirror })
            const expected = flagGradient('trans', orientation, { pattern, mirror })!
            expect(expected.startsWith(`${pattern}-gradient(`)).toBe(true)
            expect(el.style.background).toBe(normalise(expected))
          })
        }
      }
    }

    it('mirrors stripes', async () => {
      const { el } = await mount({ flag: 'bi', orientation: 'vertical', mirror: true })
      expect(el.style.background).toBe(normalise(flagGradient('bi', 'vertical', { mirror: true })))
      expect(el.style.background).not.toBe(normalise(flagGradient('bi', 'vertical')))
    })

    it('draws custom colours as a pattern', async () => {
      const colours = ['#000', '#fff', '#f00']
      const { el } = await mount({ flag: colours, pattern: 'radial', mirror: true })
      expect(el.style.background).toBe(normalise(flagGradient(colours, 'horizontal', { pattern: 'radial', mirror: true })))
    })

    it('sets the aspect ratio as width / height', async () => {
      const m = await mount({ flag: 'trans', ratio: '2:3' })
      expect(m.el.style.aspectRatio).toBe('3 / 2')
      await m.update({ ratio: '1:12' })
      expect(m.el.style.aspectRatio).toBe('12 / 1')
      await m.update({ ratio: undefined })
      expect(m.el.style.aspectRatio).toBe('')
    })

    it('ignores a ratio that is not height:width', async () => {
      const { el } = await mount({ flag: 'trans', ratio: '3/2' as FlagRatio })
      expect(el.style.aspectRatio).toBe('')
    })

    it('switches pattern and mirror in place', async () => {
      const m = await mount({ flag: 'pan' })
      const before = m.el
      await m.update({ pattern: 'conic', mirror: true })
      expect(m.el).toBe(before)
      expect(m.el.style.background).toBe(normalise(flagGradient('pan', 'horizontal', { pattern: 'conic', mirror: true })))
      await m.update({ pattern: 'stripes', mirror: false })
      expect(m.el.style.background).toBe(normalise(flagGradient('pan')))
    })

    it.skipIf(adapter.dataAttributes === false)('marks the pattern for the stylesheet', async () => {
      const m = await mount({ flag: 'trans', pattern: 'radial', mirror: true })
      expect(m.el.getAttribute('data-pattern')).toBe('radial')
      expect(m.el.getAttribute('data-mirror')).toBe('')
      // Flags with a shape along the hoist stay striped.
      await m.update({ flag: 'progress', mirror: false })
      expect(m.el.hasAttribute('data-pattern')).toBe(false)
      expect(m.el.hasAttribute('data-mirror')).toBe(false)
      await m.update({ flag: 'trans', pattern: 'stripes' })
      expect(m.el.hasAttribute('data-pattern')).toBe(false)
    })

    it('draws nothing for an unknown flag', async () => {
      const { el } = await mount({ flag: 'not-a-flag' as FlagName })
      expect(el.style.background).toBe('')
    })
  })
}
