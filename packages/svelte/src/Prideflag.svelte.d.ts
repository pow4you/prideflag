import type { Component } from 'svelte'
import type { CustomFlag, FlagName, FlagRatio, Orientation, Pattern } from './core.js'

export interface PrideflagProps {
  /** A flag name, or a flag of your own. */
  flag: FlagName | CustomFlag
  orientation?: Orientation
  /** Accessible name. Without it the flag is treated as decorative. */
  label?: string
  /** stripes (default), conic or radial. */
  pattern?: Pattern
  /** Colours go out and back: first to last, then last to first. */
  mirror?: boolean
  /** Height to width, e.g. `2:3`. */
  ratio?: FlagRatio
  class?: string
  [attribute: string]: unknown
}

declare const Prideflag: Component<PrideflagProps>
export default Prideflag
