import { parseFlag, prideflagState, type CustomFlag, type FlagName, type Orientation } from '../../core/src'

// Lets the module be imported during server rendering, where HTMLElement doesn't exist.
const Base = (typeof HTMLElement === 'undefined' ? class {} : HTMLElement) as typeof HTMLElement

const ARIA_KEYS = ['role', 'aria-label', 'aria-hidden'] as const

/**
 * <pride-flag flag="trans" orientation="vertical" label="Trans flag">
 * Block element with no size of its own; size it with a class or style.
 */
export class PrideflagElement extends Base {
  static observedAttributes = ['flag', 'orientation', 'label']

  constructor() {
    super()
    // Shadow styles lose to any page CSS, so the page can still hide or resize the flag.
    const root = this.attachShadow({ mode: 'open' })
    root.innerHTML = '<style>:host{display:block}:host([hidden]){display:none}</style>'
  }

  /** A flag name, or stripe colours. The attribute takes colours separated by commas. */
  get flag(): FlagName | CustomFlag {
    return parseFlag(this.getAttribute('flag') ?? '')
  }
  set flag(value: FlagName | CustomFlag) {
    this.setAttribute('flag', Array.isArray(value) ? value.join(', ') : String(value))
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

  connectedCallback() {
    this.render()
  }

  attributeChangedCallback() {
    if (this.isConnected) this.render()
  }

  private render() {
    const state = prideflagState({ flag: this.flag, orientation: this.orientation, label: this.label })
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
