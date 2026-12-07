import type { Component } from 'svelte'
import type { CustomFlag, FlagName, Orientation, Pattern } from './core.js'

export interface PrideflagProps {
  /** A flag name, or a flag of your own. */
  flag: FlagName | CustomFlag
  orientation?: Orientation
  /** Accessible name. Without it the flag is treated as decorative. */
  label?: string
  /** stripes (default) or conic. */
  pattern?: Pattern
  /** The colours in reverse order: the flag's mirror image. */
  mirror?: boolean
  /** How many times the colours run, 1 (default) to 100. */
  repeat?: number
  /** For conic: degrees clockwise from the usual starting point. */
  start?: number
  class?: string
  [attribute: string]: unknown
}

declare const Prideflag: Component<PrideflagProps>
export default Prideflag
