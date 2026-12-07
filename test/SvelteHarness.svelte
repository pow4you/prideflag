<script lang="ts">
  // Holds the props in state so the test can change them after mounting.
  import { Prideflag } from '../packages/svelte/src/index.js'
  import type { FlagProps } from './spec'

  let { initial, className }: { initial: FlagProps; className?: string } = $props()
  let current = $state({ ...initial })

  export function update(next: Partial<FlagProps>) {
    Object.assign(current, next)
  }
</script>

<Prideflag {...current} class={className} />
