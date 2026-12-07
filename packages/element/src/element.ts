import { parseFlag, prideflagState, type CustomFlag, type FlagName, type FlagRatio, type Orientation, type Pattern } from '../../core/src'

// Lets the module be imported during server rendering, where HTMLElement doesn't exist.
const Base = (typeof HTMLElement === 'undefined' ? class {} : HTMLElement) as typeof HTMLElement

const ARIA_KEYS = ['role', 'aria-label', 'aria-hidden'] as const

/**
 * <pride-flag flag="trans" orientation="vertical" label="Trans flag" pattern="conic" mirror ratio="2:3">
 * Block element with no size of its own; size it with a class or style.
 */
export class PrideflagElement extends Base {
  static observedAttributes = ['flag', 'orientation', 'label', 'pattern', 'mirror', 'ratio']

  constructor() {
    super()
    // Shadow styles lose to any page CSS, so the page can still hide or resize the flag.
    const root = this.attachShadow({ mode: 'open' })
    root.innerHTML = '<style>:host{display:block}:host([hidden]){display:none}</style>'
  }

  /**
   * A flag name or a custom flag. The attribute takes colours separated by commas, or
   * `{ stripes, overlay }` as JSON.
   */
  get flag(): FlagName | CustomFlag {
    return parseFlag(this.getAttribute('flag') ?? '')
  }
  set flag(value: FlagName | CustomFlag) {
    const text = Array.isArray(value) ? value.join(', ') : value && typeof value === 'object' ? JSON.stringify(value) : String(value)
    this.setAttribute('flag', text)
  }

  get orientation(): Orientation {
    return this.getAttribute('orientation') === 'vertical' ? 'vertical' : 'horizontal'
  }
  set orientation(value: Orientation) {
    this.setAttribute('orientation', value)
  }

  get label(): string | undefined {
    return this.getAttribute('label') ?? undefined
  }
  set label(value: string | undefined) {
    if (value) this.setAttribute('label', value)
    else this.removeAttribute('label')
  }

  /** stripes (default), conic or radial. */
  get pattern(): Pattern {
    const value = this.getAttribute('pattern')
    return value === 'conic' || value === 'radial' ? value : 'stripes'
  }
  set pattern(value: Pattern | undefined) {
    if (value) this.setAttribute('pattern', value)
    else this.removeAttribute('pattern')
  }

  /** Colours go out and back. A boolean attribute: present means mirrored. */
  get mirror(): boolean {
    return this.hasAttribute('mirror')
  }
  set mirror(value: boolean) {
    this.toggleAttribute('mirror', Boolean(value))
  }

  /** Height to width, e.g. `2:3`. */
  get ratio(): FlagRatio | undefined {
    return (this.getAttribute('ratio') ?? undefined) as FlagRatio | undefined
  }
  set ratio(value: FlagRatio | undefined) {
    if (value) this.setAttribute('ratio', value)
    else this.removeAttribute('ratio')
  }

  connectedCallback() {
    this.render()
  }

  attributeChangedCallback() {
    if (this.isConnected) this.render()
  }

  private render() {
    const { flag, orientation, label, pattern, mirror, ratio } = this
    const state = prideflagState({ flag, orientation, label, pattern, mirror, ratio })
    this.style.background = state.background ?? ''
    this.style.aspectRatio = state.aspectRatio ?? ''
    for (const key of ARIA_KEYS) {
      const value = state.aria[key]
      if (value === undefined) this.removeAttribute(key)
      else this.setAttribute(key, value)
    }
  }
}

/** Registers the element. Safe to call more than once and during server rendering. */
export function definePrideflag(tagName = 'pride-flag') {
  if (typeof customElements === 'undefined' || customElements.get(tagName)) return
  customElements.define(tagName, class extends PrideflagElement {})
}

declare global {
  interface HTMLElementTagNameMap {
    'pride-flag': PrideflagElement
  }
}
