<template>
  <div
    class="prideflag"
    :data-flag="state.name"
    :data-orientation="state.orientation"
    v-bind="state.aria"
    :style="{ background: state.background }"
  ></div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { prideflagState, type CustomFlag, type FlagName, type Orientation } from '../../core/src'

const props = withDefaults(
  defineProps<{
    /** A flag name, or the stripe colours of a flag of your own. */
    flag: FlagName | CustomFlag
    orientation?: Orientation
    /** Accessible name. Without it the flag is treated as decorative. */
    label?: string
  }>(),
  { orientation: 'horizontal', label: undefined },
)

const state = computed(() => prideflagState(props))
</script>
