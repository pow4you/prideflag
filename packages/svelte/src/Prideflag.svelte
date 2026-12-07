<script lang="ts">
  import { prideflagState, type FlagName, type Orientation } from './core.js'

  let {
    flag,
    orientation = 'horizontal',
    label = undefined,
    class: className = '',
    ...rest
  }: {
    flag: FlagName
    orientation?: Orientation
    /** Accessible name. Without it the flag is treated as decorative. */
    label?: string
    class?: string
    [attribute: string]: unknown
  } = $props()

  const state = $derived(prideflagState({ flag, orientation, label }))
</script>

<div
  {...state.aria}
  {...rest}
  class={className ? `prideflag ${className}` : 'prideflag'}
  data-flag={flag}
  data-orientation={state.orientation}
  style:background={state.background}
></div>
