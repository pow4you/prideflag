import type { Component } from 'svelte'
import type { CustomFlag, FlagName, Orientation } from './core.js'

export interface PrideflagProps {
  /** A flag name, or the stripe colours of a flag of your own. */
  flag: FlagName | CustomFlag
  orientation?: Orientation
  /** Accessible name. Without it the flag is treated as decorative. */
  label?: string
  class?: string
  [attribute: string]: unknown
}

declare const Prideflag: Component<PrideflagProps>
export default Prideflag
