<script lang="ts">
  // Holds the props in state so the Vue page can change them after mounting.
  import { Prideflag, type CustomFlag, type FlagName, type Orientation } from '@prideflag/svelte'

  type Props = { flag: FlagName | CustomFlag; orientation?: Orientation; label?: string }
  let { initial, className }: { initial: Props; className?: string } = $props()
  let current = $state({ ...initial })

  export function update(next: Props) {
    Object.assign(current, next)
  }
</script>

<Prideflag {...current} class={className} />
