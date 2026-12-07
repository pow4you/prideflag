<template>
  <Prideflag
    v-if="props.version === 'vue'"
    :class="props.cls"
    data-version="vue"
    :flag="props.flag"
    :orientation="props.orientation"
    :label="props.label"
  />
  <pride-flag
    v-else-if="props.version === 'element'"
    :class="props.cls"
    data-version="element"
    :flag="props.flag"
    :orientation="props.orientation"
    :label="props.label ?? null"
  ></pride-flag>
  <div
    v-else-if="props.version === 'css'"
    :class="['prideflag', props.cls]"
    data-version="css"
    :data-flag="typeof props.flag === 'string' ? props.flag : 'custom'"
    :data-orientation="props.orientation"
    :style="cssVars"
  ></div>
  <Island
    v-else
    :data-version="props.version"
    :framework="props.version as IslandFramework"
    :flag="props.flag"
    :orientation="props.orientation"
    :label="props.label"
    :cls="props.cls"
  />
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { Prideflag, overlayLayers, stripeStops, type CustomFlag, type CustomFlagSpec, type FlagName, type Orientation } from '@prideflag/vue'
import Island from './Island.vue'
import type { Version } from './snippets'
import type { IslandFramework } from './islands'

const props = defineProps<{
  version: Version
  flag: FlagName | CustomFlag
  orientation?: Orientation
  label?: string
  cls: string
}>()

// The CSS-only version of a custom flag: the stylesheet's custom properties, set inline.
const cssVars = computed(() => {
  const flag = props.flag
  if (typeof flag === 'string') return undefined
  if (Array.isArray(flag)) return { '--prideflag-stops': stripeStops(flag) }
  const spec = flag as CustomFlagSpec // Array.isArray doesn't narrow readonly arrays
  const layers = overlayLayers(spec.overlay, props.orientation)
  return { '--prideflag-stops': stripeStops(spec.stripes), ...(layers.length ? { '--prideflag-overlay': layers.join(', ') } : {}) }
})
</script>
