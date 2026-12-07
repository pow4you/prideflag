<template>
  <Prideflag
    v-if="props.version === 'vue'"
    :class="props.cls"
    data-version="vue"
    :flag="props.flag"
    :orientation="props.orientation"
    :label="props.label"
    :pattern="props.pattern"
    :mirror="props.mirror"
    :ratio="props.ratio"
  />
  <pride-flag
    v-else-if="props.version === 'element'"
    :class="props.cls"
    data-version="element"
    :flag="props.flag"
    :orientation="props.orientation"
    :label="props.label ?? null"
    :pattern="props.pattern ?? null"
    :mirror="props.mirror || null"
    :ratio="props.ratio ?? null"
  ></pride-flag>
  <div
    v-else-if="props.version === 'css'"
    :class="['prideflag', props.cls]"
    data-version="css"
    :data-flag="typeof props.flag === 'string' ? props.flag : 'custom'"
    :data-orientation="props.orientation"
    :data-pattern="pattern"
    :data-mirror="props.mirror ? '' : undefined"
    :data-ratio="props.ratio"
    :style="cssVars"
  ></div>
  <Island
    v-else
    :data-version="props.version"
    :framework="props.version as IslandFramework"
    :flag="props.flag"
    :orientation="props.orientation"
    :label="props.label"
    :pattern="props.pattern"
    :mirror="props.mirror"
    :ratio="props.ratio"
    :cls="props.cls"
  />
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import {
  Prideflag,
  overlayLayers,
  resolvePattern,
  stripeStops,
  type CustomFlag,
  type CustomFlagSpec,
  type FlagName,
  type FlagRatio,
  type Orientation,
  type Pattern,
} from '@prideflag/vue'
import Island from './Island.vue'
import type { Version } from './snippets'
import type { IslandFramework } from './islands'

const props = defineProps<{
  version: Version
  flag: FlagName | CustomFlag
  orientation?: Orientation
  label?: string
  pattern?: Pattern
  mirror?: boolean
  ratio?: FlagRatio
  cls: string
}>()

// Markup for the stylesheet carries data-pattern only where the pattern applies, as the components do.
const pattern = computed(() => {
  const drawn = resolvePattern(props.flag, props.pattern)
  return drawn === 'stripes' ? undefined : drawn
})

// The CSS-only version of a custom flag: the stylesheet's custom properties, set inline.
const cssVars = computed(() => {
  const flag = props.flag
  if (typeof flag === 'string') return undefined
  const stops = (colours: readonly string[]) => ({
    '--prideflag-stops': stripeStops(colours),
    ...(props.mirror ? { '--prideflag-stops-mirror': stripeStops(colours, { mirror: true }) } : {}),
  })
  if (Array.isArray(flag)) return stops(flag)
  const spec = flag as CustomFlagSpec // Array.isArray doesn't narrow readonly arrays
  const layers = overlayLayers(spec.overlay, props.orientation)
  return { ...stops(spec.stripes), ...(layers.length ? { '--prideflag-overlay': layers.join(', ') } : {}) }
})
</script>
