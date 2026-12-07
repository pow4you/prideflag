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
    :data-flag="Array.isArray(props.flag) ? 'custom' : props.flag"
    :data-orientation="props.orientation"
    :style="Array.isArray(props.flag) ? { '--prideflag-stops': stripeStops(props.flag) } : undefined"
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
import { Prideflag, stripeStops, type CustomFlag, type FlagName, type Orientation } from '@prideflag/vue'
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
</script>
