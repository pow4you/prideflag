import { parseFlag, prideflagState, repeatCount, startAngle, type CustomFlag, type FlagName, type Orientation, type Pattern } from '../../core/src'

// Lets the module be imported during server rendering, where HTMLElement doesn't exist.
const Base = (typeof HTMLElement === 'undefined' ? class {} : HTMLElement) as typeof HTMLElement

const ARIA_KEYS = ['role', 'aria-label', 'aria-hidden'] as const

/**
 * <pride-flag flag="trans" orientation="vertical" label="Trans flag" pattern="conic" start="90" repeat="2" mirror>
 * Block element with no size of its own; size it with a class or style.
 */
export class PrideflagElement extends Base {
  static observedAttributes = ['flag', 'orientation', 'label', 'pattern', 'mirror', 'repeat', 'start']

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

  /** stripes (default) or conic. */
  get pattern(): Pattern {
    return this.getAttribute('pattern') === 'conic' ? 'conic' : 'stripes'
  }
  set pattern(value: Pattern | undefined) {
    if (value) this.setAttribute('pattern', value)
    else this.removeAttribute('pattern')
  }

  /** The colours in reverse order. A boolean attribute: present means mirrored. */
  get mirror(): boolean {
    return this.hasAttribute('mirror')
  }
  set mirror(value: boolean) {
    this.toggleAttribute('mirror', Boolean(value))
  }

  /** How many times the colours run, 1 (default) to 100. */
  get repeat(): number {
    return repeatCount(this.getAttribute('repeat') ?? undefined)
  }
  set repeat(value: number | undefined) {
    if (value === undefined || value === null) this.removeAttribute('repeat')
    else this.setAttribute('repeat', String(value))
  }

  /** For conic: degrees clockwise from the usual starting point. */
  get start(): number {
    return startAngle(this.getAttribute('start') ?? undefined)
  }
  set start(value: number | undefined) {
    if (value === undefined || value === null) this.removeAttribute('start')
    else this.setAttribute('start', String(value))
  }

  connectedCallback() {
    this.render()
  }

  attributeChangedCallback() {
    if (this.isConnected) this.render()
  }

  private render() {
    const { flag, orientation, label, pattern, mirror, repeat, start } = this
    const state = prideflagState({ flag, orientation, label, pattern, mirror, repeat, start })
    this.style.background = state.background ?? ''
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
