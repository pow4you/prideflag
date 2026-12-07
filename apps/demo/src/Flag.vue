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
    :data-flag="props.flag"
    :data-orientation="props.orientation"
  ></div>
  <Island
    v-else
    :data-version="props.version"
    :framework="props.version"
    :flag="props.flag"
    :orientation="props.orientation"
    :label="props.label"
    :cls="props.cls"
  />
</template>

<script lang="ts">
export type Version = 'vue' | 'react' | 'preact' | 'solid' | 'svelte' | 'element' | 'css'
</script>

<script lang="ts" setup>
import { Prideflag, type FlagName, type Orientation } from '@prideflag/vue'
import Island from './Island.vue'

const props = defineProps<{
  version: Version
  flag: FlagName
  orientation?: Orientation
  label?: string
  cls: string
}>()
</script>
