<template>
  <div
    class="prideflag"
    :data-flag="props.flag"
    :data-orientation="props.orientation"
    :style="{ background }"
    :role="props.label ? 'img' : undefined"
    :aria-label="props.label || undefined"
    :aria-hidden="props.label ? undefined : 'true'"
  ></div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { flagGradient, type FlagName, type Orientation } from './flags'

const props = withDefaults(
  defineProps<{
    flag: FlagName
    orientation?: Orientation
    /** Accessible name. Without it the flag is treated as decorative. */
    label?: string
  }>(),
  { orientation: 'horizontal', label: undefined },
)

const background = computed(() => flagGradient(props.flag, props.orientation))
</script>
