<template>
  <div
    class="prideflag"
    v-bind="{ ...state.data, ...state.aria }"
    :style="{ background: state.background }"
  ></div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import {
  prideflagState,
  type CustomFlag,
  type FlagName,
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
    /** stripes (default) or conic. */
    pattern?: Pattern
    /** The colours in reverse order: the flag's mirror image. */
    mirror?: boolean
    /** How many times the colours run, 1 (default) to 100. */
    repeat?: number
    /** For conic: degrees clockwise from the usual starting point. */
    start?: number
  }>(),
  { orientation: 'horizontal', label: undefined, pattern: 'stripes', mirror: false, repeat: 1, start: 0 },
)

const state = computed(() => prideflagState(props))
</script>
