import type { Component } from 'svelte'
import type { FlagName, Orientation } from './core.js'

export interface PrideflagProps {
  flag: FlagName
  orientation?: Orientation
  /** Accessible name. Without it the flag is treated as decorative. */
  label?: string
  class?: string
  [attribute: string]: unknown
}

declare const Prideflag: Component<PrideflagProps>
export default Prideflag
