<script lang="ts">
  import {
    prideflagState,
    type CustomFlag,
    type FlagName,
    type FlagRatio,
    type Orientation,
    type Pattern,
  } from './core.js'

  let {
    flag,
    orientation = 'horizontal',
    label = undefined,
    pattern = 'stripes',
    mirror = false,
    ratio = undefined,
    class: className = '',
    ...rest
  }: {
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
  } = $props()

  const state = $derived(prideflagState({ flag, orientation, label, pattern, mirror, ratio }))
</script>

<div
  {...state.aria}
  {...rest}
  {...state.data}
  class={className ? `prideflag ${className}` : 'prideflag'}
  style:background={state.background}
  style:aspect-ratio={state.aspectRatio}
></div>
