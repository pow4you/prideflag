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
    :repeat="props.repeat"
    :start="props.start"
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
    :repeat="props.repeat ?? null"
    :start="props.start ?? null"
  ></pride-flag>
  <div
    v-else-if="props.version === 'css'"
    :class="['prideflag', props.cls]"
    data-version="css"
    :data-flag="typeof props.flag === 'string' ? props.flag : 'custom'"
    :data-orientation="props.orientation"
    :data-pattern="pattern"
    :data-mirror="props.mirror ? '' : undefined"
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
    :repeat="props.repeat"
    :start="props.start"
    :cls="props.cls"
  />
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import {
  Prideflag,
  resolvePattern,
  type CustomFlag,
  type FlagName,
  type Orientation,
  type Pattern,
} from '@prideflag/vue'
import Island from './Island.vue'
import { cssVars as cssVarList, type Version } from './snippets'
import type { IslandFramework } from './islands'

const props = defineProps<{
  version: Version
  flag: FlagName | CustomFlag
  orientation?: Orientation
  label?: string
  pattern?: Pattern
  mirror?: boolean
  repeat?: number
  start?: number
  cls: string
}>()

// Markup for the stylesheet carries data-pattern only where the pattern applies, as the components do.
const pattern = computed(() => {
  const drawn = resolvePattern(props.flag, props.pattern)
  return drawn === 'stripes' ? undefined : drawn
})

// The CSS-only version: custom flags, repeats and start as the stylesheet's custom properties, inline.
const cssVars = computed(() => {
  const vars = cssVarList(props)
  return vars.length ? Object.fromEntries(vars) : undefined
})
</script>
