<template>
  <div
    class="prideflag"
    :data-flag="props.flag"
    :data-orientation="state.orientation"
    v-bind="state.aria"
    :style="{ background: state.background }"
  ></div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { prideflagState, type FlagName, type Orientation } from '../../core/src'

const props = withDefaults(
  defineProps<{
    flag: FlagName
    orientation?: Orientation
    /** Accessible name. Without it the flag is treated as decorative. */
    label?: string
  }>(),
  { orientation: 'horizontal', label: undefined },
)

const state = computed(() => prideflagState(props))
</script>
