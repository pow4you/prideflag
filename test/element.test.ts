import { describe, expect, it } from 'vitest'
import { definePrideflag, flagGradient, PrideflagElement } from '../packages/element/src'
import { runPrideflagSpec } from './spec'

definePrideflag()

runPrideflagSpec('element', {
  async mount(props, className) {
    const el = document.createElement('pride-flag')
    if (className) el.className = className
    Object.assign(el, props)
    document.body.append(el)
    return {
      el,
      async update(next) {
        Object.assign(el, next)
      },
      unmount() {
        el.remove()
      },
    }
  },
  dataAttributes: false,
})

describe('element only', () => {
  // Upgrading markup that exists before define() is checked in the demo page: happy-dom doesn't do it.
  it('renders markup parsed from HTML', () => {
    document.body.innerHTML = '<pride-flag flag="pan" orientation="vertical" label="Pan flag"></pride-flag>'
    const el = document.body.firstElementChild as HTMLElement
    expect(el).toBeInstanceOf(PrideflagElement)
    const probe = document.createElement('div')
    probe.style.background = flagGradient('pan', 'vertical')!
    expect(el.style.background).toBe(probe.style.background)
    expect(el.getAttribute('aria-label')).toBe('Pan flag')
    document.body.innerHTML = ''
  })

  it('reads stripe colours from the flag attribute', () => {
    document.body.innerHTML = '<pride-flag flag="#d07, rgb(150, 85, 153), #03a"></pride-flag>'
    const el = document.body.firstElementChild as PrideflagElement
    expect(el.flag).toEqual(['#d07', 'rgb(150, 85, 153)', '#03a'])
    // happy-dom can't parse rgb() inside a gradient, so the drawing is checked with hex colours.
    el.flag = ['#000', '#fff']
    expect(el.getAttribute('flag')).toBe('#000, #fff')
    const probe = document.createElement('div')
    probe.style.background = flagGradient(['#000', '#fff'])!
    expect(el.style.background).not.toBe('')
    expect(el.style.background).toBe(probe.style.background)
    document.body.innerHTML = ''
  })

  it('round-trips a custom flag with an overlay through the attribute', () => {
    const el = document.createElement('pride-flag')
    const spec = { stripes: ['#000', '#fff'], overlay: { hoist: '<polygon fill="#f00" points="0,0 0.5,0.5 0,1"/>' } }
    el.flag = spec
    expect(JSON.parse(el.getAttribute('flag')!)).toEqual(spec)
    expect(el.flag).toEqual(spec)
  })

  it('can be defined more than once without throwing', () => {
    expect(() => definePrideflag()).not.toThrow()
  })

  it('reflects properties to attributes', () => {
    const el = document.createElement('pride-flag')
    el.flag = 'gay'
    el.orientation = 'vertical'
    el.label = 'Gay flag'
    expect(el.getAttribute('flag')).toBe('gay')
    expect(el.getAttribute('orientation')).toBe('vertical')
    el.label = undefined
    expect(el.hasAttribute('label')).toBe(false)
    el.pattern = 'conic'
    el.mirror = true
    el.repeat = 3
    el.start = 45
    expect(el.getAttribute('pattern')).toBe('conic')
    expect(el.getAttribute('mirror')).toBe('')
    expect(el.getAttribute('repeat')).toBe('3')
    expect(el.getAttribute('start')).toBe('45')
    el.mirror = false
    el.repeat = undefined
    el.start = undefined
    expect(el.hasAttribute('mirror')).toBe(false)
    expect(el.hasAttribute('repeat')).toBe(false)
    expect(el.hasAttribute('start')).toBe(false)
    expect(el.repeat).toBe(1)
    expect(el.start).toBe(0)
  })

  it('reads pattern, mirror, repeat and start from markup', () => {
    document.body.innerHTML = '<pride-flag flag="bi" pattern="conic" mirror repeat="2" start="90"></pride-flag>'
    const el = document.body.firstElementChild as PrideflagElement
    expect(el.pattern).toBe('conic')
    expect(el.mirror).toBe(true)
    expect(el.repeat).toBe(2)
    expect(el.start).toBe(90)
    const probe = document.createElement('div')
    probe.style.background = flagGradient('bi', 'horizontal', { pattern: 'conic', mirror: true, repeat: 2, start: 90 })!
    expect(el.style.background).toBe(probe.style.background)
    document.body.innerHTML = ''
  })
})
