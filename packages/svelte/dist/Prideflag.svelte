<script lang="ts">
  import {
    prideflagState,
    type CustomFlag,
    type FlagName,
    type Orientation,
    type Pattern,
  } from './core.js'

  let {
    flag,
    orientation = 'horizontal',
    label = undefined,
    pattern = 'stripes',
    mirror = false,
    repeat = 1,
    start = 0,
    class: className = '',
    ...rest
  }: {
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
  } = $props()

  const state = $derived(prideflagState({ flag, orientation, label, pattern, mirror, repeat, start }))
</script>

<div
  {...state.aria}
  {...rest}
  {...state.data}
  class={className ? `prideflag ${className}` : 'prideflag'}
  style:background={state.background}
></div>
