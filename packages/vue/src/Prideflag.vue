<template>
  <div
    class="prideflag"
    v-bind="{ ...state.data, ...state.aria }"
    :style="{ background: state.background, aspectRatio: state.aspectRatio }"
  ></div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import {
  prideflagState,
  type CustomFlag,
  type FlagName,
  type FlagRatio,
  type Orientation,
  type Pattern,
} from '../../core/src'

const props = withDefaults(
  defineProps<{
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
  }>(),
  { orientation: 'horizontal', label: undefined, pattern: 'stripes', mirror: false, ratio: undefined },
)

const state = computed(() => prideflagState(props))
</script>
